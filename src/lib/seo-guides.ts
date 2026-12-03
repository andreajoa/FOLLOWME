import type { AppLocale } from "./i18n";
import { ES_REGIONS } from "./seo-origin";
import { guide, type Guide } from "./seo/content";
import { metricDrafts } from "./seo/metrics";
import { regionalDrafts } from "./seo/markets";
import { editorial } from "./seo/editorial";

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
].map(guide);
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
      languages["en-NZ"] = languages["en-AU"];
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

export function relatedPages(page: Guide) {
  const score = (p: Guide) =>
    Number(Boolean(page.platform && p.platform === page.platform)) * 4 +
    Number(Boolean(page.region && p.region === page.region)) * 3 +
    Number(p.group === page.group) * 2 +
    Number(!p.region) +
    Number(p.kind === page.kind);
  return GEO_KEYWORD_PAGES.filter(
    (p) => p.locale === page.locale && p.slug !== page.slug,
  )
    .sort((a, b) => score(b) - score(a))
    .slice(0, 6);
}
