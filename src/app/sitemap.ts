import type { MetadataRoute } from "next";
import { GEO_KEYWORD_PAGES } from "@/lib/seo-guides";
import { SITE, absolutePaths } from "@/lib/seo-origin";
import { locales } from "@/lib/seo/content";
import { catalogHub } from "@/lib/seo/hubs";
import { languagesFor, pathFor } from "@/lib/seo/presentation";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...GEO_KEYWORD_PAGES,
    ...locales.flatMap((l) => [
      catalogHub(l),
      catalogHub(l, "instagram"),
      catalogHub(l, "tiktok"),
      catalogHub(l, "youtube"),
      catalogHub(l, undefined, true),
    ]),
  ];
  const localized = pages.map((p) => ({
    url: SITE + pathFor(p),
    alternates: { languages: absolutePaths(languagesFor(p)) },
  }));
  const legacy = ([undefined, "instagram", "tiktok", "youtube"] as const).map(
    (slug) => ({
      url: SITE + "/" + (slug || ""),
      alternates: {
        languages: absolutePaths(languagesFor(catalogHub("en", slug))),
      },
    }),
  );
  return [
    ...localized,
    ...legacy,
    ...[
      "servicos",
      "api-docs",
      "parcerias",
      "faq",
      "termos",
      "llms.txt",
      "llms-full.txt",
    ].map((p) => ({ url: SITE + "/" + p })),
  ];
}
