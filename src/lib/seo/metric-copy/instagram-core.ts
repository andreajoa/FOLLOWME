import type { GroupCopy } from "../overrides";

const metaPolicy = {
  name: "Instagram Help · Community Guidelines",
  url: "https://help.instagram.com/477434105621119",
};

export const instagramFollowers: GroupCopy = {
  group: "instagram-followers",
  en: {
    intro:
      "Buy Instagram followers on FollowMe with just your public @username, no password. {rate} Pick a fast starter tier, a worldwide tier with refill up to a year or a premium tier, pay by card and watch the order start automatically.",
    steps: [
      "Make sure the profile is public and copy the exact @username.",
      "Choose a tier in the table: speed first, refill length or premium profiles.",
      "Enter the quantity between the minimum and maximum shown for that tier.",
      "Add balance by card through Stripe and confirm the order.",
      "Track progress in your dashboard and request a refill if a covered tier drops.",
    ],
    faq: [
      { q: "Do you need my Instagram password?", a: "No. FollowMe only asks for the public @username. Never share your password or login codes with any growth service." },
      { q: "Will followers drop after delivery?", a: "Some drop is normal on Instagram. Tiers marked with refill let you request a top-up during the refill window, which ranges from fifteen days to a full year depending on the tier." },
      { q: "Can I buy followers for a private account?", a: "Most tiers need a public profile during delivery. The catalog lists a specific tier that works with private accounts, so pick that one if you cannot switch to public." },
      { q: "Can I spread the delivery over several days?", a: "Yes, on tiers that support drip-feed. Split the total into smaller runs with an interval so the counter grows gradually instead of all at once." },
      { q: "Are the followers from my country?", a: "Only tiers that name a country in the title are targeted. Worldwide tiers come from many countries, so read the tier name before ordering." },
      { q: "What if I typed the wrong username?", a: "Open a support ticket right away. Once an order starts delivering it cannot be redirected, so double-check the @ before you confirm." },
    ],
    sections: [
      { heading: "Why creators buy Instagram followers", paragraphs: [
        "People judge a profile in a few seconds. A new store, a freelancer or a creator with great posts can still look inactive when the follower count is low, and that first impression costs clicks, DMs and sales. A follower package gives the profile a starting base while you keep publishing. It works best together with consistent content, a clear bio and a reason to follow, because those are what turn visitors into an audience that stays.",
      ] },
      { heading: "How the follower tiers compare", paragraphs: [
        "The catalog groups Instagram followers into tiers you can compare side by side. Express worldwide tiers start fast and cost the least, but come without refill. Starter tiers add a short refill window. Ultra-stable worldwide tiers carry refill for up to a year, which is the safer choice for a long-term profile. Premium tiers focus on profiles with a more complete look, and a few tiers target specific countries such as Italy or Germany. Each row in the table shows the rate per thousand, the minimum and maximum order and the average start time, all pulled live from the catalog.",
      ] },
      { heading: "What you need before ordering", paragraphs: [
        "Keep the account public until the order finishes, unless you chose the tier made for private profiles. Avoid changing the @username during delivery, because the order follows the handle you entered. If you plan a big jump, consider drip-feed so growth looks steady. Finally, decide your goal: social proof for ads, a launch, a collaboration pitch or simply a stronger first impression. The goal tells you whether speed or refill matters more.",
      ] },
      { heading: "Refill, drops and what to expect", paragraphs: [
        "Instagram regularly cleans up accounts it considers inactive or fake, so every follower service can lose part of what it delivered. That is why refill exists. When a tier includes refill, you can ask for the lost followers to be replaced inside the window shown in the catalog. Tiers without refill are cheaper because they carry that risk. Read Instagram's Community Guidelines, linked on this page, so you understand the platform's rules before you decide how to grow.",
      ] },
      { heading: "Pricing, payment and support", paragraphs: [
        "You add balance by card through Stripe in US dollars and spend it on any service, so there is no subscription or monthly fee. The price you see is the price per thousand followers, and the order form calculates the total before you confirm. If something goes wrong, the support team answers through tickets in your dashboard. Resellers and agencies can place the same orders through the API v2 or in bulk with Mass Orders.",
      ] },
    ],
    sources: [metaPolicy],
  },
  pt: {
    intro:
      "Compre seguidores no Instagram na FollowMe só com o seu @ público, sem senha. {rate} Escolha um pacote rápido, um mundial com reposição de até um ano ou um premium, pague com Pix ou cartão e acompanhe o pedido começar sozinho.",
    steps: [
      "Deixe o perfil público e copie o @ exatamente como está.",
      "Escolha o pacote na tabela: velocidade, tempo de reposição ou perfis premium.",
      "Digite a quantidade entre o mínimo e o máximo daquele pacote.",
      "Adicione saldo com Pix ou cartão pela Stripe e confirme o pedido.",
      "Acompanhe no painel e peça reposição se um pacote com garantia cair.",
    ],
    faq: [
      { q: "Vocês pedem a senha do Instagram?", a: "Não. A FollowMe só pede o @ público. Nunca passe senha ou código de acesso para nenhum serviço de crescimento." },
      { q: "Os seguidores caem depois?", a: "Alguma queda é normal no Instagram. Os pacotes com reposição permitem pedir a recomposição dentro do prazo, que vai de quinze dias a um ano conforme o pacote." },
      { q: "Funciona em perfil privado?", a: "A maioria dos pacotes precisa do perfil aberto durante a entrega. O catálogo tem um pacote específico que aceita conta privada, escolha esse se não puder abrir o perfil." },
      { q: "Dá para receber aos poucos?", a: "Dá, nos pacotes com Drip-Feed. Você divide o total em partes menores com intervalo, e o número cresce de forma gradual." },
      { q: "Os seguidores são brasileiros?", a: "Só os pacotes que dizem brasileiros no nome são segmentados para o Brasil. Os mundiais vêm de vários países, então leia o nome antes de comprar." },
      { q: "Digitei o @ errado, e agora?", a: "Abra um ticket na hora. Depois que a entrega começa não dá para trocar o destino, então confira o @ antes de confirmar." },
    ],
    sections: [
      { heading: "Por que comprar seguidores no Instagram", paragraphs: [
        "Quem chega no seu perfil decide em segundos se vale seguir. Uma loja nova, um prestador de serviço ou um criador com posts bons ainda parece parado quando o número de seguidores é baixo, e essa primeira impressão custa cliques, mensagens e vendas. Um pacote de seguidores dá uma base inicial enquanto você continua postando. Funciona melhor junto com conteúdo constante, bio clara e um motivo real para seguir.",
      ] },
      { heading: "Brasileiros, mundiais e premium: como escolher", paragraphs: [
        "O catálogo separa os seguidores em pacotes que você compara lado a lado. Os seguidores brasileiros têm opções econômicas, de alta qualidade com reposição maior e perfis com cara de conta ativa. Os mundiais incluem um pacote ultra rápido sem reposição e um super estável com reposição de 365 dias, que é o mais seguro para quem pensa no longo prazo. Cada linha da tabela mostra o preço por mil em reais, o mínimo, o máximo e o tempo médio de início, tudo puxado ao vivo do catálogo.",
      ] },
      { heading: "O que preparar antes de comprar", paragraphs: [
        "Mantenha a conta pública até o pedido terminar, a não ser que tenha escolhido o pacote para perfil privado. Não troque o @ durante a entrega, porque o pedido segue o nome informado. Se o salto for grande, use Drip-Feed para o crescimento parecer natural. E defina o objetivo: prova social para anúncio, lançamento, parceria com marca ou só uma primeira impressão melhor. O objetivo diz se vale mais velocidade ou reposição.",
      ] },
      { heading: "Reposição, quedas e o que esperar", paragraphs: [
        "O Instagram faz limpezas periódicas de contas que considera inativas ou falsas, então todo serviço de seguidores pode perder parte do que entregou. Por isso existe a reposição. Nos pacotes com garantia, você pede a recomposição dentro do prazo mostrado no catálogo, direto na aba Meus Pedidos. Pacotes sem reposição são mais baratos justamente porque assumem esse risco. Leia as Diretrizes da Comunidade do Instagram, no link desta página, para conhecer as regras da plataforma.",
      ] },
      { heading: "Preço, Pix e atendimento", paragraphs: [
        "Você adiciona saldo em reais com Pix instantâneo ou cartão pela Stripe e usa em qualquer serviço, sem mensalidade. O preço mostrado é por mil seguidores, e o formulário calcula o total antes de confirmar. Se algo der errado, o suporte responde pelos tickets do painel. Agências e revendedores fazem os mesmos pedidos pela API v2 ou em massa, e ainda podem abrir um painel filho com a própria marca.",
      ] },
    ],
    sources: [metaPolicy],
  },
  es: {
    intro:
      "Compra seguidores de Instagram en FollowMe solo con tu @usuario público, sin contraseña. {rate} Elige un paquete rápido, uno mundial con reposición de hasta un año o uno premium, paga con tarjeta en dólares y el pedido arranca solo.",
    steps: [
      "Deja el perfil público y copia el @usuario exacto.",
      "Elige el paquete en la tabla: rapidez, plazo de reposición o perfiles premium.",
      "Escribe la cantidad entre el mínimo y el máximo del paquete.",
      "Recarga saldo con tarjeta mediante Stripe y confirma el pedido.",
      "Sigue el avance en tu panel y pide reposición si un paquete cubierto baja.",
    ],
    faq: [
      { q: "¿Necesitan mi contraseña de Instagram?", a: "No. FollowMe solo pide el @usuario público. Nunca compartas tu contraseña ni códigos de acceso con ningún servicio de crecimiento." },
      { q: "¿Los seguidores bajan después?", a: "Una baja parcial es normal en Instagram. Los paquetes con reposición permiten pedir la recarga dentro del plazo, que va de quince días a un año según el paquete." },
      { q: "¿Sirve para una cuenta privada?", a: "La mayoría de paquetes necesita el perfil público durante la entrega. El catálogo tiene un paquete específico para cuentas privadas, elige ese si no puedes abrir el perfil." },
      { q: "¿Puedo recibirlos poco a poco?", a: "Sí, en los paquetes con goteo (drip-feed). Divides el total en partes más pequeñas con un intervalo y el número sube de forma gradual." },
      { q: "¿Los seguidores son de mi país?", a: "Solo los paquetes que nombran un país están segmentados. Los mundiales vienen de muchos países, así que lee el nombre del paquete antes de comprar." },
      { q: "¿Qué pasa si escribí mal el usuario?", a: "Abre un ticket de inmediato. Cuando la entrega empieza ya no se puede cambiar el destino, así que revisa el @ antes de confirmar." },
    ],
    sections: [
      { heading: "Por qué comprar seguidores de Instagram", paragraphs: [
        "Quien entra a tu perfil decide en segundos si vale la pena seguirte. Una tienda nueva, un profesional independiente o un creador con buenos posts puede parecer inactivo si tiene pocos seguidores, y esa primera impresión cuesta clics, mensajes y ventas. Un paquete de seguidores da una base inicial mientras sigues publicando. Funciona mejor con contenido constante, una biografía clara y una razón real para seguirte.",
      ] },
      { heading: "Cómo se comparan los paquetes", paragraphs: [
        "El catálogo agrupa los seguidores en paquetes que puedes comparar lado a lado. Los mundiales exprés empiezan rápido y cuestan menos, pero no tienen reposición. Los de inicio suman una reposición corta. Los mundiales ultra estables tienen reposición de hasta un año, la opción más segura para un perfil a largo plazo. Los premium priorizan perfiles con aspecto más completo, y algunos apuntan a países concretos. Cada fila muestra el precio por mil en dólares, el mínimo, el máximo y el tiempo medio de inicio, todo en vivo.",
      ] },
      { heading: "Qué preparar antes de comprar", paragraphs: [
        "Mantén la cuenta pública hasta que termine el pedido, salvo que elijas el paquete para cuentas privadas. No cambies el @usuario durante la entrega, porque el pedido sigue el nombre que escribiste. Si el salto es grande, usa goteo para que el crecimiento se vea natural. Y define tu objetivo: prueba social para anuncios, un lanzamiento, una colaboración con marcas o simplemente una mejor primera impresión.",
      ] },
      { heading: "Reposición, bajas y qué esperar", paragraphs: [
        "Instagram limpia de forma periódica las cuentas que considera inactivas o falsas, así que cualquier servicio de seguidores puede perder parte de lo entregado. Para eso existe la reposición. En los paquetes que la incluyen, pides la recarga dentro del plazo indicado en el catálogo desde tu panel. Los paquetes sin reposición cuestan menos porque asumen ese riesgo. Lee las Normas comunitarias de Instagram, enlazadas en esta página, para conocer las reglas de la plataforma.",
      ] },
      { heading: "Pago en dólares desde América Latina", paragraphs: [
        "Recargas saldo con tarjeta mediante Stripe en dólares y lo usas en cualquier servicio, sin suscripción ni cuota mensual. Tu banco convierte el cargo a tu moneda local según sus condiciones. El precio es por cada mil seguidores y el formulario calcula el total antes de confirmar. Si algo falla, el soporte responde por tickets en tu panel, y las agencias pueden usar la API v2 o los pedidos masivos.",
      ] },
    ],
    sources: [metaPolicy],
  },
};

export const instagramLikes: GroupCopy = {
  group: "instagram-likes",
  en: {
    intro:
      "Buy Instagram likes on FollowMe by pasting the link of a single post or Reel, no login needed. {rate} Choose instant likes with a thirty-day refill, premium likes or an auto-likes plan that covers every new post you publish.",
    steps: [
      "Open the post or Reel and copy its link from the share menu.",
      "Pick a one-time likes package or the auto-likes plan for future posts.",
      "Set the quantity, or the per-post range if you chose auto-likes.",
      "Pay by card through Stripe and confirm.",
      "Watch the likes arrive and compare the post with your previous ones.",
    ],
    faq: [
      { q: "Do I send my profile or the post link?", a: "Send the post link. Likes attach to one publication, and the link keeps the order on the right post even if your grid changes." },
      { q: "Can I split likes between several posts?", a: "Place one order per post, or use Mass Orders in the dashboard to send several links in one go." },
      { q: "What is auto-likes?", a: "It is a subscription that watches your profile and sends likes automatically to each new post, within the limits and delay you configure." },
      { q: "How fast do likes start?", a: "Each package shows its average start time in the table. Instant tiers usually begin within minutes of payment confirmation." },
      { q: "Do likes help a post reach more people?", a: "Early engagement is one of many signals Instagram considers. Likes add visible social proof, but the content itself still decides how far a post travels." },
    ],
    sections: [
      { heading: "When buying likes makes sense", paragraphs: [
        "A post with almost no likes looks forgotten, even when the content is strong. For product launches, giveaways, collaborations and posts that you plan to promote with ads, a likes package gives the publication visible traction from the first hour. Visitors who arrive from a story, a link in bio or an ad see a post that other people already approved, and that makes them more likely to stop, read and interact.",
      ] },
      { heading: "Instant likes, premium likes and auto-likes", paragraphs: [
        "The catalog offers three ways to boost likes. Instant high-quality likes start within minutes and include a thirty-day refill. Premium likes come from profiles with a more complete look and suit brand posts where details matter. The auto-likes plan is different: instead of one post, it covers every new publication on your profile automatically, so you never forget to boost a launch. You can also buy likes on a specific comment to pin the best reply at the top of the conversation.",
      ] },
      { heading: "How to choose the right quantity", paragraphs: [
        "Look at the average likes on your last ten posts and set a target that looks consistent with your follower count. A small profile with thousands of likes on one post and dozens on the rest looks strange. A steady boost on the posts that matter keeps the grid believable. If you run ads, boost the post before you start the campaign so the ad shows social proof from the first impression.",
      ] },
      { heading: "Likes are only the first signal", paragraphs: [
        "Instagram also weighs saves, shares, comments and watch time. Pair your likes order with a caption that invites a reaction: ask a question, promise a tip in the comments or tell people to save the post for later. The catalog includes saves and shares packages too, so a launch can show several kinds of engagement at once. Remember that Instagram's Community Guidelines discourage artificial engagement, so treat paid likes as a complement, not a replacement.",
      ] },
      { heading: "Payment and tracking", paragraphs: [
        "You add balance once by card and use it for likes, followers, views or comments. The order page shows the status and how many units were delivered, and refill-eligible packages get a refill button inside the window. Agencies running many client accounts can send the same orders through the API v2 and see results in the same dashboard.",
      ] },
      { heading: "Likes for agencies and resellers", paragraphs: [
        "Agencies often manage dozens of client profiles that need a steady base of engagement on every campaign post. FollowMe handles that with Mass Orders, which accept a list of links and quantities at once, and with the API v2, which plugs into existing panels and automations. Combine both with the auto-likes plan and a client's new posts are covered without anyone remembering to place an order on launch day.",
      ] },
    ],
    sources: [metaPolicy],
  },
  pt: {
    intro:
      "Compre curtidas no Instagram na FollowMe colando o link de um post ou Reel, sem login. {rate} Escolha curtidas brasileiras instantâneas com reposição de trinta dias, curtidas premium ou a assinatura de curtidas automáticas para todo post novo.",
    steps: [
      "Abra o post ou o Reel e copie o link pelo menu de compartilhar.",
      "Escolha um pacote avulso ou a assinatura de curtidas automáticas.",
      "Defina a quantidade, ou a faixa por post se escolheu a assinatura.",
      "Pague com Pix ou cartão pela Stripe e confirme.",
      "Acompanhe a entrega e compare o post com os anteriores.",
    ],
    faq: [
      { q: "Mando o perfil ou o link do post?", a: "O link do post. Curtidas ficam numa publicação, e o link mantém o pedido no post certo mesmo que a grade do perfil mude." },
      { q: "Dá para dividir curtidas entre vários posts?", a: "Faça um pedido por post ou use o Pedido em Massa do painel para enviar vários links de uma vez." },
      { q: "Como funciona a curtida automática?", a: "É uma assinatura que acompanha o perfil e manda curtidas sozinha em cada post novo, dentro dos limites e do intervalo que você configurar." },
      { q: "Em quanto tempo começa?", a: "Cada pacote mostra o tempo médio de início na tabela. Os instantâneos costumam começar poucos minutos depois da confirmação do pagamento." },
      { q: "Curtida ajuda o post a alcançar mais gente?", a: "O engajamento inicial é um dos vários sinais que o Instagram considera. A curtida traz prova social visível, mas é o conteúdo que decide até onde o post vai." },
    ],
    sections: [
      { heading: "Quando vale comprar curtidas", paragraphs: [
        "Um post quase sem curtidas parece esquecido, mesmo quando o conteúdo é bom. Em lançamento de produto, sorteio, parceria e post que vai virar anúncio, um pacote de curtidas dá tração visível desde a primeira hora. Quem chega pelo story, pelo link da bio ou pelo anúncio vê um post que outras pessoas já aprovaram, e isso aumenta a chance de parar, ler e interagir.",
      ] },
      { heading: "Curtidas brasileiras, premium e automáticas", paragraphs: [
        "O catálogo tem três caminhos. As curtidas brasileiras instantâneas começam em minutos e têm reposição de trinta dias. As premium vêm de perfis mais completos e combinam com post de marca. A assinatura de curtidas automáticas é diferente: em vez de um post, cobre cada publicação nova do perfil, então você nunca esquece de impulsionar um lançamento. Também dá para comprar curtidas num comentário específico e deixar a melhor resposta no topo da conversa.",
      ] },
      { heading: "Como escolher a quantidade", paragraphs: [
        "Veja a média de curtidas dos seus últimos dez posts e defina uma meta coerente com o número de seguidores. Um perfil pequeno com milhares de curtidas num post e dezenas nos outros chama atenção. Um impulso constante nos posts importantes mantém a grade crível. Se for anunciar, impulsione o post antes de ligar a campanha para o anúncio já aparecer com prova social.",
      ] },
      { heading: "Curtida é só o primeiro sinal", paragraphs: [
        "O Instagram também pesa salvamentos, compartilhamentos, comentários e tempo de visualização. Junte o pedido de curtidas com uma legenda que convide à reação: faça uma pergunta, prometa uma dica nos comentários ou peça para salvar o post. O catálogo também tem pacotes de salvamentos e compartilhamentos, então um lançamento pode mostrar vários tipos de engajamento juntos. As Diretrizes da Comunidade do Instagram desencorajam engajamento artificial, então use curtidas pagas como complemento.",
      ] },
      { heading: "Pagamento e acompanhamento", paragraphs: [
        "Você coloca saldo uma vez com Pix ou cartão e usa em curtidas, seguidores, visualizações ou comentários. A página de pedidos mostra o status e quantas unidades já chegaram, e os pacotes com reposição ganham o botão de reposição dentro do prazo. Agências com muitos clientes podem mandar os mesmos pedidos pela API v2 e acompanhar tudo no mesmo painel.",
      ] },
      { heading: "Curtidas para agências e revendedores", paragraphs: [
        "Agências costumam cuidar de dezenas de perfis de clientes que precisam de engajamento constante em cada post de campanha. A FollowMe resolve isso com o Pedido em Massa, que aceita uma lista de links e quantidades de uma vez, e com a API v2, que se conecta a painéis e automações que você já usa. Somando a assinatura de curtidas automáticas, os posts novos do cliente ficam cobertos sem ninguém precisar lembrar no dia do lançamento.",
      ] },
    ],
    sources: [metaPolicy],
  },
  es: {
    intro:
      "Compra likes de Instagram en FollowMe pegando el enlace de un post o Reel, sin iniciar sesión. {rate} Elige likes instantáneos con reposición de treinta días, likes premium o un plan de likes automáticos para cada post nuevo que publiques.",
    steps: [
      "Abre el post o el Reel y copia el enlace desde el menú compartir.",
      "Elige un paquete único o el plan de likes automáticos.",
      "Define la cantidad, o el rango por post si elegiste el plan automático.",
      "Paga con tarjeta mediante Stripe y confirma.",
      "Sigue la entrega y compara el post con los anteriores.",
    ],
    faq: [
      { q: "¿Envío mi perfil o el enlace del post?", a: "El enlace del post. Los likes van a una publicación y el enlace mantiene el pedido en el post correcto aunque cambie tu cuadrícula." },
      { q: "¿Puedo repartir likes entre varios posts?", a: "Haz un pedido por post o usa los pedidos masivos del panel para enviar varios enlaces de una vez." },
      { q: "¿Qué son los likes automáticos?", a: "Es una suscripción que vigila tu perfil y envía likes solos a cada post nuevo, dentro de los límites y la demora que configures." },
      { q: "¿Cuánto tardan en empezar?", a: "Cada paquete muestra su tiempo medio de inicio en la tabla. Los instantáneos suelen empezar pocos minutos después de confirmar el pago." },
      { q: "¿Los likes ayudan a llegar a más gente?", a: "La interacción temprana es una de varias señales que considera Instagram. Los likes suman prueba social visible, pero el contenido decide hasta dónde llega el post." },
    ],
    sections: [
      { heading: "Cuándo conviene comprar likes", paragraphs: [
        "Un post casi sin likes parece olvidado, aunque el contenido sea bueno. En lanzamientos, sorteos, colaboraciones y posts que vas a promocionar con anuncios, un paquete de likes da tracción visible desde la primera hora. Quien llega desde una historia, el enlace de la biografía o un anuncio ve un post que otras personas ya aprobaron, y eso aumenta las ganas de detenerse, leer e interactuar.",
      ] },
      { heading: "Likes instantáneos, premium y automáticos", paragraphs: [
        "El catálogo ofrece tres caminos. Los likes instantáneos de alta calidad empiezan en minutos e incluyen reposición de treinta días. Los premium vienen de perfiles más completos y encajan con posts de marca. El plan de likes automáticos funciona distinto: en lugar de un solo post, cubre cada publicación nueva de tu perfil, así nunca olvidas impulsar un lanzamiento. También puedes comprar likes para un comentario concreto y dejar la mejor respuesta arriba.",
      ] },
      { heading: "Cómo elegir la cantidad", paragraphs: [
        "Revisa el promedio de likes de tus últimos diez posts y fija una meta coherente con tus seguidores. Un perfil pequeño con miles de likes en un post y decenas en el resto llama la atención. Un impulso constante en los posts importantes mantiene la cuadrícula creíble. Si vas a pautar, impulsa el post antes de activar la campaña para que el anuncio ya muestre prueba social.",
      ] },
      { heading: "El like es solo la primera señal", paragraphs: [
        "Instagram también valora guardados, compartidos, comentarios y tiempo de visualización. Acompaña tu pedido con un texto que invite a reaccionar: haz una pregunta, promete un consejo en los comentarios o pide que guarden el post. El catálogo incluye paquetes de guardados y compartidos, así que un lanzamiento puede mostrar varias señales juntas. Las Normas comunitarias de Instagram desaconsejan la interacción artificial, así que usa los likes pagados como complemento.",
      ] },
      { heading: "Pago y seguimiento", paragraphs: [
        "Recargas saldo una vez con tarjeta en dólares y lo usas en likes, seguidores, vistas o comentarios. La página de pedidos muestra el estado y cuántas unidades llegaron, y los paquetes con reposición tienen el botón de reponer dentro del plazo. Las agencias con muchos clientes pueden enviar los mismos pedidos por la API v2 y verlo todo en el mismo panel.",
      ] },
      { heading: "Likes para agencias y revendedores", paragraphs: [
        "Las agencias suelen manejar decenas de perfiles de clientes que necesitan interacción constante en cada post de campaña. FollowMe lo resuelve con los pedidos masivos, que aceptan una lista de enlaces y cantidades a la vez, y con la API v2, que se conecta a paneles y automatizaciones que ya usas. Con el plan de likes automáticos, los posts nuevos de cada cliente quedan cubiertos sin que nadie tenga que acordarse el día del lanzamiento.",
      ] },
    ],
    sources: [metaPolicy],
  },
};

export const instagramViews: GroupCopy = {
  group: "instagram-views",
  en: {
    intro:
      "Buy Instagram views on FollowMe for video posts and Reels using only the public link. {rate} Views packages also add reach and impressions, start within minutes and scale from a small test to millions, so a new video stops looking unwatched.",
    steps: [
      "Copy the link of the video post or Reel you want to boost.",
      "Pick the views package in the table and check its minimum order.",
      "Enter the number of views that fits your usual results.",
      "Pay by card and confirm; delivery starts automatically.",
    ],
    faq: [
      { q: "Do Instagram views and Reels views use the same link?", a: "Yes, both use the link of the publication. Since Instagram moved video into Reels, most video views are counted on the Reel itself." },
      { q: "Do I need a public account?", a: "Yes. The video has to be visible to anyone with the link while the views are delivered." },
      { q: "Are reach and impressions included?", a: "The main views package also adds reach and impressions to the post, which helps the insights look consistent with the view count." },
      { q: "What is the smallest order?", a: "The minimum is shown in the table for each package. Small orders are a good way to test before boosting a bigger launch." },
      { q: "Can views make my video go viral?", a: "No package can promise that. Views give the video a stronger start, and the content, hook and watch time decide whether Instagram keeps recommending it." },
    ],
    sections: [
      { heading: "Why views matter on Instagram", paragraphs: [
        "Video is where most Instagram discovery happens today, and the view counter is the first number people see on a clip. A video with a few dozen views can make a visitor skip, while a healthy number makes them curious enough to watch. For brands, creators and coaches who rely on video to explain an offer, a views package makes each upload look active from day one and supports the ads, collaborations and links that send traffic to it.",
      ] },
      { heading: "What the views packages include", paragraphs: [
        "FollowMe's Instagram views packages are built for speed and volume. The main package adds views together with reach and impressions, starts within minutes and accepts very large orders, so you can boost a single launch or a full content calendar. Prices are per thousand views and come live from the catalog, which makes it easy to compare the cost of a test with the cost of a campaign before you pay anything.",
      ] },
      { heading: "Getting the most out of each boost", paragraphs: [
        "Boost the videos that deserve it: the ones with a strong first second, a clear message and a call to action. Add views shortly after publishing so the counter grows while the video is still new, then reply to every comment that arrives. If you publish several clips a week, alternate boosted and organic videos and compare saves and shares, so you learn which formats your audience actually finishes.",
      ] },
      { heading: "Views, stories and live: pick the right format", paragraphs: [
        "Views for feed videos and Reels are not the same product as story views. Stories disappear after twenty-four hours and have their own package that covers all active stories on a profile. If your goal is a live session, check the live and stream services instead. Choosing the right format keeps the order on the content you actually want to promote and avoids paying for a metric nobody sees.",
      ] },
      { heading: "Clear pricing and honest expectations", paragraphs: [
        "There are no subscriptions here: add balance by card, spend it on the views you need and track the delivery in your dashboard. Views lift visibility, but they are not a promise of sales or virality. Instagram's Community Guidelines discourage artificial engagement, so use views to give strong content a fair start and keep investing in the ideas that earn real watch time.",
      ] },
      { heading: "A simple plan for a video launch", paragraphs: [
        "Publish the video at the hour your audience is most active, then add a views package within the first hour. Share the clip to your story with a sticker that sends people back to it, and pin a comment that answers the most likely question. After forty-eight hours, compare reach, saves and profile visits with your last organic video. That comparison tells you whether the boost helped the right content and how much to invest next time.",
      ] },
    ],
    sources: [metaPolicy],
  },
  pt: {
    intro:
      "Compre visualizações no Instagram na FollowMe para vídeos e Reels usando só o link público. {rate} Os pacotes também somam alcance e impressões, começam em minutos e vão de um teste pequeno a milhões, para o vídeo novo não parecer esquecido.",
    steps: [
      "Copie o link do vídeo ou do Reel que quer impulsionar.",
      "Escolha o pacote de visualizações e confira o pedido mínimo.",
      "Digite a quantidade compatível com os seus resultados normais.",
      "Pague com Pix ou cartão e confirme; a entrega começa sozinha.",
    ],
    faq: [
      { q: "Visualização de vídeo e de Reels usam o mesmo link?", a: "Sim, as duas usam o link da publicação. Desde que o Instagram levou os vídeos para o Reels, a maior parte das visualizações é contada no próprio Reel." },
      { q: "Preciso de conta pública?", a: "Sim. O vídeo precisa estar visível para qualquer pessoa com o link durante a entrega." },
      { q: "Alcance e impressões vêm junto?", a: "O pacote principal soma alcance e impressões ao post, o que deixa as estatísticas coerentes com o número de visualizações." },
      { q: "Qual o pedido mínimo?", a: "O mínimo aparece na tabela de cada pacote. Pedido pequeno é uma boa forma de testar antes de impulsionar um lançamento maior." },
      { q: "Visualização faz o vídeo viralizar?", a: "Nenhum pacote garante isso. A visualização dá um começo mais forte, e o conteúdo, o gancho e o tempo assistido decidem se o Instagram continua recomendando." },
    ],
    sections: [
      { heading: "Por que visualização importa no Instagram", paragraphs: [
        "Hoje quase toda descoberta no Instagram acontece em vídeo, e o contador de visualizações é o primeiro número que as pessoas veem. Um vídeo com poucas dezenas de visualizações faz o visitante pular; um número saudável desperta curiosidade. Para marcas, criadores e profissionais que explicam a oferta em vídeo, um pacote de visualizações deixa cada postagem ativa desde o primeiro dia e reforça os anúncios e parcerias que levam tráfego até ela.",
      ] },
      { heading: "O que vem no pacote", paragraphs: [
        "Os pacotes de visualizações da FollowMe foram feitos para velocidade e volume. O principal soma visualizações, alcance e impressões, começa em minutos e aceita pedidos enormes, então serve tanto para um lançamento quanto para um calendário inteiro. O preço é por mil visualizações em reais e vem ao vivo do catálogo, o que facilita comparar o custo de um teste com o de uma campanha antes de pagar.",
      ] },
      { heading: "Como aproveitar cada impulso", paragraphs: [
        "Impulsione os vídeos que merecem: os que têm primeiro segundo forte, mensagem clara e chamada para ação. Coloque as visualizações logo depois de publicar, enquanto o vídeo ainda é novidade, e responda todo comentário que chegar. Se você posta vários vídeos por semana, alterne vídeos impulsionados e orgânicos e compare salvamentos e compartilhamentos para descobrir os formatos que o seu público assiste até o fim.",
      ] },
      { heading: "Feed, stories ou live: escolha o formato certo", paragraphs: [
        "Visualização de vídeo e Reels não é o mesmo produto que visualização de stories. Os stories somem em vinte e quatro horas e têm pacote próprio, que cobre todos os stories ativos do perfil. Se o objetivo é uma transmissão ao vivo, procure os serviços de live. Escolher o formato certo mantém o pedido no conteúdo que você quer promover e evita pagar por uma métrica que ninguém vê.",
      ] },
      { heading: "Preço claro e expectativa honesta", paragraphs: [
        "Não tem mensalidade: você coloca saldo com Pix ou cartão, usa nas visualizações que precisar e acompanha a entrega no painel. Visualização aumenta a visibilidade, mas não é promessa de venda nem de viral. As Diretrizes da Comunidade do Instagram desencorajam engajamento artificial, então use o pacote para dar um começo justo a um bom conteúdo e continue investindo nas ideias que prendem a atenção de verdade.",
      ] },
      { heading: "Um plano simples para lançar um vídeo", paragraphs: [
        "Publique o vídeo no horário em que o seu público mais acessa e coloque o pacote de visualizações na primeira hora. Compartilhe o vídeo no story com uma figurinha que leve de volta para ele e fixe um comentário respondendo a dúvida mais provável. Depois de quarenta e oito horas, compare alcance, salvamentos e visitas ao perfil com o último vídeo orgânico. Essa comparação mostra se o impulso ajudou o conteúdo certo e quanto investir na próxima vez.",
      ] },
    ],
    sources: [metaPolicy],
  },
  es: {
    intro:
      "Compra vistas de Instagram en FollowMe para videos y Reels usando solo el enlace público. {rate} Los paquetes también suman alcance e impresiones, empiezan en minutos y van de una prueba pequeña a millones, para que tu video nuevo no parezca ignorado.",
    steps: [
      "Copia el enlace del video o Reel que quieres impulsar.",
      "Elige el paquete de vistas y revisa el pedido mínimo.",
      "Escribe una cantidad acorde con tus resultados habituales.",
      "Paga con tarjeta y confirma; la entrega empieza sola.",
    ],
    faq: [
      { q: "¿Las vistas de video y de Reels usan el mismo enlace?", a: "Sí, ambas usan el enlace de la publicación. Desde que Instagram llevó los videos a Reels, la mayoría de vistas se cuentan en el propio Reel." },
      { q: "¿Necesito una cuenta pública?", a: "Sí. El video debe ser visible para cualquiera con el enlace mientras se entregan las vistas." },
      { q: "¿Incluye alcance e impresiones?", a: "El paquete principal suma alcance e impresiones al post, así las estadísticas se ven coherentes con el número de vistas." },
      { q: "¿Cuál es el pedido mínimo?", a: "El mínimo aparece en la tabla de cada paquete. Un pedido pequeño sirve para probar antes de impulsar un lanzamiento grande." },
      { q: "¿Las vistas hacen viral un video?", a: "Ningún paquete lo garantiza. Las vistas dan un mejor arranque, y el contenido, el gancho y el tiempo de visualización deciden si Instagram lo sigue recomendando." },
    ],
    sections: [
      { heading: "Por qué importan las vistas en Instagram", paragraphs: [
        "Hoy casi todo el descubrimiento en Instagram pasa por el video, y el contador de vistas es el primer número que ve la gente. Un video con pocas decenas de vistas hace que el visitante pase de largo; un número sano despierta curiosidad. Para marcas, creadores y profesionales que explican su oferta en video, un paquete de vistas hace que cada publicación luzca activa desde el primer día y refuerza los anuncios y colaboraciones que le llevan tráfico.",
      ] },
      { heading: "Qué incluye el paquete", paragraphs: [
        "Los paquetes de vistas de FollowMe están pensados para rapidez y volumen. El principal suma vistas, alcance e impresiones, empieza en minutos y acepta pedidos muy grandes, así sirve para un lanzamiento o para un calendario completo. El precio es por cada mil vistas en dólares y viene en vivo del catálogo, lo que facilita comparar el costo de una prueba con el de una campaña antes de pagar.",
      ] },
      { heading: "Cómo aprovechar cada impulso", paragraphs: [
        "Impulsa los videos que lo merecen: los que tienen un primer segundo fuerte, un mensaje claro y una llamada a la acción. Agrega vistas justo después de publicar, mientras el video es novedad, y responde cada comentario. Si publicas varios videos por semana, alterna videos impulsados y orgánicos y compara guardados y compartidos para descubrir qué formatos tu público mira completos.",
      ] },
      { heading: "Feed, historias o en vivo: el formato correcto", paragraphs: [
        "Las vistas de video y Reels no son el mismo producto que las vistas de historias. Las historias desaparecen en veinticuatro horas y tienen su propio paquete, que cubre todas las historias activas del perfil. Si tu objetivo es una transmisión en vivo, busca los servicios de directos. Elegir el formato correcto mantiene el pedido en el contenido que quieres promocionar.",
      ] },
      { heading: "Precio claro y expectativas honestas", paragraphs: [
        "No hay suscripciones: recargas saldo con tarjeta en dólares, lo usas en las vistas que necesites y sigues la entrega en tu panel. Las vistas aumentan la visibilidad, pero no garantizan ventas ni viralidad. Las Normas comunitarias de Instagram desaconsejan la interacción artificial, así que usa el paquete para dar un buen arranque a un contenido sólido y sigue invirtiendo en ideas que retienen la atención.",
      ] },
      { heading: "Un plan simple para lanzar un video", paragraphs: [
        "Publica el video a la hora en que tu público está más activo y agrega el paquete de vistas en la primera hora. Compártelo en tu historia con un sticker que lleve de vuelta al video y fija un comentario que responda la duda más probable. Después de cuarenta y ocho horas, compara alcance, guardados y visitas al perfil con tu último video orgánico. Esa comparación te dice si el impulso ayudó al contenido correcto y cuánto invertir la próxima vez.",
      ] },
    ],
    sources: [metaPolicy],
  },
};
