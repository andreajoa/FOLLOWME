import { beforeEach, describe, expect, it, vi } from "vitest";
import { deliveredCount, toClientOrder, toClientSubscription } from "../src/lib/client-order";

// Pedido de exemplo como fica no banco depois de vinculado ao fornecedor.
function sampleOrder(over: Partial<Record<string, unknown>> = {}) {
  return {
    id: 5,
    userId: "u_cliente",
    serviceId: 12,
    providerId: "prov_peakerr",
    providerOrderId: "99990001",
    subscriptionId: null,
    link: "https://www.instagram.com/reel/EXEMPLO000/",
    quantity: 1000,
    charge: 9.9,
    cost: 4.3615,
    profit: 5.5385,
    startCount: 120,
    remains: 1000,
    status: "PROCESSING",
    dripfeed: false,
    runs: null,
    interval: null,
    comments: null,
    username: null,
    answerNumber: null,
    refillStatus: null,
    refillRequestedAt: null,
    dispatchAttempts: JSON.stringify([{ providerName: "Peakerr", providerOrderId: "99990001", source: "manual_link" }]),
    lastError: "Peakerr: Not enough funds on balance",
    failoverUsed: true,
    source: "WEB",
    createdAt: new Date("2026-12-01T14:20:00Z"),
    updatedAt: new Date("2026-12-02T18:00:00Z"),
    service: { id: 12, name: "Curtidas Instagram Brasileiras Reais | Instantâneo", refill: false, refillDays: 30, cancel: false },
    ...over,
  };
}

const FORBIDDEN = ["peakerr", "99990001", "providerId", "providerOrderId", "dispatchAttempts", "lastError", "cost", "profit", "failoverUsed", "funds", "userId"];

function assertNoSupplierData(payload: unknown) {
  const json = JSON.stringify(payload).toLowerCase();
  for (const word of FORBIDDEN) {
    expect(json, `vazou "${word}" para o cliente`).not.toContain(word.toLowerCase());
  }
}

describe("painel da cliente: só dados do FollowMe", () => {
  it("pedido entregue ao cliente não tem fornecedor, ID externo, custo, lucro nem erro interno", () => {
    const view = toClientOrder(sampleOrder({ status: "IN_PROGRESS", remains: 650 }) as never);
    assertNoSupplierData(view);
    expect(Object.keys(view).sort()).toEqual(
      ["charge", "createdAt", "delivered", "deliveredPercent", "dripfeed", "id", "interval", "link", "quantity", "refillStatus", "remains", "runs", "service", "source", "startCount", "status", "updatedAt"].sort()
    );
  });

  it("falha interna aparece para o cliente só como 'na fila'", () => {
    const view = toClientOrder(sampleOrder({ status: "FAILED", providerOrderId: null }) as never);
    expect(view.status).toBe("PENDING");
    expect(view.delivered).toBe(0);
    assertNoSupplierData(view);
  });

  it("assinatura entregue ao cliente não tem fornecedor", () => {
    const view = toClientSubscription({
      id: 1, username: "cliente_teste", min: 50, max: 100, posts: 5, oldPosts: 0, delay: 0, expiry: null,
      postsDelivered: 2, status: "ACTIVE", createdAt: new Date(),
      service: { id: 3, name: "Curtidas automáticas", rate: 9 },
      ...({ providerId: "prov_peakerr", providerOrderId: "777" } as object),
    } as never);
    assertNoSupplierData(view);
    expect(view).not.toHaveProperty("providerOrderId");
  });
});

describe("painel da cliente: quantidade entregue correta em cada fase", () => {
  const cases: Array<[string, number, number, number, number]> = [
    // status, remains informado pelo fornecedor, entregues, faltam, %
    ["PENDING", 1000, 0, 1000, 0],
    ["PROCESSING", 1000, 0, 1000, 0],
    ["PROCESSING", 0, 0, 1000, 0], // fornecedor ainda sem contagem: nunca mostrar como entregue
    ["IN_PROGRESS", 650, 350, 650, 35],
    ["IN_PROGRESS", 1, 999, 1, 100],
    ["COMPLETED", 0, 1000, 0, 100],
    ["COMPLETED", 37, 1000, 0, 100],
    ["PARTIAL", 200, 800, 200, 80],
    ["CANCELED", 1000, 0, 1000, 0],
  ];
  for (const [status, remains, delivered, left, pct] of cases) {
    it(`${status} com remains=${remains} → ${delivered} entregues, faltam ${left}`, () => {
      const view = toClientOrder(sampleOrder({ status, remains }) as never);
      expect(view.delivered).toBe(delivered);
      expect(view.remains).toBe(left);
      expect(view.deliveredPercent).toBe(pct);
      expect(deliveredCount({ quantity: 1000, remains, status })).toBe(delivered);
    });
  }
});

// ── Rotas reais que alimentam o painel dela ──
const findMany = vi.fn();
const syncSpy = vi.fn();
vi.mock("@/lib/auth", () => ({
  getCurrentUser: vi.fn(async () => ({ id: "u_cliente", role: "USER", balance: 0.1 })),
  getRequestPreferences: vi.fn(async () => ({ locale: "pt", currency: "BRL" })),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    order: { findMany: (...a: unknown[]) => findMany(...a) },
    subscription: { findMany: (...a: unknown[]) => findMany(...a) },
    user: { findUnique: vi.fn(async () => ({ balance: 0.1, totalSpent: 9.9 })) },
  },
}));
vi.mock("@/lib/order-service", () => ({
  syncActiveOrdersWithProviders: (...a: unknown[]) => syncSpy(...a),
  placeSingleOrder: vi.fn(),
}));

describe("rotas do painel da cliente", () => {
  beforeEach(() => {
    findMany.mockReset();
    syncSpy.mockReset();
    syncSpy.mockResolvedValue({ scanned: 1, updated: 1, refunded: 0, errors: 0 });
  });

  it("GET /api/orders?live=1 atualiza só os pedidos dela e devolve dados limpos com a entrega", async () => {
    findMany.mockResolvedValue([sampleOrder({ status: "IN_PROGRESS", remains: 650 })]);
    const { GET } = await import("../src/app/api/orders/route");
    const { NextRequest } = await import("next/server");
    const res = await GET(new NextRequest("https://www.followm.click/api/orders?live=1"));
    const body = (await res.json()) as { orders: Array<Record<string, unknown>> };

    expect(syncSpy).toHaveBeenCalledWith(10, { userId: "u_cliente", staleMs: 15000 });
    expect(findMany.mock.calls[0][0].where.userId).toBe("u_cliente");
    expect(body.orders).toHaveLength(1);
    expect(body.orders[0]).toMatchObject({ id: 5, quantity: 1000, delivered: 350, remains: 650, deliveredPercent: 35, status: "IN_PROGRESS" });
    assertNoSupplierData(body);
  });

  it("GET /api/orders sem live não consulta fornecedor", async () => {
    findMany.mockResolvedValue([sampleOrder()]);
    const { GET } = await import("../src/app/api/orders/route");
    const { NextRequest } = await import("next/server");
    await GET(new NextRequest("https://www.followm.click/api/orders"));
    expect(syncSpy).not.toHaveBeenCalled();
  });

  it("página Meus Pedidos entrega ao navegador só dados limpos", async () => {
    findMany.mockResolvedValue([sampleOrder({ status: "COMPLETED", remains: 0 })]);
    const { default: Page } = await import("../src/app/painel/pedidos/page");
    const el = (await Page()) as { props: { initialOrders: Array<Record<string, unknown>> } };
    expect(el.props.initialOrders[0]).toMatchObject({ delivered: 1000, deliveredPercent: 100, status: "COMPLETED" });
    assertNoSupplierData(el.props.initialOrders);
  });

  it("GET /api/subscriptions devolve assinaturas sem fornecedor", async () => {
    findMany.mockResolvedValue([
      { id: 1, userId: "u_cliente", serviceId: 3, providerId: "prov_peakerr", providerOrderId: "777", username: "cliente_teste", min: 50, max: 100, posts: 5, oldPosts: 0, delay: 0, expiry: null, postsDelivered: 2, status: "ACTIVE", createdAt: new Date(), updatedAt: new Date(), service: { id: 3, name: "Curtidas automáticas", rate: 9, min: 50, max: 100 } },
    ]);
    const { GET } = await import("../src/app/api/subscriptions/route");
    const res = await GET();
    assertNoSupplierData(await res.json());
  });
});

describe("tela de novo pedido", () => {
  it("não envia o custo do fornecedor ao navegador", async () => {
    const fs = await import("fs");
    const src = fs.readFileSync("src/app/painel/page.tsx", "utf8");
    expect(src).not.toMatch(/providerRate:\s*s\.providerRate/);
  });
});
