import type { AppLocale } from "../i18n";
import {
  type Draft,
  type Tool,
  type Translation,
  local,
  locales,
  slugify,
} from "./content";

export const editorial: Draft[] = [];
function entry(
  locale: AppLocale,
  group: string,
  title: string,
  intro: string,
  steps: string[],
  comparison: string,
  q: string,
  a: string,
  options: Partial<Draft> = {},
) {
  editorial.push({
    locale,
    group,
    title,
    slug: slugify(title),
    kind: "service",
    intro,
    steps,
    comparison,
    faq: [{ q, a }],
    ...options,
  });
}

const buyerTopics: {
  group: string;
  titles: Translation;
  answer: Translation;
  action: Translation;
  difference: Translation;
  question: Translation;
}[] = [
  {
    group: "budget",
    titles: [
      "Cheap SMM panel: compare costs",
      "Painel SMM barato",
      "Panel SMM barato",
    ],
    answer: [
      "Compare the total for the quantity you can actually order. The lowest rate per thousand can still exceed your budget if the minimum is high.",
      "Compare o total da quantidade que você realmente pode pedir. Um milheiro barato pode estourar o orçamento quando o mínimo do serviço é alto.",
      "Compara el total de la cantidad que puedes pedir. Una tarifa por mil baja puede superar el presupuesto cuando el pedido mínimo es alto.",
    ],
    action: [
      "Multiply the rate by your quantity and divide by one thousand for a standard service.",
      "Multiplique a tarifa pela quantidade e divida por mil para um serviço padrão.",
      "Multiplica la tarifa por la cantidad y divide entre mil para un servicio estándar.",
    ],
    difference: [
      "A fixed package has its own unit. Compare it with an equivalent quantity of a standard service.",
      "Pacotes fechados têm unidade própria. Compare com a quantidade equivalente no serviço padrão.",
      "Un paquete cerrado tiene su propia unidad. Compáralo con la cantidad equivalente del servicio estándar.",
    ],
    question: [
      "How do I compare small orders?",
      "Como comparo pedidos pequenos?",
      "¿Cómo comparo pedidos pequeños?",
    ],
  },
  {
    group: "resellers",
    titles: [
      "SMM panel for resellers",
      "Painel SMM para revender seguidores",
      "Panel SMM para revendedores",
    ],
    answer: [
      "A reseller needs a repeatable quote: record the service, unit, minimum, currency and refill terms before pricing a client brief.",
      "Para revender, registre serviço, unidade, mínimo, moeda e reposição antes de montar a proposta. Use a mesma ficha para conferir o pedido depois.",
      "Para revender, registra servicio, unidad, mínimo, moneda y reposición antes de preparar el presupuesto. Conserva la ficha para revisar el pedido.",
    ],
    action: [
      "Separate the cost of fulfillment from support time and payment fees.",
      "Separe custo do serviço, tempo de atendimento e taxas de pagamento.",
      "Separa el coste del servicio, el tiempo de soporte y los cargos de pago.",
    ],
    difference: [
      "Mass order suits a prepared list. The API suits a system that also needs to retrieve status.",
      "O pedido em massa atende uma lista pronta. A API atende um sistema que também precisa consultar status.",
      "El pedido masivo sirve para una lista preparada. La API permite también consultar estados desde un sistema.",
    ],
    question: [
      "What should go into a reseller quote?",
      "O que entra na proposta de revenda?",
      "¿Qué incluyo en una cotización de reventa?",
    ],
  },
  {
    group: "api",
    titles: [
      "SMM panel API for catalog and order status",
      "API de painel SMM para catálogo e pedidos",
      "API de panel SMM para catálogo y pedidos",
    ],
    answer: [
      "Use the services action to read the catalog, then use status to reconcile submitted orders. Keep the API key on your server.",
      "Use a ação services para consultar o catálogo e status para conciliar os pedidos enviados. Mantenha a chave de API no seu servidor.",
      "Usa la acción services para consultar el catálogo y status para conciliar los pedidos enviados. Guarda la clave de API en tu servidor.",
    ],
    action: [
      "Read the supported parameters for the chosen type in the API documentation.",
      "Leia os parâmetros do tipo escolhido na documentação da API.",
      "Consulta los parámetros del tipo elegido en la documentación de la API.",
    ],
    difference: [
      "Status reads an existing order. Submitting add again creates another request and can spend balance.",
      "Status consulta um pedido existente. Repetir add gera outra solicitação e pode consumir saldo.",
      "Status consulta un pedido existente. Repetir add genera otra solicitud y puede consumir saldo.",
    ],
    question: [
      "Which action lists available services?",
      "Qual ação lista os serviços disponíveis?",
      "¿Qué acción enumera los servicios disponibles?",
    ],
  },
];
for (const topic of buyerTopics)
  for (const l of locales) {
    const t = (v: Translation) => local(l, v);
    entry(
      l,
      topic.group,
      t(topic.titles),
      t(topic.answer),
      [t(topic.action), t(topic.difference)],
      t(topic.difference),
      t(topic.question),
      t(topic.answer),
    );
  }

entry(
  "en",
  "no-password",
  "Buy Instagram followers without a password",
  "A standard follower order identifies a public Instagram profile by its username or link. Keep account credentials and login codes private.",
  [
    "Open the profile while signed out.",
    "Copy the public destination into the order form.",
    "Review the chosen tier and keep the account accessible.",
  ],
  "Providing a public link avoids sharing login access. Platform policy and audience retention are separate considerations.",
  "Do I need to authorize an Instagram app?",
  "The order uses the public destination. Keep your login, recovery codes and session private.",
  { platform: "instagram", metric: "followers" },
);
entry(
  "en",
  "card",
  "Buy followers with a credit card",
  "Fund the account through card checkout and then select the follower service. A successful card payment adds balance, while a service order specifies the public destination.",
  [
    "Check the currency and amount of the top-up.",
    "Complete the card checkout and verify the account balance.",
    "Review the follower tier and submit the public profile.",
  ],
  "The amount added to the balance and the cost of a single order can differ.",
  "Where can I see the delivery status?",
  "Open the orders panel after submitting the service request.",
  { platform: "instagram", metric: "followers" },
);
entry(
  "pt",
  "pix",
  "Comprar seguidores com Pix",
  "O Pix serve para adicionar saldo em reais. Depois da confirmação, selecione a modalidade de seguidores e confira o perfil público antes de enviar o pedido.",
  [
    "Confira o valor em reais na recarga.",
    "Após pagar, consulte o saldo disponível no painel.",
    "Escolha o serviço e revise o arroba antes de confirmar.",
  ],
  "O comprovante de recarga identifica o pagamento. Acompanhe a entrega do serviço na área de pedidos.",
  "Pagar a recarga já cria o pedido?",
  "O saldo fica disponível para selecionar o serviço, o destino e a quantidade.",
  { platform: "instagram", metric: "followers" },
);
entry(
  "pt",
  "br-followers",
  "Comprar seguidores brasileiros no Instagram",
  "Procure a categoria brasileira do Instagram quando a origem fizer parte do briefing. Compare quantidade mínima, custo e reposição entre os serviços ativos dessa categoria.",
  [
    "Confirme que a categoria é de seguidores brasileiros.",
    "Separe as opções por limite e condição de reposição.",
    "Confira se o perfil público corresponde ao arroba do briefing.",
  ],
  "Uma oferta mundial pode ter preço diferente e outra abrangência geográfica. Compare propostas com a mesma origem declarada.",
  "O catálogo brasileiro também tem opções mundiais?",
  "Sim. A categoria de origem e a moeda usada na cobrança são escolhas separadas.",
  {
    platform: "instagram",
    metric: "followers",
    categorySlug: "instagram-seguidores-br",
  },
);

entry(
  "pt",
  "br-likes",
  "Comprar curtidas brasileiras no Instagram",
  "Escolha a opção de curtidas brasileiras quando quem confere a lista de reações deve encontrar perfis do Brasil.",
  [
    "Copie o link público do post.",
    "Escolha a opção de curtidas brasileiras.",
    "Confira a quantidade antes de pagar.",
  ],
  "Curtidas mundiais custam menos, mas a lista de quem curtiu mostra perfis de vários países. Para post em português, a opção brasileira mantém a coerência.",
  "Posso escolher em qual post as curtidas entram?",
  "Sim. Cada pedido usa o link de uma publicação específica.",
  { platform: "instagram", metric: "likes", categorySlug: "instagram-engajamento" },
);
entry(
  "pt",
  "world-followers",
  "Comprar seguidores mundiais no Instagram",
  "Seguidores mundiais aumentam o número do perfil pelo menor custo quando a origem da audiência não faz diferença.",
  [
    "Confirme que o perfil está público.",
    "Compare reposição e velocidade.",
    "Informe o @ e a quantidade.",
  ],
  "Seguidores brasileiros custam mais e combinam com negócio local; os mundiais entregam volume com preço menor para conteúdo sem fronteira de idioma.",
  "Seguidor mundial tem reposição?",
  "Há opção com reposição longa e opção sem reposição; a tabela mostra qual é qual.",
  { platform: "instagram", metric: "followers", categorySlug: "instagram-seguidores-global" },
);
entry(
  "pt",
  "follower-prices",
  "Quanto custa comprar seguidores no Instagram",
  "O preço por mil seguidores varia com a origem, a reposição e a qualidade do perfil; a tabela ao vivo mostra cada faixa em reais.",
  [
    "Escolha origem e reposição.",
    "Multiplique o preço por mil pela quantidade.",
    "Confira o total na tela de pedido.",
  ],
  "Comparar só o preço por mil engana: inclua no cálculo a reposição e o custo de pedir de novo se o número cair.",
  "O total aparece antes de pagar?",
  "Sim. A tela de pedido calcula o total da quantidade escolhida antes do pagamento.",
  { platform: "instagram", metric: "followers" },
);
entry(
  "pt",
  "ig-saves",
  "Comprar salvamentos no Instagram",
  "Salvamentos reforçam posts úteis, como carrosséis e guias, e aparecem no Insights da publicação.",
  [
    "Escolha um post útil.",
    "Copie o link público.",
    "Defina a quantidade e pague.",
  ],
  "Curtidas aparecem para todos os visitantes; salvamentos ficam no Insights e mostram interesse em voltar ao conteúdo.",
  "Quem vê o número de salvamentos?",
  "Só o dono da conta, pelo Insights do post.",
  { platform: "instagram", metric: "saves", categorySlug: "instagram-engajamento" },
);

const meta = {
  name: "Meta · Inauthentic engagement on Instagram",
  url: "https://about.fb.com/news/2019/04/preventing-inauthentic-behavior-on-instagram/",
};
const youtube = {
  name: "YouTube · Partner Program",
  url: "https://support.google.com/youtube/answer/72851",
};
const tiktok = {
  name: "TikTok · Creator Rewards Program",
  url: "https://newsroom.tiktok.com/introducing-the-new-creator-rewards-program/?lang=en",
};
function article(
  locale: AppLocale,
  group: string,
  title: string,
  answer: string,
  steps: string[],
  comparison: string,
  q: string,
  a: string,
  source?: Draft["source"],
) {
  entry(locale, group, title, answer, steps, comparison, q, a, {
    kind: "article",
    slug: `guides/${slugify(title)}`,
    source,
  });
}
article(
  "en",
  "ig-risk",
  "Is it safe to buy Instagram followers?",
  "Buying Instagram followers carries account and audience risks. Meta restricts the exchange of engagement, and a follower count alone cannot tell you who reads your posts.",
  [
    "Read Meta’s spam policy before budgeting for promotion.",
    "Keep credentials private and check which audience metric your campaign actually needs.",
    "Measure profile visits and enquiries separately from follower totals.",
  ],
  "Organic collaboration gives you an opportunity to reach people interested in the topic. A change in the counter gives you no evidence of that interest.",
  "Does a password-free order remove platform risk?",
  "A public link limits the access you share. Meta still determines how it treats engagement.",
  meta,
);
article(
  "en",
  "creator-pay",
  "How many followers to get paid on TikTok?",
  "TikTok lists 10,000 followers among the entry conditions for Creator Rewards in eligible regions. Payment depends on qualified views and acceptance into the program.",
  [
    "Open TikTok Studio and check the rewards program available for your account.",
    "Review recent eligible views, account standing and original video requirements.",
    "Use the qualified views figure from the rewards dashboard to estimate earnings.",
  ],
  "A raw play count includes activity that may be excluded from rewards. Use the program’s own figures when budgeting.",
  "Does passing the follower threshold trigger payment?",
  "The account must qualify and be accepted. The program applies its own content and view rules.",
  tiktok,
);
article(
  "en",
  "yt-hours",
  "Which YouTube watch hours count towards eligibility?",
  "Use the valid public watch hours in YouTube Studio’s Earn tab. Private videos, unlisted videos and hours from ad campaigns do not count towards that threshold.",
  [
    "Open Earn in Studio.",
    "Check the period covered and the separate Shorts eligibility path.",
    "Read the channel review requirements before applying.",
  ],
  "Total watch time in Analytics can include activity excluded from the public eligibility figure.",
  "Do Shorts Feed hours count towards the long-form target?",
  "YouTube excludes Shorts Feed watch hours from the public watch-hour threshold.",
  youtube,
);
article(
  "pt",
  "organic-br",
  "Como ganhar seguidores brasileiros no Instagram",
  "Para alcançar pessoas no Brasil, comece por um tema que alguém daqui procuraria. Use a linguagem do público e mostre no perfil qual problema seu conteúdo resolve.",
  [
    "Escolha uma dúvida recorrente e responda com um exemplo local.",
    "Convide um criador de público semelhante para uma publicação colaborativa.",
    "Compare visitas ao perfil e novos seguidores após cada publicação.",
  ],
  "Uma parceria local pode trazer visitas relevantes mesmo quando o alcance total é menor. Acompanhe a origem da audiência no Insights.",
  "Como avaliar se a pauta funcionou?",
  "Observe visitas, seguidores e conversas sobre o tema ao longo de várias publicações.",
);
article(
  "pt",
  "refill",
  "Como funciona a reposição de seguidores?",
  "A reposição depende da opção contratada. Leia a indicação de refill e o prazo do serviço antes do pedido e consulte a ação disponível no painel quando houver queda.",
  [
    "Anote a condição do serviço escolhido.",
    "Confira se o perfil continua público e com o mesmo endereço.",
    "Abra o pedido e verifique a opção de reposição.",
  ],
  "Reposição trata de quedas elegíveis de um pedido. Uma nova compra tem outra quantidade e outro custo.",
  "Todo serviço tem reposição?",
  "Consulte o indicador do serviço. O catálogo pode oferecer opções com e sem reposição.",
);
article(
  "pt",
  "measure-per-post",
  "Como calcular engajamento por seguidores?",
  "Some as interações das publicações analisadas, divida pelo número de publicações e pela base de seguidores e multiplique por cem para obter uma taxa média percentual.",
  [
    "Selecione posts do mesmo período.",
    "Use as mesmas ações no numerador para todos os posts.",
    "Informe a base de seguidores observada naquele período.",
  ],
  "Uma taxa por alcance usa outro denominador. Identifique a fórmula ao apresentar resultados.",
  "Posso misturar posts com bases muito diferentes?",
  "Quando a base muda bastante, calcule cada taxa com a base do respectivo post e explique a média usada.",
);
article(
  "es",
  "what-panel",
  "¿Qué es un panel SMM?",
  "Un panel SMM reúne servicios para redes sociales en un catálogo. Cada pedido especifica una acción, una cantidad y un destino público, como un canal o una publicación.",
  [
    "Identifica si la métrica corresponde a un perfil o a un contenido.",
    "Comprueba la unidad que utiliza la tarifa.",
    "Consulta el estado después de enviar el pedido.",
  ],
  "Una herramienta de programación organiza publicaciones. Un panel de servicios gestiona pedidos y su estado.",
  "¿Qué significa tarifa por mil?",
  "Es la base de cálculo para mil unidades de un servicio estándar. Revisa también el pedido mínimo.",
);
article(
  "es",
  "regional",
  "¿Cómo comparar seguidores locales y globales?",
  "Compara el origen que declara cada ficha y mantén fijas la cantidad y la moneda. El país desde el que pagas no determina por sí solo la ubicación de las cuentas.",
  [
    "Busca la ubicación en la descripción.",
    "Compara los mínimos y los posibles plazos de reposición.",
    "Comprueba el coste total con la misma cantidad.",
  ],
  "Una categoría mundial tiene más amplitud geográfica. Una categoría regional identifica un alcance más específico.",
  "¿La moneda de pago identifica la audiencia?",
  "La moneda sirve para facturación. La descripción del servicio define el alcance ofrecido.",
);
article(
  "es",
  "qualified",
  "¿Qué vistas de TikTok generan ingresos?",
  "TikTok calcula recompensas con vistas válidas de contenido elegible. Consulta el panel del programa para saber qué parte de las reproducciones entra en el cálculo.",
  [
    "Comprueba que tu cuenta participa en el programa.",
    "Abre las estadísticas del vídeo elegible.",
    "Usa sus vistas válidas y el ingreso por mil del mismo periodo.",
  ],
  "Las vistas del contador público y las válidas para recompensas pueden diferir. Solo el programa determina el importe.",
  "¿Puedo introducir todas las vistas en una estimación?",
  "Para estimar recompensas usa las vistas válidas que informa TikTok.",
  tiktok,
);

const toolTopics: {
  id: Tool;
  titles: Translation;
  formula: Translation;
  input: Translation;
  q: Translation;
  a: Translation;
}[] = [
  {
    id: "engagement",
    titles: [
      "Engagement rate calculator",
      "Calculadora de taxa de engajamento",
      "Calculadora de tasa de interacción",
    ],
    formula: [
      "Engagement rate per post = total interactions ÷ posts ÷ followers × 100. Use the same interaction types across the sample.",
      "Taxa de engajamento por post = interações totais ÷ posts ÷ seguidores × 100. Use os mesmos tipos de interação em toda a amostra.",
      "Tasa de interacción por post = interacciones totales ÷ posts ÷ seguidores × 100. Usa los mismos tipos de interacción en toda la muestra.",
    ],
    input: [
      "Enter interactions, posts and follower count from the same reporting window.",
      "Informe interações, posts e seguidores do mesmo período.",
      "Introduce interacciones, posts y seguidores del mismo periodo.",
    ],
    q: [
      "Can I use reach instead of followers?",
      "Posso usar alcance no lugar de seguidores?",
      "¿Puedo usar alcance en lugar de seguidores?",
    ],
    a: [
      "This formula uses followers. A rate based on reach has a different denominator.",
      "Esta fórmula usa seguidores. A taxa por alcance tem outro denominador.",
      "Esta fórmula usa seguidores. La tasa por alcance tiene otro denominador.",
    ],
  },
  {
    id: "earnings",
    titles: [
      "TikTok and YouTube creator earnings calculator",
      "Calculadora de ganhos no TikTok e YouTube",
      "Calculadora de ingresos de TikTok y YouTube",
    ],
    formula: [
      "Estimated revenue = eligible views ÷ 1,000 × your revenue per thousand views (RPM). Use your dashboard’s RPM and currency.",
      "Receita estimada = visualizações elegíveis ÷ 1.000 × sua receita por mil visualizações (RPM). Use o RPM e a moeda do seu painel.",
      "Ingreso estimado = vistas válidas ÷ 1.000 × tus ingresos por mil vistas (RPM). Usa el RPM y la moneda que muestra tu panel.",
    ],
    input: [
      "Enter the views and RPM for the same platform and period.",
      "Informe visualizações e RPM da mesma plataforma e período.",
      "Introduce las vistas y el RPM de la misma plataforma y periodo.",
    ],
    q: [
      "Where do I get my RPM?",
      "Onde encontro meu RPM?",
      "¿Dónde encuentro mi RPM?",
    ],
    a: [
      "Use your creator dashboard. A guessed RPM gives a scenario only and cannot confirm a payout.",
      "Consulte seu painel de criador. Um RPM hipotético simula um cenário e não confirma pagamento.",
      "Consulta tu panel de creador. Un RPM supuesto simula un escenario y no confirma un pago.",
    ],
  },
  {
    id: "caption",
    titles: [
      "Caption character counter",
      "Contador de caracteres de legenda",
      "Contador de caracteres de descripción",
    ],
    formula: [
      "Count the Unicode code points in a caption, including spaces and line breaks. Paste your draft to see the count update as you edit.",
      "Conte os pontos de código Unicode da legenda, incluindo espaços e quebras de linha. Cole o rascunho e acompanhe a contagem enquanto edita.",
      "Cuenta los puntos de código Unicode del texto, incluidos espacios y saltos de línea. Pega tu borrador para ver el resultado mientras editas.",
    ],
    input: [
      "Paste the exact text, including hashtags and spacing.",
      "Cole o texto completo, com hashtags e espaços.",
      "Pega el texto completo, con etiquetas y espacios.",
    ],
    q: [
      "How are emoji counted?",
      "Como os emojis são contados?",
      "¿Cómo se cuentan los emojis?",
    ],
    a: [
      "A joined emoji can contain several code points. The platform’s editor may apply its own counting rule.",
      "Um emoji composto pode conter vários pontos de código. O editor da rede pode aplicar outra regra.",
      "Un emoji compuesto puede contener varios puntos de código. El editor de la red puede aplicar otra regla.",
    ],
  },
];
for (const topic of toolTopics)
  for (const l of locales) {
    const t = (v: Translation) => local(l, v);
    entry(
      l,
      topic.id,
      t(topic.titles),
      t(topic.formula),
      [
        t(topic.input),
        t([
          "Edit the inputs to compare another scenario.",
          "Altere os dados para comparar outro cenário.",
          "Cambia los datos para comparar otro escenario.",
        ]),
      ],
      t(topic.a),
      t(topic.q),
      t(topic.a),
      {
        kind: "tool",
        tool: topic.id,
        slug: `tools/${slugify(t(topic.titles))}`,
      },
    );
  }

// Competitor snapshots have a date, package unit and primary source.
// FollowMe rates are rendered independently from the active catalog.
entry(
  "en",
  "vs-folzora",
  "FollowMe vs Folzora: Instagram followers",
  "Folzora lists fixed follower packages with a separate regional range. For an equivalent quote, select the same audience scope and quantity on both sites.",
  [
    "Choose a global or a regional audience.",
    "Match the package size and read each service’s refill conditions.",
  ],
  "On 3 December 2026 Folzora listed USD 13.91 for 1,000 global Instagram followers. Its regional packages have a separate price list.",
  "What is the unit of comparison?",
  "Use the complete price of one thousand followers and keep global and targeted tiers separate.",
  {
    kind: "comparison",
    slug: "vs/folzora",
    platform: "instagram",
    metric: "followers",
    source: {
      name: "Folzora · Instagram followers",
      url: "https://www.folzora.com/services/instagram-followers",
    },
  },
);
entry(
  "en",
  "vs-growvib",
  "FollowMe vs GrowVib: YouTube subscribers",
  "GrowVib publishes several YouTube subscriber tiers with different per-thousand rates. Compare the same quantity and destination before choosing a tier.",
  [
    "Find the subscriber category on both sites.",
    "Check each row’s minimum quantity and conditions before comparing its rate.",
  ],
  "On 3 December 2026 GrowVib displayed USD 47.104 per thousand on a YouTube subscriber tier. Other tiers on the page had different rates.",
  "Should I compare this with a video-view rate?",
  "Compare subscriber services for channels. Video views use a different destination and unit.",
  {
    kind: "comparison",
    slug: "alternatives/growvib",
    platform: "youtube",
    metric: "followers",
    source: {
      name: "GrowVib · YouTube subscribers",
      url: "https://growvib.com/youtube/subscribers",
    },
  },
);
entry(
  "pt",
  "vs-sigai",
  "FollowMe ou sigaí para seguidores brasileiros?",
  "A sigaí apresenta preços por quantidade de seguidores brasileiros no Instagram. Para comparar no FollowMe, selecione a mesma origem, rede e quantidade.",
  [
    "Separe seguidores brasileiros dos mundiais.",
    "Confira o total da quantidade desejada e as condições de reposição em cada ficha.",
  ],
  "Em 3 de dezembro de 2026, a sigaí exibia BRL 97,90 por mil seguidores brasileiros no Instagram. O pacote menor tem outro custo por unidade.",
  "Qual categoria do FollowMe corresponde à comparação?",
  "A categoria de seguidores brasileiros no Instagram permite comparar a mesma origem declarada.",
  {
    kind: "comparison",
    slug: "alternativas/sigai",
    platform: "instagram",
    metric: "followers",
    categorySlug: "instagram-seguidores-br",
    source: {
      name: "sigaí · Seguidores brasileiros",
      url: "https://sigai.com.br/seguidores-brasileiros",
    },
  },
);
entry(
  "pt",
  "vs-topfama",
  "FollowMe ou Top Fama para comprar curtidas?",
  "O Top Fama publica tarifas por mil com colunas para opções com reposição. Compare a mesma unidade e a condição de reposição nas fichas de curtidas de Instagram.",
  [
    "Localize a linha de curtidas para publicações do Instagram.",
    "Compare as modalidades com e sem reposição separadamente.",
  ],
  "Em 3 de dezembro de 2026, a tabela de 14 de novembro do Top Fama indicava BRL 0,60 por mil curtidas de Instagram e BRL 0,65 na coluna com reposição.",
  "O menor preço geral do painel vale para curtidas?",
  "Cada linha tem sua própria tarifa. Use a linha de curtidas da publicação na comparação.",
  {
    kind: "comparison",
    slug: "vs/top-fama",
    platform: "instagram",
    metric: "likes",
    source: {
      name: "Top Fama · Tabela por mil",
      url: "https://topfama.com/painel-smm-barato",
    },
  },
);
entry(
  "es",
  "vs-ganar",
  "FollowMe o GanarEnInsta en México",
  "GanarEnInsta presenta planes mensuales para México. Para comparar con un pedido puntual, comprueba cuánto dura el compromiso y cómo se renueva.",
  [
    "Identifica si el importe cubre un mes o una cantidad fija.",
    "Anota la moneda del cobro y revisa la renovación antes de elegir.",
  ],
  "El 3 de diciembre de 2026 GanarEnInsta mostraba un plan básico de USD 9 al mes. El equivalente en pesos en su web era orientativo.",
  "¿Un plan mensual equivale a un precio por mil?",
  "Un plan cubre el periodo y las condiciones anunciadas. Para un paquete puntual compara el coste de la cantidad elegida.",
  {
    kind: "comparison",
    slug: "alternativas/ganareninsta",
    platform: "instagram",
    metric: "followers",
    source: {
      name: "GanarEnInsta · México",
      url: "https://www.ganareninsta.com/seguidores-instagram/mexico",
    },
  },
);
entry(
  "es",
  "vs-suma",
  "FollowMe o SumaFans para Instagram en Argentina",
  "SumaFans cotiza paquetes para Argentina en pesos argentinos. Para compararlos con el catálogo de FollowMe en dólares, igualá primero la cantidad de seguidores.",
  [
    "Elegí la fila de Instagram y la cantidad del paquete.",
    "Convertí el subtotal con el cambio aplicable a tu pago.",
  ],
  "El 3 de diciembre de 2026 la página argentina de SumaFans mostraba ARS 16.990 por mil seguidores y fechaba su tabla el 23 de octubre de 2026.",
  "¿Se pueden comparar directamente los dos importes?",
  "Expresá ambos en una moneda común y comprobá origen, cantidad y condiciones del servicio.",
  {
    kind: "comparison",
    slug: "vs/sumafans",
    platform: "instagram",
    metric: "followers",
    source: {
      name: "SumaFans · Instagram Argentina",
      url: "https://sumafans.com/argentina/instagram/",
    },
  },
);
