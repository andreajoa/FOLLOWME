import { prisma } from "@/lib/prisma";
import { formatBrtDateTime } from "@/lib/owner-alerts";

/** Rótulo legível da origem do visitante (UTM > site de referência > direto). */
export function describeSource(
  utmSource: string | null | undefined,
  referrer: string | null | undefined,
  utmCampaign?: string | null
): string {
  if (utmSource && utmSource.trim()) {
    const camp = utmCampaign?.trim() ? ` · ${utmCampaign.trim()}` : "";
    return `${utmSource.trim().toLowerCase()}${camp}`;
  }
  const ref = (referrer || "").trim().toLowerCase();
  if (!ref) return "Acesso direto";
  if (ref.includes("followm.click") || ref.includes("followme.nexaclouds.online")) {
    return "Navegação interna";
  }
  if (/(^|\.)google\./.test(ref)) return "Google";
  if (ref.includes("instagram")) return "Instagram";
  if (ref.includes("facebook") || ref === "fb.com" || ref.includes("l.facebook")) return "Facebook";
  if (ref.includes("tiktok")) return "TikTok";
  if (ref.includes("youtube") || ref === "youtu.be") return "YouTube";
  if (ref.includes("whatsapp") || ref === "wa.me") return "WhatsApp";
  if (ref.includes("bing.")) return "Bing";
  if (ref.includes("chatgpt") || ref.includes("openai")) return "ChatGPT";
  if (ref.includes("perplexity")) return "Perplexity";
  if (ref === "t.co" || ref.includes("twitter") || ref === "x.com") return "X / Twitter";
  return ref;
}

export function describePlace(
  city: string | null | undefined,
  region: string | null | undefined,
  country: string | null | undefined
): string {
  const parts = [city, region].filter((p) => p && p.trim()) as string[];
  const c = country && country !== "XX" ? country : "";
  if (parts.length === 0) return c || "Local não identificado";
  return c ? `${parts.join(" · ")} (${c})` : parts.join(" · ");
}

export type IntelEvent = {
  eventType: string;
  visitorId: string;
  sessionId: string | null;
  path: string;
  targetLabel: string | null;
  targetArea: string | null;
  referrer: string | null;
  utmSource: string | null;
  utmCampaign: string | null;
  deviceType: string;
  country: string | null;
  region: string | null;
  city: string | null;
  userId: string | null;
  durationMs: number | null;
  scrollDepth: number | null;
  createdAt: Date;
};

export const INTEL_EVENT_SELECT = {
  eventType: true,
  visitorId: true,
  sessionId: true,
  path: true,
  targetLabel: true,
  targetArea: true,
  referrer: true,
  utmSource: true,
  utmCampaign: true,
  deviceType: true,
  country: true,
  region: true,
  city: true,
  userId: true,
  durationMs: true,
  scrollDepth: true,
  createdAt: true,
} as const;

export interface IdentifiedUser {
  id: string;
  name: string;
  email: string;
  username: string;
}

/** Usuários (nome + e-mail) por trás dos ids vistos nos eventos e dos visitantes que já se identificaram. */
export async function loadIdentities(events: IntelEvent[]): Promise<{
  usersById: Map<string, IdentifiedUser>;
  userByVisitor: Map<string, string>;
}> {
  const visitorIds = Array.from(new Set(events.map((e) => e.visitorId)));
  const directUserIds = new Set(events.map((e) => e.userId).filter(Boolean) as string[]);

  const links =
    visitorIds.length > 0
      ? await prisma.analyticsEvent.findMany({
          where: { visitorId: { in: visitorIds.slice(0, 5000) }, userId: { not: null } },
          select: { visitorId: true, userId: true, createdAt: true },
          orderBy: { createdAt: "desc" },
          take: 20000,
        })
      : [];
  const userByVisitor = new Map<string, string>();
  for (const l of links) {
    if (l.userId && !userByVisitor.has(l.visitorId)) userByVisitor.set(l.visitorId, l.userId);
    if (l.userId) directUserIds.add(l.userId);
  }

  const users =
    directUserIds.size > 0
      ? await prisma.user.findMany({
          where: { id: { in: Array.from(directUserIds) } },
          select: { id: true, name: true, email: true, username: true, role: true },
        })
      : [];
  const usersById = new Map<string, IdentifiedUser>();
  for (const u of users) {
    if (u.role === "ADMIN") continue;
    usersById.set(u.id, { id: u.id, name: u.name, email: u.email, username: u.username });
  }
  return { usersById, userByVisitor };
}

export function describeEvent(ev: IntelEvent): string {
  switch (ev.eventType) {
    case "PAGE_VIEW":
      return `Abriu ${ev.path}`;
    case "CLICK":
      return `Clicou em “${ev.targetLabel || "elemento"}” (${ev.path})`;
    case "ENGAGEMENT": {
      const s = Math.round((ev.durationMs || 0) / 1000);
      return `Ficou ${s}s em ${ev.path} · rolou ${ev.scrollDepth ?? 0}%`;
    }
    case "SIGNUP":
      return "Criou uma conta";
    case "LOGIN":
      return "Entrou na conta";
    default:
      return ev.eventType;
  }
}

export interface VisitorSession {
  key: string;
  visitorId: string;
  user: IdentifiedUser | null;
  startedAtBrt: string;
  lastSeenBrt: string;
  lastSeenAt: string;
  durationSec: number;
  source: string;
  landingPath: string;
  place: string;
  city: string | null;
  device: string;
  pageViews: number;
  clicks: number;
  maxScroll: number;
  signedUp: boolean;
  loggedIn: boolean;
  steps: Array<{ type: string; label: string; atBrt: string }>;
}

/** Agrupa eventos em sessões de navegação (jornada de cada visitante). */
export function buildSessions(
  events: IntelEvent[],
  usersById: Map<string, IdentifiedUser>,
  userByVisitor: Map<string, string>,
  limit = 60
): VisitorSession[] {
  const bySession = new Map<string, IntelEvent[]>();
  for (const ev of events) {
    const key = ev.sessionId ? `${ev.visitorId}:${ev.sessionId}` : `${ev.visitorId}:${ev.createdAt.toISOString().slice(0, 13)}`;
    const list = bySession.get(key);
    if (list) list.push(ev);
    else bySession.set(key, [ev]);
  }

  const sessions: VisitorSession[] = [];
  for (const [key, list] of bySession) {
    list.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    const first = list[0];
    const last = list[list.length - 1];
    const firstView = list.find((e) => e.eventType === "PAGE_VIEW") || first;
    const withPlace = list.find((e) => e.city) || list.find((e) => e.country) || first;
    const userId =
      list.find((e) => e.userId)?.userId || userByVisitor.get(first.visitorId) || null;
    const engagedMs = list
      .filter((e) => e.eventType === "ENGAGEMENT")
      .reduce((sum, e) => sum + (e.durationMs || 0), 0);
    const spanMs = last.createdAt.getTime() - first.createdAt.getTime();
    sessions.push({
      key,
      visitorId: first.visitorId,
      user: userId ? usersById.get(userId) ?? null : null,
      startedAtBrt: formatBrtDateTime(first.createdAt),
      lastSeenBrt: formatBrtDateTime(last.createdAt),
      lastSeenAt: last.createdAt.toISOString(),
      durationSec: Math.round(Math.max(engagedMs, spanMs) / 1000),
      source: describeSource(firstView.utmSource, firstView.referrer, firstView.utmCampaign),
      landingPath: firstView.path,
      place: describePlace(withPlace.city, withPlace.region, withPlace.country),
      city: withPlace.city,
      device: first.deviceType,
      pageViews: list.filter((e) => e.eventType === "PAGE_VIEW").length,
      clicks: list.filter((e) => e.eventType === "CLICK").length,
      maxScroll: list.reduce((m, e) => Math.max(m, e.scrollDepth ?? 0), 0),
      signedUp: list.some((e) => e.eventType === "SIGNUP"),
      loggedIn: list.some((e) => e.eventType === "LOGIN"),
      steps: list
        .filter((e) => e.eventType !== "ENGAGEMENT")
        .slice(0, 40)
        .map((e) => ({
          type: e.eventType,
          label:
            e.eventType === "PAGE_VIEW"
              ? e.path
              : e.eventType === "CLICK"
                ? `${e.targetLabel || "clique"}`
                : describeEvent(e),
          atBrt: formatBrtDateTime(e.createdAt),
        })),
    });
  }
  sessions.sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));
  return sessions.slice(0, limit);
}
