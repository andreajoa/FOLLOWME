import { networkOf } from "./service-matching";
import type { DispatchCandidate } from "./failover";
import { fetchProviderServices, type ProviderConfig, type RemoteSmmService } from "./smm-provider";

const MAX_DELIVERY_MINUTES = 24 * 60;
const CATALOG_TTL_MS = 2 * 60 * 1000;
const catalogCache = new Map<string, { expires: number; list: RemoteSmmService[] }>();

type PeakerrProvider = ProviderConfig & { isActive: boolean; currencyRate: number; priority?: number };
type Product = {
  name: string;
  metricType: string;
  type: string;
  refill: boolean;
  refillDays: number;
  cancel: boolean;
  category: { name: string; network: string };
};
type Delivery = { quantity: number; link: string; runs?: number; interval?: number };

export type PricedRoute = DispatchCandidate & {
  providerRateBrl: number;
  providerRate: number;
  estimatedMinutes: number;
};

export function usesPeakerrPricing(product: Pick<Product, "type" | "metricType" | "name">) {
  return product.type === "DEFAULT" &&
    ["followers", "likes", "views"].includes(product.metricType) &&
    !/\b(?:watch ?time|watch hours?|horas? de exibicao)\b/.test(normalize(product.name));
}

export function isLivePeakerr(provider: PeakerrProvider) {
  if (!provider.isActive || provider.mode !== "LIVE") return false;
  try {
    const url = new URL(provider.apiUrl);
    return url.protocol === "https:" && ["peakerr.com", "www.peakerr.com"].includes(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Fornecedores reais com catálogo varrido na rota automática (o mais barato compatível).
 * A ordem de chamada segue a prioridade do fornecedor (menor primeiro): FonteSMM = 1º.
 */
const AUTO_ROUTE_HOSTS = new Set(["peakerr.com", "www.peakerr.com", "fontesmm.com", "www.fontesmm.com"]);

export function isLiveAutoRouteProvider(provider: PeakerrProvider) {
  if (!provider.isActive || provider.mode !== "LIVE") return false;
  try {
    const url = new URL(provider.apiUrl);
    return url.protocol === "https:" && AUTO_ROUTE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

const countryAliases: Record<string, string> = {
  brazilian: "BR", brasileiro: "BR", brasileira: "BR", brasileiros: "BR", brasileiras: "BR",
  american: "US", americans: "US", usa: "US", "estados unidos": "US", "united states": "US",
  british: "GB", uk: "GB", england: "GB", "united kingdom": "GB", "reino unido": "GB",
  portuguese: "PT", portugueses: "PT", french: "FR", german: "DE", spanish: "ES",
  canadian: "CA", australian: "AU", italian: "IT", indian: "IN", indonesian: "ID",
  pakistani: "PK", bangladeshi: "BD", mexican: "MX", argentinian: "AR", turkish: "TR",
  russian: "RU", japanese: "JP", korean: "KR", thai: "TH", vietnamese: "VN",
};
const regionCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const regionSet = new Set(regionCodes);
const longCountryNames = new Map(Object.entries(countryAliases));
for (const locale of ["en", "pt", "es"]) {
  const names = new Intl.DisplayNames([locale], { type: "region" });
  for (const code of regionCodes) {
    const label = names.of(code);
    if (label && label.length > 3) longCountryNames.set(normalize(label), code);
  }
}
const countryPattern = new RegExp(
  `\\b(${[...longCountryNames.keys()].sort((a, b) => b.length - a.length)
    .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "g"
);

function countriesOf(text: string) {
  const codes = new Set<string>();
  const normalized = normalize(text);
  for (const match of normalized.matchAll(countryPattern)) {
    const before = normalized.slice(Math.max(0, match.index - 12), match.index);
    if (!/\b(?:no|non[- ]|except|exclude|sem)\s*$/.test(before)) codes.add(longCountryNames.get(match[0])!);
  }
  for (const m of text.matchAll(/\[\s*([A-Z]{2})\s*\]|\(\s*([A-Z]{2})\s*\)|(?<![\w-])(BR|US|UK|GB)(?![\w-])/g)) {
    const code = m[1] || m[2] || m[3];
    if (code === "UK") codes.add("GB");
    else if (regionSet.has(code) && code !== "NR") codes.add(code);
  }
  for (const m of text.matchAll(/[\u{1F1E6}-\u{1F1FF}]{2}/gu)) {
    const code = Array.from(m[0], (char) => String.fromCharCode(char.codePointAt(0)! - 0x1f1e6 + 65)).join("");
    if (regionSet.has(code)) codes.add(code);
  }
  return codes;
}

const globalLabel = /\b(?:worldwide|global|mundia(?:l|is)|internaciona(?:l|is))\b/;
const metrics = {
  followers: /\b(?:followers?|seguidores?|subscribers?|inscritos?|members?|membros?)\b/,
  likes: /\b(?:likes?|curtidas?|reactions?|reacoes)\b/,
  views: /\b(?:views?|plays?|visualizacoes?|reproducoes?)\b/,
};
const exclusions = /\b(?:dislikes?|comments?|comentarios?|saves?|salvamentos?|shares?|compartilhamentos?|impressions?|impressoes|watch ?time|watch hours?|reach|alcance|polls?|mentions?|profile visits?)\b/;
const scopes: Record<string, RegExp> = {
  stories: /\b(?:story|stories|historias)\b/,
  reels: /\breels?\b/,
  shorts: /\bshorts?\b/,
  live: /\b(?:live|livestream|ao vivo)\b/,
  page: /\b(?:page|pagina)\b/,
  channel: /\b(?:channel|canal)\b/,
  group: /\b(?:group|grupo)\b/,
  female: /\b(?:female|femininos?|femininas?|mulher(?:es)?)\b/,
  male: /\b(?:male|masculinos?|masculinas?|homem|homens)\b/,
};
const durationUnit = "(?:minutes?|minutos?|mins?|m(?!onth)|hours?|horas?|hrs?|h|days?|dias?|d)";
const duration = `(\\d+(?:[.,]\\d+)?)(?:\\s*(${durationUnit}))?(?:\\s*(?:-|–|—|to|a)\\s*(\\d+(?:[.,]\\d+)?))?\\s*(${durationUnit})\\b`;
const minutesPer = (unit: string) => /^(?:d|day|dia)/.test(unit) ? 1440 : /^(?:h|hour|hora)/.test(unit) ? 60 : 1;
const decimal = (raw: string) => Number(raw.replace(",", "."));

function labelledDuration(text: string, label: string) {
  const match = new RegExp(`\\b(?:${label})\\s*[:=~]?\\s*(?:within\\s+|up to\\s+|ate\\s+|in\\s+)?${duration}`, "i").exec(text);
  if (!match) return undefined;
  const [, first, firstUnit, last, lastUnit] = match;
  const tail = text.slice(match.index + match[0].length);
  if (/^\s*\+/.test(tail)) return Infinity;
  let minutes = Math.max(decimal(first) * minutesPer(firstUnit || lastUnit), decimal(last || first) * minutesPer(lastUnit));
  const parts = new RegExp(`^\\s+(\\d+(?:[.,]\\d+)?)\\s*(${durationUnit})\\b`);
  let rest = tail;
  let previousUnit = minutesPer(lastUnit);
  for (let part = parts.exec(rest); part && minutesPer(part[2]) < previousUnit; part = parts.exec(rest)) {
    previousUnit = minutesPer(part[2]);
    minutes += decimal(part[1]) * previousUnit;
    rest = rest.slice(part[0].length);
  }
  return minutes;
}

function unitCount(n: string, suffix = "") {
  const trimmed = n.trim();
  if (!suffix && /^[0-9]{1,3}(?:[, .][0-9]{3})+$/.test(trimmed)) return Number(trimmed.replace(/[, .]/g, ""));
  return decimal(trimmed) * (suffix === "k" ? 1000 : suffix === "m" ? 1000000 : 1);
}

/** Uses completion time, or estimates completion from the advertised start and throughput. */
export function estimateDeliveryMinutes(remote: RemoteSmmService, request: Delivery) {
  const text = normalize(`${remote.name} | ${remote.description || ""}`);
  const completion = labelledDuration(text, "estimated delivery(?: time)?|delivery time|delivery|completion(?: time)?|prazo de entrega|entrega");
  const instantDelivery = /\b(?:instant delivery|entrega imediata)\b/.test(text);
  const start = labelledDuration(text, "start(?: time)?|inicio(?: da entrega)?")
    ?? labelledDuration(text.replace(/\b(\d+(?:\s*[-–]\s*\d+)?)\s+(minutes?|mins?|hours?|hrs?)\s+start\b/g, "start: $1 $2"), "start")
    ?? labelledDuration(text.replace(/\b(\d+(?:\s*[-–]\s*\d+)?)\s*\/\s*(h|m)\]/g, "start: $1 $2]"), "start")
    ?? (/\b(?:instant start|start(?: time)?\s*[:=]?\s*instant|inicio\s*[:=]?\s*imediat[oa])\b|(?:\[|\|)\s*instant(?: fast)?[! ]*(?:\]|\|)/.test(text) ? 0 : undefined);
  const speedPattern = /([0-9][0-9., ]*?)\s*([km])?(?:\s*(?:-|–|—|to|a)\s*([0-9][0-9., ]*?)\s*([km])?)?\s*\+?\s*(?:\/|per\s+|por\s+)\s*(day|dia|hour|hora|hr|h|d)\b/g;
  const speed = [...text.matchAll(speedPattern)].find((match) => {
    const before = text.slice(Math.max(0, match.index - 22), match.index);
    return !/\b(?:up to|ate)\s*(?:(?:speed|velocidade)\s*[:=~]?\s*)?$/.test(before)
      && Boolean(match[2] || match[4] || /(?:speed|delivery rate|velocidade)\s*[:=~]?\s*$/.test(before));
  });
  let batchMinutes = completion ?? (instantDelivery ? 0 : undefined);
  // Tempo médio real publicado pelo fornecedor (por 1.000): vale o mais lento entre anúncio e média.
  if (remote.averageMinutesPer1000 !== undefined && Number.isFinite(remote.averageMinutesPer1000)) {
    const observed = remote.averageMinutesPer1000 * Math.max(1, request.quantity / 1000);
    batchMinutes = Math.max(batchMinutes ?? 0, observed);
  }
  if (start !== undefined && speed) {
    const [, a, aSuffix, b, bSuffix, period] = speed;
    const units = Math.min(unitCount(a, aSuffix || bSuffix), b ? unitCount(b, bSuffix || aSuffix) : Infinity);
    if (units > 0) {
      const estimate = start + request.quantity * minutesPer(period) / units;
      batchMinutes = Math.max(batchMinutes ?? 0, estimate);
    }
  }
  if (batchMinutes === undefined) return undefined;
  const runs = request.runs || 1;
  return runs * batchMinutes + (runs - 1) * (request.interval || 0);
}

/**
 * Duração da live (espectadores por X minutos). Ignora o prazo de início ("Início de 0-5 Min",
 * "Start: 0-10 min"), que não é a duração. Devolve minutos ou undefined.
 */
export function liveDurationMinutes(text: string) {
  const t = normalize(text)
    .replace(/\b(?:inicio|start(?: time)?|começa|comeca)\b\s*(?:de|:|=|em)?\s*\d+(?:\s*[-–]\s*\d+)?\s*(?:min(?:utos?|utes?)?|m|h(?:oras?|ours?|rs?)?)\b/g, " ");
  const m = /(\d+(?:[.,]\d+)?)\s*(min(?:utos?|utes?|s)?|h(?:oras?|ours?|rs?)?)\b/.exec(t);
  if (!m) return undefined;
  return Number(m[1].replace(",", ".")) * (/^h/.test(m[2]) ? 60 : 1);
}

function targetsFor(product: Product, link: string) {
  const desired = new Set(Object.keys(scopes).filter((key) => scopes[key].test(normalize(product.name))));
  try {
    const path = new URL(link).pathname.toLowerCase();
    if (product.category.network === "instagram" && /^\/reels?\//.test(path) && product.metricType === "views") desired.add("reels");
    if (product.category.network === "instagram" && /^\/stories\//.test(path)) desired.add("stories");
    if (product.category.network === "youtube" && /^\/shorts\//.test(path)) desired.add("shorts");
  } catch {
    // Some products accept a username rather than a URL.
  }
  return desired;
}

export function cheapestCompatibleService(product: Product, request: Delivery, catalog: RemoteSmmService[]) {
  if (!Number.isSafeInteger(request.quantity) || request.quantity <= 0) return undefined;
  const productName = normalize(product.name);
  const localCountry = countriesOf(product.name);
  const wanted = localCountry.size || globalLabel.test(productName) ? localCountry : countriesOf(product.category.name);
  const targets = targetsFor(product, request.link);
  // Live: a duração vendida (ex.: 30 minutos) tem que ser exatamente a do serviço do fornecedor.
  const liveMinutes = scopes.live.test(productName) ? liveDurationMinutes(product.name) : undefined;
  const wantsRealProfiles = /\b(?:reais|perfis reais?|real accounts?|real profiles?|real followers?|real likes?)\b/.test(productName);
  let best: { service: RemoteSmmService; estimatedMinutes: number } | undefined;
  for (const remote of catalog) {
    if (!remote.service.trim() || !Number.isFinite(remote.rate) || remote.rate <= 0 ||
      normalize(remote.type).trim() !== "default" ||
      !Number.isInteger(remote.min) || !Number.isInteger(remote.max) ||
      remote.min < 1 || request.quantity < remote.min || request.quantity > remote.max ||
      (request.runs && request.quantity * request.runs > remote.max) ||
      (request.runs && !remote.dripfeed) || (product.refill && !remote.refill) || (product.cancel && !remote.cancel)) continue;

    const name = normalize(remote.name);
    const category = normalize(remote.category);
    if (/not working|service unavailable|service disabled|out of stock/.test(`${category} ${name}`)) continue;
    if (wantsRealProfiles && /\b(?:bots?|fake|real[- ]looking)\b/.test(name)) continue;
    // Serviço que anuncia queda alta (ex.: "Queda 30-40%") não vai para cliente.
    const drop = /\b(?:queda|drop)\s*(?:de\s*)?(\d+)(?:\s*[-–]\s*(\d+))?\s*%/.exec(name);
    if (drop && Number(drop[2] || drop[1]) >= 20) continue;
    const nameNetwork = networkOf(name);
    const categoryNetwork = networkOf(category);
    if ((nameNetwork !== "other" && nameNetwork !== product.category.network) ||
      (categoryNetwork !== "other" && categoryNetwork !== product.category.network) ||
      (nameNetwork === "other" && categoryNetwork === "other")) continue;
    const matchedMetrics = Object.entries(metrics).filter(([, pattern]) => pattern.test(name));
    if (matchedMetrics.length !== 1 || matchedMetrics[0][0] !== product.metricType || exclusions.test(name)) continue;

    const country = countriesOf(remote.name);
    const advertised = country.size || globalLabel.test(name) ? country : countriesOf(remote.category);
    if (wanted.size && (advertised.size !== wanted.size || [...wanted].some((code) => !advertised.has(code)))) continue;
    if (Object.entries(scopes).some(([key, pattern]) => {
      const declared = pattern.test(name) || (
        ["reels", "shorts", "stories", "live", "page", "channel", "group"].includes(key) && pattern.test(category)
      );
      if (key === "channel" && product.category.network === "youtube" && product.metricType === "followers") {
        return false; // YouTube subscribers target a channel.
      }
      if (key === "reels" && product.metricType === "likes" && !targets.has(key)) {
        return declared && !/^https?:\/\/[^/]+\/reels?\//i.test(request.link);
      }
      return declared !== targets.has(key);
    })) continue;
    if (liveMinutes !== undefined && liveDurationMinutes(remote.name) !== liveMinutes) continue;
    if (product.refill && product.refillDays > 0) {
      const refill = /\br(\d+)\b|\brefill\s*[:=]?\s*(\d+)\s*(?:d|days?)\b|\b(\d+)\s*(?:d|days?)\s*refill\b/.exec(name);
      if (!/lifetime|r∞/.test(name) && (!refill || Number(refill[1] || refill[2] || refill[3]) < product.refillDays)) continue;
    }
    // Sem prazo publicado mas com início imediato (⚡, FonteSMM): aceito, contando como 24 h
    // (empate de preço desempata para o que tem prazo comprovado).
    const estimatedMinutes = estimateDeliveryMinutes(remote, request) ??
      (remote.fastStart ? MAX_DELIVERY_MINUTES : undefined);
    if (estimatedMinutes === undefined || !Number.isFinite(estimatedMinutes) || estimatedMinutes > MAX_DELIVERY_MINUTES) continue;
    if (!best || remote.rate < best.service.rate ||
      (remote.rate === best.service.rate && estimatedMinutes < best.estimatedMinutes)) {
      best = { service: remote, estimatedMinutes };
    }
  }
  return best;
}

/**
 * Uma rota por fornecedor (o serviço MAIS BARATO compatível de cada um), na ordem de chamada:
 * prioridade do fornecedor (menor = chamado primeiro; FonteSMM) e, empatando, o menor custo.
 * Se o primeiro falhar (sem saldo, erro), o pedido segue para o próximo da lista.
 */
export async function rankedAutoRoutes(
  product: Product,
  request: Delivery,
  providers: PeakerrProvider[],
  /** Preço de venda por 1.000 (R$): fornecedor com custo igual ou maior é pulado (nunca vender no prejuízo). */
  salePer1000Brl?: number
) {
  const routes: PricedRoute[] = [];
  for (const provider of providers.filter(isLiveAutoRouteProvider)) {
    const route = await cheapestPeakerrRoute(product, request, [provider]);
    if (!route) continue;
    if (salePer1000Brl !== undefined && salePer1000Brl > 0 && route.providerRateBrl >= salePer1000Brl) continue;
    routes.push(route);
  }
  routes.sort((a, b) => {
    const pa = (a.provider as PeakerrProvider).priority ?? 10;
    const pb = (b.provider as PeakerrProvider).priority ?? 10;
    return pa - pb || a.providerRateBrl - b.providerRateBrl || a.estimatedMinutes - b.estimatedMinutes;
  });
  return routes.map((route, index): PricedRoute => ({
    ...route,
    source: index === 0 ? "primary" : "auto_compatible",
    priority: index,
  }));
}

export async function cheapestPeakerrRoute(product: Product, request: Delivery, providers: PeakerrProvider[]) {
  let best: PricedRoute | undefined;
  for (const provider of providers.filter(isLiveAutoRouteProvider)) {
    const cacheKey = `${provider.id}:${provider.apiUrl}`;
    let list = catalogCache.get(cacheKey);
    if (!list || list.expires <= Date.now()) {
      const entries = await fetchProviderServices(provider).catch(() => null);
      if (!entries) continue;
      list = { list: entries, expires: Date.now() + CATALOG_TTL_MS };
      catalogCache.set(cacheKey, list);
    }
    const route = cheapestCompatibleService(product, request, list.list);
    if (!route) continue;
    const providerRateBrl = route.service.rate * provider.currencyRate;
    if (!Number.isFinite(providerRateBrl) || providerRateBrl <= 0) continue;
    if (!best || providerRateBrl < best.providerRateBrl ||
      (providerRateBrl === best.providerRateBrl && route.estimatedMinutes < best.estimatedMinutes)) {
      best = {
        provider, providerServiceId: route.service.service, source: "primary", priority: 0,
        providerRateBrl, providerRate: route.service.rate, estimatedMinutes: route.estimatedMinutes,
      };
    }
  }
  return best;
}
