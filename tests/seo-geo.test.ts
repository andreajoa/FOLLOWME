import { describe, expect, it, vi } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import {
  GEO_KEYWORD_PAGES,
  COUNTRY_HUB_HREFLANG,
  findGeoKeywordPage,
  relatedPages,
} from "@/lib/seo-guides";
import { SITE, ES_REGIONS } from "@/lib/seo-origin";
import { calculate } from "@/lib/seo/calculations";
import { locales } from "@/lib/seo/content";
import { catalogHub } from "@/lib/seo/hubs";
import { matchesMetric, loadOffers } from "@/lib/seo/catalog";
import { metadataFor, pathFor, schemaFor } from "@/lib/seo/presentation";
import { indexText } from "@/lib/seo/llms";
import { lookup } from "@/lib/seo/lookup";
import { markdown } from "@/lib/seo/markdown";
import { prisma } from "@/lib/prisma";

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
const urls = sitemap();
const legacy = {
  en: [
    "buy-instagram-followers",
    "buy-instagram-likes",
    "buy-tiktok-followers",
    "buy-youtube-subscribers",
    "buy-followers-usa",
    "buy-followers-uk",
    "buy-followers-canada",
    "buy-followers-australia",
    "best-smm-panel-global",
  ],
  pt: [
    "comprar-seguidores-instagram",
    "comprar-curtidas-instagram",
    "comprar-seguidores-tiktok",
    "comprar-inscritos-youtube",
    "painel-smm-brasil",
  ],
};

describe("Public search routes", () => {
  it("calculates per-post engagement, revenue scenarios and Unicode caption length", () => {
    expect(calculate("engagement", ["80", "2", "1000"])).toBe(4);
    expect(calculate("engagement", ["10", "0", "50"])).toBeNull();
    expect(calculate("engagement", ["", "1", "2"])).toBeNull();
    expect(calculate("earnings", ["2500", "1.25"])).toBe(3.125);
    expect(calculate("earnings", ["-1", "1"])).toBeNull();
    expect(calculate("caption", [], "🌱\nA")).toBe(3);
  });
  it("retains all legacy URLs and exposes only unique paths", () => {
    expect(new Set(urls.map((e) => e.url)).size).toBe(urls.length);
    for (const [lang, slugs] of Object.entries(legacy))
      for (const slug of slugs)
        expect(findGeoKeywordPage(lang, slug)).toBeDefined();
    for (const path of [
      "/",
      "/en",
      "/pt",
      "/instagram",
      "/tiktok",
      "/youtube",
      "/faq",
      "/servicos",
      "/api-docs",
      "/parcerias",
      "/termos",
    ])
      expect(urls.some((e) => e.url === SITE + path)).toBe(true);
    for (const p of pages)
      expect(lookup(p.locale, p.slug)?.title).toBe(p.title);
  });
  it("publishes reciprocal, self-referencing HTML and sitemap alternates", () => {
    for (const p of pages) {
      const meta = metadataFor(p);
      const entry = urls.find((e) => e.url === SITE + pathFor(p));
      const languages = entry?.alternates?.languages;
      expect(languages).toEqual(meta.alternates?.languages);
      expect(languages?.["x-default"]).toBeTruthy();
      expect(Object.values(languages!)).toContain(entry!.url);
      for (const target of new Set(Object.values(languages!)))
        expect(
          urls.find((e) => e.url === target)?.alternates?.languages,
        ).toEqual(languages);
      if (languages!.es)
        for (const tag of ["es-419", ...ES_REGIONS.map((c) => "es-" + c)])
          expect(languages![tag]).toBeTruthy();
    }
    expect(COUNTRY_HUB_HREFLANG["en-GB"]).toBe("/en/buy-followers-uk");
    expect(COUNTRY_HUB_HREFLANG["es-PE"]).toBe("/es/panel-smm-pe");
  });
  it("meets snippet limits, includes questions, contextual links and matching structured data", () => {
    for (const g of pages) {
      const path = pathFor(g),
        meta = metadataFor(g),
        graph = schemaFor(g, [])["@graph"];
      expect(g.title.length, path).toBeLessThanOrEqual(60);
      expect(g.description.length, path).toBeGreaterThanOrEqual(140);
      expect(g.description.length, path).toBeLessThanOrEqual(160);
      expect(meta.alternates?.canonical).toBe(SITE + path);
      expect(meta.openGraph?.images).toEqual([
        expect.objectContaining({ url: SITE + "/social-image" + path }),
      ]);
      expect(g.faq.length).toBeGreaterThan(0);
      expect(relatedPages(g).length).toBeGreaterThanOrEqual(6);
      expect(graph.map((n) => n["@type"])).toEqual(
        expect.arrayContaining([
          "Organization",
          "WebSite",
          "BreadcrumbList",
          "FAQPage",
          "HowTo",
        ]),
      );
      expect(
        graph.find((n) => n["@type"] === "FAQPage")?.mainEntity,
      ).toHaveLength(g.faq.length);
      if (g.tool)
        expect(graph.some((n) => n["@type"] === "SoftwareApplication")).toBe(
          true,
        );
      expect(JSON.stringify(g)).not.toMatch(
        /AggregateRating|100\s*%\s*(safe|segur)|Apple Pay|PayPal/i,
      );
      // The only literal package quotes permitted are dated and sourced competitor comparisons.
      const copy = {
        ...g,
        comparison: g.kind === "comparison" ? "" : g.comparison,
      };
      expect(JSON.stringify(copy), path).not.toMatch(
        /(?:R?\$|(?:USD|BRL|ARS)\s+)\s*\d|\d+[ -](?:day refill|dias de reposição)/i,
      );
      if (g.kind === "comparison") {
        expect(g.source?.url).toMatch(/^https:/);
        expect(g.comparison).toContain("2026");
      }
    }
  });
  it("lists every guide in AI discovery and exports its visible content", () => {
    const index = indexText();
    for (const g of GEO_KEYWORD_PAGES) {
      const path = pathFor(g),
        md = markdown(g);
      expect(index).toContain(SITE + path + ")");
      expect(index).toContain(SITE + "/markdown" + path + ".md");
      for (const value of [
        g.title,
        g.intro,
        g.comparison,
        ...g.steps,
        ...g.faq.map((f) => f.a),
      ])
        expect(md).toContain(value);
    }
    const rob = robots(),
      rule = Array.isArray(rob.rules) ? rob.rules[0] : rob.rules;
    expect(rule.userAgent).toEqual(
      expect.arrayContaining([
        "GPTBot",
        "OAI-SearchBot",
        "ChatGPT-User",
        "ClaudeBot",
        "PerplexityBot",
        "Google-Extended",
        "Applebot-Extended",
        "Bingbot",
      ]),
    );
    expect(rule.disallow).toEqual(
      expect.arrayContaining(["/painel", "/admin", "/dashboard", "/api/"]),
    );
    expect(rob.sitemap).toBe(SITE + "/sitemap.xml");
  });
  it("uses the public origin behind a proxy and passes through all API requests", () => {
    vi.stubEnv("APP_URL", SITE);
    try {
      for (const method of ["GET", "HEAD", "POST"])
        for (const path of ["/es", "/api/deposits/stripe/webhook"]) {
          const request = new NextRequest(
            "https://localhost:3000" + path + "?a=1&b=2",
            { method, headers: { "x-forwarded-host": "followm.click" } },
          );
          const result = middleware(request);
          if (path === "/es" && method !== "POST") {
            expect(result.status).toBe(301);
            expect(result.headers.get("location")).toBe(
              SITE + path + "?a=1&b=2",
            );
          } else expect(result.headers.get("location")).toBeNull();
        }
      const publicRequest = new NextRequest("http://localhost:3000/es", {
        headers: { "x-forwarded-host": "www.followm.click" },
      });
      expect(middleware(publicRequest).headers.get("location")).toBeNull();
      const files = readdirSync("src", {
        recursive: true,
        encoding: "utf8",
      }).filter((p) => /\.tsx?$/.test(p));
      for (const file of files)
        expect(readFileSync("src/" + file, "utf8")).not.toMatch(
          /redirect\(\s*new URL\([^)]*\b(?:req|request)\.url/,
        );
    } finally {
      vi.unstubAllEnvs();
    }
  });
  it("filters overlapping catalog formats even with legacy metric labels", () => {
    const service = {
      type: "DEFAULT",
      category: { slug: "instagram-engajamento", network: "instagram" },
      name: "Visualizações em Stories Instagram",
    };
    expect(
      matchesMetric({ platform: "instagram", metric: "stories" }, service),
    ).toBe(true);
    expect(
      matchesMetric({ platform: "instagram", metric: "reels" }, service),
    ).toBe(false);
    expect(
      matchesMetric({ platform: "tiktok", metric: "views" }, service),
    ).toBe(false);
    expect(
      matchesMetric({ metric: "views" }, { ...service, type: "POLL" }),
    ).toBe(false);
    expect(
      matchesMetric(
        { metric: "views" },
        { ...service, name: "YouTube Watch Hours" },
      ),
    ).toBe(false);
  });
  it("serializes an offer for the same per-thousand unit, currency and active rate", () => {
    const g = findGeoKeywordPage("pt", "comprar-curtidas-instagram")!;
    const row = {
      id: 1,
      name: "Curtidas",
      rate: 12,
      min: 20,
      max: 2000,
      refillDays: null,
      time: "",
    };
    const service = schemaFor(g, [row])["@graph"].find(
      (node) => node["@type"] === "Service",
    );
    expect(service?.offers).toEqual([
      expect.objectContaining({
        price: row.rate,
        priceCurrency: "BRL",
        priceSpecification: expect.objectContaining({
          referenceQuantity: expect.objectContaining({ value: 1000 }),
        }),
      }),
    ]);
    expect(
      schemaFor(g, [])["@graph"].find((n) => n["@type"] === "Service"),
    ).not.toHaveProperty("offers");
  });
  it("keeps guide copy available when the catalog is offline", async () => {
    vi.spyOn(prisma.siteSetting, "findUnique").mockRejectedValueOnce(
      new Error("offline"),
    );
    vi.spyOn(prisma.service, "findMany").mockResolvedValueOnce([]);
    try {
      expect(await loadOffers({ platform: "instagram" }, "es", "USD")).toEqual(
        [],
      );
    } finally {
      vi.restoreAllMocks();
    }
  });
});
