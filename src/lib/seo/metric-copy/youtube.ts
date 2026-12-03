import type { GroupCopy } from "../overrides";

const fakeEngagement = {
  name: "YouTube Help · Fake engagement policy",
  url: "https://support.google.com/youtube/answer/3399767",
};
const ypp = {
  name: "YouTube Help · YouTube Partner Program overview and eligibility",
  url: "https://support.google.com/youtube/answer/72851",
};

export const youtubeSubscribers: GroupCopy = {
  group: "youtube-followers",
  en: {
    intro:
      "Buy YouTube subscribers on FollowMe with just your channel link, no Google login. {rate} The subscriber package is built for stability, carries a thirty-day refill and starts automatically after card payment, so a new channel looks active while you publish.",
    steps: [
      "Open your channel and copy its link or @handle URL.",
      "Choose the subscriber package and check its refill window.",
      "Enter a quantity between the minimum and maximum shown.",
      "Pay by card through Stripe and confirm.",
      "Follow delivery in the dashboard and request a refill if the count drops.",
    ],
    faq: [
      { q: "Do you need access to my Google account?", a: "No. The order uses only the public channel link. Never share your Google password or verification codes with anyone." },
      { q: "Will subscribers watch my videos?", a: "A subscriber package raises the subscriber count. Views, likes and watch time depend on your content and are sold separately." },
      { q: "Do subscribers make me eligible for monetization?", a: "YouTube reviews every channel before approving the Partner Program and checks the quality of its audience. A subscriber package does not guarantee approval; read the official requirements linked below." },
      { q: "What if YouTube removes some subscribers?", a: "The package includes a thirty-day refill. If the count drops in that window, request a refill from the order page." },
      { q: "Can I hide my subscriber count?", a: "Yes, YouTube Studio lets you hide it, but the order still needs the channel to be public. Keep the count visible if you want visitors to see the social proof." },
      { q: "How fast do subscribers arrive?", a: "Each package shows its average start time in the table. Subscriber orders usually arrive more gradually than views, which keeps the growth curve smoother." },
    ],
    sections: [
      { heading: "Why subscribers shape first impressions on YouTube", paragraphs: [
        "When someone lands on a video from search or suggestions, the channel name and subscriber count sit right under the player. A healthy number signals that other viewers liked the channel enough to come back, which makes a new visitor more likely to subscribe too. For tutorials, product reviews, music and local businesses, that first impression often decides whether a viewer clicks the bell or moves on.",
      ] },
      { heading: "A stable package with a thirty-day refill", paragraphs: [
        "FollowMe's YouTube subscribers are a stability-focused package with a thirty-day refill. If YouTube removes part of the delivered subscribers during that period, you request a refill from your order page and the missing amount is replaced. The live table shows the minimum, maximum, rate per thousand and average start time, so you see the exact cost before paying. The order starts automatically after card payment.",
      ] },
      { heading: "Subscribers and the Partner Program", paragraphs: [
        "Many creators want subscribers to reach the Partner Program thresholds. YouTube publishes its own eligibility rules, including subscribers and public watch hours or Shorts views, and it reviews every channel manually before approving monetization. Treat a subscriber package as social proof for viewers, not as a shortcut to approval. The official eligibility page is linked below so you can plan with the current numbers.",
      ] },
      { heading: "Make new subscribers stay", paragraphs: [
        "Subscribers stick when the channel delivers on a clear promise. Write a channel trailer that explains what you post and how often, organize videos into playlists and keep thumbnails consistent. Ask viewers to subscribe at a natural moment, after you have delivered value. A subscriber boost gives the channel a credible look; your upload schedule is what turns that look into a real audience.",
      ] },
      { heading: "Subscribers for brands and agencies", paragraphs: [
        "Companies launching a YouTube channel often face an empty count while they publish the first videos. A subscriber package avoids that awkward start. Agencies managing several channels can use Mass Orders to send many links at once and the API v2 to connect FollowMe to their own panel. Every channel shares the same live catalog and the same balance.",
      ] },
      { heading: "Know YouTube's fake engagement policy", paragraphs: [
        "YouTube's fake engagement policy prohibits artificially increasing views, likes, comments and subscribers, and the platform may remove that activity or take action on the channel. Read the policy linked on this page before ordering, use subscribers only to support genuine content, and never share your login details with any service.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
  pt: {
    intro:
      "Compre inscritos no YouTube na FollowMe só com o link do canal, sem login do Google. {rate} O pacote de inscritos é focado em estabilidade, tem reposição de trinta dias e começa sozinho depois do Pix ou cartão, para o canal novo parecer ativo enquanto você publica.",
    steps: [
      "Abra o canal e copie o link ou o endereço com @.",
      "Escolha o pacote de inscritos e confira o prazo de reposição.",
      "Digite uma quantidade entre o mínimo e o máximo.",
      "Pague com Pix ou cartão pela Stripe e confirme.",
      "Acompanhe no painel e peça reposição se o número cair.",
    ],
    faq: [
      { q: "Vocês precisam da minha conta do Google?", a: "Não. O pedido usa só o link público do canal. Nunca passe senha do Google ou código de verificação para ninguém." },
      { q: "Os inscritos vão assistir meus vídeos?", a: "O pacote aumenta o número de inscritos. Visualizações, curtidas e tempo de exibição dependem do conteúdo e são vendidos à parte." },
      { q: "Inscrito garante monetização?", a: "O YouTube revisa cada canal antes de aprovar o Programa de Parcerias e avalia a qualidade do público. O pacote não garante aprovação; leia os requisitos oficiais no link abaixo." },
      { q: "E se o YouTube remover inscritos?", a: "O pacote tem reposição de trinta dias. Se cair nesse prazo, peça reposição na página do pedido." },
      { q: "Posso esconder o número de inscritos?", a: "Pode, pelo YouTube Studio, mas o canal precisa estar público para o pedido. Deixe o número visível se quiser que o visitante veja a prova social." },
      { q: "Em quanto tempo chegam?", a: "Cada pacote mostra o tempo médio de início na tabela. Inscritos costumam chegar de forma mais gradual que visualizações, o que deixa a curva de crescimento mais suave." },
    ],
    sections: [
      { heading: "Por que o inscrito define a primeira impressão", paragraphs: [
        "Quando alguém chega a um vídeo pela busca ou pelas sugestões, o nome do canal e o número de inscritos ficam logo abaixo do player. Um número saudável mostra que outras pessoas gostaram o bastante para voltar, e isso deixa o visitante mais disposto a se inscrever. Em tutorial, review de produto, música e negócio local, essa primeira impressão costuma decidir se a pessoa ativa o sininho ou vai embora.",
      ] },
      { heading: "Pacote estável com reposição de trinta dias", paragraphs: [
        "Os inscritos de YouTube da FollowMe são um pacote focado em estabilidade, com reposição de trinta dias. Se o YouTube remover parte dos inscritos nesse período, você pede reposição na página do pedido e o que faltou é reposto. A tabela ao vivo mostra mínimo, máximo, preço por mil em reais e tempo médio de início, então você vê o custo exato antes de pagar. O pedido começa sozinho depois do pagamento.",
      ] },
      { heading: "Inscritos e o Programa de Parcerias", paragraphs: [
        "Muitos criadores querem inscritos para bater as metas do Programa de Parcerias do YouTube. O YouTube publica as próprias regras, com inscritos e horas de exibição públicas ou visualizações de Shorts, e revisa cada canal manualmente antes de liberar a monetização. Trate o pacote como prova social para o espectador, não como atalho para a aprovação. A página oficial está no link abaixo.",
      ] },
      { heading: "Faça o inscrito novo ficar", paragraphs: [
        "Inscrito fica quando o canal cumpre uma promessa clara. Grave um trailer dizendo o que você posta e com que frequência, organize os vídeos em playlists e mantenha as miniaturas no mesmo estilo. Peça a inscrição num momento natural, depois de entregar valor. O impulso de inscritos dá cara de canal sério; a sua agenda de postagens é o que transforma isso em público de verdade.",
      ] },
      { heading: "Inscritos para marcas e agências", paragraphs: [
        "Empresa que lança canal no YouTube costuma enfrentar o contador zerado enquanto publica os primeiros vídeos. Um pacote de inscritos evita esse começo constrangedor. Agências com vários canais usam o Pedido em Massa para mandar muitos links de uma vez e a API v2 para ligar a FollowMe ao próprio painel. Todos os canais usam o mesmo catálogo ao vivo e o mesmo saldo.",
      ] },
      { heading: "Conheça a política de engajamento falso", paragraphs: [
        "A política de engajamento falso do YouTube proíbe aumentar artificialmente visualizações, curtidas, comentários e inscritos, e a plataforma pode remover essa atividade ou agir contra o canal. Leia a política no link desta página antes de pedir, use inscritos só para apoiar conteúdo genuíno e nunca passe dados de acesso para nenhum serviço.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
  es: {
    intro:
      "Compra suscriptores de YouTube en FollowMe solo con el enlace de tu canal, sin acceso a Google. {rate} El paquete de suscriptores está pensado para la estabilidad, incluye reposición de treinta días y empieza solo después de pagar con tarjeta, para que un canal nuevo luzca activo.",
    steps: [
      "Abre tu canal y copia su enlace o la dirección con @.",
      "Elige el paquete de suscriptores y revisa el plazo de reposición.",
      "Escribe una cantidad entre el mínimo y el máximo.",
      "Paga con tarjeta mediante Stripe y confirma.",
      "Sigue la entrega en el panel y pide reposición si la cifra baja.",
    ],
    faq: [
      { q: "¿Necesitan acceso a mi cuenta de Google?", a: "No. El pedido usa solo el enlace público del canal. Nunca compartas tu contraseña de Google ni códigos de verificación." },
      { q: "¿Los suscriptores verán mis videos?", a: "El paquete sube la cifra de suscriptores. Las vistas, los likes y el tiempo de reproducción dependen de tu contenido y se venden aparte." },
      { q: "¿Los suscriptores garantizan la monetización?", a: "YouTube revisa cada canal antes de aprobar el Programa de socios y evalúa la calidad de su audiencia. El paquete no garantiza la aprobación; lee los requisitos oficiales enlazados abajo." },
      { q: "¿Y si YouTube elimina suscriptores?", a: "El paquete incluye reposición de treinta días. Si la cifra baja en ese plazo, pide la reposición desde la página del pedido." },
      { q: "¿Puedo ocultar mi número de suscriptores?", a: "Sí, desde YouTube Studio, pero el canal debe ser público para el pedido. Déjalo visible si quieres que los visitantes vean la prueba social." },
      { q: "¿Qué tan rápido llegan?", a: "Cada paquete muestra su tiempo medio de inicio en la tabla. Los suscriptores suelen llegar de forma más gradual que las vistas, lo que suaviza la curva de crecimiento." },
    ],
    sections: [
      { heading: "Por qué los suscriptores marcan la primera impresión", paragraphs: [
        "Cuando alguien llega a un video desde la búsqueda o las sugerencias, el nombre del canal y el número de suscriptores aparecen justo debajo del reproductor. Una cifra sana indica que otros espectadores quisieron volver, y eso hace que el visitante nuevo tenga más ganas de suscribirse. En tutoriales, reseñas, música y negocios locales, esa primera impresión suele decidir si alguien activa la campanita o se va.",
      ] },
      { heading: "Un paquete estable con reposición de treinta días", paragraphs: [
        "Los suscriptores de YouTube de FollowMe son un paquete enfocado en la estabilidad, con reposición de treinta días. Si YouTube elimina parte de los suscriptores en ese periodo, pides la reposición desde la página del pedido y se repone lo que falta. La tabla en vivo muestra mínimo, máximo, precio por mil en dólares y tiempo medio de inicio, así ves el costo exacto antes de pagar.",
      ] },
      { heading: "Suscriptores y el Programa de socios", paragraphs: [
        "Muchos creadores quieren suscriptores para alcanzar los umbrales del Programa de socios de YouTube. YouTube publica sus propias reglas, con suscriptores y horas de reproducción públicas o vistas de Shorts, y revisa cada canal manualmente antes de aprobar la monetización. Trata el paquete como prueba social para el espectador, no como atajo. La página oficial está enlazada abajo.",
      ] },
      { heading: "Haz que los nuevos suscriptores se queden", paragraphs: [
        "Los suscriptores se quedan cuando el canal cumple una promesa clara. Graba un tráiler que explique qué publicas y con qué frecuencia, ordena tus videos en listas y mantén miniaturas coherentes. Pide la suscripción en un momento natural, después de aportar valor. El impulso da al canal una imagen creíble; tu calendario de publicaciones convierte esa imagen en una audiencia real.",
      ] },
      { heading: "Suscriptores para marcas y agencias", paragraphs: [
        "Las empresas que lanzan un canal suelen enfrentar un contador vacío mientras publican los primeros videos. Un paquete de suscriptores evita ese inicio incómodo. Las agencias con varios canales usan pedidos masivos para enviar muchos enlaces a la vez y la API v2 para conectar FollowMe con su propio panel. Todos los canales usan el mismo catálogo en vivo y el mismo saldo.",
      ] },
      { heading: "Conoce la política de interacción falsa", paragraphs: [
        "La política de interacción falsa de YouTube prohíbe aumentar artificialmente vistas, likes, comentarios y suscriptores, y la plataforma puede eliminar esa actividad o tomar medidas contra el canal. Lee la política enlazada en esta página antes de pedir, usa los suscriptores solo para apoyar contenido genuino y nunca compartas tus datos de acceso.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
};

export const youtubeViews: GroupCopy = {
  group: "youtube-views",
  en: {
    intro:
      "Buy YouTube views on FollowMe and pick the speed and traffic source that suit your video. {rate} Options range from gradual daily packages to fast ones, including native views, high-retention views of a few minutes and lifetime refill on several tiers, all ordered with the video link.",
    steps: [
      "Copy the link of the public video you want to promote.",
      "Compare daily speed, traffic source and refill in the table.",
      "Enter the number of views within the minimum and maximum.",
      "Pay by card and confirm; the order starts automatically.",
      "Check audience retention and traffic sources in YouTube Studio.",
    ],
    faq: [
      { q: "What is the difference between the view packages?", a: "They differ in daily speed, start time, traffic source (external, browse or suggested) and expected drop. The table lists each option so you can choose." },
      { q: "What are high-retention views?", a: "They are views that stay on the video for a few minutes instead of a few seconds, which looks more natural in your retention graph." },
      { q: "Do views come with refill?", a: "Several packages carry lifetime refill and describe their expected drop in the name. Check the refill column before ordering." },
      { q: "Can I order views for a Short?", a: "Use the link of the Short as you would a normal video. Make sure it stays public during delivery." },
      { q: "Will views make my video rank in search?", a: "No service controls YouTube search. Ranking depends on relevance, click-through and how long people keep watching." },
      { q: "Are bought views counted for monetization?", a: "YouTube decides what counts toward the Partner Program and can remove inauthentic views. Do not rely on purchased views to qualify." },
    ],
    sections: [
      { heading: "Views are the first signal viewers check", paragraphs: [
        "On YouTube the view count appears under every video and on every thumbnail in search and suggestions. A video with a credible number of views looks worth the click, while a video stuck at a handful of views is easy to skip. For creators launching a series, musicians releasing a clip and brands publishing a product demo, a views package gives the upload a visible base from the first day.",
      ] },
      { heading: "Choose speed and source", paragraphs: [
        "FollowMe lists several YouTube views packages. Gradual ones deliver around one to four thousand views per day, faster ones reach tens of thousands per day. Some start instantly from external sources; others start within an hour and mix external, browse and suggested traffic. There is also a native views option described as stable during platform updates. The table shows speed, start time, drop and live price for each.",
      ] },
      { heading: "High-retention views for longer videos", paragraphs: [
        "Short visits that leave after a few seconds can make a retention graph look odd. The high-retention package delivers views that stay on the video for a few minutes, which suits tutorials, reviews and podcasts. Pair it with chapters, a strong first thirty seconds and a clear structure, so the organic viewers who arrive afterwards also stay longer.",
      ] },
      { heading: "Refill and expected drop", paragraphs: [
        "Each package states its expected drop in the name, from completely non-drop to a small percentage, and several carry lifetime refill. For a video that will stay on your channel for years, a lifetime refill option keeps the number steady. For a time-sensitive video, such as an event announcement, a fast package without refill can be enough.",
      ] },
      { heading: "Turn views into subscribers", paragraphs: [
        "Views get attention; the video has to earn the subscription. Use an end screen that points to your next video, pin a comment with a question and add the video to a playlist so viewers keep watching. Check traffic sources and average view duration in YouTube Studio after a few days to see which content deserves the next boost.",
      ] },
      { heading: "Read YouTube's fake engagement policy", paragraphs: [
        "YouTube's fake engagement policy prohibits artificially increasing views and may lead to removed views or action on the channel. Use views to support genuine videos, never share login details, and read the policy and the Partner Program requirements linked on this page before you plan monetization.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
  pt: {
    intro:
      "Compre visualizações no YouTube na FollowMe e escolha a velocidade e a origem do tráfego que combinam com o vídeo. {rate} Há pacotes graduais e rápidos, visualizações nativas, alta retenção de alguns minutos e reposição vitalícia em várias opções, todos pedidos com o link do vídeo.",
    steps: [
      "Copie o link do vídeo público que quer divulgar.",
      "Compare velocidade por dia, origem do tráfego e reposição na tabela.",
      "Digite a quantidade entre o mínimo e o máximo.",
      "Pague com Pix ou cartão e confirme; o pedido começa sozinho.",
      "Confira retenção e origem do tráfego no YouTube Studio.",
    ],
    faq: [
      { q: "Qual a diferença entre os pacotes?", a: "Mudam a velocidade por dia, o tempo de início, a origem do tráfego (externo, navegação ou sugeridos) e a queda esperada. A tabela lista cada opção." },
      { q: "O que é visualização de alta retenção?", a: "É a visualização que fica alguns minutos no vídeo em vez de poucos segundos, o que deixa o gráfico de retenção mais natural." },
      { q: "Tem reposição?", a: "Vários pacotes têm reposição vitalícia e informam a queda esperada no nome. Confira a coluna de reposição antes de pedir." },
      { q: "Serve para Shorts?", a: "Use o link do Short como faria com um vídeo normal e mantenha público durante a entrega." },
      { q: "Visualização faz o vídeo subir na busca?", a: "Nenhum serviço controla a busca do YouTube. A posição depende de relevância, taxa de clique e de quanto tempo as pessoas assistem." },
      { q: "Visualização comprada conta para monetizar?", a: "Quem decide o que conta para o Programa de Parcerias é o YouTube, que pode remover visualizações inautênticas. Não conte com elas para se qualificar." },
    ],
    sections: [
      { heading: "A visualização é o primeiro sinal que o público olha", paragraphs: [
        "No YouTube o número de visualizações aparece embaixo de cada vídeo e em cada miniatura da busca e das sugestões. Um vídeo com número crível parece valer o clique, enquanto um vídeo parado em poucas visualizações é fácil de pular. Para quem lança série, músico com clipe novo e marca com demonstração de produto, o pacote dá uma base visível desde o primeiro dia.",
      ] },
      { heading: "Escolha velocidade e origem", paragraphs: [
        "A FollowMe lista vários pacotes de visualizações de YouTube. Os graduais entregam de mil a quatro mil por dia, e os rápidos chegam a dezenas de milhares por dia. Alguns começam na hora com tráfego externo; outros começam em até uma hora e misturam externo, navegação e sugeridos. Há também uma opção nativa descrita como estável nas atualizações da plataforma. A tabela mostra velocidade, início, queda e preço ao vivo.",
      ] },
      { heading: "Alta retenção para vídeo longo", paragraphs: [
        "Visita curta que sai em poucos segundos deixa o gráfico de retenção estranho. O pacote de alta retenção entrega visualizações que ficam alguns minutos no vídeo, o que combina com tutorial, review e podcast. Junte isso a capítulos, trinta segundos iniciais fortes e uma estrutura clara, para o público orgânico que chega depois também ficar mais tempo.",
      ] },
      { heading: "Reposição e queda esperada", paragraphs: [
        "Cada pacote diz no nome a queda esperada, de nenhuma queda a uma porcentagem pequena, e vários têm reposição vitalícia. Para vídeo que vai ficar anos no canal, a opção vitalícia mantém o número firme. Para vídeo com prazo, como anúncio de evento, um pacote rápido sem reposição pode bastar.",
      ] },
      { heading: "Transforme visualização em inscrito", paragraphs: [
        "A visualização chama atenção; o vídeo é que conquista a inscrição. Use tela final apontando para o próximo vídeo, fixe um comentário com pergunta e coloque o vídeo numa playlist para o público continuar assistindo. Depois de alguns dias, veja origem do tráfego e duração média no YouTube Studio para saber qual conteúdo merece o próximo impulso.",
      ] },
      { heading: "Leia a política de engajamento falso", paragraphs: [
        "A política de engajamento falso do YouTube proíbe aumentar artificialmente as visualizações e pode levar à remoção delas ou a medidas contra o canal. Use visualizações para apoiar vídeos genuínos, nunca passe dados de acesso e leia a política e os requisitos do Programa de Parcerias no link desta página antes de planejar a monetização.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
  es: {
    intro:
      "Compra vistas de YouTube en FollowMe y elige la velocidad y la fuente de tráfico que encajan con tu video. {rate} Hay paquetes graduales y rápidos, vistas nativas, alta retención de varios minutos y reposición vitalicia en varias opciones, todos con el enlace del video.",
    steps: [
      "Copia el enlace del video público que quieres promocionar.",
      "Compara velocidad diaria, fuente de tráfico y reposición en la tabla.",
      "Escribe la cantidad entre el mínimo y el máximo.",
      "Paga con tarjeta y confirma; el pedido empieza solo.",
      "Revisa la retención y las fuentes de tráfico en YouTube Studio.",
    ],
    faq: [
      { q: "¿En qué se diferencian los paquetes?", a: "Cambian la velocidad diaria, el tiempo de inicio, la fuente de tráfico (externa, navegación o sugeridos) y la caída esperada. La tabla lista cada opción." },
      { q: "¿Qué son las vistas de alta retención?", a: "Son vistas que permanecen varios minutos en el video en lugar de unos segundos, lo que hace más natural tu gráfico de retención." },
      { q: "¿Tienen reposición?", a: "Varios paquetes tienen reposición vitalicia e indican la caída esperada en el nombre. Revisa la columna de reposición antes de pedir." },
      { q: "¿Sirve para Shorts?", a: "Usa el enlace del Short como el de un video normal y mantenlo público durante la entrega." },
      { q: "¿Las vistas posicionan el video en la búsqueda?", a: "Ningún servicio controla la búsqueda de YouTube. La posición depende de la relevancia, la tasa de clics y cuánto tiempo mira la gente." },
      { q: "¿Las vistas compradas cuentan para monetizar?", a: "YouTube decide qué cuenta para el Programa de socios y puede eliminar vistas no auténticas. No dependas de ellas para calificar." },
    ],
    sections: [
      { heading: "Las vistas son la primera señal que mira el público", paragraphs: [
        "En YouTube el número de vistas aparece debajo de cada video y en cada miniatura de la búsqueda y las sugerencias. Un video con una cifra creíble parece valer el clic, mientras que uno estancado en pocas vistas es fácil de saltar. Para creadores que lanzan una serie, músicos con un clip nuevo y marcas con una demostración de producto, el paquete da una base visible desde el primer día.",
      ] },
      { heading: "Elige velocidad y fuente", paragraphs: [
        "FollowMe ofrece varios paquetes de vistas de YouTube. Los graduales entregan entre mil y cuatro mil al día, y los rápidos llegan a decenas de miles diarias. Algunos empiezan al instante con tráfico externo; otros empiezan en menos de una hora y mezclan externo, navegación y sugeridos. También hay una opción nativa descrita como estable durante las actualizaciones. La tabla muestra velocidad, inicio, caída y precio en vivo.",
      ] },
      { heading: "Alta retención para videos largos", paragraphs: [
        "Las visitas cortas que se van en segundos hacen que el gráfico de retención se vea raro. El paquete de alta retención entrega vistas que permanecen varios minutos, ideal para tutoriales, reseñas y pódcasts. Combínalo con capítulos, unos primeros treinta segundos fuertes y una estructura clara, para que el público orgánico que llega después también se quede más tiempo.",
      ] },
      { heading: "Reposición y caída esperada", paragraphs: [
        "Cada paquete indica en su nombre la caída esperada, desde ninguna hasta un porcentaje pequeño, y varios tienen reposición vitalicia. Para un video que se quedará años en tu canal, la opción vitalicia mantiene la cifra estable. Para un video con fecha, como el anuncio de un evento, un paquete rápido sin reposición puede bastar.",
      ] },
      { heading: "Convierte vistas en suscriptores", paragraphs: [
        "Las vistas atraen atención; el video tiene que ganarse la suscripción. Usa una pantalla final que lleve al siguiente video, fija un comentario con una pregunta y agrega el video a una lista para que la gente siga mirando. A los pocos días, revisa las fuentes de tráfico y la duración media en YouTube Studio para saber qué contenido merece el próximo impulso.",
      ] },
      { heading: "Lee la política de interacción falsa", paragraphs: [
        "La política de interacción falsa de YouTube prohíbe aumentar artificialmente las vistas y puede llevar a eliminarlas o a tomar medidas contra el canal. Usa las vistas para apoyar videos genuinos, nunca compartas datos de acceso y lee la política y los requisitos del Programa de socios enlazados en esta página antes de planear la monetización.",
      ] },
    ],
    sources: [fakeEngagement, ypp],
  },
};

export const youtubeLikes: GroupCopy = {
  group: "youtube-likes",
  en: {
    intro:
      "Buy YouTube likes on FollowMe by pasting the video link, with no Google login. {rate} The likes package delivers at high speed, includes a thirty-day refill and starts automatically after card payment, giving a new upload visible approval in its first hours.",
    steps: [
      "Copy the link of the public video or Short.",
      "Choose the YouTube likes package and check the refill window.",
      "Set a quantity that fits your usual views.",
      "Pay by card and confirm the order.",
      "Reply to comments while the likes arrive.",
    ],
    faq: [
      { q: "Do likes go to a video or to the channel?", a: "Likes go to one video. Paste the exact video link so the order lands in the right place." },
      { q: "What does the thirty-day refill cover?", a: "If likes drop during the first thirty days, request a refill from the order page and the missing likes are replaced." },
      { q: "How many likes should I order?", a: "Keep likes in proportion to your views. A video with thousands of likes and only a few hundred views looks strange to viewers." },
      { q: "Can I add likes to a Short?", a: "Yes. Use the link of the Short and keep it public during delivery." },
      { q: "Does YouTube still show the like count?", a: "Yes. The like count is public; only dislikes were hidden from viewers, so likes remain the visible approval signal." },
      { q: "Can likes get a video recommended?", a: "No service controls recommendations. YouTube weighs watch time and satisfaction signals, so likes help most on videos people already enjoy." },
      { q: "Can I order likes for several videos at once?", a: "Each order goes to one video link. To boost a whole playlist, place one order per video or use Mass Orders to send every link in a single step, with the quantity you choose for each one." },
    ],
    sections: [
      { heading: "Why likes still count on YouTube", paragraphs: [
        "Since YouTube hid the public dislike count, the like number is the only approval signal viewers see under a video. A healthy count tells newcomers that the people who watched before them found it useful or entertaining. That matters for reviews, tutorials and music videos, where a viewer is deciding in seconds whether to trust what they are about to watch.",
      ] },
      { heading: "High-speed likes with refill", paragraphs: [
        "FollowMe's YouTube likes package is built for speed and carries a thirty-day refill. Delivery starts automatically after payment, and you can follow the progress in your dashboard. If likes drop within the refill window, a refill request brings the number back. The table shows the minimum, maximum, rate per thousand and average start time, pulled live from the catalog.",
      ] },
      { heading: "Keep likes and views in proportion", paragraphs: [
        "Viewers notice when numbers do not match. A video with a modest view count and thousands of likes looks artificial, so keep likes in proportion to the views you expect. If you are also ordering views, plan both orders together. Starting with the minimum lets you see how a video responds before scaling up.",
      ] },
      { heading: "Ask for the like at the right moment", paragraphs: [
        "Organic likes come when you ask at a moment of value, right after a useful tip or a satisfying reveal, not in the first seconds. Add a short on-screen reminder, keep the video tight and end with a reason to watch the next upload. Purchased likes set the stage; a natural call to action keeps real viewers adding to the count.",
      ] },
      { heading: "Likes for launches and music releases", paragraphs: [
        "Artists releasing a new track and brands launching a product often see the most traffic in the first hours. Likes placed early make the release look well received when that traffic arrives. Combine them with a premiere, a pinned comment that links to the full playlist and community posts that announce the release.",
      ] },
      { heading: "Follow YouTube's policy", paragraphs: [
        "YouTube's fake engagement policy prohibits artificially increasing likes and may remove them or act on the channel. Use likes to support real videos, never share login details, and read the policy linked on this page before building a long-term plan.",
      ] },
    ],
    sources: [fakeEngagement],
  },
  pt: {
    intro:
      "Compre curtidas no YouTube na FollowMe colando o link do vídeo, sem login do Google. {rate} O pacote de curtidas entrega em alta velocidade, tem reposição de trinta dias e começa sozinho depois do Pix ou cartão, dando aprovação visível ao vídeo novo nas primeiras horas.",
    steps: [
      "Copie o link do vídeo público ou do Short.",
      "Escolha o pacote de curtidas e confira a reposição.",
      "Defina uma quantidade compatível com as suas visualizações.",
      "Pague com Pix ou cartão e confirme.",
      "Responda os comentários enquanto as curtidas chegam.",
    ],
    faq: [
      { q: "A curtida vai para o vídeo ou para o canal?", a: "Para um vídeo. Cole o link exato do vídeo para o pedido cair no lugar certo." },
      { q: "O que a reposição de trinta dias cobre?", a: "Se as curtidas caírem nos primeiros trinta dias, peça reposição na página do pedido e o que faltou é reposto." },
      { q: "Quantas curtidas pedir?", a: "Mantenha as curtidas em proporção às visualizações. Vídeo com milhares de curtidas e poucas centenas de visualizações parece estranho." },
      { q: "Funciona em Shorts?", a: "Funciona. Use o link do Short e mantenha público durante a entrega." },
      { q: "O YouTube ainda mostra as curtidas?", a: "Mostra. O número de curtidas é público; só o de não gostei foi escondido, então a curtida continua sendo o sinal de aprovação visível." },
      { q: "Curtida faz o vídeo ser recomendado?", a: "Nenhum serviço controla as recomendações. O YouTube pesa tempo assistido e satisfação, então a curtida ajuda mais em vídeo que as pessoas já gostam." },
      { q: "Posso pedir curtidas para vários vídeos de uma vez?", a: "Cada pedido vai para um link. Para impulsionar uma playlist inteira, faça um pedido por vídeo ou use o Pedido em Massa para mandar todos os links de uma vez, cada um com a quantidade que você escolher." },
    ],
    sections: [
      { heading: "Por que a curtida ainda conta no YouTube", paragraphs: [
        "Desde que o YouTube escondeu o número público de não gostei, a curtida é o único sinal de aprovação que o espectador vê embaixo do vídeo. Um número saudável mostra para quem chega que as pessoas que assistiram antes acharam útil ou divertido. Isso pesa em review, tutorial e clipe de música, em que o espectador decide em segundos se confia no que vai assistir.",
      ] },
      { heading: "Curtidas rápidas com reposição", paragraphs: [
        "O pacote de curtidas de YouTube da FollowMe é feito para velocidade e tem reposição de trinta dias. A entrega começa sozinha depois do pagamento, e você acompanha o progresso no painel. Se cair dentro do prazo, um pedido de reposição devolve o número. A tabela mostra mínimo, máximo, preço por mil em reais e tempo médio de início, puxados ao vivo do catálogo.",
      ] },
      { heading: "Curtida e visualização em proporção", paragraphs: [
        "O público percebe quando os números não batem. Vídeo com poucas visualizações e milhares de curtidas parece artificial, então mantenha as curtidas em proporção às visualizações que você espera. Se também vai pedir visualizações, planeje os dois pedidos juntos. Começar pelo mínimo mostra como o vídeo responde antes de aumentar.",
      ] },
      { heading: "Peça a curtida na hora certa", paragraphs: [
        "A curtida orgânica vem quando você pede num momento de valor, logo depois de uma dica útil ou de uma revelação, e não nos primeiros segundos. Coloque um lembrete curto na tela, mantenha o vídeo enxuto e termine com um motivo para ver o próximo. As curtidas compradas preparam o palco; uma chamada natural faz o público real continuar somando.",
      ] },
      { heading: "Curtidas em lançamento e música nova", paragraphs: [
        "Artista lançando faixa e marca lançando produto costumam ter mais tráfego nas primeiras horas. Curtidas colocadas cedo fazem o lançamento parecer bem recebido quando esse tráfego chega. Junte com uma estreia, um comentário fixado com link para a playlist completa e posts na aba Comunidade anunciando o lançamento.",
      ] },
      { heading: "Siga a política do YouTube", paragraphs: [
        "A política de engajamento falso do YouTube proíbe aumentar artificialmente as curtidas e pode removê-las ou agir contra o canal. Use curtidas para apoiar vídeos reais, nunca passe dados de acesso e leia a política no link desta página antes de montar um plano de longo prazo.",
      ] },
    ],
    sources: [fakeEngagement],
  },
  es: {
    intro:
      "Compra likes de YouTube en FollowMe pegando el enlace del video, sin acceso a Google. {rate} El paquete de likes entrega a alta velocidad, incluye reposición de treinta días y empieza solo después de pagar con tarjeta, dando aprobación visible al video nuevo en sus primeras horas.",
    steps: [
      "Copia el enlace del video público o del Short.",
      "Elige el paquete de likes y revisa la reposición.",
      "Define una cantidad acorde con tus vistas habituales.",
      "Paga con tarjeta y confirma el pedido.",
      "Responde los comentarios mientras llegan los likes.",
    ],
    faq: [
      { q: "¿Los likes van a un video o al canal?", a: "A un video. Pega el enlace exacto del video para que el pedido llegue al lugar correcto." },
      { q: "¿Qué cubre la reposición de treinta días?", a: "Si los likes bajan en los primeros treinta días, pide la reposición desde la página del pedido y se reponen los que faltan." },
      { q: "¿Cuántos likes debo pedir?", a: "Mantén los likes en proporción con las vistas. Un video con miles de likes y pocos cientos de vistas se ve extraño." },
      { q: "¿Sirve para Shorts?", a: "Sí. Usa el enlace del Short y mantenlo público durante la entrega." },
      { q: "¿YouTube sigue mostrando los likes?", a: "Sí. El número de likes es público; solo se ocultaron los no me gusta, así que el like sigue siendo la señal de aprobación visible." },
      { q: "¿Los likes hacen que un video se recomiende?", a: "Ningún servicio controla las recomendaciones. YouTube pondera el tiempo de visualización y la satisfacción, así que los likes ayudan más en videos que ya gustan." },
      { q: "¿Puedo pedir likes para varios videos a la vez?", a: "Cada pedido va a un enlace. Para impulsar una lista completa, haz un pedido por video o usa los pedidos masivos para enviar todos los enlaces de una vez, cada uno con la cantidad que elijas." },
    ],
    sections: [
      { heading: "Por qué los likes siguen contando en YouTube", paragraphs: [
        "Desde que YouTube ocultó el número público de no me gusta, el like es la única señal de aprobación que el espectador ve debajo del video. Una cifra sana le dice a quien llega que las personas que miraron antes lo encontraron útil o entretenido. Eso pesa en reseñas, tutoriales y videoclips, donde el espectador decide en segundos si confía en lo que va a ver.",
      ] },
      { heading: "Likes rápidos con reposición", paragraphs: [
        "El paquete de likes de YouTube de FollowMe está pensado para la velocidad e incluye reposición de treinta días. La entrega empieza sola después del pago y puedes seguir el avance en tu panel. Si bajan dentro del plazo, una solicitud de reposición recupera la cifra. La tabla muestra mínimo, máximo, precio por mil en dólares y tiempo medio de inicio, en vivo desde el catálogo.",
      ] },
      { heading: "Likes y vistas en proporción", paragraphs: [
        "La gente nota cuando los números no cuadran. Un video con pocas vistas y miles de likes se ve artificial, así que mantén los likes en proporción con las vistas que esperas. Si también vas a pedir vistas, planifica ambos pedidos juntos. Empezar con el mínimo muestra cómo responde el video antes de escalar.",
      ] },
      { heading: "Pide el like en el momento justo", paragraphs: [
        "Los likes orgánicos llegan cuando los pides en un momento de valor, justo después de un consejo útil o una revelación, no en los primeros segundos. Agrega un recordatorio breve en pantalla, mantén el video ágil y termina con una razón para ver el siguiente. Los likes comprados preparan el escenario; una llamada natural hace que el público real siga sumando.",
      ] },
      { heading: "Likes para lanzamientos y estrenos musicales", paragraphs: [
        "Los artistas que estrenan un tema y las marcas que lanzan un producto suelen recibir más tráfico en las primeras horas. Los likes colocados temprano hacen que el lanzamiento se vea bien recibido cuando llega ese tráfico. Combínalos con un estreno programado, un comentario fijado con enlace a la lista completa y publicaciones en la pestaña Comunidad.",
      ] },
      { heading: "Sigue la política de YouTube", paragraphs: [
        "La política de interacción falsa de YouTube prohíbe aumentar artificialmente los likes y puede eliminarlos o tomar medidas contra el canal. Usa los likes para apoyar videos reales, nunca compartas datos de acceso y lee la política enlazada en esta página antes de armar un plan a largo plazo.",
      ] },
    ],
    sources: [fakeEngagement],
  },
};

export const youtubeHours: GroupCopy = {
  group: "youtube-hours",
  en: {
    intro:
      "Buy YouTube watch time hours on FollowMe and add viewing hours to a long public video using only its link. {rate} Read this page first: YouTube reviews every channel before monetization and its fake engagement policy applies, so the hours are visibility, not a guaranteed approval.",
    steps: [
      "Pick a public video long enough to hold real watch time.",
      "Copy the video link and choose the watch hours package.",
      "Check the minimum, maximum and average start time in the table.",
      "Pay by card and confirm the order.",
      "Monitor public watch hours and retention in YouTube Studio.",
    ],
    faq: [
      { q: "Do watch hours guarantee monetization?", a: "No. YouTube reviews each channel manually and can reject or remove inauthentic watch time. Nobody can promise Partner Program approval." },
      { q: "What kind of video works best?", a: "A long, public video that stays online. Short videos cannot hold many minutes per view, and unlisted or private videos do not count as public watch time." },
      { q: "Do watch hours count only on public videos?", a: "YouTube counts public watch hours for the Partner Program. Watch time on unlisted, private or deleted videos does not count toward the threshold." },
      { q: "Can I split hours across several videos?", a: "Each order goes to one video link. If you want to spread hours, place one order per video." },
      { q: "What are the official monetization thresholds?", a: "YouTube publishes its current thresholds for subscribers and public watch hours or Shorts views on its Partner Program page, linked below. Check it, because the rules can change." },
      { q: "Is there a safer way to build watch time?", a: "Long playlists, premieres, live streams and series that end with a link to the next episode all build genuine watch time over the months." },
    ],
    sections: [
      { heading: "What watch time hours are", paragraphs: [
        "Watch time is the total number of hours viewers spend on your public videos. YouTube uses it as one of the thresholds for its Partner Program and as a signal of how engaging a channel is. A watch hours order delivers viewing time to one long public video, which raises the total visible in YouTube Studio. The table shows the live price, minimum, maximum and average start time for the package.",
      ] },
      { heading: "The honest part: monetization is not guaranteed", paragraphs: [
        "Some sellers promise that watch hours will unlock monetization. FollowMe does not. YouTube reviews every channel manually, checks the quality of its audience and can remove watch time it considers inauthentic. Its fake engagement policy prohibits artificially inflating metrics. If your goal is the Partner Program, read the official eligibility and policy pages linked below before ordering, and plan genuine content alongside any boost.",
      ] },
      { heading: "Choose the right video", paragraphs: [
        "Watch hours need a video that can hold them. Choose a long public video, such as a full tutorial, a podcast episode or a live replay, that will stay on the channel. Avoid unlisted or private videos, which do not count toward public watch time, and do not delete the video afterwards. A clear title and chapters help organic viewers stay on the same video too.",
      ] },
      { heading: "Build real watch time alongside", paragraphs: [
        "The most reliable watch time comes from series. Group episodes in playlists, end each video with a link to the next one and schedule premieres so your subscribers watch together. Live streams add hours quickly when your community shows up. These habits keep growing the total long after any order finishes, and they make the channel stronger in a review.",
      ] },
      { heading: "Who these hours suit", paragraphs: [
        "Watch hours fit creators who already publish long videos and want a stronger total while their audience grows, and brands that host webinars or product walkthroughs and want the replay to look watched. They do not fit channels hoping to skip the work of building an audience, because YouTube's review looks at the channel as a whole.",
      ] },
      { heading: "Read the policies before ordering", paragraphs: [
        "Before ordering, read YouTube's fake engagement policy and the Partner Program eligibility page linked on this page. Never share your Google login, keep the video public and online, and track retention in YouTube Studio so you understand what real viewers do on your channel.",
      ] },
    ],
    sources: [ypp, fakeEngagement],
  },
  pt: {
    intro:
      "Compre horas de exibição no YouTube na FollowMe e some horas assistidas a um vídeo público longo usando só o link. {rate} Leia esta página antes: o YouTube revisa cada canal antes de monetizar e aplica a política de engajamento falso, então as horas trazem visibilidade, não aprovação garantida.",
    steps: [
      "Escolha um vídeo público longo o bastante para segurar tempo assistido.",
      "Copie o link do vídeo e escolha o pacote de horas de exibição.",
      "Confira mínimo, máximo e tempo médio de início na tabela.",
      "Pague com Pix ou cartão e confirme.",
      "Acompanhe horas públicas e retenção no YouTube Studio.",
    ],
    faq: [
      { q: "Horas de exibição garantem monetização?", a: "Não. O YouTube revisa cada canal manualmente e pode recusar ou remover tempo assistido inautêntico. Ninguém pode prometer a aprovação no Programa de Parcerias." },
      { q: "Qual vídeo funciona melhor?", a: "Um vídeo longo, público e que fique no ar. Vídeo curto não segura muitos minutos por visualização, e vídeo não listado ou privado não conta como hora pública." },
      { q: "Só conta em vídeo público?", a: "O YouTube conta as horas públicas para o Programa de Parcerias. Tempo em vídeo não listado, privado ou apagado não entra na meta." },
      { q: "Posso dividir as horas entre vários vídeos?", a: "Cada pedido vai para um link. Se quiser distribuir, faça um pedido por vídeo." },
      { q: "Quais são as metas oficiais de monetização?", a: "O YouTube publica as metas atuais de inscritos e horas públicas ou visualizações de Shorts na página do Programa de Parcerias, no link abaixo. Confira, porque as regras mudam." },
      { q: "Existe jeito mais seguro de juntar horas?", a: "Playlists longas, estreias, lives e séries que terminam com link para o próximo episódio constroem tempo assistido genuíno ao longo dos meses." },
    ],
    sections: [
      { heading: "O que são horas de exibição", paragraphs: [
        "Tempo de exibição é o total de horas que o público passa nos seus vídeos públicos. O YouTube usa esse número como uma das metas do Programa de Parcerias e como sinal de quanto o canal prende. O pedido de horas entrega tempo assistido a um vídeo público longo, o que aumenta o total que aparece no YouTube Studio. A tabela mostra preço ao vivo em reais, mínimo, máximo e tempo médio de início.",
      ] },
      { heading: "A parte honesta: monetização não é garantida", paragraphs: [
        "Tem vendedor prometendo que horas liberam a monetização. A FollowMe não promete. O YouTube revisa cada canal manualmente, avalia a qualidade do público e pode remover tempo assistido que considera inautêntico. A política de engajamento falso proíbe inflar métricas artificialmente. Se o seu objetivo é o Programa de Parcerias, leia as páginas oficiais no link abaixo antes de pedir e planeje conteúdo genuíno junto com qualquer impulso.",
      ] },
      { heading: "Escolha o vídeo certo", paragraphs: [
        "Hora de exibição precisa de vídeo que consiga segurar. Escolha um vídeo público longo, como tutorial completo, episódio de podcast ou gravação de live, que vá ficar no canal. Evite vídeo não listado ou privado, que não conta como hora pública, e não apague o vídeo depois. Título claro e capítulos ajudam o público orgânico a ficar no mesmo vídeo.",
      ] },
      { heading: "Construa horas reais junto", paragraphs: [
        "O tempo assistido mais confiável vem de série. Agrupe episódios em playlists, termine cada vídeo com link para o próximo e agende estreias para os inscritos assistirem juntos. Lives somam horas rápido quando a comunidade aparece. Esses hábitos continuam aumentando o total muito depois de qualquer pedido terminar e deixam o canal mais forte na revisão.",
      ] },
      { heading: "Para quem as horas servem", paragraphs: [
        "As horas servem para quem já publica vídeo longo e quer um total mais forte enquanto o público cresce, e para marca que faz webinar ou demonstração de produto e quer que a gravação pareça assistida. Não servem para canal que quer pular o trabalho de construir público, porque a revisão do YouTube olha o canal como um todo.",
      ] },
      { heading: "Leia as políticas antes de pedir", paragraphs: [
        "Antes de pedir, leia a política de engajamento falso do YouTube e a página de requisitos do Programa de Parcerias no link desta página. Nunca passe o login do Google, mantenha o vídeo público e no ar e acompanhe a retenção no YouTube Studio para entender o que o público real faz no seu canal.",
      ] },
    ],
    sources: [ypp, fakeEngagement],
  },
  es: {
    intro:
      "Compra horas de reproducción de YouTube en FollowMe y suma horas vistas a un video público largo usando solo su enlace. {rate} Lee esta página primero: YouTube revisa cada canal antes de monetizar y aplica su política de interacción falsa, así que las horas dan visibilidad, no aprobación garantizada.",
    steps: [
      "Elige un video público lo bastante largo para sostener tiempo de reproducción.",
      "Copia el enlace del video y elige el paquete de horas.",
      "Revisa el mínimo, el máximo y el tiempo medio de inicio en la tabla.",
      "Paga con tarjeta y confirma el pedido.",
      "Sigue las horas públicas y la retención en YouTube Studio.",
    ],
    faq: [
      { q: "¿Las horas garantizan la monetización?", a: "No. YouTube revisa cada canal manualmente y puede rechazar o eliminar tiempo de reproducción no auténtico. Nadie puede prometer la aprobación del Programa de socios." },
      { q: "¿Qué video funciona mejor?", a: "Un video largo, público y que permanezca en línea. Un video corto no sostiene muchos minutos por vista, y los no listados o privados no cuentan como horas públicas." },
      { q: "¿Solo cuentan los videos públicos?", a: "YouTube cuenta las horas públicas para el Programa de socios. El tiempo en videos no listados, privados o borrados no suma a la meta." },
      { q: "¿Puedo repartir las horas entre varios videos?", a: "Cada pedido va a un enlace. Si quieres repartirlas, haz un pedido por video." },
      { q: "¿Cuáles son los umbrales oficiales?", a: "YouTube publica los umbrales actuales de suscriptores y horas públicas o vistas de Shorts en la página del Programa de socios, enlazada abajo. Revísala, porque las reglas cambian." },
      { q: "¿Hay una forma más segura de sumar horas?", a: "Listas largas, estrenos, directos y series que terminan con un enlace al siguiente episodio construyen tiempo de reproducción genuino con los meses." },
    ],
    sections: [
      { heading: "Qué son las horas de reproducción", paragraphs: [
        "El tiempo de reproducción es el total de horas que el público pasa en tus videos públicos. YouTube lo usa como uno de los umbrales del Programa de socios y como señal de cuánto engancha un canal. Un pedido de horas entrega tiempo de visualización a un video público largo, lo que sube el total visible en YouTube Studio. La tabla muestra el precio en vivo en dólares, mínimo, máximo y tiempo medio de inicio.",
      ] },
      { heading: "La parte honesta: la monetización no está garantizada", paragraphs: [
        "Algunos vendedores prometen que las horas desbloquean la monetización. FollowMe no lo promete. YouTube revisa cada canal manualmente, evalúa la calidad de su audiencia y puede eliminar el tiempo de reproducción que considere no auténtico. Su política de interacción falsa prohíbe inflar métricas. Si tu meta es el Programa de socios, lee las páginas oficiales enlazadas abajo antes de pedir y planifica contenido genuino junto con cualquier impulso.",
      ] },
      { heading: "Elige el video adecuado", paragraphs: [
        "Las horas necesitan un video capaz de sostenerlas. Elige un video público largo, como un tutorial completo, un episodio de pódcast o la grabación de un directo, que vaya a quedarse en el canal. Evita los no listados o privados, que no cuentan como horas públicas, y no borres el video después. Un título claro y capítulos ayudan a que el público orgánico también se quede.",
      ] },
      { heading: "Construye horas reales en paralelo", paragraphs: [
        "El tiempo de reproducción más confiable viene de las series. Agrupa episodios en listas, termina cada video con un enlace al siguiente y programa estrenos para que tus suscriptores miren juntos. Los directos suman horas rápido cuando tu comunidad participa. Estos hábitos siguen sumando mucho después de que termina cualquier pedido y fortalecen el canal en una revisión.",
      ] },
      { heading: "Para quién sirven estas horas", paragraphs: [
        "Sirven para creadores que ya publican videos largos y quieren un total más sólido mientras crece su audiencia, y para marcas que hacen seminarios web o demostraciones y quieren que la grabación luzca vista. No sirven para canales que esperan saltarse el trabajo de construir audiencia, porque la revisión de YouTube mira el canal completo.",
      ] },
      { heading: "Lee las políticas antes de pedir", paragraphs: [
        "Antes de pedir, lee la política de interacción falsa de YouTube y la página de requisitos del Programa de socios enlazadas aquí. Nunca compartas tu acceso de Google, mantén el video público y en línea, y sigue la retención en YouTube Studio para entender qué hace el público real en tu canal.",
      ] },
    ],
    sources: [ypp, fakeEngagement],
  },
};
