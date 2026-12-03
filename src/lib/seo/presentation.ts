import type { Metadata } from "next";
import {
  absolutePaths,
  buildInternationalAlternates,
  SITE,
} from "../seo-origin";
import { guideAlternates, pagePath } from "../seo-guides";
import { local, type Guide } from "./content";
import { directAnswer } from "./live-copy";
import type { CatalogOffer } from "./catalog";

export const pathFor = (g: Guide) => (g.slug ? pagePath(g) : `/${g.locale}`);
export function languagesFor(g: Guide) {
  if (
    ["home", "directory", "instagram", "tiktok", "youtube"].includes(g.group)
  ) {
    const suffix = g.slug ? "/" + g.slug : "";
    return buildInternationalAlternates(
      "/en" + suffix,
      "/pt" + suffix,
      "/es" + suffix,
    );
  }
  return guideAlternates(g);
}
export function metadataFor(g: Guide, path = pathFor(g)): Metadata {
  const canonical = SITE + path;
  const image = SITE + "/social-image" + pathFor(g);
  const title = g.title,
    description = g.description;
  return {
    title,
    description,
    alternates: { canonical, languages: absolutePaths(languagesFor(g)) },
    openGraph: {
      type: g.kind === "article" ? "article" : "website",
      title,
      description,
      url: canonical,
      siteName: "FollowMe",
      locale:
        g.locale === "pt"
          ? "pt_BR"
          : g.locale === "es"
            ? `es_${g.region || "MX"}`
            : `en_${g.region || "US"}`,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function schemaFor(g: Guide, offers: CatalogOffer[]) {
  const url = SITE + pathFor(g),
    org = { "@id": SITE + "/#organization" };
  const perThousand = local(g.locale, ["per 1,000", "por mil", "por mil"]);
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", ...org, name: "FollowMe", url: SITE },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE,
      name: "FollowMe",
      publisher: org,
      inLanguage: ["en", "pt", "es"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "FollowMe",
          item: SITE + "/" + g.locale,
        },
        ...(g.slug
          ? [{ "@type": "ListItem", position: 2, name: g.title, item: url }]
          : []),
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: g.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
  if (g.steps.length)
    graph.push({
      "@type": "HowTo",
      name: g.title,
      step: g.steps.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    });
  if (g.tool)
    graph.push({
      "@type": "SoftwareApplication",
      name: g.title,
      url,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
    });
  else if (g.kind === "article" || g.kind === "comparison")
    graph.push({
      "@type": "Article",
      headline: g.title,
      description: directAnswer(g, offers),
      inLanguage: g.locale,
      author: org,
      mainEntityOfPage: url,
      ...(g.source ? { citation: g.source.url } : {}),
    });
  if (g.kind === "service" || g.kind === "hub" || offers.length)
    graph.push({
      "@type": "Service",
      name: g.title,
      provider: org,
      url,
      ...(g.region ? { areaServed: g.region } : {}),
      ...(offers.length
        ? {
            offers: offers.map((s) => ({
              "@type": "Offer",
              name: s.name,
              url,
              priceCurrency: g.currency,
              price: s.rate,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: s.rate,
                priceCurrency: g.currency,
                referenceQuantity: {
                  "@type": "QuantitativeValue",
                  value: 1000,
                  unitText: perThousand,
                },
              },
            })),
          }
        : {}),
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
