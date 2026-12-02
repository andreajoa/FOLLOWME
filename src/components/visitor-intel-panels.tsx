"use client";

import { Fragment, useCallback, useEffect, useState } from "react";
import {
  Activity,
  Clock,
  Globe,
  MapPin,
  Monitor,
  MousePointerClick,
  Radio,
  RefreshCw,
  Smartphone,
  Tablet,
  UserCheck,
  Users,
} from "lucide-react";
import { formatInt } from "@/lib/format";

type RangeOption = "day" | "month" | "year";

interface IdentifiedUser {
  id: string;
  name: string;
  email: string;
  username: string;
}

interface LivePayload {
  generatedAtBrt: string;
  onlineCount: number;
  identifiedOnline: number;
  last30MinVisitors: number;
  todayVisitors: number;
  todaySignups: number;
  todayLogins: number;
  online: Array<{
    visitorId: string;
    user: IdentifiedUser | null;
    currentPage: string;
    lastAction: string;
    lastSeenBrt: string;
    secondsAgo: number;
    place: string;
    device: string;
    source: string;
    pagesThisVisit: number;
    clicksThisVisit: number;
  }>;
  pagesNow: Array<{ path: string; visitors: number }>;
  feed: Array<{
    type: string;
    text: string;
    who: string;
    identified: boolean;
    place: string;
    device: string;
    atBrt: string;
    secondsAgo: number;
  }>;
}

interface IntelPayload {
  range: RangeOption;
  generatedAtBrt: string;
  totals: {
    visitors: number;
    sessions: number;
    pageViews: number;
    signups: number;
    logins: number;
    avgSessionSec: number;
    pagesPerSession: number;
    bounceRate: number;
    cityCoveragePercent: number;
  };
  cities: Array<{
    place: string;
    city: string | null;
    region: string | null;
    country: string | null;
    visitors: number;
    pageViews: number;
    signups: number;
  }>;
  regions: Array<{ region: string; country: string | null; visitors: number }>;
  sources: Array<{ source: string; visitors: number; signups: number; conversionPercent: number }>;
  pageEngagement: Array<{
    path: string;
    views: number;
    visitors: number;
    clicks: number;
    avgTimeSec: number;
    avgScroll: number | null;
  }>;
  heatmap: { weekdays: string[]; cells: number[][] };
  sessions: Array<{
    key: string;
    visitorId: string;
    user: IdentifiedUser | null;
    startedAtBrt: string;
    lastSeenBrt: string;
    durationSec: number;
    source: string;
    landingPath: string;
    place: string;
    device: string;
    pageViews: number;
    clicks: number;
    maxScroll: number;
    signedUp: boolean;
    loggedIn: boolean;
    steps: Array<{ type: string; label: string; atBrt: string }>;
  }>;
  identifiedVisitors: Array<{
    user: IdentifiedUser | null;
    sessions: number;
    pageViews: number;
    lastSeenBrt: string;
    place: string;
    source: string;
  }>;
}

const CARD = "rounded-2xl border border-[#2e244d] bg-[#16102b]";
const EYEBROW = "font-mono text-[10px] uppercase tracking-widest";

function formatDuration(sec: number): string {
  if (!sec || sec < 1) return "0s";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m === 0) return `${s}s`;
  if (m < 60) return `${m}min ${s}s`;
  return `${Math.floor(m / 60)}h ${m % 60}min`;
}

function agoLabel(sec: number): string {
  if (sec < 10) return "agora";
  if (sec < 60) return `há ${sec}s`;
  const m = Math.floor(sec / 60);
  if (m < 60) return `há ${m} min`;
  return `há ${Math.floor(m / 60)} h`;
}

function DeviceIcon({ device }: { device: string }) {
  if (device === "mobile") return <Smartphone className="h-3.5 w-3.5" aria-label="Celular" />;
  if (device === "tablet") return <Tablet className="h-3.5 w-3.5" aria-label="Tablet" />;
  return <Monitor className="h-3.5 w-3.5" aria-label="Computador" />;
}

const FEED_TONE: Record<string, string> = {
  PAGE_VIEW: "text-[#38BDF8]",
  CLICK: "text-[#f8d449]",
  ENGAGEMENT: "text-[#9d92ba]",
  SIGNUP: "text-[#34D399]",
  LOGIN: "text-[#c084fc]",
};

function Kpi({ label, value, tone = "text-white", hint }: { label: string; value: string; tone?: string; hint?: string }) {
  return (
    <div className={`${CARD} p-4`}>
      <div className={`${EYEBROW} text-[#9d92ba]`}>{label}</div>
      <div className={`mt-1 text-xl font-bold tabular-nums ${tone}`}>{value}</div>
      {hint && <div className="mt-0.5 font-mono text-[10px] text-[#7d7299]">{hint}</div>}
    </div>
  );
}

/* ═══════════════════════ AO VIVO ═══════════════════════ */
export function LiveVisitorsPanel() {
  const [data, setData] = useState<LivePayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dashboard/live", { cache: "no-store" });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        setError(json?.error || "Não foi possível carregar o painel ao vivo.");
        return;
      }
      setError("");
      setData(json as LivePayload);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, 10000);
    return () => clearInterval(id);
  }, [load]);

  if (!data) {
    return (
      <div className={`${CARD} p-10 text-center font-mono text-xs text-[#8b80a6]`}>
        {error || "Carregando quem está no site agora…"}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34D399]" />
          </span>
          <span className="font-mono text-[11px] text-[#c9bfe3]">
            Atualiza sozinho a cada 10 s · última leitura {data.generatedAtBrt}
          </span>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#2e244d] bg-[#120d24] px-3 font-mono text-[11px] text-[#c9bfe3] hover:border-[#7c3ee9] cursor-pointer"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} /> Atualizar
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <Kpi label="No site agora" value={formatInt(data.onlineCount)} tone="text-[#34D399]" hint="ativos nos últimos 5 min" />
        <Kpi label="Logados agora" value={formatInt(data.identifiedOnline)} tone="text-[#c084fc]" hint="com nome e e-mail" />
        <Kpi label="Últimos 30 min" value={formatInt(data.last30MinVisitors)} hint="visitantes únicos" />
        <Kpi label="Visitantes hoje" value={formatInt(data.todayVisitors)} tone="text-[#38BDF8]" />
        <Kpi label="Cadastros hoje" value={formatInt(data.todaySignups)} tone="text-[#34D399]" />
        <Kpi label="Logins hoje" value={formatInt(data.todayLogins)} tone="text-[#f8d449]" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className={`${CARD} xl:col-span-8 overflow-hidden`}>
          <div className="p-5 border-b border-[#281f45]">
            <span className={`${EYEBROW} text-[#34D399]`}>Pessoas no site neste momento</span>
            <h2 className="mt-0.5 text-base font-bold text-white">Quem está, onde está, de onde veio e de qual cidade</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#281f45] bg-[#120d24] font-mono text-[10px] uppercase text-[#9d92ba]">
                <tr>
                  <th className="px-4 py-3">Visitante</th>
                  <th className="px-4 py-3">Página atual · última ação</th>
                  <th className="px-4 py-3">Cidade</th>
                  <th className="px-4 py-3">Veio de</th>
                  <th className="px-4 py-3 text-right">Nesta visita</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#241b40]">
                {data.online.map((v) => (
                  <tr key={v.visitorId} className="hover:bg-[#1e1638]/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-[#c9bfe3]">
                        <DeviceIcon device={v.device} />
                        {v.user ? (
                          <span className="font-semibold text-white">{v.user.name}</span>
                        ) : (
                          <span className="font-mono text-[11px]">Anônimo {v.visitorId.slice(0, 6)}</span>
                        )}
                      </div>
                      {v.user && <div className="font-mono text-[10px] text-[#b7afc9]">{v.user.email}</div>}
                      <div className="font-mono text-[10px] text-[#34D399]">{agoLabel(v.secondsAgo)}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-mono text-[11px] text-[#38BDF8]">{v.currentPage}</div>
                      <div className="max-w-[300px] truncate text-[11px] text-[#c9bfe3]">{v.lastAction}</div>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-white">
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3 text-[#f8d449]" />{v.place}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#e5d4ff]">{v.source}</td>
                    <td className="px-4 py-3 text-right font-mono text-[11px] tabular-nums text-[#c9bfe3]">
                      {v.pagesThisVisit} pág. · {v.clicksThisVisit} cliques
                    </td>
                  </tr>
                ))}
                {data.online.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center font-mono text-xs text-[#8b80a6]">
                      Ninguém navegando nos últimos 5 minutos.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {data.pagesNow.length > 0 && (
            <div className="border-t border-[#281f45] p-4">
              <div className={`${EYEBROW} mb-2 text-[#9d92ba]`}>Páginas abertas agora</div>
              <div className="flex flex-wrap gap-2">
                {data.pagesNow.map((p) => (
                  <span key={p.path} className="rounded-lg border border-[#2e244d] bg-[#120d24] px-2.5 py-1 font-mono text-[11px] text-[#38BDF8]">
                    {p.path} · <span className="text-white">{p.visitors}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={`${CARD} xl:col-span-4 overflow-hidden`}>
          <div className="p-5 border-b border-[#281f45]">
            <span className={`${EYEBROW} text-[#f8d449]`}>Atividade em tempo real</span>
            <h2 className="mt-0.5 text-base font-bold text-white">O que cada um acabou de fazer</h2>
          </div>
          <ul className="max-h-[560px] divide-y divide-[#241b40] overflow-y-auto">
            {data.feed.map((f, i) => (
              <li key={i} className="px-4 py-2.5">
                <div className={`text-[12px] ${FEED_TONE[f.type] || "text-white"}`}>{f.text}</div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[10px] text-[#8b80a6]">
                  <span className={f.identified ? "text-[#c084fc]" : ""}>{f.who}</span>
                  <span>· {f.place}</span>
                  <span>· {agoLabel(f.secondsAgo)}</span>
                </div>
              </li>
            ))}
            {data.feed.length === 0 && (
              <li className="px-4 py-10 text-center font-mono text-xs text-[#8b80a6]">Sem atividade nos últimos 30 minutos.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ VISITANTES & CIDADES ═══════════════════════ */
export function VisitorIntelPanel({ range }: { range: RangeOption }) {
  const [data, setData] = useState<IntelPayload | null>(null);
  const [error, setError] = useState("");
  const [openSession, setOpenSession] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    fetch(`/api/dashboard/intel?range=${range}`, { cache: "no-store" })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (cancelled) return;
        if (!res.ok || !json) setError(json?.error || "Não foi possível carregar os visitantes.");
        else {
          setError("");
          setData(json as IntelPayload);
        }
      })
      .catch(() => !cancelled && setError("Falha de conexão."));
    return () => {
      cancelled = true;
    };
  }, [range]);

  if (!data) {
    return (
      <div className={`${CARD} p-10 text-center font-mono text-xs text-[#8b80a6]`}>
        {error || "Carregando cidades, origens e jornadas…"}
      </div>
    );
  }

  const maxCity = Math.max(1, ...data.cities.map((c) => c.visitors));
  const maxHeat = Math.max(1, ...data.heatmap.cells.flat());

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
        <Kpi label="Visitantes" value={formatInt(data.totals.visitors)} tone="text-[#38BDF8]" />
        <Kpi label="Visitas (sessões)" value={formatInt(data.totals.sessions)} />
        <Kpi label="Páginas vistas" value={formatInt(data.totals.pageViews)} />
        <Kpi label="Tempo médio" value={formatDuration(data.totals.avgSessionSec)} hint="por visita" />
        <Kpi label="Páginas / visita" value={String(data.totals.pagesPerSession)} />
        <Kpi label="Rejeição" value={`${data.totals.bounceRate}%`} tone="text-[#FBBF24]" hint="1 página, sem clique" />
        <Kpi label="Cadastros" value={formatInt(data.totals.signups)} tone="text-[#34D399]" />
        <Kpi label="Logins" value={formatInt(data.totals.logins)} tone="text-[#c084fc]" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className={`${CARD} xl:col-span-7 overflow-hidden`}>
          <div className="p-5 border-b border-[#281f45]">
            <span className={`${EYEBROW} text-[#f8d449]`}>Geolocalização · cidade de cada visitante</span>
            <h2 className="mt-0.5 text-base font-bold text-white">De quais cidades as pessoas acessam</h2>
            <p className="mt-1 font-mono text-[10px] text-[#7d7299]">
              {data.totals.cityCoveragePercent}% das páginas vistas com cidade identificada (visitas anteriores a esta versão só têm o país).
            </p>
          </div>
          <ul className="divide-y divide-[#241b40]">
            {data.cities.map((c) => (
              <li key={c.place} className="px-5 py-2.5">
                <div className="flex items-center justify-between gap-3 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <MapPin className="h-3 w-3 text-[#f8d449]" />
                    {c.place}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#c9bfe3]">
                    {formatInt(c.visitors)} visitantes · {formatInt(c.pageViews)} pág.
                    {c.signups > 0 && <span className="text-[#34D399]"> · {c.signups} cadastro(s)</span>}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-[#241b40]">
                  <div className="h-1.5 rounded-full bg-[#f8d449]" style={{ width: `${(c.visitors / maxCity) * 100}%` }} />
                </div>
              </li>
            ))}
            {data.cities.length === 0 && (
              <li className="px-5 py-10 text-center font-mono text-xs text-[#8b80a6]">Sem visitas no período.</li>
            )}
          </ul>
        </div>

        <div className="xl:col-span-5 space-y-5">
          <div className={`${CARD} p-5`}>
            <span className={`${EYEBROW} text-[#38BDF8]`}>Origem do tráfego × cadastro</span>
            <h3 className="mt-0.5 mb-3 text-base font-bold text-white">De onde vêm e quem converte</h3>
            <table className="w-full text-left text-xs">
              <thead className="font-mono text-[10px] uppercase text-[#9d92ba]">
                <tr>
                  <th className="py-1.5">Origem</th>
                  <th className="py-1.5 text-right">Visitantes</th>
                  <th className="py-1.5 text-right">Cadastros</th>
                  <th className="py-1.5 text-right">Conv.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#241b40]">
                {data.sources.map((s) => (
                  <tr key={s.source}>
                    <td className="py-1.5 text-white">{s.source}</td>
                    <td className="py-1.5 text-right font-mono tabular-nums">{formatInt(s.visitors)}</td>
                    <td className="py-1.5 text-right font-mono tabular-nums text-[#34D399]">{s.signups}</td>
                    <td className="py-1.5 text-right font-mono tabular-nums text-[#f8d449]">{s.conversionPercent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={`${CARD} p-5`}>
            <span className={`${EYEBROW} text-[#c084fc]`}>Estados / regiões</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.regions.map((r) => (
                <span key={`${r.region}-${r.country}`} className="rounded-lg border border-[#2e244d] bg-[#120d24] px-2.5 py-1 font-mono text-[11px] text-[#e5d4ff]">
                  {r.region}{r.country ? ` (${r.country})` : ""} · <span className="text-white">{r.visitors}</span>
                </span>
              ))}
              {data.regions.length === 0 && <span className="font-mono text-[11px] text-[#7d7299]">Ainda sem estados identificados.</span>}
            </div>
          </div>
        </div>
      </div>

      <div className={`${CARD} overflow-hidden`}>
        <div className="p-5 border-b border-[#281f45]">
          <span className={`${EYEBROW} text-[#38BDF8]`}>O que estão vendo</span>
          <h2 className="mt-0.5 text-base font-bold text-white">Engajamento por página: tempo de leitura, rolagem e cliques</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#281f45] bg-[#120d24] font-mono text-[10px] uppercase text-[#9d92ba]">
              <tr>
                <th className="px-4 py-3">Página</th>
                <th className="px-4 py-3 text-right">Visualizações</th>
                <th className="px-4 py-3 text-right">Visitantes</th>
                <th className="px-4 py-3 text-right">Tempo médio</th>
                <th className="px-4 py-3">Rolagem média</th>
                <th className="px-4 py-3 text-right">Cliques</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241b40]">
              {data.pageEngagement.map((p) => (
                <tr key={p.path} className="hover:bg-[#1e1638]/70">
                  <td className="px-4 py-2.5 font-mono text-[11px] text-[#38BDF8]">{p.path}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatInt(p.views)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatInt(p.visitors)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-white">{formatDuration(p.avgTimeSec)}</td>
                  <td className="px-4 py-2.5">
                    {p.avgScroll === null ? (
                      <span className="font-mono text-[10px] text-[#7d7299]">sem dados ainda</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 rounded-full bg-[#241b40]">
                          <div className="h-1.5 rounded-full bg-[#34D399]" style={{ width: `${p.avgScroll}%` }} />
                        </div>
                        <span className="font-mono text-[11px] tabular-nums">{p.avgScroll}%</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#f8d449]">{formatInt(p.clicks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`${CARD} p-5 overflow-x-auto`}>
        <span className={`${EYEBROW} text-[#f8d449]`}>Horário de Brasília</span>
        <h3 className="mt-0.5 mb-3 text-base font-bold text-white">Quando as pessoas entram (dia × hora)</h3>
        <div className="min-w-[640px]">
          <div className="ml-10 grid grid-cols-24 gap-[3px]" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
            {Array.from({ length: 24 }, (_, h) => (
              <div key={h} className="text-center font-mono text-[9px] text-[#7d7299]">{h % 3 === 0 ? `${h}h` : ""}</div>
            ))}
          </div>
          {data.heatmap.cells.map((row, d) => (
            <div key={d} className="mt-[3px] flex items-center">
              <div className="w-10 font-mono text-[10px] text-[#9d92ba]">{data.heatmap.weekdays[d]}</div>
              <div className="grid flex-1 gap-[3px]" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
                {row.map((v, h) => (
                  <div
                    key={h}
                    title={`${data.heatmap.weekdays[d]} ${h}h · ${v} página(s) vista(s)`}
                    className="h-5 rounded-[3px]"
                    style={{
                      background: v === 0 ? "#1e1638" : `rgba(248, 212, 73, ${0.15 + 0.85 * (v / maxHeat)})`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {data.identifiedVisitors.length > 0 && (
        <div className={`${CARD} overflow-hidden`}>
          <div className="p-5 border-b border-[#281f45]">
            <span className={`${EYEBROW} text-[#c084fc]`}>Pessoas identificadas</span>
            <h2 className="mt-0.5 text-base font-bold text-white">Clientes com conta que navegaram no período</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#281f45] bg-[#120d24] font-mono text-[10px] uppercase text-[#9d92ba]">
                <tr>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Cidade</th>
                  <th className="px-4 py-3">Origem</th>
                  <th className="px-4 py-3 text-right">Visitas · páginas</th>
                  <th className="px-4 py-3">Visto por último</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#241b40]">
                {data.identifiedVisitors.map((v) => (
                  <tr key={v.user?.id}>
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-white">{v.user?.name}</div>
                      <div className="font-mono text-[10px] text-[#b7afc9]">{v.user?.email}</div>
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-white">{v.place}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-[#e5d4ff]">{v.source}</td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">{v.sessions} · {v.pageViews}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px]">{v.lastSeenBrt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className={`${CARD} overflow-hidden`}>
        <div className="p-5 border-b border-[#281f45]">
          <span className={`${EYEBROW} text-[#34D399]`}>Jornadas · clique numa visita para ver o passo a passo</span>
          <h2 className="mt-0.5 text-base font-bold text-white">Visitas recentes: entrada, caminho, cliques e saída</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#281f45] bg-[#120d24] font-mono text-[10px] uppercase text-[#9d92ba]">
              <tr>
                <th className="px-4 py-3">Visitante</th>
                <th className="px-4 py-3">Cidade</th>
                <th className="px-4 py-3">Veio de · entrou por</th>
                <th className="px-4 py-3 text-right">Duração</th>
                <th className="px-4 py-3 text-right">Pág. · cliques · rolagem</th>
                <th className="px-4 py-3">Resultado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241b40]">
              {data.sessions.map((s) => {
                const open = openSession === s.key;
                return (
                  <Fragment key={s.key}>
                    <tr onClick={() => setOpenSession(open ? null : s.key)} className="cursor-pointer hover:bg-[#1e1638]/70">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5 text-[#c9bfe3]">
                          <DeviceIcon device={s.device} />
                          {s.user ? (
                            <span className="font-semibold text-white">{s.user.name}</span>
                          ) : (
                            <span className="font-mono text-[11px]">Anônimo {s.visitorId.slice(0, 6)}</span>
                          )}
                        </div>
                        <div className="font-mono text-[10px] text-[#8b80a6]">{s.startedAtBrt}</div>
                      </td>
                      <td className="px-4 py-2.5 text-[11px] text-white">{s.place}</td>
                      <td className="px-4 py-2.5">
                        <div className="font-mono text-[11px] text-[#e5d4ff]">{s.source}</div>
                        <div className="font-mono text-[10px] text-[#38BDF8]">{s.landingPath}</div>
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-white">{formatDuration(s.durationSec)}</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums">{s.pageViews} · {s.clicks} · {s.maxScroll}%</td>
                      <td className="px-4 py-2.5 font-mono text-[11px]">
                        {s.signedUp ? (
                          <span className="text-[#34D399]">Cadastrou</span>
                        ) : s.loggedIn ? (
                          <span className="text-[#c084fc]">Fez login</span>
                        ) : s.pageViews <= 1 && s.clicks === 0 ? (
                          <span className="text-[#FBBF24]">Saiu logo</span>
                        ) : (
                          <span className="text-[#9d92ba]">Navegou</span>
                        )}
                      </td>
                    </tr>
                    {open && (
                      <tr className="bg-[#120d24]">
                        <td colSpan={6} className="px-6 py-3">
                          <ol className="space-y-1">
                            {s.steps.map((st, i) => (
                              <li key={i} className="flex items-center gap-2 font-mono text-[11px]">
                                <span className="w-36 shrink-0 text-[#7d7299]">{st.atBrt}</span>
                                {st.type === "PAGE_VIEW" ? (
                                  <Globe className="h-3 w-3 text-[#38BDF8]" />
                                ) : st.type === "CLICK" ? (
                                  <MousePointerClick className="h-3 w-3 text-[#f8d449]" />
                                ) : st.type === "SIGNUP" ? (
                                  <UserCheck className="h-3 w-3 text-[#34D399]" />
                                ) : (
                                  <Activity className="h-3 w-3 text-[#c084fc]" />
                                )}
                                <span className={FEED_TONE[st.type] || "text-white"}>
                                  {st.type === "PAGE_VIEW" ? `Abriu ${st.label}` : st.type === "CLICK" ? `Clicou em “${st.label}”` : st.label}
                                </span>
                              </li>
                            ))}
                          </ol>
                          <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#8b80a6]">
                            <Clock className="h-3 w-3" /> Última atividade {s.lastSeenBrt}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {data.sessions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center font-mono text-xs text-[#8b80a6]">Sem visitas no período.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export const LIVE_TAB_ICON = Radio;
export const INTEL_TAB_ICON = Users;
