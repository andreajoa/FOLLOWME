import type { Draft } from "./content";
import { metaPolicy, readCopy, youtubePolicy } from "./market-copy/read";
import us from "./market-copy/us.json";
import uk from "./market-copy/uk.json";
import ca from "./market-copy/ca.json";
import au from "./market-copy/au.json";
import nz from "./market-copy/nz.json";
import mx from "./market-copy/mx.json";
import ar from "./market-copy/ar.json";
import co from "./market-copy/co.json";
import cl from "./market-copy/cl.json";
import pe from "./market-copy/pe.json";
import br from "./market-copy/br.json";
import global from "./market-copy/global.json";
import latino from "./market-copy/latino.json";

function market(
  locale: Draft["locale"],
  slug: string,
  copy: Parameters<typeof readCopy>[1],
  comparison: string,
  region?: string,
  report?: string,
): Draft {
  const followers = region && region !== "BR";
  return {
    ...readCopy(locale, copy),
    locale, slug, region, comparison,
    kind: "hub",
    group: "markets",
    ...(followers ? { metric: "followers" } : {}),
    ...(followers && locale === "es" ? { platform: "instagram" } : {}),
    sources: [
      ...(report ? [{
        name: "DataReportal · Digital 2026 · " + region,
        url: "https://datareportal.com/reports/digital-2026-" + report,
      }] : []),
      metaPolicy,
      youtubePolicy,
    ],
  };
}

export const regionalDrafts: Draft[] = [
  market("en", "buy-followers-usa", us,
    "For a US store, compare the profile counter with the cost and results of local promotion. Keep pickup bookings as a separate measure.", "US", "united-states-of-america"),
  market("en", "buy-followers-uk", uk,
    "A venue partnership can reach local listeners. A follower service changes an account metric. Compare the expected deliverable in your sterling brief.", "GB", "united-kingdom"),
  market("en", "buy-followers-canada", ca,
    "Use the same currency and language edition in each comparison. Audience geography and the currency on a Canadian statement describe different things.", "CA", "canada"),
  market("en", "buy-followers-australia", au,
    "An Australian creator can produce and distribute event coverage. Compare those deliverables separately from any follower subtotal in your AUD budget.", "AU", "australia"),
  market("en", "buy-followers-new-zealand", nz,
    "A New Zealand café or tour operator can measure bookings from a local campaign. A follower service changes the public count of a profile. Track the two results separately in your NZD report.", "NZ", "new-zealand"),
  market("es", "panel-smm-mx", mx,
    "Para una tienda de México, compara el gasto por seguidores con el costo de llegar a una zona de entrega y mide por separado las consultas.", "MX", "mexico"),
  market("es", "panel-smm-ar", ar,
    "Una colaboración musical aporta difusión en el público del artista. Revisa por separado las escuchas, los seguidores de la banda y las entradas vendidas.", "AR", "argentina"),
  market("es", "panel-smm-co", co,
    "Compara ofertas con el mismo subtotal en COP. Para un taller presencial, valora también qué promoción permite medir inscripciones por sede.", "CO", "colombia"),
  market("es", "panel-smm-cl", cl,
    "Un pedido de seguidores, una sesión de producto y una campaña de despacho cubren necesidades distintas. Asigna un resultado a cada partida en CLP.", "CL", "chile"),
  market("es", "panel-smm-pe", pe,
    "Para turismo, una alianza con un canal de viajes puede generar consultas sobre la ruta. Registra las reservas y los seguidores en columnas distintas.", "PE", "peru"),
  market("en", "best-smm-panel-global", global,
    "Compare the cost of an active tier with the work in an agency proposal, the geographic controls in advertising and the editorial time needed to grow organically."),
  market("pt", "painel-smm-brasil", br,
    "Uma agência pode produzir o cardápio e os anúncios. No painel, a comparação é entre ações do catálogo. Acompanhe encomendas e custo do serviço separadamente.", "BR", "brazil"),
  market("es", "panel-smm-latino", latino,
    "Para coordinar varios países, compara la misma acción en una moneda común. Una agencia regional también puede producir versiones locales de las piezas."),
];
