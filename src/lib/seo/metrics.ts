import {
  type Platform,
  type Translation,
  type Draft,
  local,
  locales,
  networks,
  slugify,
} from "./content";
import type { AppLocale } from "../i18n";

interface Metric {
  platform: Platform;
  key: string;
  terms: Translation;
  instruction: Translation;
  comparison: Translation;
  question: Translation;
  answer: Translation;
}

// Each row describes a distinct destination and metric in prisma/seed.ts.
const metrics: Metric[] = [
  {
    platform: "instagram",
    key: "followers",
    terms: ["followers", "seguidores", "seguidores"],
    instruction: [
      "Open the public profile in a signed-out browser and check the username after any recent rename.",
      "Abra o perfil público fora da sua conta e confira o nome de usuário, especialmente se mudou o arroba.",
      "Abre el perfil público sin iniciar sesión y comprueba el usuario si cambiaste el nombre recientemente.",
    ],
    comparison: [
      "Follower count measures accounts attached to a profile. Profile visits measure people opening it and can change independently.",
      "O total de seguidores mede contas vinculadas ao perfil. Visitas medem aberturas do perfil e podem variar de forma independente.",
      "Los seguidores se cuentan en el perfil. Las visitas miden aperturas del perfil y pueden variar de forma independiente.",
    ],
    question: [
      "Does my billing country determine my followers’ location?",
      "Meu endereço de cobrança define a origem dos seguidores?",
      "¿Mi país de facturación determina el origen de los seguidores?",
    ],
    answer: [
      "Only an explicit region in the service description identifies a targeted tier. Keep a global package separate when comparing prices.",
      "Procure a região na descrição do serviço. Separe pacotes mundiais dos brasileiros ao comparar as tarifas.",
      "Busca la región en la descripción del servicio. Separa los paquetes mundiales de los regionales al comparar tarifas.",
    ],
  },
  {
    platform: "instagram",
    key: "likes",
    terms: ["likes", "curtidas", "likes"],
    instruction: [
      "Copy the permalink of the individual post. For a carousel, all slides share the same publication.",
      "Copie o link da publicação. Num carrossel, todos os slides fazem parte do mesmo post.",
      "Copia el enlace de la publicación. En un carrusel, las diapositivas pertenecen al mismo post.",
    ],
    comparison: [
      "Likes attach to a post. Saves record bookmarking and should be evaluated separately in Insights.",
      "Curtidas ficam no post. Salvamentos registram outra ação e merecem análise separada no Insights.",
      "Los likes corresponden al post. Los guardados miden otra acción y se consultan aparte en Insights.",
    ],
    question: [
      "Can I use a link to my profile for post likes?",
      "Posso enviar meu perfil para receber curtidas no post?",
      "¿Sirve el enlace del perfil para recibir likes en un post?",
    ],
    answer: [
      "Use the publication link so the order identifies one post even when your grid changes.",
      "Use o link da publicação para identificar o post mesmo que a grade do perfil mude.",
      "Usa el enlace permanente para identificar el post aunque cambie la cuadrícula de tu perfil.",
    ],
  },
  {
    platform: "instagram",
    key: "views",
    terms: ["views", "visualizações", "vistas"],
    instruction: [
      "Identify whether the content is a Reel or an active Story. Use the matching catalog entry before copying the destination.",
      "Identifique se o conteúdo é um Reel ou um Story ativo. Escolha o formato no catálogo antes de copiar o destino.",
      "Identifica si el contenido es un Reel o una historia activa. Elige el formato en el catálogo antes de copiar el destino.",
    ],
    comparison: [
      "Plays can include repeat viewing. Reach counts distinct accounts, so the figures need separate columns in a report.",
      "Reproduções podem incluir repetições. Alcance conta perfis distintos, por isso use colunas separadas no relatório.",
      "Las reproducciones pueden repetirse. El alcance cuenta perfiles distintos, así que usa columnas separadas en el informe.",
    ],
    question: [
      "Which Instagram view formats are listed?",
      "Quais formatos de visualização existem?",
      "¿Qué formatos de vistas aparecen?",
    ],
    answer: [
      "Check the active Stories and Reels entries below. A view order applies to its listed format.",
      "Consulte abaixo as opções ativas de Stories e Reels. Cada pedido vale para o formato indicado.",
      "Consulta las opciones activas de historias y Reels. Cada pedido corresponde al formato indicado.",
    ],
  },
  {
    platform: "instagram",
    key: "reels",
    terms: ["Reels views", "visualizações Reels", "vistas Reels"],
    instruction: [
      "Play the Reel from its shared link and verify the cover and audio before selecting a quantity.",
      "Abra o Reel pelo link compartilhado e confira a capa e o áudio antes de escolher a quantidade.",
      "Abre el Reel desde el enlace compartido y verifica la portada y el audio antes de elegir la cantidad.",
    ],
    comparison: [
      "Reels plays count playback events. Average watch time tells you how long viewers stayed with the edit.",
      "Reproduções contam exibições do Reel. O tempo médio indica quanto o público acompanhou a edição.",
      "Las reproducciones cuentan eventos de vídeo. El tiempo medio indica cuánto siguió la audiencia la edición.",
    ],
    question: [
      "Can play count predict how many people finished my Reel?",
      "As reproduções indicam quantas pessoas chegaram ao fim?",
      "¿Las reproducciones indican cuántas personas terminaron el Reel?",
    ],
    answer: [
      "Review retention in Insights alongside plays. A play alone contains no completion information.",
      "Leia a retenção no Insights junto das reproduções. Uma reprodução isolada não informa conclusão.",
      "Consulta la retención en Insights junto con las reproducciones. Una sola vista no informa de la finalización.",
    ],
  },
  {
    platform: "instagram",
    key: "stories",
    terms: ["Story views", "visualizações Stories", "vistas de historias"],
    instruction: [
      "Check which Stories are still public and active. Read whether the tier covers one Story or the whole active sequence.",
      "Confira quais Stories ainda estão ativos e públicos. Leia se o serviço abrange um Story ou toda a sequência ativa.",
      "Revisa qué historias siguen activas y públicas. Lee si el servicio abarca una historia o la secuencia activa.",
    ],
    comparison: [
      "A Story expires while a Reel can stay accessible. The remaining publication window matters for this order.",
      "O Story expira enquanto o Reel pode continuar acessível. Considere a janela que resta antes de pedir.",
      "Una historia caduca mientras un Reel puede seguir accesible. Ten en cuenta cuánto tiempo queda antes de pedir.",
    ],
    question: [
      "Can I submit an expired Story?",
      "Posso enviar um Story que já expirou?",
      "¿Puedo enviar una historia que ya caducó?",
    ],
    answer: [
      "Choose an active Story and check the destination requested by that tier. An archived item has different visibility.",
      "Escolha um Story ativo e confira o destino exigido pelo serviço. Um item arquivado tem outra visibilidade.",
      "Elige una historia activa y revisa el destino que pide el servicio. Una historia archivada tiene otra visibilidad.",
    ],
  },
  {
    platform: "instagram",
    key: "comments",
    terms: ["comments", "comentários", "comentarios"],
    instruction: [
      "Check that comments are open. For a custom text service, prepare one comment per line and review the language.",
      "Confira se os comentários estão abertos. Para texto personalizado, prepare um comentário por linha e revise o idioma.",
      "Verifica que los comentarios estén abiertos. Para textos personalizados, prepara un comentario por línea y revisa el idioma.",
    ],
    comparison: [
      "Custom comments use the supplied text. A random comment tier gives the buyer less control over wording.",
      "Comentários personalizados usam o texto enviado. A modalidade aleatória dá menos controle sobre as palavras.",
      "Los comentarios personalizados usan el texto enviado. La modalidad aleatoria ofrece menos control sobre las palabras.",
    ],
    question: [
      "May I supply my own wording?",
      "Posso escrever meus próprios comentários?",
      "¿Puedo escribir mis propios comentarios?",
    ],
    answer: [
      "Look for a custom comments entry and match its line count to the requested quantity.",
      "Procure a opção personalizada e confira se o número de linhas corresponde à quantidade solicitada.",
      "Busca la opción personalizada y comprueba que el número de líneas coincide con la cantidad solicitada.",
    ],
  },
  {
    platform: "tiktok",
    key: "followers",
    terms: ["followers", "seguidores", "seguidores"],
    instruction: [
      "Open the creator profile from a browser and check the handle. Record the follower baseline separately from video views.",
      "Abra o perfil no navegador e confira o arroba. Registre a contagem inicial de seguidores separada das views.",
      "Abre el perfil en el navegador y comprueba el usuario. Registra la base de seguidores por separado de las vistas.",
    ],
    comparison: [
      "Follower count is a profile metric. LIVE access and creator rewards have their own eligibility rules.",
      "Seguidores são uma métrica de perfil. LIVE e recompensas têm critérios próprios de elegibilidade.",
      "Los seguidores son una métrica del perfil. LIVE y las recompensas tienen requisitos propios de acceso.",
    ],
    question: [
      "Will an order qualify me for Creator Rewards?",
      "Um pedido habilita o Programa de Recompensas?",
      "¿Un pedido me da acceso al programa de recompensas?",
    ],
    answer: [
      "TikTok evaluates the account, region and authenticity under its own program rules. Check eligibility in TikTok Studio.",
      "O TikTok avalia conta, região e autenticidade pelas regras do programa. Consulte sua situação no TikTok Studio.",
      "TikTok evalúa cuenta, región y autenticidad según sus reglas. Consulta tu situación en TikTok Studio.",
    ],
  },
  {
    platform: "tiktok",
    key: "likes",
    terms: ["likes", "curtidas", "likes"],
    instruction: [
      "Open the shared clip and verify the creator and sound. Duets and stitches have their own destination links.",
      "Abra o vídeo compartilhado e confira criador e áudio. Duetos e costuras têm seus próprios links.",
      "Abre el vídeo compartido y comprueba el creador y el sonido. Los dúos y vídeos pegados tienen enlaces propios.",
    ],
    comparison: [
      "Likes count reactions to the clip. Shares track another action and comments provide written feedback.",
      "Curtidas medem reações ao vídeo. Compartilhamentos registram outra ação e comentários trazem retorno escrito.",
      "Los likes miden reacciones al vídeo. Los compartidos registran otra acción y los comentarios aportan opiniones escritas.",
    ],
    question: [
      "Which link should I use for a duet?",
      "Qual link uso para um dueto?",
      "¿Qué enlace uso para un dúo?",
    ],
    answer: [
      "Use the duet’s own share link when you want that version to receive the reactions.",
      "Use o link de compartilhamento do próprio dueto quando essa for a versão que deve receber as reações.",
      "Usa el enlace del propio dúo cuando esa sea la versión que deba recibir las reacciones.",
    ],
  },
  {
    platform: "tiktok",
    key: "views",
    terms: ["views", "visualizações", "vistas"],
    instruction: [
      "Preview the public video and note its current play count. Keep the same reporting window for each clip in a series.",
      "Confira o vídeo público e anote as reproduções atuais. Use a mesma janela de observação nos vídeos da série.",
      "Revisa el vídeo público y anota sus reproducciones actuales. Usa el mismo periodo de observación en cada vídeo de la serie.",
    ],
    comparison: [
      "A view count and the percentage who watched to the end answer different questions about your audience.",
      "Views e percentual que assistiu até o fim respondem a perguntas diferentes sobre a audiência.",
      "Las vistas y el porcentaje que llegó al final responden a preguntas distintas sobre la audiencia.",
    ],
    question: [
      "Are catalog views qualified rewards views?",
      "Views do catálogo contam para recompensas?",
      "¿Las vistas del catálogo cuentan para recompensas?",
    ],
    answer: [
      "TikTok determines qualified views. Use the eligible figure in the program dashboard for earnings estimates.",
      "O TikTok determina as views qualificadas. Use a contagem elegível do programa para estimar ganhos.",
      "TikTok determina las vistas válidas. Usa el dato del panel del programa para estimar ingresos.",
    ],
  },
  {
    platform: "youtube",
    key: "followers",
    terms: ["subscribers", "inscritos", "suscriptores"],
    instruction: [
      "Open the channel homepage and check its handle. A watch link identifies a single video instead of the channel.",
      "Abra a página inicial do canal e confira o identificador. Um link de reprodução aponta para um vídeo específico.",
      "Abre la página principal del canal y verifica el identificador. Un enlace de reproducción apunta a un vídeo concreto.",
    ],
    comparison: [
      "Subscriptions belong to the channel. Watch hours and views are measured against video activity.",
      "Inscrições ficam no canal. Horas e visualizações medem a atividade nos vídeos.",
      "Las suscripciones pertenecen al canal. Las horas y las vistas miden la actividad de los vídeos.",
    ],
    question: [
      "Does subscriber count secure partner approval?",
      "O número de inscritos garante aprovação no programa de parceiros?",
      "¿El número de suscriptores garantiza la aprobación como socio?",
    ],
    answer: [
      "YouTube reviews the channel and validates activity. Check the Earn tab in Studio for progress and decisions.",
      "O YouTube analisa o canal e valida a atividade. Consulte a aba de monetização do Studio para acompanhar a análise.",
      "YouTube revisa el canal y valida la actividad. Consulta la pestaña de ingresos de Studio para seguir el proceso.",
    ],
  },
  {
    platform: "youtube",
    key: "views",
    terms: ["views", "visualizações", "vistas"],
    instruction: [
      "Copy the link to the individual upload. A playlist link can open on a different video when the list changes.",
      "Copie o link do vídeo individual. O link de uma playlist pode abrir outro vídeo quando a lista muda.",
      "Copia el enlace del vídeo individual. Una lista puede abrir otro vídeo cuando cambia el orden.",
    ],
    comparison: [
      "Views measure plays while watch time sums viewing duration. A long video can have fewer plays and more watch time.",
      "Visualizações contam reproduções e o tempo de exibição soma a duração assistida. Um vídeo longo pode ter menos views e mais horas.",
      "Las vistas cuentan reproducciones y el tiempo de visualización suma la duración vista. Un vídeo largo puede tener menos vistas y más horas.",
    ],
    question: [
      "Where can I compare videos of different lengths?",
      "Onde comparo vídeos de durações diferentes?",
      "¿Dónde comparo vídeos de distinta duración?",
    ],
    answer: [
      "In YouTube Analytics, compare average percentage viewed as well as total watch time over the same date range.",
      "No YouTube Analytics, compare o percentual médio assistido e o tempo total no mesmo intervalo.",
      "En YouTube Analytics compara el porcentaje medio visto y el tiempo total en el mismo intervalo.",
    ],
  },
  {
    platform: "youtube",
    key: "likes",
    terms: ["likes", "curtidas", "likes"],
    instruction: [
      "Confirm the video title and channel on its watch page. Check that the destination is the published version.",
      "Confira título e canal na página do vídeo. Verifique se o destino é a versão publicada.",
      "Verifica el título y el canal en la página del vídeo. Comprueba que el destino sea la versión publicada.",
    ],
    comparison: [
      "A like is a reaction to one video. Channel subscriptions persist across uploads and have a separate service.",
      "Uma curtida reage a um único vídeo. Inscrições no canal permanecem entre publicações e têm serviço próprio.",
      "Un like es una reacción a un vídeo. Las suscripciones al canal continúan entre publicaciones y tienen un servicio propio.",
    ],
    question: [
      "Will likes apply to the next upload too?",
      "As curtidas valem para a próxima publicação?",
      "¿Los likes se aplican también al siguiente vídeo?",
    ],
    answer: [
      "A standard video order uses the specified destination. Check the link again when planning a second upload.",
      "O pedido de vídeo usa o destino informado. Confira o novo link ao planejar a segunda publicação.",
      "El pedido usa el destino indicado. Revisa el enlace nuevo al preparar la segunda publicación.",
    ],
  },
  {
    platform: "youtube",
    key: "hours",
    terms: ["watch hours", "horas de exibição", "horas de reproducción"],
    instruction: [
      "Check the unit in the catalog and the duration of the public video. Separate hours from views in your budget.",
      "Confira a unidade do catálogo e a duração do vídeo público. Separe horas de views no orçamento.",
      "Comprueba la unidad del catálogo y la duración del vídeo público. Separa horas y vistas en el presupuesto.",
    ],
    comparison: [
      "Public watch hours used for partner eligibility are validated by YouTube. An order total is a different measure.",
      "O YouTube valida as horas públicas para o programa de parceiros. O total pedido é outra medida.",
      "YouTube valida las horas públicas que cuentan para su programa de socios. El total pedido es otra medida.",
    ],
    question: [
      "Which figure should I use for partner eligibility?",
      "Que valor considero para a elegibilidade do canal?",
      "¿Qué cifra uso para comprobar la elegibilidad?",
    ],
    answer: [
      "Use the public watch hours reported on the Earn tab of YouTube Studio. The catalog cannot confer eligibility.",
      "Use as horas públicas exibidas na aba de monetização do YouTube Studio. O catálogo não determina elegibilidade.",
      "Usa las horas públicas que muestra la pestaña de ingresos de YouTube Studio. El catálogo no determina la elegibilidad.",
    ],
  },
];

export function metricDraft(m: Metric, locale: AppLocale): Draft {
  const t = (words: Translation) => local(locale, words);
  const net = networks[m.platform],
    term = t(m.terms);
  const title = t([
    `Buy ${net} ${term}`,
    `Comprar ${term} ${net}`,
    `Comprar ${term} ${net}`,
  ]);
  return {
    locale,
    group: `${m.platform}-${m.key}`,
    platform: m.platform,
    metric: m.key,
    kind: "service",
    title: t([title, `Comprar ${term} no ${net}`, `Comprar ${term} en ${net}`]),
    slug: slugify(title),
    intro: t([
      `For creators comparing ${net} ${term}, start with the destination and unit shown in the catalog. ${m.instruction[0]}`,
      `Para quem compara ${term} no ${net}, o primeiro passo é conferir a unidade e o destino do serviço. ${m.instruction[1]}`,
      `Para comparar ${term} en ${net}, empieza por la unidad y el destino que indica el catálogo. ${m.instruction[2]}`,
    ]),
    steps: [
      t(m.instruction),
      t([
        "Compare the minimum and maximum quantity against your planned total.",
        "Compare os limites mínimo e máximo com a quantidade planejada.",
        "Compara los límites mínimo y máximo con la cantidad prevista.",
      ]),
      t([
        "Review the rate and any refill window before opening the order form.",
        "Confira a tarifa e eventual prazo de reposição antes de abrir o pedido.",
        "Revisa la tarifa y el posible plazo de reposición antes de abrir el pedido.",
      ]),
    ],
    comparison: t(m.comparison),
    faq: [{ q: t(m.question), a: t(m.answer) }],
  };
}
export const metricDrafts = metrics.flatMap((m) =>
  locales.map((locale) => metricDraft(m, locale)),
);
