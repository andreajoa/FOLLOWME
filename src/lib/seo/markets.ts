import type { Draft } from "./content";
import { metricDrafts } from "./metrics";

const markets = [
  {
    code: "US",
    slug: "usa",
    name: "USA",
    budget:
      "Compare the catalog rate in USD with your approved dollar budget. Separate the order quantity from any later refill request.",
    q: "Does paying in US dollars select a US audience?",
    a: "Currency identifies the price list. Look for an explicit audience location in the individual tier before including it in a US campaign.",
    uses: {
      "instagram-followers":
        "For a US store launch, record profile visits and follower count separately before opening the store.",
      "instagram-reels":
        "For a product demo, record plays on the exact Reel that appears on the product page.",
      "instagram-stories":
        "For a holiday promotion, check how much of the Story’s publication window remains when the offer opens.",
      "instagram-comments":
        "For an English or Spanish campaign in the US, review every supplied line in the language of the post.",
      "tiktok-followers":
        "For a US creator account, check the program dashboard separately if the campaign also has a monetization goal.",
      "tiktok-views":
        "For a teaser shared across US time zones, use a common reporting cut-off for play counts.",
      "youtube-views":
        "For a US product tutorial, distinguish plays on the long upload from plays on the Shorts trailer.",
    },
  },
  {
    code: "GB",
    slug: "uk",
    name: "UK",
    budget:
      "The catalog quotes USD. For a sterling budget, convert the proposed total using the card issuer’s rate before approving the order.",
    q: "How should I compare a sterling quote with FollowMe?",
    a: "Use the same service, quantity and refill conditions. Convert the full USD subtotal to GBP, including any fee your issuer applies.",
    uses: {
      "instagram-followers":
        "For a UK agency brief, label the audience scope on the quote alongside the sterling budget.",
      "instagram-likes":
        "For a UK retailer comparing carousel launches, measure likes per publication even when the number of slides differs.",
      "instagram-reels":
        "For a British music release, identify the artist’s original Reel separately from clips reusing the same track.",
      "instagram-stories":
        "For a UK ticket release on Stories, check the link and remaining sale window in local time.",
      "instagram-comments":
        "For a UK product announcement, review spelling, product names and tone before sending custom copy.",
      "tiktok-followers":
        "For a UK creator looking at LIVE, check the eligibility message inside the account before budgeting for followers.",
      "tiktok-likes":
        "For a UK label promoting two edits of a track, compare reactions on each clip independently.",
      "tiktok-views":
        "For a UK agency reporting video plays, record the baseline before the campaign and report the change at the agreed cut-off.",
      "youtube-followers":
        "For a British podcast, check whether the link identifies the show channel or a guest’s interview.",
      "youtube-likes":
        "For a UK training series, copy the watch link for the lesson being measured and retain its title in the brief.",
      "youtube-hours":
        "For a UK channel preparing a partner application, budget in pounds and track eligible public hours inside Studio.",
    },
  },
  {
    code: "CA",
    slug: "canada",
    name: "Canada",
    budget:
      "Both Canadian and US dollar amounts may use a dollar sign. Label the catalog amount USD and record CAD conversion separately in the budget.",
    q: "Is the dollar amount on this page Canadian?",
    a: "The FollowMe rate on this English page is in USD. Check the conversion and any cross-border fee with your card issuer.",
    uses: {
      "instagram-followers":
        "For a bilingual Canadian profile, specify the intended audience language independently of the billing address.",
      "instagram-likes":
        "For English and French versions of a Canadian promotion, keep a separate link and baseline for each publication.",
      "instagram-reels":
        "For a Canadian tourism Reel, check whether the editor published separate French and English versions.",
      "instagram-stories":
        "For a national launch across Canadian time zones, verify the Story is still active when the campaign reaches the west coast.",
      "instagram-comments":
        "For a bilingual Canadian campaign, separate French and English comment lists by publication and review accents before submission.",
      "tiktok-followers":
        "For a Canadian shop using separate regional profiles, confirm the handle of the account named in the campaign brief.",
      "tiktok-likes":
        "For a Canadian creator comparing a duet with the original, use each video’s own public link.",
      "tiktok-views":
        "For a Canadian event recap, distinguish the teaser from the full cut before assigning a play-count budget.",
      "youtube-followers":
        "For a bilingual Canadian publisher, check whether language editions share a channel before choosing a subscriber destination.",
      "youtube-views":
        "For a Canadian brand comparing two tutorials, group uploads of comparable length and use the same reporting dates.",
      "youtube-likes":
        "For a Canadian agency reporting in CAD, retain the public video title alongside the USD catalog subtotal.",
    },
  },
  {
    code: "AU",
    slug: "australia",
    name: "Australia",
    budget:
      "Keep the USD service rate separate from your AUD campaign allowance. Check the card conversion before comparing local package totals.",
    q: "Will the budget be charged at the AUD amount in my brief?",
    a: "The catalog here uses USD. Record the issuer’s converted amount for reconciliation when the card transaction settles.",
    uses: {
      "instagram-followers":
        "For an Australian venue, distinguish the account’s location from the origin offered by the follower tier.",
      "instagram-likes":
        "For an Australian event poster, compare likes on the announcement separately from clicks through to ticket sales.",
      "instagram-reels":
        "For an Australian retailer’s vertical demo, copy the published Reel rather than the product listing.",
      "instagram-comments":
        "For an Australian launch with a local offer, check place names and availability before submitting custom lines.",
      "tiktok-followers":
        "For an Australian creator tracking profile growth, save the username before a planned rebrand changes the destination.",
      "tiktok-likes":
        "For an Australian sports clip, identify whether the club or the league published the version being promoted.",
      "tiktok-views":
        "For an Australian launch crossing midnight, agree on the reporting time zone before comparing daily plays.",
      "youtube-followers":
        "For an Australian channel operating several shows, verify the channel handle from the public homepage.",
      "youtube-likes":
        "For an Australian product review, separate likes on the review from reactions on the manufacturer’s upload.",
    },
  },
] as const;

const hub = (
  locale: Draft["locale"],
  title: string,
  slug: string,
  intro: string,
  comparison: string,
  q: string,
  a: string,
  steps: string[],
  region?: string,
): Draft => ({
  locale,
  title,
  slug,
  intro,
  comparison,
  faq: [{ q, a }],
  steps,
  group: "markets",
  kind: "hub",
  region,
});

export const regionalDrafts: Draft[] = [];
for (const market of markets) {
  regionalDrafts.push(
    hub(
      "en",
      `SMM panel for buyers in the ${market.name}`
        .replace("the Canada", "Canada")
        .replace("the Australia", "Australia"),
      `buy-followers-${market.slug}`,
      market.budget,
      market.a,
      market.q,
      market.a,
      [
        "Identify the public destination: profile, channel, post or video.",
        market.budget,
        "Read the active service terms before selecting a quantity.",
      ],
      market.code,
    ),
  );
  for (const [group, use] of Object.entries(market.uses)) {
    const base = metricDrafts.find(
      (page) => page.locale === "en" && page.group === group,
    )!;
    regionalDrafts.push({
      ...base,
      region: market.code,
      title: `${base.title} — ${market.name}`,
      slug: `${base.slug}-${market.slug}`,
      intro: use,
      steps: [base.steps[0], market.budget, base.steps[2]],
      faq: [...base.faq, { q: market.q, a: market.a }],
    });
  }
}

const hispanicMarkets = [
  [
    "MX",
    "México",
    "En un presupuesto mexicano, anota USD junto a la tarifa del catálogo. Dos cifras con el signo de pesos pueden corresponder a monedas distintas.",
    "¿Puedo presupuestar en pesos mexicanos?",
    "Convierte el subtotal en dólares al tipo que aplique tu tarjeta y anota por separado los posibles cargos.",
  ],
  [
    "AR",
    "Argentina",
    "Para presupuestar desde Argentina, separá el importe del servicio en dólares del monto en pesos que figure en tu tarjeta al liquidar el consumo.",
    "¿La cotización en pesos queda fijada al consultar el catálogo?",
    "La tarifa publicada corresponde a USD. Verificá con tu emisor la conversión aplicable al consumo antes de confirmarlo.",
  ],
  [
    "CO",
    "Colombia",
    "Si comparas una oferta en pesos colombianos con FollowMe, calcula primero el total en dólares para la misma cantidad y unidad del servicio.",
    "¿Cómo comparo un paquete en COP con la tarifa por mil?",
    "Divide el precio del paquete por su cantidad y multiplica por mil. Convierte ambas cotizaciones a una moneda común.",
  ],
  [
    "CL",
    "Chile",
    "Para una campaña en Chile, deja constancia del subtotal en dólares y del presupuesto aprobado en pesos chilenos antes de elegir la cantidad.",
    "¿El país del pago define si el público será chileno?",
    "Revisa la ubicación en la ficha del servicio. Facturar desde Chile y seleccionar una audiencia son decisiones independientes.",
  ],
  [
    "PE",
    "Perú",
    "Para planificar en soles, registra la cantidad mínima del servicio y convierte su subtotal en dólares antes de distribuir el presupuesto entre publicaciones.",
    "¿Qué importe uso para comparar un paquete en soles?",
    "Compara el total de la misma cantidad, usando el cambio de tu entidad y las condiciones de reposición que indica cada ficha.",
  ],
];
for (const [region, name, intro, q, a] of hispanicMarkets) {
  regionalDrafts.push(
    hub(
      "es",
      `Panel SMM para ${name}`,
      `panel-smm-${region.toLowerCase()}`,
      intro,
      "Un pedido de seguidores apunta al perfil. Para likes o vistas, comprueba el enlace de la publicación y su formato.",
      q,
      a,
      [
        "Elige la red social y la unidad del catálogo.",
        a,
        "Abre el enlace público y comprueba el destino antes de confirmar.",
      ],
      region,
    ),
  );
}
regionalDrafts.push(
  hub(
    "en",
    "Compare global SMM panel services",
    "best-smm-panel-global",
    "The best fit depends on the destination, budget and refill terms. Compare active tiers for creators buying individual packages and agencies planning repeated orders.",
    "An account follower and a video view measure different actions. Compare rates within the same metric and currency.",
    "How do I evaluate a panel?",
    "Check the active catalog, minimum quantity, supported destinations and whether the service offers refill.",
    [
      "Choose a network and metric.",
      "Compare quantity limits for the same unit.",
      "Check the API documentation if you manage repeat orders.",
    ],
  ),
  hub(
    "pt",
    "Painel SMM no Brasil com preços em reais",
    "painel-smm-brasil",
    "No Brasil, compare pacotes em reais e confira as opções de Pix e cartão. O catálogo distingue seguidores brasileiros, seguidores mundiais e ações em publicações.",
    "Pacotes regionais e mundiais podem ter limites e reposição diferentes. Compare serviços para o mesmo destino.",
    "Onde encontro seguidores brasileiros?",
    "Abra a categoria brasileira do Instagram e leia os limites e condições do serviço ativo.",
    [
      "Escolha uma rede e uma métrica.",
      "Confira a tarifa em reais e o destino público.",
      "Selecione Pix ou cartão entre as opções exibidas na recarga.",
    ],
    "BR",
  ),
  hub(
    "es",
    "Panel SMM para América Latina",
    "panel-smm-latino",
    "Compara seguidores, likes y vistas para Instagram, TikTok y YouTube en un catálogo en dólares. Elige el país desde el que preparas tu presupuesto.",
    "Separa el coste por mil del total de un paquete. La moneda de facturación y el origen de la audiencia son criterios distintos.",
    "¿Puedo comparar ofertas de varios países?",
    "Sí. Iguala la unidad y la cantidad, convierte a una moneda común y revisa el alcance regional de cada servicio.",
    [
      "Identifica la plataforma y el destino.",
      "Selecciona el mercado donde preparas el presupuesto.",
      "Comprueba los límites y las condiciones de reposición.",
    ],
  ),
);

for (const hub of regionalDrafts.filter((p) => p.group === "markets")) {
  if (hub.locale === "en")
    hub.faq.push(
      {
        q: "Which link should I prepare?",
        a: "For followers use the public profile or channel. For reactions and plays identify the individual post or video.",
      },
      {
        q: "How do I calculate the total for my brief?",
        a: "For a standard service multiply the per-thousand rate by quantity and divide by one thousand. Read the service minimum before comparing totals.",
      },
      {
        q: "What happens if the count falls?",
        a: "Look up the original tier’s refill eligibility and window. Available actions are shown on the order in the panel.",
      },
    );
  if (hub.locale === "pt")
    hub.faq.push(
      {
        q: "Posso pagar com Pix?",
        a: "Consulte a opção de recarga em reais e use o saldo disponível para selecionar o serviço.",
      },
      {
        q: "Qual link informar?",
        a: "Para seguidores, use o perfil público. Para curtidas de um post ou views de um vídeo, confira o endereço da publicação.",
      },
      {
        q: "Todos os pacotes incluem reposição?",
        a: "A reposição depende da ficha do serviço escolhido. Confira a indicação e o prazo antes de confirmar.",
      },
    );
  if (hub.locale === "es")
    hub.faq.push(
      {
        q: "¿Qué moneda usa el catálogo?",
        a: "Las páginas en español muestran tarifas en dólares estadounidenses. Calcula por separado la conversión a tu moneda.",
      },
      {
        q: "¿Qué enlace necesita el pedido?",
        a: "Usa el perfil o canal para seguidores y el enlace de la publicación para reacciones o vistas, según indique la ficha.",
      },
      {
        q: "¿Cómo consulto la reposición?",
        a: "Comprueba la opción del servicio y su plazo en el catálogo, y las acciones disponibles en el pedido.",
      },
    );
}
