import { GEO_KEYWORD_PAGES, pagePath, relatedPages } from "@/lib/seo-guides";
import { loadOffers } from "@/lib/seo/catalog";
import { local, type Guide, type Translation } from "@/lib/seo/content";
import { catalogPrice, directAnswer, summarizeOffers } from "@/lib/seo/live-copy";
import { languagesFor, schemaFor } from "@/lib/seo/presentation";
import { SeoCalculator } from "./seo-calculator";
import { SeoOffers } from "./seo-offers";

export { metadataFor as buildGeoKeywordMetadata } from "@/lib/seo/presentation";

const sectionClass = "mt-10 space-y-4";
const headingClass = "text-2xl font-bold tracking-tight";
const linkClass = "text-[#6331aa] underline underline-offset-4";

export async function GeoKeywordPage({ config: g }: { config: Guide }) {
  const t = (v: Translation) => local(g.locale, v);
  const commercial = !g.tool && g.kind !== "article" && g.group !== "directory";
  const offers = commercial ? await loadOffers(g, g.locale, g.currency) : [];
  const related = g.group === "directory" ? GEO_KEYWORD_PAGES.filter(p => p.locale === g.locale) : relatedPages(g);
  const languages = Object.entries(languagesFor(g)).filter(([code]) => ["en","pt","es"].includes(code));
  const now = new Date();
  const catalog = t(["Service catalog", "Catálogo de serviços", "Catálogo de servicios"]);
  const sources = Array.from(new Map([...(g.sources || []), ...(g.source ? [g.source] : [])].map(s => [s.url, s])).values());
  const summary = summarizeOffers(offers);
  const comparison = [
    ["FollowMe", t(["Choose an available metric, quantity and public destination. Track the order in your panel.", "Escolha métrica, quantidade e destino público no catálogo. Acompanhe o pedido pelo painel.", "Elige la métrica, la cantidad y el destino público. Consulta el estado en el panel."])],
    [t(["Agency", "Agência", "Agencia"]), t(["Agree on the creative work, distribution plan and deliverables in a brief.", "Combine a criação das peças, a distribuição e as entregas na proposta.", "Acuerda las piezas, el plan de distribución y las entregas en la propuesta."])],
    [t(["Platform ads", "Anúncios na plataforma", "Anuncios en la plataforma"]), t(["Choose an audience and a campaign objective. Review delivery and spend in the ad account.", "Escolha público e objetivo da campanha. Confira a distribuição e o gasto no gerenciador.", "Elige la audiencia y el objetivo de la campaña. Revisa la distribución y el gasto en la cuenta publicitaria."])],
    [t(["Organic growth", "Crescimento orgânico", "Crecimiento orgánico"]), t(["Publish and collaborate, then measure who returns and which topics earn a response.", "Publique e faça parcerias. Observe quem volta e quais temas geram respostas.", "Publica y colabora. Observa quién regresa y qué temas generan respuestas."])],
  ];
  return <div lang={g.locale} className="min-h-screen bg-[#faf8fd] text-[#21182e]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(g, offers)).replace(/</g, "\\u003c") }}/>
    <header className="border-b bg-white"><nav className="max-w-5xl mx-auto flex flex-wrap items-center gap-5 px-5 py-4">
      <a className="text-xl font-black" href={`/${g.locale}`}>FollowMe</a>
      {["Instagram","TikTok","YouTube"].map(n => <a key={n} href={`/${g.locale}/${n.toLowerCase()}`}>{n}</a>)}
      <a href="/servicos">{catalog}</a><a href="/login">{t(["Sign in","Entrar","Ingresar"])}</a>
    </nav></header>
    <main className="max-w-5xl mx-auto px-5 py-12">
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight max-w-3xl">{g.title}</h1>
      <p className="my-5 max-w-3xl text-lg leading-relaxed">{directAnswer(g, offers)}</p>
      <p className="text-sm text-[#615968]">{t(["Updated", "Atualizado em", "Actualizado el"])}{" "}
        <time dateTime={now.toISOString().slice(0,10)}>{new Intl.DateTimeFormat(g.locale === "en" ? "en-US" : g.locale === "pt" ? "pt-BR" : "es-419", {dateStyle:"long", timeZone:"UTC"}).format(now)}</time>
      </p>
      <SeoOffers page={g} offers={offers}/>
      {g.tool && <SeoCalculator tool={g.tool} locale={g.locale}/>}
      {g.sections?.map(s => <section key={s.heading} className={sectionClass + " max-w-prose"}>
        <h2 className={headingClass}>{s.heading}</h2>{s.paragraphs.map(p => <p key={p} className="leading-7">{p}</p>)}
      </section>)}
      {sources.length > 0 && <nav className="mt-5 flex flex-wrap gap-3">{sources.map(s => <a key={s.url} className={linkClass} href={s.url}>{s.name}</a>)}</nav>}
      <section className={sectionClass}>
        <h2 className={headingClass}>{t(["Compare your options", "Compare as opções", "Compara tus opciones"])}</h2>
        <p className="max-w-prose">{g.comparison}</p>
        {g.benchmark && <table className="w-full text-left text-sm bg-white"><thead><tr>{[
          t(["Provider","Fornecedor","Proveedor"]),t(["Price and unit","Preço e unidade","Precio y unidad"]),t(["Source and date","Fonte e data","Fuente y fecha"])
        ].map(h => <th scope="col" className="p-3" key={h}>{h}</th>)}</tr></thead><tbody>
          <tr className="border-t"><th className="p-3" scope="row">{g.benchmark.name}</th><td>{g.benchmark.price} {g.benchmark.currency} / {g.benchmark.unit}</td>
            <td><a className={linkClass} href={g.benchmark.url}>{g.benchmark.date}</a></td></tr>
          {summary && <tr className="border-t"><th className="p-3" scope="row">FollowMe</th><td>{catalogPrice(g, summary.floor)} / 1,000</td><td><a className={linkClass} href="/servicos">{catalog}</a></td></tr>}
        </tbody></table>}
        {commercial && <dl className="grid sm:grid-cols-2 gap-4">{comparison.map(([name,detail]) => <div key={name} className="border-l-2 border-purple-300 pl-4"><dt className="font-bold">{name}</dt><dd>{detail}</dd></div>)}</dl>}
      </section>
      <section className={sectionClass}><h2 className={headingClass}>{t(["Step by step","Passo a passo","Paso a paso"])}</h2>
        <ol className="list-decimal pl-6 space-y-2">{g.steps.map(s => <li key={s}>{s}</li>)}</ol>
      </section>
      <section className={sectionClass}><h2 className={headingClass}>{t(["Questions and answers","Perguntas e respostas","Preguntas y respuestas"])}</h2>
        {g.faq.map(f => <details key={f.q} className="border-b py-3"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2">{f.a}</p></details>)}
      </section>
      <section className={sectionClass}><h2 className={headingClass}>{t(["Explore the guides","Explore os guias","Explora las guías"])}</h2>
        <ul className="grid sm:grid-cols-2 gap-2">{related.map(p => <li key={pagePath(p)}><a className={linkClass} href={pagePath(p)}>{p.title}</a></li>)}</ul>
      </section>
    </main>
    <footer className="bg-[#21182e] text-white px-5 py-8"><nav className="max-w-5xl mx-auto flex flex-wrap gap-5">
      {languages.map(([code,href]) => <a key={code} hrefLang={code} href={href}>{{en:"English",pt:"Português",es:"Español"}[code]}</a>)}
      <a href={`/${g.locale}/guides`}>{t(["All guides","Todos os guias","Todas las guías"])}</a><a href="/api-docs">API</a><a href="/faq">FAQ</a><a href="/termos">{t(["Terms and refunds","Termos e reembolso","Condiciones y reembolsos"])}</a>
    </nav></footer>
  </div>;
}
