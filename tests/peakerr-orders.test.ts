import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { placeSingleOrder, processDispatchQueue } from "../src/lib/order-service";

const { db } = vi.hoisted(() => ({
  db: {
    service: { findUnique: vi.fn(), findMany: vi.fn() },
    provider: { findMany: vi.fn() },
    user: { findUnique: vi.fn(), updateMany: vi.fn() },
    order: { create: vi.fn(), update: vi.fn(), updateMany: vi.fn(), findMany: vi.fn() },
    $transaction: vi.fn(),
  },
}));
vi.mock("../src/lib/prisma", () => ({ prisma: db }));
vi.mock("../src/lib/settings", () => ({ getSiteSettings: async () => ({ usdRate: 5, eurRate: 6 }) }));
vi.mock("../src/lib/owner-alerts", () => ({
  notifyOwnerOrderPlaced: vi.fn(async () => undefined),
  notifyOwnerPaymentConfirmed: vi.fn(async () => undefined),
}));

const product = {
  id: 8, name: "Curtidas Instagram Brasileiras", metricType: "likes",
  type: "DEFAULT", isActive: true, category: { network: "instagram", name: "Instagram" },
  providerId: "old", providerServiceId: "old-service", providerRate: 6, fallbacks: [],
  rate: 10, min: 10, max: 10000, dripfeed: true, refill: false, refillDays: 0, cancel: false,
};
const request = { userId: "customer", serviceId: product.id, quantity: 1000, link: "https://www.instagram.com/p/abc/" };
const offered = [
  { service: "wrong-country", name: "IG Likes [USA] [10K/D] [Instant]", rate: "0.01" },
  { service: "over-24h", name: "IG Likes [Brazil] [500/D] | Start: 0-1 hours | Speed: 500/D", rate: "0.05" },
  { service: "best", name: "IG Likes [Brazil] [10K/D] [Instant]", rate: "0.50" },
  { service: "expensive", name: "IG Likes [Brazil] [10K/D] [Instant]", rate: "0.75" },
].map((service) => ({ category: "Instagram Likes", type: "Default", min: "10", max: "10000", dripfeed: true, ...service }));

let providerIndex = 0;
function useCatalog(entries: typeof offered) {
  db.provider.findMany.mockResolvedValue([{
    id: `peakerr-${++providerIndex}`, name: "Peakerr", mode: "LIVE", isActive: true,
    currencyRate: 5, apiUrl: "https://peakerr.com/api/v2", apiKey: "test",
  }]);
  const submit = vi.fn();
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init: RequestInit) => {
    const params = new URLSearchParams(String(init.body));
    const action = params.get("action");
    if (action === "services") return Response.json(entries);
    if (action === "balance") return Response.json({ balance: "0.60", currency: "USD" });
    if (action === "add") {
      submit(Object.fromEntries(params));
      return Response.json({ order: "remote-1" });
    }
    throw new Error("Unexpected action");
  }));
  return submit;
}

describe("Peakerr order dispatch", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    db.service.findUnique.mockResolvedValue(product);
    db.user.findUnique.mockResolvedValue({ id: "customer", status: "ACTIVE", role: "USER" });
    db.user.updateMany.mockResolvedValue({ count: 1 });
    db.order.create.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.update.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.updateMany.mockResolvedValue({ count: 1 });
    db.$transaction.mockImplementation((fn) => fn(db));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("dispatches the selected Peakerr SKU and records its cost without changing the customer price", async () => {
    const submit = useCatalog(offered);
    await placeSingleOrder(request);
    expect(db.order.create.mock.calls[0][0].data).toMatchObject({ charge: 10, cost: 2.5, profit: 7.5, status: "PROCESSING" });
    expect(submit).toHaveBeenCalledOnce();
    expect(submit).toHaveBeenCalledWith(expect.objectContaining({ service: "best", quantity: "1000" }));
  });

  it("rejects before charging when all available SKUs fail the requested country or SLA", async () => {
    const submit = useCatalog(offered.slice(0, 2));
    await expect(placeSingleOrder(request)).rejects.toThrow("nenhum valor foi cobrado");
    expect(db.$transaction).not.toHaveBeenCalled();
    expect(submit).not.toHaveBeenCalled();
  });

  it("calculates retry funding at the current rate and claims the order before dispatching", async () => {
    db.order.findMany.mockResolvedValue([{
      ...request, id: 9, status: "FAILED", lastError: "insufficient funds", updatedAt: new Date(),
      providerOrderId: null, dripfeed: true, quantity: 1000, runs: 2, interval: 30,
      charge: 10, cost: 6, user: { role: "USER" }, service: product,
    }]);
    const submit = useCatalog(offered);
    const result = await processDispatchQueue();
    expect(result.dispatched).toBe(1);
    expect(db.order.updateMany.mock.invocationCallOrder[0]).toBeLessThan(submit.mock.invocationCallOrder[0]);
    expect(submit).toHaveBeenCalledWith(expect.objectContaining({ service: "best", quantity: "500", runs: "2" }));
    expect(db.order.updateMany.mock.calls[1][0].data).toMatchObject({ cost: 2.5, profit: 7.5 });
  });
});

describe("FonteSMM first, Peakerr as backup", () => {
  const fonteCatalog = [
    { service: "1962", name: "📷 Instagram | ❤️Curtidas | 🇧🇷Brasileiras | 🥇AQ | ⚡", category: "Instagram | Curtidas Brasileiras", type: "Default", rate: "3.00", min: 10, max: 10000, dripfeed: true, refill: false, cancel: false },
    { service: "1803", name: "📷 Instagram | ❤️Curtidas | 🌍Mundial | ⚡", category: "Instagram | Curtidas Mundiais", type: "Default", rate: "0.50", min: 10, max: 10000, dripfeed: true, refill: false, cancel: false },
  ];
  const servicesPage = `<table><tr data-filter-table-category-id="1"><td data-filter-table-service-id="1962">x</td>
    <td class="nowrap"><div class="guarantee-badge">Guarantee</div></td><td class="nowrap">1 hora 10 minutos</td></tr></table>`;

  function useTwoProviders(fonteAdd: () => Response) {
    db.provider.findMany.mockResolvedValue([
      { id: "peakerr", name: "Peakerr", mode: "LIVE", isActive: true, priority: 10, currencyRate: 5, apiUrl: "https://peakerr.com/api/v2", apiKey: "p" },
      { id: "fonte", name: "FonteSMM", mode: "LIVE", isActive: true, priority: 1, currencyRate: 1, apiUrl: "https://fontesmm.com/api/v2", apiKey: "f" },
    ]);
    const calls: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      if (String(url).endsWith("/services")) return new Response(servicesPage);
      const host = new URL(String(url)).hostname;
      const params = new URLSearchParams(String(init?.body));
      const action = params.get("action");
      if (action === "services") return Response.json(host === "fontesmm.com" ? fonteCatalog : offered);
      if (action === "balance") return Response.json({ balance: "100", currency: host === "fontesmm.com" ? "BRL" : "USD" });
      if (action === "add") {
        calls.push(`${host}:${params.get("service")}`);
        return host === "fontesmm.com" ? fonteAdd() : Response.json({ order: "peakerr-1" });
      }
      throw new Error("Unexpected action");
    }));
    return calls;
  }

  beforeEach(() => {
    vi.resetAllMocks();
    db.service.findUnique.mockResolvedValue({ ...product, id: 81 + Math.floor(Math.random() * 1000) });
    db.user.findUnique.mockResolvedValue({ id: "customer", status: "ACTIVE", role: "USER" });
    db.user.updateMany.mockResolvedValue({ count: 1 });
    db.order.create.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.update.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.updateMany.mockResolvedValue({ count: 1 });
    db.$transaction.mockImplementation((fn) => fn(db));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("calls FonteSMM first with its cheapest compatible service (BR, proven delivery time)", async () => {
    const calls = useTwoProviders(() => Response.json({ order: "fonte-1" }));
    await placeSingleOrder(request);
    expect(calls).toEqual(["fontesmm.com:1962"]);
    expect(db.order.create.mock.calls[0][0].data).toMatchObject({ providerId: "fonte", cost: 3, profit: 7 });
  });

  it("falls back to the cheapest Peakerr service when FonteSMM has no balance, recording the real cost", async () => {
    const calls = useTwoProviders(() => Response.json({ error: "Not enough funds on balance" }));
    await placeSingleOrder(request);
    expect(calls).toEqual(["fontesmm.com:1962", "peakerr.com:best"]);
    expect(db.order.update.mock.calls[0][0].data).toMatchObject({ providerId: "peakerr", cost: 2.5, profit: 7.5, failoverUsed: true });
  });
});

describe("FonteSMM catalog flags", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("reads refill from the name (♻️R30) and marks ⚡ as instant start", async () => {
    const { fetchProviderServices } = await import("../src/lib/smm-provider");
    vi.stubGlobal("fetch", vi.fn(async (url: string) => String(url).endsWith("/services")
      ? new Response("")
      : Response.json([
        { service: 1962, name: "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | 🥇AQ | ♻️R30| ⚡", type: "Default", category: "c", rate: "12.95", min: 50, max: 1000, refill: false },
        { service: 1940, name: "📷 Instagram | 👤Seguidores | 🇧🇷Brasil | 🥇HQ", type: "Default", category: "c", rate: "17.14", min: 50, max: 1000, refill: false },
      ])));
    const list = await fetchProviderServices({ id: "f2", name: "FonteSMM", mode: "LIVE", apiUrl: "https://www.fontesmm.com/api/v2", apiKey: "k" });
    expect(list.map((s) => [s.service, s.refill, s.fastStart])).toEqual([["1962", true, true], ["1940", false, false]]);
  });
});

describe("Never sell at a loss", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    db.service.findUnique.mockResolvedValue({ ...product, id: 5000 + Math.floor(Math.random() * 1000), rate: 2.8 });
    db.user.findUnique.mockResolvedValue({ id: "customer", status: "ACTIVE", role: "USER" });
    db.user.updateMany.mockResolvedValue({ count: 1 });
    db.order.create.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.update.mockImplementation(async ({ data }) => ({ ...data, id: 9, service: product }));
    db.order.updateMany.mockResolvedValue({ count: 1 });
    db.$transaction.mockImplementation((fn) => fn(db));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("skips FonteSMM when its cost is above the sale price and uses the cheaper provider", async () => {
    db.provider.findMany.mockResolvedValue([
      { id: "peakerr-loss", name: "Peakerr", mode: "LIVE", isActive: true, priority: 10, currencyRate: 5, apiUrl: "https://peakerr.com/api/v2", apiKey: "p" },
      { id: "fonte-loss", name: "FonteSMM", mode: "LIVE", isActive: true, priority: 1, currencyRate: 1, apiUrl: "https://fontesmm.com/api/v2", apiKey: "f" },
    ]);
    const calls: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      if (String(url).endsWith("/services")) return new Response("");
      const host = new URL(String(url)).hostname;
      const params = new URLSearchParams(String(init?.body));
      if (params.get("action") === "services") return Response.json(host === "fontesmm.com"
        ? [{ service: 7, name: "📷 Instagram | ❤️Curtidas | 🇧🇷Brasileiras | ⚡", category: "c", type: "Default", rate: "3.00", min: 10, max: 10000 }]
        : [{ service: "cheap", name: "IG Likes [Brazil] [10K/D] [Instant]", category: "Instagram Likes", type: "Default", rate: "0.40", min: 10, max: 10000 }]);
      if (params.get("action") === "add") { calls.push(`${host}:${params.get("service")}`); return Response.json({ order: "1" }); }
      throw new Error("Unexpected");
    }));
    await placeSingleOrder(request);
    expect(calls).toEqual(["peakerr.com:cheap"]);
  });
});
