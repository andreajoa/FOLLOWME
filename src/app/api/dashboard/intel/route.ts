import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatBrtDateTime } from "@/lib/owner-alerts";
import { AnalyticsRange, getBrtWindowBoundaries } from "@/lib/analytics";
import { ensureAnalyticsColumns } from "@/lib/visitor-intel";
import {
  buildSessions,
  describePlace,
  describeSource,
  INTEL_EVENT_SELECT,
  loadIdentities,
  type IntelEvent,
} from "@/lib/visitor-dashboard";

export const dynamic = "force-dynamic";

function normalizeRange(raw: string | null): AnalyticsRange {
  if (raw === "day" || raw === "month" || raw === "year") return raw;
  return "month";
}

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/** Inteligência de visitantes: cidades, estados, origens com conversão, jornadas, engajamento e horários. */
export async function GET(req: NextRequest) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }
  await ensureAnalyticsColumns().catch(() => null);

  const range = normalizeRange(req.nextUrl.searchParams.get("range"));
  const now = new Date();
  const { dayStart, monthStart, yearStart } = getBrtWindowBoundaries(now);
  const rangeStart = range === "day" ? dayStart : range === "month" ? monthStart : yearStart;

  const events = (await prisma.analyticsEvent.findMany({
    where: { isBot: false, createdAt: { gte: rangeStart } },
    select: INTEL_EVENT_SELECT,
    orderBy: { createdAt: "desc" },
    take: 40000,
  })) as IntelEvent[];

  const { usersById, userByVisitor } = await loadIdentities(events);

  // Lugar e origem de cada visitante (primeiro registro dele no período)
  const visitorPlace = new Map<string, { city: string | null; region: string | null; country: string | null }>();
  const visitorSource = new Map<string, string>();
  const chronological = [...events].reverse();
  for (const ev of chronological) {
    if (!visitorPlace.has(ev.visitorId) && (ev.city || ev.country)) {
      visitorPlace.set(ev.visitorId, { city: ev.city, region: ev.region, country: ev.country });
    }
    if (!visitorSource.has(ev.visitorId) && ev.eventType === "PAGE_VIEW") {
      visitorSource.set(ev.visitorId, describeSource(ev.utmSource, ev.referrer, ev.utmCampaign));
    }
  }

  const signupVisitors = new Set(events.filter((e) => e.eventType === "SIGNUP").map((e) => e.visitorId));

  // Cidades e estados
  const cityMap = new Map<string, { place: string; city: string | null; region: string | null; country: string | null; visitors: Set<string>; pageViews: number; signups: number }>();
  const regionMap = new Map<string, { region: string; country: string | null; visitors: Set<string> }>();
  for (const ev of events) {
    if (ev.eventType !== "PAGE_VIEW" && ev.eventType !== "SIGNUP") continue;
    const p = visitorPlace.get(ev.visitorId) || { city: ev.city, region: ev.region, country: ev.country };
    const key = `${p.city || "?"}|${p.region || "?"}|${p.country || "?"}`;
    const entry = cityMap.get(key) || {
      place: describePlace(p.city, p.region, p.country),
      city: p.city,
      region: p.region,
      country: p.country,
      visitors: new Set<string>(),
      pageViews: 0,
      signups: 0,
    };
    entry.visitors.add(ev.visitorId);
    if (ev.eventType === "PAGE_VIEW") entry.pageViews++;
    if (ev.eventType === "SIGNUP") entry.signups++;
    cityMap.set(key, entry);
    if (p.region) {
      const rKey = `${p.region}|${p.country || ""}`;
      const r = regionMap.get(rKey) || { region: p.region, country: p.country, visitors: new Set<string>() };
      r.visitors.add(ev.visitorId);
      regionMap.set(rKey, r);
    }
  }

  // Origem com conversão em cadastro
  const sourceMap = new Map<string, { visitors: Set<string>; signups: number }>();
  for (const [visitorId, source] of visitorSource) {
    const s = sourceMap.get(source) || { visitors: new Set<string>(), signups: 0 };
    s.visitors.add(visitorId);
    if (signupVisitors.has(visitorId)) s.signups++;
    sourceMap.set(source, s);
  }

  // Engajamento por página
  const pageMap = new Map<string, { views: number; visitors: Set<string>; clicks: number; timeMs: number; scrollSamples: number[] }>();
  const scrollBest = new Map<string, number>();
  for (const ev of events) {
    const pg = pageMap.get(ev.path) || { views: 0, visitors: new Set<string>(), clicks: 0, timeMs: 0, scrollSamples: [] };
    if (ev.eventType === "PAGE_VIEW") {
      pg.views++;
      pg.visitors.add(ev.visitorId);
    } else if (ev.eventType === "CLICK") {
      pg.clicks++;
    } else if (ev.eventType === "ENGAGEMENT") {
      pg.timeMs += ev.durationMs || 0;
      const k = `${ev.visitorId}:${ev.sessionId}:${ev.path}`;
      scrollBest.set(k, Math.max(scrollBest.get(k) || 0, ev.scrollDepth || 0));
    }
    pageMap.set(ev.path, pg);
  }
  for (const [k, v] of scrollBest) {
    const path = k.split(":").slice(2).join(":");
    pageMap.get(path)?.scrollSamples.push(v);
  }

  // Mapa de calor dia × hora (horário de Brasília)
  const heatmap = WEEKDAYS.map(() => new Array(24).fill(0) as number[]);
  for (const ev of events) {
    if (ev.eventType !== "PAGE_VIEW") continue;
    const brt = new Date(ev.createdAt.getTime() - 3 * 60 * 60 * 1000);
    heatmap[brt.getUTCDay()][brt.getUTCHours()]++;
  }

  const sessionsAll = buildSessions(events, usersById, userByVisitor, 100000);
  const sessions = sessionsAll.slice(0, 60);
  const bounced = sessionsAll.filter((s) => s.pageViews <= 1 && s.clicks === 0).length;

  // Pessoas identificadas (logadas/cadastradas) que navegaram no período
  const identifiedMap = new Map<string, { user: (typeof sessions)[number]["user"]; sessions: number; pageViews: number; lastSeenAt: string; lastSeenBrt: string; place: string; source: string }>();
  for (const s of sessionsAll) {
    if (!s.user) continue;
    const cur = identifiedMap.get(s.user.id);
    if (!cur) {
      identifiedMap.set(s.user.id, {
        user: s.user,
        sessions: 1,
        pageViews: s.pageViews,
        lastSeenAt: s.lastSeenAt,
        lastSeenBrt: s.lastSeenBrt,
        place: s.place,
        source: s.source,
      });
    } else {
      cur.sessions++;
      cur.pageViews += s.pageViews;
    }
  }

  const withCity = events.filter((e) => e.eventType === "PAGE_VIEW" && e.city).length;
  const totalViews = events.filter((e) => e.eventType === "PAGE_VIEW").length;

  return NextResponse.json({
    range,
    generatedAtBrt: formatBrtDateTime(now),
    totals: {
      visitors: new Set(events.map((e) => e.visitorId)).size,
      sessions: sessionsAll.length,
      pageViews: totalViews,
      signups: events.filter((e) => e.eventType === "SIGNUP").length,
      logins: events.filter((e) => e.eventType === "LOGIN").length,
      avgSessionSec:
        sessionsAll.length > 0
          ? Math.round(sessionsAll.reduce((s, x) => s + x.durationSec, 0) / sessionsAll.length)
          : 0,
      pagesPerSession:
        sessionsAll.length > 0 ? Number((totalViews / sessionsAll.length).toFixed(2)) : 0,
      bounceRate:
        sessionsAll.length > 0 ? Number(((bounced / sessionsAll.length) * 100).toFixed(1)) : 0,
      cityCoveragePercent: totalViews > 0 ? Number(((withCity / totalViews) * 100).toFixed(1)) : 0,
    },
    cities: Array.from(cityMap.values())
      .sort((a, b) => b.visitors.size - a.visitors.size)
      .slice(0, 40)
      .map((c) => ({
        place: c.place,
        city: c.city,
        region: c.region,
        country: c.country,
        visitors: c.visitors.size,
        pageViews: c.pageViews,
        signups: c.signups,
      })),
    regions: Array.from(regionMap.values())
      .sort((a, b) => b.visitors.size - a.visitors.size)
      .slice(0, 20)
      .map((r) => ({ region: r.region, country: r.country, visitors: r.visitors.size })),
    sources: Array.from(sourceMap.entries())
      .map(([source, s]) => ({
        source,
        visitors: s.visitors.size,
        signups: s.signups,
        conversionPercent:
          s.visitors.size > 0 ? Number(((s.signups / s.visitors.size) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => b.visitors - a.visitors)
      .slice(0, 20),
    pageEngagement: Array.from(pageMap.entries())
      .filter(([, p]) => p.views > 0)
      .map(([path, p]) => ({
        path,
        views: p.views,
        visitors: p.visitors.size,
        clicks: p.clicks,
        avgTimeSec: p.views > 0 ? Math.round(p.timeMs / 1000 / p.views) : 0,
        avgScroll:
          p.scrollSamples.length > 0
            ? Math.round(p.scrollSamples.reduce((s, x) => s + x, 0) / p.scrollSamples.length)
            : null,
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 30),
    heatmap: { weekdays: WEEKDAYS, cells: heatmap },
    sessions,
    identifiedVisitors: Array.from(identifiedMap.values())
      .sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt))
      .slice(0, 60),
  });
}
