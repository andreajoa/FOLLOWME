import crypto from "crypto";

export interface ProviderConfig {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  mode: string;
}

export interface RemoteSmmService {
  service: string;
  name: string;
  type: string;
  category: string;
  rate: number;
  min: number;
  max: number;
  refill: boolean;
  cancel: boolean;
  dripfeed: boolean;
  description?: string;
  /** Tempo médio real de conclusão (minutos por 1.000) publicado pelo painel do fornecedor. */
  averageMinutesPer1000?: number;
  /** Fornecedor anuncia início imediato (⚡) mas não publica o tempo médio. */
  fastStart?: boolean;
}

/**
 * Painéis que publicam em /services o "Tempo médio" calculado pelos últimos pedidos
 * (a API deles não traz descrição nem prazo). Usado para provar a entrega em até 24 h.
 */
const PUBLIC_AVERAGE_TIME_HOSTS = new Set(["fontesmm.com", "www.fontesmm.com"]);
const AVERAGE_TTL_MS = 10 * 60 * 1000;
const averageCache = new Map<string, { expires: number; map: Map<string, number> }>();

export function parseAverageMinutes(text: string): number | undefined {
  const t = text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  let total = 0;
  let found = false;
  for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(dias?|days?|horas?|hours?|hrs?|minutos?|minutes?|mins?)\b/g)) {
    const n = Number(m[1].replace(",", "."));
    const unit = m[2];
    total += /^d/.test(unit) ? n * 1440 : /^h/.test(unit) ? n * 60 : n;
    found = true;
  }
  return found && Number.isFinite(total) ? total : undefined;
}

/** Lê a tabela pública de serviços (tema Perfect Panel): id → tempo médio em minutos. */
export function parsePublicAverageTimes(html: string): Map<string, number> {
  const map = new Map<string, number>();
  for (const row of html.split(/<tr\b/i).slice(1)) {
    const id = /data-filter-table-service-id="(\d+)"/.exec(row)?.[1];
    if (!id) continue;
    for (const cell of row.matchAll(/<td[^>]*class="nowrap"[^>]*>([\s\S]*?)<\/td>/gi)) {
      const minutes = parseAverageMinutes(cell[1].replace(/<[^>]+>/g, " "));
      if (minutes !== undefined) {
        map.set(id, minutes);
        break;
      }
    }
  }
  return map;
}

function isPublicAverageHost(apiUrl: string) {
  try {
    return PUBLIC_AVERAGE_TIME_HOSTS.has(new URL(apiUrl).hostname);
  } catch {
    return false;
  }
}

async function fetchPublicAverageTimes(apiUrl: string): Promise<Map<string, number> | null> {
  let origin: string;
  try {
    const url = new URL(apiUrl);
    if (url.protocol !== "https:" || !PUBLIC_AVERAGE_TIME_HOSTS.has(url.hostname)) return null;
    origin = url.origin;
  } catch {
    return null;
  }
  const cached = averageCache.get(origin);
  if (cached && cached.expires > Date.now()) return cached.map;
  try {
    const res = await fetch(`${origin}/services`, {
      headers: { Accept: "text/html", "User-Agent": "Mozilla/5.0 (compatible; FollowMeRouter/1.0)" },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return cached?.map ?? null;
    const map = parsePublicAverageTimes(await res.text());
    averageCache.set(origin, { expires: Date.now() + AVERAGE_TTL_MS, map });
    return map;
  } catch {
    return cached?.map ?? null;
  }
}

function assertSafePublicUrl(rawUrl: string): URL {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("URL de provedor deve usar HTTP ou HTTPS.");
  }
  const host = parsed.hostname.toLowerCase();
  const blocked = [
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
    "::1",
    "169.254.169.254",
  ];
  if (
    blocked.includes(host) ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    throw new Error("Endereços de rede privada/local não são permitidos em modo LIVE.");
  }
  return parsed;
}

async function postSmmApi<T>(
  provider: ProviderConfig,
  params: Record<string, string | number | undefined>
): Promise<T> {
  const url = assertSafePublicUrl(provider.apiUrl);
  const body = new URLSearchParams();
  body.set("key", provider.apiKey);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) {
      body.set(k, String(v));
    }
  }

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: body.toString(),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Provedor ${provider.name} respondeu HTTP ${res.status}.`);
  }

  const data = (await res.json()) as T & { error?: string };
  if (data && typeof data === "object" && "error" in data && data.error) {
    throw new Error(`Erro do provedor ${provider.name}: ${data.error}`);
  }
  return data;
}

export async function fetchProviderBalance(
  provider: ProviderConfig
): Promise<{ balance: number; currency: string }> {
  if (provider.mode === "SIMULATED") {
    return { balance: 18420.5, currency: "BRL" };
  }

  const data = await postSmmApi<{ balance: string | number; currency?: string }>(
    provider,
    { action: "balance" }
  );
  return {
    balance: Number.parseFloat(String(data.balance ?? "0")) || 0,
    currency: String(data.currency ?? "USD"),
  };
}

export async function fetchProviderServices(
  provider: ProviderConfig
): Promise<RemoteSmmService[]> {
  if (provider.mode === "SIMULATED") {
    return [
      {
        service: "9101",
        name: "Instagram Seguidores BR VIP | Perfil Verificado + Stories | 60D",
        type: "Default",
        category: "Instagram — Seguidores Brasileiros & Reais",
        rate: 22.0,
        min: 50,
        max: 40000,
        refill: true,
        cancel: true,
        dripfeed: true,
      },
      {
        service: "9102",
        name: "TikTok Salvamentos + Compartilhamentos FYP | Entrega Instantânea",
        type: "Default",
        category: "TikTok — Seguidores, Views & Curtidas",
        rate: 4.5,
        min: 100,
        max: 250000,
        refill: false,
        cancel: true,
        dripfeed: true,
      },
      {
        service: "9103",
        name: "YouTube Shorts Visualizações Brasileiras | Alta Retenção",
        type: "Default",
        category: "YouTube — Inscritos, Views & Horas de Exibição",
        rate: 7.2,
        min: 100,
        max: 500000,
        refill: true,
        cancel: true,
        dripfeed: true,
      },
    ];
  }

  const rawList = await postSmmApi<Array<Record<string, unknown>>>(provider, {
    action: "services",
  });

  if (!Array.isArray(rawList)) {
    throw new Error("Resposta inválida de serviços do provedor.");
  }

  const averages = await fetchPublicAverageTimes(provider.apiUrl);
  // FonteSMM: a API devolve refill=false em tudo, mas o nome declara a reposição ("♻️R30").
  const nameDeclaresRefill = isPublicAverageHost(provider.apiUrl);
  return rawList.map((item) => ({
    service: String(item.service ?? ""),
    name: String(item.name ?? "Serviço sem nome"),
    type: String(item.type ?? "Default"),
    category: String(item.category ?? "Importados"),
    rate: Number(item.rate ?? NaN),
    min: Number(item.min ?? NaN),
    max: Number(item.max ?? NaN),
    refill: item.refill === true || item.refill === "true" || item.refill === 1 || item.refill === "1" ||
      (nameDeclaresRefill && /♻️?\s*R\s*\d+|\brefill\b|reposi[cç][aã]o/i.test(String(item.name ?? "")) &&
        !/sem reposi|no refill/i.test(String(item.name ?? ""))),
    cancel: item.cancel === true || item.cancel === "true" || item.cancel === 1 || item.cancel === "1",
    dripfeed: item.dripfeed === true || item.dripfeed === "true" || item.dripfeed === 1 || item.dripfeed === "1",
    description: typeof item.description === "string" ? item.description : undefined,
    averageMinutesPer1000: averages?.get(String(item.service ?? "")),
    fastStart: nameDeclaresRefill && /⚡/.test(String(item.name ?? "")),
  })).filter((item) => item.service && Number.isFinite(item.rate) && item.rate > 0 &&
    Number.isInteger(item.min) && Number.isInteger(item.max) && item.min > 0 && item.max >= item.min);
}

export async function submitProviderOrder(
  provider: ProviderConfig,
  payload: {
    providerServiceId: string;
    link?: string;
    quantity?: number;
    runs?: number;
    interval?: number;
    comments?: string;
    username?: string;
    answerNumber?: string;
    min?: number;
    max?: number;
    posts?: number;
    oldPosts?: number;
    delay?: number;
    expiry?: string;
  }
): Promise<{ providerOrderId: string }> {
  if (provider.mode === "SIMULATED") {
    const suffix = crypto.randomInt(100000, 999999);
    return { providerOrderId: `SIM-${suffix}` };
  }

  const data = await postSmmApi<{ order: string | number }>(provider, {
    action: "add",
    service: payload.providerServiceId,
    link: payload.link,
    quantity: payload.quantity,
    runs: payload.runs,
    interval: payload.interval,
    comments: payload.comments,
    username: payload.username,
    answer_number: payload.answerNumber,
    min: payload.min,
    max: payload.max,
    posts: payload.posts,
    old_posts: payload.oldPosts,
    delay: payload.delay,
    expiry: payload.expiry,
  });

  if (!data.order) {
    throw new Error("Provedor não retornou ID do pedido.");
  }

  return { providerOrderId: String(data.order) };
}

export async function fetchProviderOrderStatus(
  provider: ProviderConfig,
  providerOrderId: string
): Promise<{
  status: string;
  startCount: number;
  remains: number;
}> {
  if (provider.mode === "SIMULATED") {
    return {
      status: "COMPLETED",
      startCount: 1200,
      remains: 0,
    };
  }

  const data = await postSmmApi<{
    status?: string;
    start_count?: string | number;
    remains?: string | number;
  }>(provider, {
    action: "status",
    order: providerOrderId,
  });

  const normalized = normalizeExternalStatus(String(data.status ?? "Pending"));
  return {
    status: normalized,
    startCount: Number.parseInt(String(data.start_count ?? "0"), 10) || 0,
    remains: Number.parseInt(String(data.remains ?? "0"), 10) || 0,
  };
}

export async function requestProviderRefill(
  provider: ProviderConfig,
  providerOrderId: string
): Promise<{ refillId: string }> {
  if (provider.mode === "SIMULATED") {
    return { refillId: `SIM-REF-${crypto.randomInt(10000, 99999)}` };
  }
  const data = await postSmmApi<{ refill?: string | number }>(provider, {
    action: "refill",
    order: providerOrderId,
  });
  return { refillId: String(data.refill ?? "OK") };
}

export async function cancelProviderOrder(
  provider: ProviderConfig,
  providerOrderId: string
): Promise<boolean> {
  if (provider.mode === "SIMULATED") {
    return true;
  }
  await postSmmApi<unknown>(provider, {
    action: "cancel",
    orders: providerOrderId,
  });
  return true;
}

export function normalizeExternalStatus(rawStatus: string): string {
  const s = rawStatus.trim().toLowerCase();
  if (s === "completed") return "COMPLETED";
  if (s === "in progress" || s === "in_progress") return "IN_PROGRESS";
  if (s === "processing") return "PROCESSING";
  if (s === "partial") return "PARTIAL";
  if (s === "canceled" || s === "cancelled" || s === "refunded") return "CANCELED";
  return "PENDING";
}

export function toExternalSmmStatus(internalStatus: string): string {
  switch (internalStatus) {
    case "COMPLETED":
      return "Completed";
    case "IN_PROGRESS":
      return "In progress";
    case "PROCESSING":
      return "Processing";
    case "PARTIAL":
      return "Partial";
    case "CANCELED":
      return "Canceled";
    default:
      return "Pending";
  }
}
