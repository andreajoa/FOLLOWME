import { GEO_KEYWORD_PAGES, pagePath, relatedPages } from "@/lib/seo-guides";
import { loadOffers } from "@/lib/seo/catalog";
import { local, type Guide, type Translation } from "@/lib/seo/content";
import { languagesFor, schemaFor } from "@/lib/seo/presentation";
import { SeoCalculator } from "./seo-calculator";

export { metadataFor as buildGeoKeywordMetadata } from "@/lib/seo/presentation";

const sectionClass = "mt-9 space-y-3";
const headingClass = "text-2xl font-bold tracking-tight";
const linkClass = "text-[#6331aa] underline underline-offset-4";
export async function GeoKeywordPage({ config: g }: { config: Guide }) {
  const t = (v: Translation) => local(g.locale, v);
  const offers =
    g.tool || g.kind === "article" || g.group === "directory"
      ? []
      : await loadOffers(g, g.locale, g.currency);
  const languages = languagesFor(g);
  const directory = g.group === "directory" || g.group === "home";
  const related = directory
    ? GEO_KEYWORD_PAGES.filter((p) => p.locale === g.locale)
    : relatedPages(g);
  const catalog = t([
    "Service catalog",
    "Catálogo de serviços",
    "Catálogo de servicios",
  ]);
  const links = Object.entries(languages).filter(([code]) =>
    ["en", "es", "pt"].includes(code),
  );
  return (
    <div lang={g.locale} className="min-h-screen bg-[#faf8fd] text-[#21182e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaFor(g, offers)).replace(/</g, "\\u003c"),
        }}
      />
      <header className="border-b bg-white">
        <nav className="max-w-5xl mx-auto flex flex-wrap items-center gap-5 px-5 py-4">
          <a className="text-xl font-black" href={`/${g.locale}`}>
            FollowMe
          </a>
          {["Instagram", "TikTok", "YouTube"].map((n) => (
            <a key={n} href={`/${g.locale}/${n.toLowerCase()}`}>
              {n}
            </a>
          ))}
          <a href="/servicos">{catalog}</a>
          <a href="/login">{t(["Sign in", "Entrar", "Ingresar"])}</a>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto px-5 py-12">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight max-w-3xl">
          {g.title}
        </h1>
        <p className="my-6 max-w-3xl text-lg leading-relaxed">{g.intro}</p>
        {g.tool && <SeoCalculator tool={g.tool} locale={g.locale} />}
        {!g.tool && g.kind !== "article" && g.group !== "directory" && (
          <section className={sectionClass}>
            <h2 className={headingClass}>
              {catalog} · {g.currency}
            </h2>
            {offers.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr>
                      {[
                        t(["Service", "Serviço", "Servicio"]),
                        t([
                          "Rate per 1,000",
                          "Tarifa por mil",
                          "Tarifa por mil",
                        ]),
                        t(["Quantity", "Quantidade", "Cantidad"]),
                        t(["Average time", "Tempo médio", "Tiempo medio"]),
                        t(["Refill", "Reposição", "Reposición"]),
                      ].map((h) => (
                        <th key={h} className="p-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {offers.map((s) => (
                      <tr key={s.id} className="border-t">
                        <td className="p-2">{s.name}</td>
                        <td className="p-2">
                          {new Intl.NumberFormat(g.locale, {
                            style: "currency",
                            currency: g.currency,
                          }).format(s.rate)}
                        </td>
                        <td className="p-2">
                          <form
                            action="/login"
                            method="get"
                            className="flex flex-wrap gap-2"
                          >
                            <input type="hidden" name="service" value={s.id} />
                            <input type="hidden" name="tab" value="register" />
                            <input
                              aria-label={
                                t([
                                  "Quantity for ",
                                  "Quantidade para ",
                                  "Cantidad para ",
                                ]) + s.name
                              }
                              type="number"
                              name="qty"
                              min={s.min}
                              max={s.max}
                              defaultValue={s.min}
                              required
                              className="w-24 border rounded px-2"
                            />
                            <button className={linkClass}>
                              {t(["Order", "Pedir", "Pedir"])}
                            </button>
                          </form>
                          <small>
                            {s.min}–{s.max}
                          </small>
                        </td>
                        <td>{s.time}</td>
                        <td>
                          {s.refillDays === null
                            ? "—"
                            : `${s.refillDays} ${t(["days", "dias", "días"])}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>
                {t([
                  "No active rates available here. Check the service catalog for availability.",
                  "Nenhuma tarifa ativa disponível aqui. Consulte a disponibilidade no catálogo de serviços.",
                  "No hay tarifas activas disponibles aquí. Consulta la disponibilidad en el catálogo.",
                ])}{" "}
                <a href="/servicos" className={linkClass}>
                  {catalog}
                </a>
              </p>
            )}
          </section>
        )}
        <section className={sectionClass}>
          <h2 className={headingClass}>
            {t(["Step by step", "Passo a passo", "Paso a paso"])}
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            {g.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
        <section className={sectionClass}>
          <h2 className={headingClass}>
            {t([
              "How to interpret the comparison",
              "Como interpretar a comparação",
              "Cómo interpretar la comparación",
            ])}
          </h2>
          <p>{g.comparison}</p>
          {g.source && (
            <a className={linkClass} href={g.source.url}>
              {g.source.name}
            </a>
          )}
        </section>
        <section className={sectionClass}>
          <h2 className={headingClass}>
            {t([
              "Questions and answers",
              "Perguntas e respostas",
              "Preguntas y respuestas",
            ])}
          </h2>
          {g.faq.map((f) => (
            <details key={f.q} className="border-b py-3">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </section>
        <section className={sectionClass}>
          <h2 className={headingClass}>
            {t(["Explore the guides", "Explore os guias", "Explora las guías"])}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {related.map((p) => (
              <li key={p.slug}>
                <a className={linkClass} href={pagePath(p)}>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="bg-[#21182e] text-white px-5 py-8">
        <nav className="max-w-5xl mx-auto flex flex-wrap gap-5">
          {links.map(([code, href]) => (
            <a key={code} hrefLang={code} href={href}>
              {{ en: "English", pt: "Português", es: "Español" }[code]}
            </a>
          ))}
          <a href={`/${g.locale}/guides`}>
            {t(["All guides", "Todos os guias", "Todas las guías"])}
          </a>
          <a href="/api-docs">API</a>
          <a href="/faq">FAQ</a>
        </nav>
      </footer>
    </div>
  );
}
