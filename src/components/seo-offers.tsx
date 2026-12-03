import type { CatalogOffer } from "@/lib/seo/catalog";
import { local, type Guide, type Translation } from "@/lib/seo/content";
import { catalogPrice, summarizeOffers } from "@/lib/seo/live-copy";

export function SeoOffers({ page, offers }: { page: Guide; offers: CatalogOffer[] }) {
  const summary = summarizeOffers(offers);
  if (!summary) return null;
  const t = (v: Translation) => local(page.locale, v);
  const num = (v: number) => v.toLocaleString(page.locale);
  const days = t(["days", "dias", "días"]);
  const no = t(["No", "Não", "No"]);
  const facts = [
    [t(["Starting rate per 1,000", "A partir de, por mil", "Desde, por mil"]), catalogPrice(page, summary.floor)],
    [t(["Active options", "Opções ativas", "Opciones activas"]), num(summary.count)],
    [t(["Refill window on eligible tiers", "Reposição nas opções elegíveis", "Reposición en opciones elegibles"]), summary.refill ? Array.from(new Set(summary.refill)).join("–") + " " + days : no],
    [t(["Drip-feed available", "Há entrega fracionada", "Hay entrega gradual"]), summary.dripfeed ? t(["Yes", "Sim", "Sí"]) : no],
    [t(["Order quantity range", "Faixa de quantidade", "Rango de cantidad"]), num(summary.min) + "–" + num(summary.max)],
    [t(["Average times by tier", "Tempos médios por opção", "Tiempos medios por opción"]), summary.times.join(" · ") || "—"],
  ];
  return <>
    <section className="mt-8 rounded-2xl bg-[#24182f] text-white p-6">
      <h2 className="text-2xl font-bold">{t(["Live catalog summary", "Resumo do catálogo ao vivo", "Resumen del catálogo en vivo"])}</h2>
      <dl className="grid gap-5 mt-5 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(([key,value]) => <div key={key}><dt className="text-sm text-purple-200">{key}</dt><dd className="font-semibold mt-1">{value}</dd></div>)}
      </dl>
    </section>
    <section className="my-8 overflow-x-auto">
      <table className="text-left w-full bg-white text-sm">
        <caption className="text-left text-2xl font-bold mb-3">{t(["Compare active packages", "Compare os pacotes ativos", "Compara los paquetes activos"])}</caption>
        <thead className="bg-purple-50"><tr>{[
          t(["Service","Serviço","Servicio"]), t(["Per 1,000","Por mil","Por mil"]), t(["Limits","Limites","Límites"]),
          t(["Average time","Tempo médio","Tiempo medio"]), t(["Refill","Reposição","Reposición"]), t(["Order quantity","Quantidade do pedido","Cantidad del pedido"])
        ].map(h => <th className="p-3" scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{offers.map(s => <tr className="border-t" key={s.id}>
          <th scope="row" className="p-3">{s.name}</th><td className="p-3 whitespace-nowrap">{catalogPrice(page,s.rate)}</td>
          <td className="p-3">{num(s.min)}–{num(s.max)}</td><td className="p-3">{s.time || "—"}</td>
          <td className="p-3">{s.refillDays === null ? "—" : s.refillDays + " " + days}</td>
          <td className="p-3"><form action="/login" method="get" className="flex gap-2">
            <input type="hidden" name="service" value={s.id}/><input type="hidden" name="tab" value="register"/>
            <input required type="number" name="qty" min={s.min} max={s.max} defaultValue={s.min} aria-label={t(["Quantity","Quantidade","Cantidad"]) + " · " + s.name} className="w-20 rounded border px-2"/>
            <button className="rounded bg-[#6331aa] font-bold text-white px-3 py-2">{t(["Order","Pedir","Pedir"])}</button>
          </form></td>
        </tr>)}</tbody>
      </table>
    </section>
  </>;
}
