import { inferMetricType } from "@/lib/i18n";
import type { RemoteSmmService } from "@/lib/smm-provider";

/** Normaliza texto para comparação (sem acento, minúsculo). */
function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export function networkOf(text: string): string {
  const t = norm(text);
  if (/instagram|\big\b|insta\b/.test(t)) return "instagram";
  if (/tiktok|tik tok/.test(t)) return "tiktok";
  if (/youtube|\byt\b/.test(t)) return "youtube";
  if (/facebook|\bfb\b/.test(t)) return "facebook";
  if (/twitter|\bx\.com\b|\btweet/.test(t)) return "twitter";
  if (/kwai/.test(t)) return "kwai";
  if (/spotify/.test(t)) return "spotify";
  if (/telegram/.test(t)) return "telegram";
  if (/threads/.test(t)) return "threads";
  if (/linkedin/.test(t)) return "linkedin";
  if (/twitch/.test(t)) return "twitch";
  if (/discord/.test(t)) return "discord";
  return "other";
}

const TYPE_MAP: Record<string, string> = {
  DEFAULT: "default",
  PACKAGE: "package",
  CUSTOM_COMMENTS: "customcomments",
  COMMENT_LIKES: "commentlikes",
  POLL: "poll",
  SUBSCRIPTIONS: "subscriptions",
  MENTIONS: "mentions",
};

function remoteType(t: string): string {
  return norm(t).replace(/[^a-z]/g, "");
}

// Sub-tipos que mudam o produto: se o fornecedor tem e o nosso serviço não, é outro produto.
const SPECIAL_TOKENS: Array<{ re: RegExp; site: RegExp }> = [
  { re: /\bstor(y|ies)\b/, site: /stor(y|ies)/ },
  { re: /\blive\b/, site: /\blive\b|ao vivo/ },
  { re: /\bigtv\b/, site: /igtv/ },
  { re: /comment|comentario/, site: /coment|comment/ },
  { re: /\bsaves?\b|salvament/, site: /salv|save/ },
  { re: /\bshares?\b|compartilh/, site: /compartilh|share/ },
  { re: /impression|impress/, site: /impress/ },
  { re: /\breach\b|alcance/, site: /alcance|reach/ },
  { re: /profile visit|visitas? ao perfil/, site: /visita|profile visit/ },
  { re: /\bpoll\b|enquete/, site: /enquete|poll/ },
  { re: /mention|mencao/, site: /menc|mention/ },
  { re: /\bpower\b/, site: /power/ },
  { re: /female|feminin/, site: /femin|female/ },
  { re: /\bmale\b|masculin/, site: /mascul|\bmale\b/ },
  { re: /\bshorts?\b/, site: /short/ },
  { re: /watch ?time|horas de exib/, site: /hora|watch/ },
  { re: /\bmembers?\b|membros/, site: /membr|member/ },
  { re: /\bchannel\b|canal/, site: /canal|channel/ },
  { re: /\bgroup\b|grupo/, site: /grupo|group/ },
  { re: /\bpage\b|pagina/, site: /pagina|page/ },
  { re: /retweet|repost/, site: /retweet|repost/ },
];

const OTHER_COUNTRIES =
  /\b(usa|united states|american|india|indian|arab|turkey|turkish|russia|russian|korea|korean|japan|japanese|italy|italian|germany|german|france|french|spain|spanish|mexico|mexican|indonesia|vietnam|thai|philippines|pakistan|iran|persian|nigeria|egypt|uk\b|british|europe|asian|latin|portugal|chile|argentina|colombia|peru)\b/;
const BRAZIL = /brazil|brasil|\bbr\b|brazilian|brasileir/;

export interface SiteServiceForMatch {
  id: number;
  name: string;
  metricType: string;
  type: string;
  rate: number; // preço de venda R$ por 1000
  min: number;
  max: number;
  refill: boolean;
  network: string;
  categoryName: string;
}

export interface MatchSuggestion {
  providerServiceId: string;
  remoteName: string;
  remoteCategory: string;
  remoteRate: number; // na moeda do fornecedor, por 1000
  costPer1000Brl: number;
  salePer1000Brl: number;
  marginPercent: number;
  min: number;
  max: number;
  refill: boolean;
  score: number;
  confident: boolean;
}

/** Melhor serviço do fornecedor equivalente ao serviço do site. */
export function suggestRemoteService(
  site: SiteServiceForMatch,
  catalog: RemoteSmmService[],
  currencyRate: number
): MatchSuggestion | null {
  const siteText = norm(`${site.name} ${site.categoryName}`);
  const wantsBR = BRAZIL.test(siteText);
  const wantType = TYPE_MAP[site.type] || "default";
  const rate = Math.max(0.01, currencyRate || 1);

  let best: MatchSuggestion | null = null;
  for (const r of catalog) {
    if (!r.service) continue;
    const text = norm(`${r.category} ${r.name}`);
    if (networkOf(text) !== site.network) continue;
    if (inferMetricType(r.name, r.type) !== site.metricType) continue;
    const rt = remoteType(r.type || "default");
    if (rt !== wantType && !(wantType === "default" && rt === "")) continue;
    if (site.type !== "PACKAGE" && r.max < site.min) continue;

    let score = 0;
    let disqualified = false;
    for (const tok of SPECIAL_TOKENS) {
      if (tok.re.test(text) && !tok.site.test(siteText)) {
        disqualified = true;
        break;
      }
    }
    if (disqualified) continue;

    const isBR = BRAZIL.test(text);
    if (wantsBR) {
      if (isBR) score += 50;
      else score -= 40;
    }
    if (OTHER_COUNTRIES.test(text)) score -= 60;
    if (site.refill && r.refill) score += 10;
    if (site.refill && !r.refill) score -= 15;
    if (/real|high quality|\bhq\b|premium|quality/.test(text)) score += 5;
    if (/\bbot|fake|cheap|low quality|no refill/.test(text)) score -= 10;
    if (/instant/.test(siteText) && /instant|fast|0-?1 ?h|start 0/.test(text)) score += 4;

    const costPer1000Brl = Math.round(r.rate * rate * 10000) / 10000;
    const margin = site.rate > 0 ? ((site.rate - costPer1000Brl) / site.rate) * 100 : -100;
    if (margin < 0) score -= 100; // vende no prejuízo
    // Mais barato desempata (até 10 pontos).
    score += Math.max(0, 10 - costPer1000Brl / Math.max(1, site.rate / 10));

    const candidate: MatchSuggestion = {
      providerServiceId: r.service,
      remoteName: r.name,
      remoteCategory: r.category,
      remoteRate: r.rate,
      costPer1000Brl,
      salePer1000Brl: site.rate,
      marginPercent: Math.round(margin * 10) / 10,
      min: r.min,
      max: r.max,
      refill: r.refill,
      score: Math.round(score * 10) / 10,
      confident: margin >= 15 && (!wantsBR || isBR) && score >= 10,
    };
    if (!best || candidate.score > best.score) best = candidate;
  }
  return best;
}
