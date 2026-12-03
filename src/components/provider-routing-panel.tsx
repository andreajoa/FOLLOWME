"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Link2, RefreshCw, ShieldAlert } from "lucide-react";
import { formatBRL, formatInt } from "@/lib/format";

interface ProviderInfo {
  id: string;
  name: string;
  mode: string;
  isActive: boolean;
  real: boolean;
  currencyRate: number;
  balance: number | null;
  currency: string | null;
  catalogSize: number | null;
  error: string | null;
}

interface Suggestion {
  providerId: string;
  providerName: string;
  providerServiceId: string;
  remoteName: string;
  remoteCategory: string;
  remoteRate: number;
  costPer1000Brl: number;
  salePer1000Brl: number;
  marginPercent: number;
  min: number;
  max: number;
  refill: boolean;
  score: number;
  confident: boolean;
}

interface ServiceRow {
  id: number;
  name: string;
  network: string;
  categoryName: string;
  metricType: string;
  type: string;
  salePer1000Brl: number;
  min: number;
  max: number;
  routedReal: boolean;
  routeMode: "auto-cheapest" | "fixed";
  autoRoute: {
    providerName: string;
    providerServiceId: string;
    remoteName: string;
    costPer1000Brl: number;
    sampleQuantity: number;
    availableAtMin: boolean;
    marginPercent: number | null;
    markupPercent: number | null;
  } | null;
  currentProvider: { name: string; mode: string } | null;
  currentProviderServiceId: string | null;
  suggestion: Suggestion | null;
}

interface RoutingPayload {
  providers: ProviderInfo[];
  services: ServiceRow[];
  summary: { total: number; routedReal: number; notRouted: number; withConfidentSuggestion: number };
  simulatedOrders: Array<{
    id: number;
    userName: string;
    userEmail: string;
    serviceName: string;
    quantity: number;
    charge: number;
    status: string;
    link: string;
    createdAt: string;
  }>;
}

const CARD = "rounded-2xl border border-[#2e244d] bg-[#16102b]";

export function ProviderRoutingPanel() {
  const [data, setData] = useState<RoutingPayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Record<number, boolean>>({});
  const [manualIds, setManualIds] = useState<Record<number, string>>({});
  const [manualProvider, setManualProvider] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [showRouted, setShowRouted] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dashboard/routing", { cache: "no-store" });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        setError(json?.error || "Não foi possível carregar os fornecedores.");
        return;
      }
      setError("");
      const payload = json as RoutingPayload;
      setData(payload);
      const sel: Record<number, boolean> = {};
      for (const s of payload.services) {
        if (!s.routedReal && s.suggestion?.confident) sel[s.id] = true;
      }
      setSelected(sel);
      const firstReal = payload.providers.find((p) => p.real);
      setManualProvider((cur) => cur || firstReal?.id || "");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const realProviders = useMemo(() => (data?.providers || []).filter((p) => p.real), [data]);

  async function apply() {
    if (!data) return;
    const items: Array<{ serviceId: number; providerId: string; providerServiceId: string }> = [];
    for (const s of data.services) {
      const manual = manualIds[s.id]?.trim();
      if (manual && manualProvider) {
        items.push({ serviceId: s.id, providerId: manualProvider, providerServiceId: manual });
      } else if (selected[s.id] && s.suggestion) {
        items.push({
          serviceId: s.id,
          providerId: s.suggestion.providerId,
          providerServiceId: s.suggestion.providerServiceId,
        });
      }
    }
    if (items.length === 0) {
      setNotice({ ok: false, text: "Marque ao menos um serviço ou digite um ID manual." });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/dashboard/routing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "apply", items }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ ok: false, text: json.error || "Falha ao ligar serviços." });
        return;
      }
      const q = json.queue ? ` · fila: ${json.queue.dispatched} pedido(s) enviados agora` : "";
      setNotice({
        ok: (json.errors || []).length === 0,
        text: `${json.applied} serviço(s) ligados ao fornecedor real${q}.${
          json.errors?.length ? " Avisos: " + json.errors.join(" | ") : ""
        }`,
      });
      setManualIds({});
      await load();
    } finally {
      setBusy(false);
    }
  }

  if (!data) {
    return (
      <div className={`${CARD} p-10 text-center font-mono text-xs text-[#8b80a6]`}>
        {error || "Consultando fornecedores e catálogo…"}
      </div>
    );
  }

  const pending = data.services.filter((s) => !s.routedReal);
  const shown = showRouted ? data.services : pending;
  const selectedCount =
    Object.values(selected).filter(Boolean).length +
    Object.values(manualIds).filter((v) => v.trim()).length;

  return (
    <div className="space-y-5">
      {data.summary.notRouted > 0 ? (
        <div className="rounded-2xl border border-[#EF4444]/60 bg-[#EF4444]/10 p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#F87171]" />
            <div>
              <div className="font-bold text-white">
                {data.summary.notRouted} de {data.summary.total} serviços estão BLOQUEADOS para venda: sem fornecedor real.
              </div>
              <p className="mt-1 text-[12px] text-[#fecaca]">
                O site não vende nem cobra esses serviços até você ligá-los a um fornecedor real abaixo. O fornecedor
                simulado nunca mais recebe pedido de cliente.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#10B981]/50 bg-[#10B981]/10 p-4 font-bold text-[#34D399]">
          <CheckCircle2 className="mr-2 inline h-4 w-4" />
          Todos os {data.summary.total} serviços estão ligados a fornecedor real.
        </div>
      )}

      {data.simulatedOrders.length > 0 && (
        <div className={`${CARD} overflow-hidden border-[#EF4444]/50`}>
          <div className="p-4 border-b border-[#281f45]">
            <div className="flex items-center gap-2 font-bold text-[#F87171]">
              <AlertTriangle className="h-4 w-4" /> Pedidos de clientes que foram para o simulado (não foram entregues)
            </div>
            <p className="mt-1 text-[11px] text-[#c9bfe3]">
              Em “Solicitações & Perfis”, clique em Reenviar no pedido: escolha o fornecedor real para enviar agora, ou
              vincule o ID se você já fez o pedido direto no fornecedor.
            </p>
          </div>
          <ul className="divide-y divide-[#241b40]">
            {data.simulatedOrders.map((o) => (
              <li key={o.id} className="px-4 py-2.5 text-[12px] text-white">
                #{o.id} · {o.userName} ({o.userEmail}) · {o.serviceName} · {formatInt(o.quantity)} un. ·{" "}
                {formatBRL(o.charge)} · <span className="font-mono text-[#fbbf24]">{o.status}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {data.providers.map((p) => (
          <div key={p.id} className={`${CARD} p-4`}>
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-white">{p.name}</div>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                  p.real ? "bg-[#10B981]/20 text-[#34D399]" : "bg-[#EF4444]/20 text-[#F87171]"
                }`}
              >
                {p.real ? "REAL · LIVE" : p.mode === "SIMULATED" ? "SIMULADO · BLOQUEADO" : "INATIVO"}
              </span>
            </div>
            {p.real && (
              <div className="mt-2 font-mono text-[11px] text-[#c9bfe3]">
                Saldo: <span className="font-bold text-white">{p.balance !== null ? `${p.currency} ${p.balance.toFixed(3)}` : "—"}</span>
                {" · "}
                Catálogo: {p.catalogSize ?? "—"} serviços · câmbio {p.currencyRate}
                {p.error && <div className="mt-1 text-[#F87171]">{p.error}</div>}
              </div>
            )}
          </div>
        ))}
        {realProviders.length === 0 && (
          <div className="rounded-2xl border border-[#f8d449]/60 bg-[#f8d449]/10 p-4 text-[12px] text-[#fde68a] md:col-span-3">
            Nenhum fornecedor real cadastrado. Vá em <b>/admin → Provedores</b>, use o atalho <b>Peakerr (USD)</b>, cole
            a chave de API do Peakerr e salve. Depois volte aqui e clique em Atualizar.
          </div>
        )}
      </div>

      <div className={`${CARD} overflow-hidden`}>
        <div className="flex flex-col gap-3 border-b border-[#281f45] p-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#f8d449]">
              Ligar serviços ao fornecedor real
            </span>
            <h2 className="mt-0.5 text-base font-bold text-white">
              Sugestão automática do equivalente, com custo e margem
            </h2>
            <p className="mt-1 text-[11px] text-[#9d92ba]">
              Marcados = sugestão confiável (mesma rede e métrica, brasileiro quando o serviço é BR, margem ≥ 15%). Confira
              e ajuste; para forçar um serviço, digite o ID do fornecedor na coluna “ID manual”.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {realProviders.length > 1 && (
              <select
                value={manualProvider}
                onChange={(e) => setManualProvider(e.target.value)}
                className="input-terminal h-9 px-2 text-xs"
                title="Fornecedor usado para os IDs manuais"
              >
                {realProviders.map((p) => (
                  <option key={p.id} value={p.id}>
                    IDs manuais em: {p.name}
                  </option>
                ))}
              </select>
            )}
            <label className="flex items-center gap-1.5 font-mono text-[11px] text-[#c9bfe3]">
              <input type="checkbox" checked={showRouted} onChange={(e) => setShowRouted(e.target.checked)} />
              mostrar já ligados
            </label>
            <button
              type="button"
              onClick={load}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#2e244d] bg-[#120d24] px-3 font-mono text-[11px] text-[#c9bfe3] cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} /> Atualizar
            </button>
            <button
              type="button"
              onClick={apply}
              disabled={busy || selectedCount === 0}
              className="btn-lime inline-flex h-9 items-center gap-1.5 px-4 font-mono text-xs uppercase cursor-pointer disabled:opacity-50"
            >
              <Link2 className="h-3.5 w-3.5" />
              {busy ? "Ligando..." : `Ligar ${selectedCount} selecionado(s)`}
            </button>
          </div>
        </div>
        {notice && (
          <div className={`px-5 py-3 text-[12px] ${notice.ok ? "text-[#34D399]" : "text-[#fbbf24]"}`}>{notice.text}</div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#281f45] bg-[#120d24] font-mono text-[10px] uppercase text-[#9d92ba]">
              <tr>
                <th className="px-3 py-3"></th>
                <th className="px-3 py-3">Serviço do site</th>
                <th className="px-3 py-3 text-right">Venda /1000</th>
                <th className="px-3 py-3">Situação</th>
                <th className="px-3 py-3">Equivalente sugerido no fornecedor</th>
                <th className="px-3 py-3 text-right">Custo /1000</th>
                <th className="px-3 py-3 text-right">Margem</th>
                <th className="px-3 py-3">ID manual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241b40]">
              {shown.map((s) => {
                const auto = s.routeMode === "auto-cheapest";
                const ar = s.autoRoute;
                const sg = auto ? null : s.suggestion;
                return (
                  <tr key={s.id} className="align-top hover:bg-[#1e1638]/70">
                    <td className="px-3 py-3">
                      {!auto && !s.routedReal && sg && (
                        <input
                          type="checkbox"
                          checked={Boolean(selected[s.id])}
                          onChange={(e) => setSelected((cur) => ({ ...cur, [s.id]: e.target.checked }))}
                        />
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-semibold text-white">{s.name}</div>
                      <div className="font-mono text-[10px] text-[#8b80a6]">
                        #{s.id} · {s.network} · {s.metricType} · {formatInt(s.min)}–{formatInt(s.max)}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-white">{formatBRL(s.salePer1000Brl)}</td>
                    <td className="px-3 py-3 font-mono text-[11px]">
                      {auto ? (
                        s.routedReal ? (
                          <span className="text-[#34D399]">✓ Automático · o mais barato compatível no pedido</span>
                        ) : ar ? (
                          <span className="text-[#fbbf24]">
                            Só a partir de {formatInt(ar.sampleQuantity)} · na qtd. mínima ({formatInt(s.min)}) não há serviço compatível
                          </span>
                        ) : (
                          <span className="text-[#F87171]">Bloqueado · nenhum serviço do Peakerr atende tudo que este serviço promete — informe um ID fixo real ao lado</span>
                        )
                      ) : s.routedReal ? (
                        <span className="text-[#34D399]">
                          ✓ {s.currentProvider?.name} · ID {s.currentProviderServiceId}
                        </span>
                      ) : (
                        <span className="text-[#F87171]">Bloqueado · sem fornecedor real</span>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      {auto ? (
                        ar ? (
                          <div>
                            <div className="max-w-[340px] text-[11px] text-white">{ar.remoteName}</div>
                            <div className="font-mono text-[10px] text-[#8b80a6]">
                              {ar.providerName} · ID {ar.providerServiceId} · escolhido hoje p/ {formatInt(ar.sampleQuantity)} un.
                            </div>
                          </div>
                        ) : null
                      ) : sg ? (
                        <div>
                          <div className="max-w-[340px] text-[11px] text-white">{sg.remoteName}</div>
                          <div className="font-mono text-[10px] text-[#8b80a6]">
                            {sg.providerName} · ID {sg.providerServiceId} · {formatInt(sg.min)}–{formatInt(sg.max)}
                            {sg.refill ? " · com reposição" : ""}
                            {sg.confident ? "" : " · conferir"}
                          </div>
                        </div>
                      ) : s.routedReal ? null : (
                        <span className="font-mono text-[10px] text-[#7d7299]">Sem equivalente automático — use ID manual</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">
                      {ar ? formatBRL(ar.costPer1000Brl) : sg ? formatBRL(sg.costPer1000Brl) : "—"}
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-mono tabular-nums ${
                        ar && ar.marginPercent !== null
                          ? ar.marginPercent >= 15 ? "text-[#34D399]" : "text-[#F87171]"
                          : sg ? (sg.marginPercent >= 15 ? "text-[#34D399]" : "text-[#F87171]") : ""
                      }`}
                    >
                      {ar && ar.marginPercent !== null
                        ? `${ar.marginPercent}% · ${ar.markupPercent}% s/ custo`
                        : sg ? `${sg.marginPercent}%` : "—"}
                    </td>
                    <td className="px-3 py-3">
                      {!s.routedReal && (
                        <input
                          type="text"
                          value={manualIds[s.id] || ""}
                          onChange={(e) => setManualIds((cur) => ({ ...cur, [s.id]: e.target.value }))}
                          placeholder="ex: 1234"
                          className="input-terminal h-8 w-24 px-2 font-mono text-[11px]"
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
              {shown.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center font-mono text-xs text-[#8b80a6]">
                    Nenhum serviço pendente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
