import type { AppLocale } from "./i18n";
import { ES_REGIONS } from "./seo-origin";
import { guide, type Guide } from "./seo/content";
import { metricDrafts } from "./seo/metrics";
import { regionalDrafts } from "./seo/markets";
import { editorial } from "./seo/editorial";
import { networkDrafts } from "./seo/networks";
import { withCopy } from "./seo/overrides";

export { buildInternationalAlternates } from "./seo-origin";
export const GLOBAL_SERVED_COUNTRIES = [
  "US",
  "BR",
  "CA",
  "GB",
  "AU",
  "NZ",
  "IE",
  "PT",
  "DE",
  "FR",
  "ES",
  ...ES_REGIONS,
];
export const GEO_KEYWORD_PAGES = [
  ...metricDrafts,
  ...regionalDrafts,
  ...editorial,
  ...networkDrafts,
].map((d) => guide(withCopy(d)));
export const pagePath = (p: Guide) => `/${p.locale}/${p.slug}`;
export const findGeoKeywordPage = (locale: string, slug: string) =>
  GEO_KEYWORD_PAGES.find((p) => p.locale === locale && p.slug === slug);
export const getGeoKeywordPagesByLocale = (locale: AppLocale) =>
  GEO_KEYWORD_PAGES.filter((p) => p.locale === locale);

export function guideAlternates(page: Guide) {
  const members = GEO_KEYWORD_PAGES.filter((p) => p.group === page.group);
  const languages: Record<string, string> = {};
  for (const p of members) {
    const path = pagePath(p);
    if (p.region) languages[`${p.locale}-${p.region}`] = path;
    if (!p.region || p.locale === "pt") languages[p.locale] = path;
  }
  if (languages.en) {
    for (const code of ["US", "GB", "CA", "AU", "NZ", "IE"])
      languages[`en-${code}`] ??= languages.en;
    if (page.group === "markets") {
      languages["en-NZ"] ??= languages["en-AU"];
      languages["en-IE"] = languages["en-GB"];
    }
  }
  if (languages.pt) languages["pt-PT"] = languages["pt-BR"] = languages.pt;
  if (languages.es) {
    languages["es-419"] = languages.es;
    for (const code of ES_REGIONS) languages[`es-${code}`] ??= languages.es;
  }
  languages["x-default"] = languages.en || languages.es || languages.pt;
  return languages;
}
export const COUNTRY_HUB_HREFLANG = guideAlternates(
  GEO_KEYWORD_PAGES.find((p) => p.group === "markets")!,
);

// Pair a research question with the service whose destination or measurement it explains.
const topicGroups = [
  ["engagement", "measure-per-post", "instagram-likes", "vs-topfama"],
  ["caption", "instagram-reels", "instagram-comments", "instagram-stories"],
  ["earnings", "creator-pay", "qualified", "tiktok-views", "youtube-hours", "yt-hours"],
  ["instagram-followers", "organic-br", "br-followers", "ig-risk", "vs-folzora", "vs-sigai", "regional", "no-password"],
  ["youtube-followers", "vs-growvib", "yt-hours"],
  ["resellers", "api", "budget", "what-panel"],
  ["markets", "regional", "card", "pix", "vs-suma", "vs-ganar"],
  ["tiktok-live", "tiktok-shares", "tiktok-saves", "tiktok-views", "tiktok-likes", "tiktok-followers"],
  ["facebook-followers", "facebook-likes", "facebook-live"],
  ["kwai-followers", "kwai-likes", "kwai-views"],
  ["twitch-followers", "twitch-live"],
  ["x-twitter", "threads-followers", "telegram-members", "linkedin", "instagram-followers"],
];

export function relatedPages(page: Guide) {
  const peers = GEO_KEYWORD_PAGES.filter(p => p.locale === page.locale && p.slug !== page.slug);
  const topics = topicGroups.filter(groups => groups.includes(page.group)).flat();
  const score = (p: Guide) =>
    Number(topics.includes(p.group)) * 8 +
    Number(Boolean(page.platform && p.platform === page.platform)) * 4 +
    Number(Boolean(page.metric && p.metric === page.metric)) * 2 +
    Number(Boolean(page.region && p.region === page.region)) * 3;
  const ranked = peers.sort((a,b) => score(b) - score(a));
  const selected = [
    ranked.find(p => p.kind === "service"),
    ranked.find(p => p.tool),
    ranked.find(p => p.kind === "article"),
    ranked.find(p => p.group === "markets"),
    ...ranked,
  ];
  return Array.from(new Set(selected.filter((p): p is Guide => !!p))).slice(0, 7);
}
