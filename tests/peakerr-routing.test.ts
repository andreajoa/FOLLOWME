import { describe, expect, it } from "vitest";
import { cheapestCompatibleService, estimateDeliveryMinutes, usesPeakerrPricing } from "../src/lib/peakerr-routing";
import type { RemoteSmmService } from "../src/lib/smm-provider";

function row(service: string, name: string, rate: number, extra: Partial<RemoteSmmService> = {}): RemoteSmmService {
  return { service, name, rate, category: "Instagram", type: "Default",
    min: 10, max: 20000, refill: false, cancel: false, dripfeed: false, ...extra };
}

const baseProduct = {
  name: "Curtidas Instagram Brasileiras", metricType: "likes", type: "DEFAULT",
  refill: false, refillDays: 0, cancel: false, category: { name: "Instagram", network: "instagram" },
};
const request = { quantity: 1000, link: "https://www.instagram.com/p/abc/" };

describe("Peakerr", () => {
  it("uses the cheapest compatible service for an explicitly targeted country", () => {
    const rows = [
      row("global", "IG Likes [Worldwide] [10K/D] [Instant]", 0.02),
      row("mixed", "IG Likes [USA+Brazil] [10K/D] [Instant]", 0.03),
      row("wrong", "IG Likes [India] [10K/D] [Instant]", 0.04),
      row("slow", "IG Likes [Brazil] [1K/D] [0-1/H]", 0.2),
      row("good", "Instagram Brazil Likes [R30] [10-20K/D] [0-1/H]", 0.4839),
      row("higher", "IG Likes [Brazil] [High Quality] [10K/D] [Instant]", 0.793),
    ];
    expect(cheapestCompatibleService(baseProduct, request, rows)?.service.service).toBe("good");
    expect(cheapestCompatibleService(baseProduct, request, rows.slice(0, 4))).toBeUndefined();
  });

  it("uses the cheapest eligible country when the product leaves the country open", () => {
    const rows = [
      row("br", "IG Likes [Brazil] [10K/D] [Instant]", 0.02),
      row("world", "IG Likes [Worldwide] [10K/D] [Instant]", 0.039),
      row("ca", "IG Likes [Canada] [10K/D] [Instant]", 0.01),
    ];
    expect(cheapestCompatibleService({ ...baseProduct, name: "Curtidas Instagram Mundiais" }, request, rows)?.service.service).toBe("ca");
    expect(cheapestCompatibleService({ ...baseProduct, name: "Curtidas Instagram Canadá" }, request, rows)?.service.service).toBe("ca");
  });

  it("uses the lower throughput, adds starting delay, and rejects an unknown delivery time", () => {
    const yt = row("37618", "YouTube 3-3.5K/day Views with INSTANT start • external source • LifeTime", 0.966);
    expect(estimateDeliveryMinutes(yt, request)).toBe(480);
    expect(estimateDeliveryMinutes(yt, { ...request, quantity: 4000 })).toBe(1920);
    expect(estimateDeliveryMinutes(row("real", "YouTube 5-10K/day Views with up to 60 minutes start", 1.183), request)).toBe(348);
    expect(estimateDeliveryMinutes(row("short", "IG Likes [Instant] [30 Days Refill]", 0.01), request)).toBeUndefined();
    expect(estimateDeliveryMinutes(row("range", "IG Likes | Delivery: 12–24 hours", 1), request)).toBe(1440);
    expect(estimateDeliveryMinutes(row("over", "IG Likes | Delivery: 1 day 2 hours", 1), request)).toBe(1560);
    expect(estimateDeliveryMinutes(row("plus", "IG Likes | Delivery: 24 hours+", 1), request)).toBe(Infinity);
    expect(estimateDeliveryMinutes(row("speed", "IG Likes | Instant start | Speed: up to 500K/D", 1), request)).toBeUndefined();
  });

  it("keeps Reels, Stories and generic posts separate even when the category supplies context", () => {
    const rows = [
      row("story", "Instagram Views [Speed 100K/D] [Instant]", 0.01, { category: "Instagram Story Views" }),
      row("view", "Instagram Views [100K/D] [Instant]", 0.02, { category: "Instagram Views + TV + Reels" }),
      row("combo", "Instagram Reels Views + Likes [100K/D] [Instant]", 0.01),
      row("wrong", "TikTok Views [100K/D] [Instant]", 0.01),
      row("post", "Instagram Post Views [100K/D] [Instant]", 0.03),
    ];
    const product = { ...baseProduct, name: "Visualizações Instagram Reels", metricType: "views" };
    expect(cheapestCompatibleService(product, { ...request, link: "https://www.instagram.com/reel/abc/" }, rows)?.service.service).toBe("view");
    expect(cheapestCompatibleService({ ...product, name: "Visualizações Instagram" }, request, rows)?.service.service).toBe("post");
    expect(usesPeakerrPricing({ ...product, name: "Horas de Exibição YouTube (Watch Time)" })).toBe(false);
  });

  it("does not substitute Page Likes for post likes", () => {
    const facebook = { ...baseProduct, name: "Curtidas em Publicação Facebook", category: { name: "Facebook", network: "facebook" } };
    const page = row("page", "Facebook Likes [10K/D] [Instant]", 0.01, { category: "Facebook Page Likes" });
    const post = row("post", "Facebook Post Likes [10K/D] [Instant]", 0.05, { category: "Facebook Post Likes" });
    expect(cheapestCompatibleService(facebook, { ...request, link: "https://www.facebook.com/post/1" }, [page, post])?.service.service).toBe("post");
  });

  it("excludes catalog entries marked as bots for a product sold as real profiles", () => {
    const bots = row("bots", "IG Likes [Brazil] [Bots] [10K/D] [Instant]", 0.01);
    const real = row("real", "IG Likes [Brazil] [Real Accounts] [10K/D] [Instant]", 0.03);
    expect(cheapestCompatibleService({ ...baseProduct, name: "Curtidas Instagram Brasileiras Reais" }, request, [bots, real])?.service.service).toBe("real");
  });

  it("validates quantity, drip-feed, refill length and cancel capability before sorting", () => {
    const br = { ...baseProduct, refill: true, refillDays: 30, cancel: true };
    const okay = row("safe", "IG Likes [Brazil] [R30] [10K/D] [Instant]", 3, { refill: true, cancel: true, dripfeed: true });
    const candidates = [
      { ...okay, service: "cheapWrongQuantity", rate: 0.1, max: 900 },
      { ...okay, service: "noRefill", rate: 0.2, refill: false },
      { ...okay, service: "shortRefill", rate: 0.2, name: "IG Likes [Brazil] [R7] [10K/D] [Instant]" },
      { ...okay, service: "noDrip", rate: 0.3, dripfeed: false },
      { ...okay, service: "invalidPrice", rate: 0 },
      { ...okay, service: "disabled", rate: 0.4, category: "Instagram Likes [Not Working Currently]" },
      okay,
    ];
    expect(cheapestCompatibleService(br, { ...request, runs: 2, interval: 30 }, candidates)?.service.service).toBe("safe");
    expect(cheapestCompatibleService(br, { ...request, runs: 2, interval: 1400 }, candidates)).toBeUndefined();
  });
});

describe("FonteSMM catalog rules", () => {
  it("reads the public average completion time table", async () => {
    const { parsePublicAverageTimes } = await import("../src/lib/smm-provider");
    const html = `<tr data-filter-table-category-id="9"><td data-filter-table-service-id="1962">1962</td>
      <td class="nowrap"><div class="guarantee-badge">Guarantee</div></td><td class="nowrap">14 horas 49 minutos</td></tr>
      <tr data-filter-table-category-id="9"><td data-filter-table-service-id="1940">1940</td><td class="nowrap"></td></tr>`;
    const map = parsePublicAverageTimes(html);
    expect(map.get("1962")).toBe(14 * 60 + 49);
    expect(map.has("1940")).toBe(false);
  });

  it("uses the observed average time per 1,000 to enforce the 24 h delivery rule", () => {
    const fast = row("fast", "📷 Instagram | ❤️Curtidas | 🇧🇷Brasileiras | ⚡", 3, { averageMinutesPer1000: 70 });
    const slow = row("slow", "📷 Instagram | ❤️Curtidas | 🇧🇷Brasileiras | ⚡", 1, { averageMinutesPer1000: 20 * 60 });
    const unknown = row("unknown", "📷 Instagram | ❤️Curtidas | 🇧🇷Brasileiras | ⚡", 0.5);
    expect(estimateDeliveryMinutes(fast, { quantity: 5000, link: "" })).toBe(350);
    expect(cheapestCompatibleService(baseProduct, { ...request, quantity: 2000 }, [fast, slow, unknown])?.service.service).toBe("fast");
  });

  it("skips gender-targeted (Homem) and high-drop services for a generic product", () => {
    const followers = { ...baseProduct, name: "Seguidores Instagram Brasileiros", metricType: "followers" };
    const rows = [
      row("male", "📷 Instagram | 👤Seguidores | 👨Homem | 🇧🇷Brasil | ⚡", 1, { averageMinutesPer1000: 60 }),
      row("drop", "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | 📉Queda 30-40% | ⚡", 2, { averageMinutesPer1000: 60 }),
      row("ok", "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | 🥇HQ | ⚡", 11, { averageMinutesPer1000: 60 }),
    ];
    expect(cheapestCompatibleService(followers, request, rows)?.service.service).toBe("ok");
  });
});

describe("Live viewers duration", () => {
  const live = (minutes: string) => ({
    name: `Espectadores ao Vivo TikTok Live (${minutes})`, metricType: "views", type: "DEFAULT",
    refill: false, refillDays: 0, cancel: false, category: { name: "TikTok", network: "tiktok" },
  });
  const rows = [
    row("1309", "🎵 TikTok | 👀Visualizações em Live | 🕐30 Min | ⚡️Início de 0-5 Min", 49.98, { averageMinutesPer1000: 41, category: "TikTok Live" }),
    row("1310", "🎵 TikTok | 👀Visualizações em Live | 🕐60 Min | ⚡️Início de 0-5 Min", 99.95, { averageMinutesPer1000: 70, category: "TikTok Live" }),
    row("1312", "🎵 TikTok | 👀Visualizações em Live | 🕐2 Hr | ⚡️Início de 0-5 Min", 199.89, { averageMinutesPer1000: 130, category: "TikTok Live" }),
  ];
  const req = { quantity: 100, link: "https://vt.tiktok.com/abc/" };

  it("reads the stream length, not the start time", async () => {
    const { liveDurationMinutes } = await import("../src/lib/peakerr-routing");
    expect(liveDurationMinutes(rows[0].name)).toBe(30);
    expect(liveDurationMinutes(rows[2].name)).toBe(120);
    expect(liveDurationMinutes("Espectadores ao Vivo TikTok Live (60 Minutos)")).toBe(60);
  });

  it("never sells a shorter (cheaper) live than the one the customer bought", () => {
    expect(cheapestCompatibleService(live("30 Minutos"), req, rows)?.service.service).toBe("1309");
    expect(cheapestCompatibleService(live("60 Minutos"), req, rows)?.service.service).toBe("1310");
    expect(cheapestCompatibleService(live("2 Horas"), req, rows)?.service.service).toBe("1312");
    expect(cheapestCompatibleService(live("90 Minutos"), req, rows)).toBeUndefined();
  });
});

describe("FonteSMM without published average", () => {
  it("accepts an instant-start (⚡) service as the cheapest when no average time is published", () => {
    const followers = { ...baseProduct, name: "Seguidores Instagram Brasileiros", metricType: "followers" };
    const rows = [
      row("proven", "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | ⚡", 12, { averageMinutesPer1000: 60 }),
      row("fast", "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | 🥇AQ | ⚡", 9, { fastStart: true }),
      row("unknown", "📷 Instagram | 👤Seguidores | 🇧🇷Brasil", 5),
    ];
    expect(cheapestCompatibleService(followers, request, rows)?.service.service).toBe("fast");
  });
});
