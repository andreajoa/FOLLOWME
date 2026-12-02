import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatBrtDateTime } from "@/lib/owner-alerts";
import { getBrtWindowBoundaries } from "@/lib/analytics";
import { ensureAnalyticsColumns } from "@/lib/visitor-intel";
import {
  describeEvent,
  describePlace,
  describeSource,
  INTEL_EVENT_SELECT,
  loadIdentities,
  type IntelEvent,
} from "@/lib/visitor-dashboard";

export const dynamic = "force-dynamic";

const ONLINE_WINDOW_MS = 5 * 60 * 1000;

/** Painel ao vivo: quem está no site agora, onde está e o que acabou de fazer. */
export async function GET() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }
  await ensureAnalyticsColumns().catch(() => null);

  const now = new Date();
  const { dayStart } = getBrtWindowBoundaries(now);
  const since = new Date(now.getTime() - 30 * 60 * 1000);

  const [recent, todayVisitors, todaySignups, todayLogins] = await Promise.all([
    prisma.analyticsEvent.findMany({
      where: { isBot: false, createdAt: { gte: since } },
      select: INTEL_EVENT_SELECT,
      orderBy: { createdAt: "desc" },
      take: 3000,
    }) as Promise<IntelEvent[]>,
    prisma.analyticsEvent.findMany({
      where: { isBot: false, eventType: "PAGE_VIEW", createdAt: { gte: dayStart } },
      distinct: ["visitorId"],
      select: { visitorId: true },
    }),
    prisma.analyticsEvent.count({
      where: { eventType: "SIGNUP", createdAt: { gte: dayStart } },
    }),
    prisma.analyticsEvent.count({
      where: { eventType: "LOGIN", createdAt: { gte: dayStart } },
    }),
  ]);

  const { usersById, userByVisitor } = await loadIdentities(recent);

  // Visitantes ativos nos últimos 5 minutos
  const onlineMap = new Map<string, IntelEvent[]>();
  for (const ev of recent) {
    if (now.getTime() - ev.createdAt.getTime() > ONLINE_WINDOW_MS) continue;
    const list = onlineMap.get(ev.visitorId);
    if (list) list.push(ev);
    else onlineMap.set(ev.visitorId, [ev]);
  }

  const online = Array.from(onlineMap.entries()).map(([visitorId, evs]) => {
    // evs vem do mais novo para o mais antigo
    const latest = evs[0];
    const all = recent.filter((e) => e.visitorId === visitorId);
    const firstView =
      [...all].reverse().find((e) => e.eventType === "PAGE_VIEW") || all[all.length - 1];
    const withPlace = all.find((e) => e.city) || all.find((e) => e.country) || latest;
    const currentPage = evs.find((e) => e.eventType === "PAGE_VIEW")?.path || latest.path;
    const userId = all.find((e) => e.userId)?.userId || userByVisitor.get(visitorId) || null;
    const user = userId ? usersById.get(userId) ?? null : null;
    return {
      visitorId,
      user,
      currentPage,
      lastAction: describeEvent(latest),
      lastSeenBrt: formatBrtDateTime(latest.createdAt),
      secondsAgo: Math.max(0, Math.round((now.getTime() - latest.createdAt.getTime()) / 1000)),
      place: describePlace(withPlace.city, withPlace.region, withPlace.country),
      device: latest.deviceType,
      source: describeSource(firstView.utmSource, firstView.referrer, firstView.utmCampaign),
      pagesThisVisit: all.filter((e) => e.eventType === "PAGE_VIEW").length,
      clicksThisVisit: all.filter((e) => e.eventType === "CLICK").length,
    };
  });
  online.sort((a, b) => a.secondsAgo - b.secondsAgo);

  const pagesNow = new Map<string, number>();
  for (const v of online) pagesNow.set(v.currentPage, (pagesNow.get(v.currentPage) || 0) + 1);

  const feed = recent
    .filter((e) => e.eventType !== "ENGAGEMENT" || (e.durationMs || 0) >= 5000)
    .slice(0, 60)
    .map((e) => {
      const userId = e.userId || userByVisitor.get(e.visitorId) || null;
      const user = userId ? usersById.get(userId) ?? null : null;
      return {
        type: e.eventType,
        text: describeEvent(e),
        who: user ? `${user.name} · ${user.email}` : `Visitante ${e.visitorId.slice(0, 6)}`,
        identified: Boolean(user),
        place: describePlace(e.city, e.region, e.country),
        device: e.deviceType,
        atBrt: formatBrtDateTime(e.createdAt),
        secondsAgo: Math.max(0, Math.round((now.getTime() - e.createdAt.getTime()) / 1000)),
      };
    });

  return NextResponse.json({
    generatedAtBrt: formatBrtDateTime(now),
    onlineCount: online.length,
    identifiedOnline: online.filter((v) => v.user).length,
    last30MinVisitors: new Set(recent.map((e) => e.visitorId)).size,
    todayVisitors: todayVisitors.length,
    todaySignups,
    todayLogins,
    online,
    pagesNow: Array.from(pagesNow.entries())
      .map(([path, visitors]) => ({ path, visitors }))
      .sort((a, b) => b.visitors - a.visitors),
    feed,
  });
}
