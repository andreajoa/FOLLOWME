import { SITE } from "../seo-origin";
import { relatedPages, pagePath } from "../seo-guides";
import { pathFor } from "./presentation";
import { local, type Guide } from "./content";
import type { CatalogOffer } from "./catalog";

export function markdown(g: Guide, offers: CatalogOffer[] = []) {
  const lines = [
    "# " + g.title,
    "",
    g.intro,
    "",
    ...g.steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    g.comparison,
    "",
    ...(g.source ? [`[${g.source.name}](${g.source.url})`, ""] : []),
    ...g.faq.flatMap((f) => ["## " + f.q, "", f.a, ""]),
    ...offers.map(
      (s) =>
        `- ${s.name} — ${g.currency} ${s.rate} / 1,000 · ${s.min}–${s.max} · ${local(g.locale, ["Refill", "Reposição", "Reposición"])}: ${s.refillDays === null ? "—" : s.refillDays + "d"} · ${s.time}`,
    ),
    "",
    local(g.locale, [
      "Related guides",
      "Guias relacionados",
      "Guías relacionadas",
    ]),
    "",
    ...relatedPages(g).map((p) => `- [${p.title}](${SITE}${pagePath(p)})`),
    "",
    SITE + pathFor(g),
    "",
  ];
  return lines.join("\n");
}
