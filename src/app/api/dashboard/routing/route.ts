import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { fetchProviderBalance, fetchProviderServices, type RemoteSmmService } from "@/lib/smm-provider";
import { isRealProvider } from "@/lib/provider-guard";
import { suggestRemoteService } from "@/lib/service-matching";
import { processDispatchQueue } from "@/lib/order-service";
import { cheapestCompatibleService, isLiveAutoRouteProvider, usesPeakerrPricing } from "@/lib/peakerr-routing";

export const dynamic = "force-dynamic";

const catalogCache = new Map<string, { at: number; list: RemoteSmmService[] }>();
async function catalogOf(p: { id: string; name: string; apiUrl: string; apiKey: string; mode: string }) {
  const hit = catalogCache.get(p.id);
  if (hit && Date.now() - hit.at < 10 * 60 * 1000) return hit.list;
  const list = await fetchProviderServices(p);
  catalogCache.set(p.id, { at: Date.now(), list });
  return list;
}

async function requireAdmin() {
  const admin = await getCurrentUser();
  return admin && admin.role === "ADMIN" ? admin : null;
}

/** Situação de cada serviço à venda: ligado a fornecedor real ou não, com sugestão do equivalente. */
export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }

  const [providers, services, simulatedOrders] = await Promise.all([
    prisma.provider.findMany({ orderBy: [{ priority: "asc" }, { createdAt: "asc" }] }),
    prisma.service.findMany({
      where: { isActive: true },
      include: {
        provider: true,
        category: { select: { name: true, network: true } },
        fallbacks: { where: { isActive: true }, include: { provider: true } },
      },
      orderBy: [{ categoryId: "asc" }, { id: "asc" }],
    }),
    prisma.order.findMany({
      where: {
        provider: { mode: { not: "LIVE" } },
        status: { in: ["PENDING", "PROCESSING", "IN_PROGRESS", "COMPLETED", "PARTIAL"] },
        user: { role: { not: "ADMIN" } },
      },
      include: {
        user: { select: { name: true, email: true } },
        service: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  const realProviders = providers.filter((p) => isRealProvider(p));
  const catalogs = new Map<string, RemoteSmmService[]>();
  const providerInfo = [];
  for (const p of providers) {
    let balance: number | null = null;
    let currency: string | null = null;
    let catalogSize: number | null = null;
    let error: string | null = null;
    if (isRealProvider(p)) {
      try {
        const b = await fetchProviderBalance(p);
        balance = b.balance;
        currency = b.currency;
        const list = await catalogOf(p);
        catalogs.set(p.id, list);
        catalogSize = list.length;
      } catch (err) {
        error = err instanceof Error ? err.message : "Falha ao consultar fornecedor.";
      }
    }
    providerInfo.push({
      id: p.id,
      name: p.name,
      mode: p.mode,
      isActive: p.isActive,
      real: isRealProvider(p),
      currencyRate: p.currencyRate,
      balance,
      currency,
      catalogSize,
      error,
    });
  }

  // Já vem ordenado por prioridade: FonteSMM (1º chamado) antes do Peakerr.
  const livePeakerrs = providers.filter((p) => isLiveAutoRouteProvider(p) && catalogs.has(p.id));

  /**
   * Seguidores/curtidas/views comuns são vendidos pela rota automática (order-service):
   * no pedido, o site chama primeiro o fornecedor de maior prioridade (FonteSMM) com o serviço
   * MAIS BARATO compatível (país, gênero, reposição, cancelamento, tipo, entrega em 24 h) e, se
   * ele não tiver compatível ou falhar, o próximo (Peakerr). Aqui mostramos o 1º chamado.
   */
  const autoRouteFor = (s: (typeof services)[number], quantity: number) => {
    let best: { providerName: string; providerServiceId: string; remoteName: string; costPer1000Brl: number } | null = null;
    for (const p of livePeakerrs) {
      const route = cheapestCompatibleService(s, { quantity, link: "" }, catalogs.get(p.id)!);
      if (!route) continue;
      const cost = Math.round(route.service.rate * Math.max(0.01, p.currencyRate) * 10000) / 10000;
      if (!best) {
        best = { providerName: p.name, providerServiceId: route.service.service, remoteName: route.service.name, costPer1000Brl: cost };
      }
    }
    return best;
  };

  const rows = services.map((s) => {
    const automatic = usesPeakerrPricing(s) && livePeakerrs.length > 0;
    const sampleQty = Math.min(s.max, Math.max(s.min, 1000));
    const autoRoute = automatic ? autoRouteFor(s, sampleQty) : null;
    const autoRouteAtMin = automatic ? autoRouteFor(s, s.min) : null;
    const fixedReal =
      (isRealProvider(s.provider) && Boolean(s.providerServiceId)) ||
      s.fallbacks.some((fb) => isRealProvider(fb.provider) && Boolean(fb.providerServiceId));
    // Automático: o mais barato compatível; sem compatível, o pedido usa o ID fixo real (order-service).
    const routedReal = automatic ? Boolean(autoRoute && autoRouteAtMin) || fixedReal : fixedReal;
    const suggestions = routedReal || automatic
      ? []
      : realProviders
          .map((p) => {
            const list = catalogs.get(p.id);
            if (!list) return null;
            const sug = suggestRemoteService(
              {
                id: s.id,
                name: s.name,
                metricType: s.metricType,
                type: s.type,
                rate: s.rate,
                min: s.min,
                max: s.max,
                refill: s.refill,
                network: s.category.network,
                categoryName: s.category.name,
              },
              list,
              p.currencyRate
            );
            return sug ? { providerId: p.id, providerName: p.name, ...sug } : null;
          })
          .filter(Boolean)
          .sort((a, b) => (b!.score ?? 0) - (a!.score ?? 0));
    return {
      id: s.id,
      name: s.name,
      network: s.category.network,
      categoryName: s.category.name,
      metricType: s.metricType,
      type: s.type,
      salePer1000Brl: s.rate,
      min: s.min,
      max: s.max,
      routedReal,
      routeMode: automatic && autoRoute && autoRouteAtMin ? "auto-cheapest" : automatic && !fixedReal ? "auto-cheapest" : "fixed",
      autoRoute: autoRoute
        ? {
            ...autoRoute,
            sampleQuantity: sampleQty,
            availableAtMin: Boolean(autoRouteAtMin),
            marginPercent: s.rate > 0 ? Math.round(((s.rate - autoRoute.costPer1000Brl) / s.rate) * 1000) / 10 : null,
            markupPercent: autoRoute.costPer1000Brl > 0 ? Math.round(((s.rate - autoRoute.costPer1000Brl) / autoRoute.costPer1000Brl) * 1000) / 10 : null,
          }
        : null,
      currentProvider: s.provider ? { name: s.provider.name, mode: s.provider.mode } : null,
      currentProviderServiceId: s.providerServiceId,
      suggestion: suggestions[0] ?? null,
    };
  });

  return NextResponse.json({
    providers: providerInfo,
    services: rows,
    summary: {
      total: rows.length,
      routedReal: rows.filter((r) => r.routedReal).length,
      notRouted: rows.filter((r) => !r.routedReal).length,
      withConfidentSuggestion: rows.filter((r) => !r.routedReal && r.suggestion?.confident).length,
    },
    simulatedOrders: simulatedOrders.map((o) => ({
      id: o.id,
      userName: o.user.name,
      userEmail: o.user.email,
      serviceName: o.service.name,
      quantity: o.quantity,
      charge: o.charge,
      status: o.status,
      link: o.link,
      createdAt: o.createdAt.toISOString(),
    })),
  });
}

const applySchema = z.object({
  action: z.literal("apply"),
  items: z
    .array(
      z.object({
        serviceId: z.coerce.number().int().positive(),
        providerId: z.string().min(1),
        providerServiceId: z.string().trim().min(1).max(40),
      })
    )
    .min(1)
    .max(500),
});

/** Liga serviços do site ao fornecedor real (custo e limites vêm do catálogo do fornecedor). */
export async function POST(req: NextRequest) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }
  const parsed = applySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const providerIds = Array.from(new Set(parsed.data.items.map((i) => i.providerId)));
  const providers = await prisma.provider.findMany({ where: { id: { in: providerIds } } });
  const byId = new Map(providers.map((p) => [p.id, p]));

  let applied = 0;
  const errors: string[] = [];
  for (const item of parsed.data.items) {
    const p = byId.get(item.providerId);
    if (!p || !isRealProvider(p)) {
      errors.push(`Serviço ${item.serviceId}: fornecedor não é real (LIVE).`);
      continue;
    }
    let remote: RemoteSmmService | undefined;
    try {
      remote = (await catalogOf(p)).find((r) => r.service === item.providerServiceId);
    } catch (err) {
      errors.push(`${p.name}: ${err instanceof Error ? err.message : "catálogo indisponível"}`);
      continue;
    }
    if (!remote) {
      errors.push(`Serviço ${item.serviceId}: ID ${item.providerServiceId} não existe em ${p.name}.`);
      continue;
    }
    const svc = await prisma.service.findUnique({ where: { id: item.serviceId } });
    if (!svc) continue;
    const costPer1000Brl = Math.round(remote.rate * Math.max(0.01, p.currencyRate) * 10000) / 10000;
    await prisma.service.update({
      where: { id: svc.id },
      data: {
        providerId: p.id,
        providerServiceId: remote.service,
        providerRate: costPer1000Brl,
        min: Math.max(svc.min, remote.min),
        max: Math.max(Math.max(svc.min, remote.min), Math.min(svc.max, remote.max)),
      },
    });
    applied += 1;
  }

  // Pedidos parados esperando fornecedor saem na hora.
  const queue = await processDispatchQueue(25).catch(() => null);

  return NextResponse.json({ ok: true, applied, errors, queue });
}
