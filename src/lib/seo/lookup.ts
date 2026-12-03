import { findGeoKeywordPage } from "../seo-guides";
import { catalogHub } from "./hubs";

export function lookup(locale: string, slug: string) {
  if (locale !== "en" && locale !== "pt" && locale !== "es") return;
  if (!slug || slug === "guides")
    return catalogHub(locale, undefined, slug === "guides");
  if (slug === "instagram" || slug === "tiktok" || slug === "youtube")
    return catalogHub(locale, slug);
  return findGeoKeywordPage(locale, slug);
}
