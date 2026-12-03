import { describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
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
import { renderToStaticMarkup } from "react-dom/server";
import { GeoKeywordPage } from "@/components/geo-keyword-page";
import { directAnswer, summarizeOffers } from "@/lib/seo/live-copy";
import type { Guide } from "@/lib/seo/content";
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
      const languages: Record<string, string | undefined> | undefined = entry?.alternates?.languages;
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
      expect(g.description.length, path).toBeGreaterThanOrEqual(120);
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
      // Prices in dated comparison tables have separate numeric and currency fields.
      const copy = {
        ...g,
        comparison: g.comparison,
      };
      expect(JSON.stringify(copy), path).not.toMatch(
        /(?:R?\$|(?:USD|BRL|ARS)\s+)\s*\d|\d+[ -](?:day refill|dias de reposição)/i,
      );
      if (g.kind === "comparison") {
        expect(g.source?.url).toMatch(/^https:/);
        expect(g.benchmark?.date).toMatch(/20\d{2}/);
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
        directAnswer(g, []),
        ...(g.sections || []).flatMap(section => section.paragraphs),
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
      dripfeed: false,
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

// Concrete home and EN/PT platform routes own their sales copy. All other
// localized HTML sitemap entries resolve through the SEO catch-all renderer.
const generated = urls.flatMap(({ url }) => {
  const path = new URL(url).pathname;
  const match = path.match(/^\/(en|pt|es)\/(.+)$/);
  if (!match || existsSync(`src/app${path}/page.tsx`)) return [];
  const g = lookup(match[1], match[2]);
  if (!g) throw new Error("Unresolved sitemap URL " + path);
  return [g];
});
const words = (value: string) => value.toLowerCase().normalize("NFKC").match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || [];
// Visible editorial copy: direct answer, sections, steps and questions (tables excluded).
const prose = (g: Guide) => [
  g.intro.replace("{rate}", ""),
  ...(g.sections?.flatMap(s => s.paragraphs) || []),
  ...g.steps,
  ...g.faq.flatMap(f => [f.q, f.a]),
].join(" ");
const sampleOffer = { id: 12, name: "Public test service", rate: 7.25, min: 10, max: 5000, dripfeed: true, refillDays: 9, time: "1 hour" };
const candidates = ["instagram-followers", "instagram-likes", "instagram-views", "instagram-reels-views", "instagram-story-views", "instagram-comments", "tiktok-followers", "tiktok-likes", "tiktok-views", "youtube-subscribers", "youtube-views", "youtube-likes", "youtube-watch-hours"];

describe("Long-tail editorial pages", () => {
  it("publishes substantial copy for every generated sitemap URL, both with and without a quote", () => {
    for (const g of generated) {
      const path = pathFor(g);
      expect(g.sections?.length, path).toBeGreaterThanOrEqual(4);
      expect(g.sections?.length, path).toBeLessThanOrEqual(6);
      const floor = g.kind === "article" ? 700 : g.tool ? 300 : g.kind === "comparison" ? 500 : 600;
      expect(words(prose(g)).length, path).toBeGreaterThanOrEqual(floor);
      for (const rates of [[], [sampleOffer]]) {
        const intro = directAnswer(g, rates);
        // A currency amount is a single word in rendered prose.
        const length = intro.trim().split(/\s+/).length;
        expect(length, path + " " + intro).toBeGreaterThanOrEqual(40);
        expect(length, path + " " + intro).toBeLessThanOrEqual(60);
        expect(intro).not.toContain("{rate}");
      }
      if (g.kind === "service" || g.kind === "comparison" || (g.kind === "hub" && g.group !== "directory")) {
        expect(g.intro, path).toContain("{rate}");
        expect(directAnswer(g, [sampleOffer]), path).toMatch(/7[.,]25/);
      }
      expect(new Set(g.faq.map(f => f.q)).size, path).toBe(g.faq.length);
      expect(g.faq.length, path).toBeGreaterThanOrEqual(5);
      expect(g.faq.length, path).toBeLessThanOrEqual(8);
      expect(g.steps.length, path).toBeGreaterThanOrEqual(4);
      expect(g.steps.length, path).toBeLessThanOrEqual(6);
      expect(schemaFor(g, [])["@graph"].find(n => n["@type"] === "FAQPage")?.mainEntity).toEqual(g.faq.map(({q,a}) => ({
        "@type":"Question", name:q, acceptedAnswer:{"@type":"Answer",text:a},
      })));
      expect(JSON.stringify(g), path).not.toMatch(/(?:\p{Sc}|\b(?:USD|BRL|EUR|MXN|ARS|COP|CLP|PEN|GBP|CAD|AUD)\b)\s*\d/iu);
    }
  });

  it("keeps every pair of editorial texts below 0.30 five-word Jaccard similarity", () => {
    const sets = generated.map(g => {
      const tokens = words(prose(g));
      const grams = new Set<string>();
      for (let i = 4; i < tokens.length; i++) grams.add(tokens.slice(i - 4, i + 1).join(" "));
      return { path: pathFor(g), grams };
    });
    for (let a = 0; a < sets.length; a++) {
      for (let b = 0; b < a; b++) {
        const x = sets[a], y = sets[b];
        let common = 0;
        for (const gram of x.grams) if (y.grams.has(gram)) common++;
        const similarity = common / (x.grams.size + y.grams.size - common);
        expect(similarity, x.path + " × " + y.path).toBeLessThan(0.30);
      }
    }
  });

  it("serves the legacy routes and permanently redirects country product variants, preserving query strings", async () => {
    for (const [locale, slugs] of Object.entries(legacy)) {
      for (const slug of slugs) {
        const path = "/" + locale + "/" + slug;
        expect(urls.map(u => u.url)).toContain(SITE + path);
        expect(middleware(new NextRequest(SITE + path)).status).toBe(200);
        expect(lookup(locale, slug)?.slug).toBe(slug);
      }
    }
    for (const country of ["usa", "uk", "canada", "australia"]) {
      for (const product of candidates) {
        const path = "/en/buy-" + product + "-" + country;
        const response = middleware(new NextRequest(SITE + path + "?ref=search"));
        expect(response.status, path).toBe(301);
        expect(response.headers.get("location")).toBe(SITE + "/en/buy-followers-" + country + "?ref=search");
        expect(urls.map(u => u.url)).not.toContain(SITE + path);
        expect(lookup("en", path.slice(4))).toBeUndefined();
      }
    }
  });

  it("matches every metric landing to an orderable public seed service", () => {
    const seed = readFileSync("prisma/seed.ts", "utf8");
    const rows = seed.split("const servicesData = [")[1].split("];")[0].split(/\{\s*categorySlug:/).slice(1).map(block => {
      const slug = block.match(/^\s*"([^"]+)"/)![1];
      return {category: {slug, network:slug.split("-")[0]}, type: block.match(/\btype: "([^"]+)"/)?.[1] || "DEFAULT", name: block.match(/\bname: "([^"]+)"/)![1]};
    });
    for (const g of generated.filter(p => p.metric)) {
      expect(rows.some(r => matchesMetric(g,r)),pathFor(g)).toBe(true);
    }
  });

  it("renders actual catalog limits, translated times, quote and order form, then omits them on outage", async () => {
    const g = findGeoKeywordPage("en","buy-youtube-subscribers")!;
    const dbRow = { id:12, name:"Inscritos YouTube", nameEn:"YouTube Subscribers", metricType:"followers", rate:12, rateUsd:7.25, min:10, max:5000, type:"DEFAULT", averageTime:"1 hora", refill:true, refillDays:9, dripfeed:true, category:{network:"youtube",slug:"youtube-crescimento"}};
    vi.spyOn(prisma.siteSetting,"findUnique").mockResolvedValue(null);
    vi.spyOn(prisma.service,"findMany").mockResolvedValueOnce([dbRow] as never).mockRejectedValueOnce(new Error("offline"));
    try {
      const live = renderToStaticMarkup(await GeoKeywordPage({config:g}));
      expect(live).toContain("7.25");
      expect(live).toContain("1 hour");
      expect(live).toContain('name="service" value="12"');
      expect(live).toContain("Live catalog summary");
      const offline = renderToStaticMarkup(await GeoKeywordPage({config:g}));
      expect(offline).toContain(g.sections![0].heading);
      expect(offline).toContain("<time");
      expect(offline).not.toMatch(/Live catalog summary|No active rates|name="qty"|\{rate\}/);
      for (const {q,a} of g.faq) expect(offline).toContain(q.replaceAll("&","&amp;").replaceAll("'","&#x27;").replaceAll('"',"&quot;"));
      expect(summarizeOffers([sampleOffer,{...sampleOffer, rate:4, min:20, max:10000, refillDays:30, dripfeed:false}])).toMatchObject({floor:4,count:2,refill:[9,30],min:10,max:10000,dripfeed:true});
    } finally { vi.restoreAllMocks(); }
  });
});
