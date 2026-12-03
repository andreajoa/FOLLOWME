import { SITE } from "@/lib/seo-origin";
import { GEO_KEYWORD_PAGES, pagePath } from "@/lib/seo-guides";
import { locales } from "@/lib/seo/content";

export function indexText() {
  return [
    "# FollowMe",
    "",
    "Official public catalog and guides. English and Spanish rates are in USD. Portuguese rates are in BRL.",
    "",
    ...[
      "servicos",
      "api-docs",
      "faq",
      "termos",
      "parcerias",
      "llms-full.txt",
    ].map((p) => `- [${p}](${SITE}/${p})`),
    ...locales.flatMap((l) => [
      "",
      "## " + l,
      "",
      ...["", "/instagram", "/tiktok", "/youtube", "/guides"].map(
        (s) => `- [FollowMe ${l}${s}](${SITE}/${l}${s})`,
      ),
      ...GEO_KEYWORD_PAGES.filter((p) => p.locale === l).map(
        (p) =>
          `- [${p.title}](${SITE}${pagePath(p)}) · [Markdown](${SITE}/markdown${pagePath(p)}.md)`,
      ),
    ]),
    "",
  ].join("\n");
}
