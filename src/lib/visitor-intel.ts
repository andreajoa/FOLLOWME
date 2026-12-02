import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { detectDeviceType, isLikelyBotUserAgent } from "@/lib/analytics";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

/** Cookie (não HttpOnly) com o id anônimo do visitante, gravado pelo AnalyticsTracker. */
export const VISITOR_COOKIE_NAME = "fm_vid";

/**
 * Colunas novas de AnalyticsEvent (cidade, região, usuário identificado, tempo e rolagem).
 * O deploy não roda `prisma db push`, então garantimos aqui de forma ADITIVA e idempotente:
 * só ADD COLUMN IF NOT EXISTS / CREATE INDEX IF NOT EXISTS — nunca remove nem altera nada.
 */
let ensurePromise: Promise<void> | null = null;
export function ensureAnalyticsColumns(): Promise<void> {
  if (!ensurePromise) {
    ensurePromise = (async () => {
      const statements = [
        `ALTER TABLE "AnalyticsEvent" ADD COLUMN IF NOT EXISTS "city" TEXT`,
        `ALTER TABLE "AnalyticsEvent" ADD COLUMN IF NOT EXISTS "region" TEXT`,
        `ALTER TABLE "AnalyticsEvent" ADD COLUMN IF NOT EXISTS "userId" TEXT`,
        `ALTER TABLE "AnalyticsEvent" ADD COLUMN IF NOT EXISTS "durationMs" INTEGER`,
        `ALTER TABLE "AnalyticsEvent" ADD COLUMN IF NOT EXISTS "scrollDepth" INTEGER`,
        `CREATE INDEX IF NOT EXISTS "AnalyticsEvent_userId_createdAt_idx" ON "AnalyticsEvent" ("userId", "createdAt")`,
        `CREATE INDEX IF NOT EXISTS "AnalyticsEvent_createdAt_idx" ON "AnalyticsEvent" ("createdAt")`,
      ];
      for (const sql of statements) {
        await prisma.$executeRawUnsafe(sql);
      }
    })().catch((err) => {
      ensurePromise = null; // tenta de novo na próxima chamada
      throw err;
    });
  }
  return ensurePromise;
}

export function getClientIp(req: NextRequest): string | null {
  const direct =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("true-client-ip") ||
    req.headers.get("x-real-ip");
  if (direct?.trim()) return direct.trim();
  const fwd = req.headers.get("x-forwarded-for");
  const first = fwd?.split(",")[0]?.trim();
  return first || null;
}

function isPrivateIp(ip: string): boolean {
  return (
    ip === "::1" ||
    ip.startsWith("127.") ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
    ip.startsWith("fc") ||
    ip.startsWith("fd") ||
    ip === "local"
  );
}

function decodeHeader(value: string | null): string | null {
  if (!value || !value.trim()) return null;
  try {
    return decodeURIComponent(value.trim()).slice(0, 80);
  } catch {
    return value.trim().slice(0, 80);
  }
}

export interface VisitorGeo {
  country: string | null;
  region: string | null;
  city: string | null;
}

const geoCache = new Map<string, { geo: VisitorGeo; at: number }>();
const GEO_TTL_MS = 12 * 60 * 60 * 1000;

/**
 * Cidade/estado/país do visitante.
 * 1) Cabeçalhos de geolocalização da Cloudflare (cf-ipcity, cf-region, cf-ipcountry).
 * 2) Sem eles, consulta GeoJS pelo IP (sem chave), com cache em memória por 12 h.
 *    O IP é usado só para essa consulta e não é gravado no banco.
 */
export async function resolveVisitorGeo(req: NextRequest): Promise<VisitorGeo> {
  const headerGeo: VisitorGeo = {
    country:
      req.headers.get("cf-ipcountry")?.trim().toUpperCase().slice(0, 8) ||
      req.headers.get("x-vercel-ip-country")?.trim().toUpperCase().slice(0, 8) ||
      null,
    region:
      decodeHeader(req.headers.get("cf-region")) ||
      decodeHeader(req.headers.get("cf-region-code")) ||
      decodeHeader(req.headers.get("x-vercel-ip-country-region")),
    city:
      decodeHeader(req.headers.get("cf-ipcity")) ||
      decodeHeader(req.headers.get("x-vercel-ip-city")),
  };
  if (headerGeo.country === "XX" || headerGeo.country === "T1") headerGeo.country = null;
  if (headerGeo.city) return headerGeo;

  const ip = getClientIp(req);
  if (!ip || isPrivateIp(ip)) return headerGeo;

  const cached = geoCache.get(ip);
  if (cached && Date.now() - cached.at < GEO_TTL_MS) {
    return { ...cached.geo, country: headerGeo.country || cached.geo.country };
  }

  try {
    const res = await fetch(`https://get.geojs.io/v1/ip/geo/${encodeURIComponent(ip)}.json`, {
      signal: AbortSignal.timeout(1500),
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const j = (await res.json()) as {
        country_code?: string;
        region?: string;
        city?: string;
      };
      const geo: VisitorGeo = {
        country: (j.country_code || headerGeo.country || "").toUpperCase().slice(0, 8) || null,
        region: j.region?.trim().slice(0, 80) || headerGeo.region,
        city: j.city?.trim().slice(0, 80) || null,
      };
      if (geoCache.size > 5000) geoCache.clear();
      geoCache.set(ip, { geo, at: Date.now() });
      return geo;
    }
  } catch {
    // sem geolocalização: segue só com o país do cabeçalho
  }
  return headerGeo;
}

/** Id do usuário logado a partir do cookie de sessão (sem consulta ao banco). */
export function getSessionUserId(req: NextRequest): string | null {
  const token =
    req.cookies.get(SESSION_COOKIE_NAME)?.value || req.cookies.get("velosmm_session")?.value;
  if (!token) return null;
  return verifySessionToken(token)?.uid ?? null;
}

/**
 * Registra um evento de identidade (SIGNUP / LOGIN) ligando o visitante anônimo
 * ao usuário — é o que permite saber de onde veio e de qual cidade é cada inscrito.
 */
export async function recordIdentityEvent(
  req: NextRequest,
  userId: string,
  eventType: "SIGNUP" | "LOGIN"
): Promise<void> {
  try {
    await ensureAnalyticsColumns();
    const ua = req.headers.get("user-agent") || "";
    const geo = await resolveVisitorGeo(req);
    const visitorId = req.cookies.get(VISITOR_COOKIE_NAME)?.value?.slice(0, 80) || `user-${userId}`;
    await prisma.analyticsEvent.create({
      data: {
        eventType,
        visitorId,
        path: eventType === "SIGNUP" ? "/cadastro" : "/login",
        targetLabel: eventType === "SIGNUP" ? "Conta criada" : "Login",
        deviceType: detectDeviceType(ua),
        country: geo.country,
        region: geo.region,
        city: geo.city,
        userId,
        isBot: isLikelyBotUserAgent(ua),
      },
      select: { id: true },
    });
  } catch (err) {
    console.error("recordIdentityEvent failed:", err);
  }
}
