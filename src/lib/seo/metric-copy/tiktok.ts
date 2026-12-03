import type { GroupCopy } from "../overrides";

const tiktokGuidelines = {
  name: "TikTok · Community Guidelines (Integrity and Authenticity)",
  url: "https://www.tiktok.com/community-guidelines/en/integrity-authenticity",
};
const tiktokLive = {
  name: "TikTok Support · LIVE eligibility",
  url: "https://support.tiktok.com/en/live-gifts-wallet/tiktok-live/live-eligibility",
};

export const tiktokFollowers: GroupCopy = {
  group: "tiktok-followers",
  en: {
    intro:
      "Buy TikTok followers on FollowMe with only your public @username and no password. {rate} The high-retention tier includes a thirty-day refill, starts automatically after card payment and helps new creators and brands look established from their very first videos.",
    steps: [
      "Set the account to public and copy your exact @username.",
      "Choose the follower tier and check its refill window in the table.",
      "Enter a quantity between the minimum and the maximum.",
      "Add balance by card through Stripe and confirm.",
      "Track delivery in your dashboard and request a refill if needed.",
    ],
    faq: [
      { q: "Do you need my TikTok password?", a: "No. Only the public @username is required. Never share your password, email code or login link with anyone." },
      { q: "Can followers help me go LIVE?", a: "TikTok requires a minimum follower count and age to unlock LIVE. A follower package can help you reach the count, but you must also meet every other rule TikTok lists." },
      { q: "What does the thirty-day refill cover?", a: "If the delivered count drops within thirty days, you can request a refill from the order page and the missing followers are replaced." },
      { q: "Can I order for a private account?", a: "No. The profile must be public during delivery so the order can find it. Switch back to private only after the order is complete." },
      { q: "Will followers watch my videos?", a: "A follower package raises your follower count. Views, likes and comments on each video depend on the content and are sold as separate services." },
      { q: "Do followers count toward Creator Rewards?", a: "TikTok checks several rules, including qualified views. Follower count alone does not guarantee eligibility, so read the official program page first." },
    ],
    sections: [
      { heading: "Why follower count matters on TikTok", paragraphs: [
        "TikTok is famous for making unknown creators visible overnight, but the follower count still shapes first impressions. When someone loves a video and opens your profile, a healthy follower number tells them other people already found your content worth following. Brands, agencies and collaborators also glance at it before they reply to a pitch. A follower package gives you that starting credibility while you keep publishing.",
      ] },
      { heading: "The high-retention follower tier", paragraphs: [
        "FollowMe's TikTok followers are a high-retention tier with a thirty-day refill. That means if TikTok removes part of the delivered followers during the first month, you can request a free top-up from your order page. Orders start automatically after payment, and the table shows the minimum, maximum, rate per thousand and average start time, all pulled live from the catalog so you always see the current price.",
      ] },
      { heading: "Reaching LIVE and other milestones", paragraphs: [
        "Many creators buy followers to reach the threshold that unlocks TikTok LIVE. TikTok publishes its own rules for LIVE, including a minimum age and follower count, and it can change them at any time. Check the official LIVE eligibility page linked here before you plan, because a follower package helps with the number but cannot replace the other requirements. Once you are live, the catalog also offers LIVE viewers for your stream.",
      ] },
      { heading: "Grow followers and content together", paragraphs: [
        "Followers stay longer when your profile gives them a reason. Pin your three best videos, write a bio that says what you post and how often, and keep a consistent format so new followers know what to expect. Post when your audience is active and reply to comments with video replies. A follower boost works best as the opening move of a content plan, not as the whole plan.",
      ] },
      { heading: "For agencies and resellers", paragraphs: [
        "If you manage TikTok accounts for clients, Mass Orders let you send several usernames and quantities at once, and the API v2 connects FollowMe to your existing panel or automation. White-label child panels let you resell under your own brand. All of these use the same live catalog and the same balance, so pricing stays consistent across every channel you sell through.",
      ] },
      { heading: "Play by TikTok's rules", paragraphs: [
        "TikTok's Community Guidelines on integrity and authenticity prohibit fake engagement and can lead to removed followers or restricted accounts. Use a follower package as a starting push for a genuine creator or brand, keep your account secure and read the guidelines linked on this page before planning long-term growth.",
      ] },
    ],
    sources: [tiktokLive, tiktokGuidelines],
  },
  pt: {
    intro:
      "Compre seguidores no TikTok na FollowMe só com o seu @ público e sem senha. {rate} O pacote de alta retenção tem reposição de trinta dias, começa sozinho depois do Pix ou cartão e ajuda criador e marca a parecerem estabelecidos desde os primeiros vídeos.",
    steps: [
      "Deixe a conta pública e copie o @ exatamente como está.",
      "Escolha o pacote de seguidores e confira a reposição na tabela.",
      "Digite uma quantidade entre o mínimo e o máximo.",
      "Adicione saldo com Pix ou cartão pela Stripe e confirme.",
      "Acompanhe no painel e peça reposição se precisar.",
    ],
    faq: [
      { q: "Vocês pedem a senha do TikTok?", a: "Não. Só o @ público. Nunca passe senha, código de e-mail ou link de login para ninguém." },
      { q: "Seguidor ajuda a liberar a live?", a: "O TikTok exige número mínimo de seguidores e idade para liberar a LIVE. O pacote ajuda a bater o número, mas você também precisa cumprir as outras regras do TikTok." },
      { q: "O que a reposição de trinta dias cobre?", a: "Se o número entregue cair em até trinta dias, você pede reposição na página do pedido e os seguidores que faltam são repostos." },
      { q: "Funciona com conta privada?", a: "Não. O perfil precisa estar público durante a entrega. Volte para privado só depois que o pedido terminar." },
      { q: "Os seguidores vão assistir meus vídeos?", a: "O pacote aumenta o número de seguidores. Visualizações, curtidas e comentários de cada vídeo dependem do conteúdo e são vendidos como serviços separados." },
      { q: "Seguidor conta para o programa de recompensas?", a: "O TikTok confere várias regras, inclusive visualizações qualificadas. Só o número de seguidores não garante a entrada, então leia a página oficial do programa." },
    ],
    sections: [
      { heading: "Por que o número de seguidores pesa no TikTok", paragraphs: [
        "O TikTok é famoso por fazer criador desconhecido aparecer da noite para o dia, mas o número de seguidores ainda define a primeira impressão. Quando alguém adora um vídeo e abre o seu perfil, um número saudável mostra que outras pessoas já acharam que vale seguir. Marcas, agências e parceiros também olham esse número antes de responder uma proposta. O pacote dá essa credibilidade inicial enquanto você continua postando.",
      ] },
      { heading: "O pacote de alta retenção", paragraphs: [
        "Os seguidores de TikTok da FollowMe são de alta retenção com reposição de trinta dias. Se o TikTok remover parte dos seguidores no primeiro mês, você pede a recomposição grátis na página do pedido. O pedido começa sozinho depois do pagamento, e a tabela mostra mínimo, máximo, preço por mil em reais e tempo médio de início, tudo puxado ao vivo do catálogo.",
      ] },
      { heading: "Live e outras metas", paragraphs: [
        "Muita gente compra seguidores para bater a meta que libera a LIVE no TikTok. O TikTok publica as próprias regras, com idade e número mínimo de seguidores, e pode mudar a qualquer momento. Confira a página oficial de elegibilidade no link desta página antes de planejar, porque o pacote ajuda no número mas não substitui os outros requisitos. Na hora da live, o catálogo também tem espectadores ao vivo.",
      ] },
      { heading: "Cresça seguidores e conteúdo juntos", paragraphs: [
        "Seguidor fica mais tempo quando o perfil dá motivo. Fixe os três melhores vídeos, escreva uma bio dizendo o que você posta e com que frequência, e mantenha um formato reconhecível. Poste no horário em que o seu público está ativo e responda comentários com vídeo. O impulso de seguidores funciona melhor como a primeira jogada de um plano de conteúdo, não como o plano inteiro.",
      ] },
      { heading: "Para agências e revendedores", paragraphs: [
        "Se você cuida de contas de TikTok de clientes, o Pedido em Massa envia vários @ e quantidades de uma vez, e a API v2 conecta a FollowMe ao seu painel ou automação. O painel filho white-label permite revender com a sua marca. Tudo usa o mesmo catálogo ao vivo e o mesmo saldo, então o preço fica igual em todos os canais em que você vende.",
      ] },
      { heading: "Dentro das regras do TikTok", paragraphs: [
        "As Diretrizes da Comunidade do TikTok sobre integridade e autenticidade proíbem engajamento falso e podem levar à remoção de seguidores ou restrição da conta. Use o pacote como impulso inicial para criador ou marca de verdade, mantenha a conta segura e leia as diretrizes no link desta página antes de planejar o longo prazo.",
      ] },
    ],
    sources: [tiktokLive, tiktokGuidelines],
  },
  es: {
    intro:
      "Compra seguidores de TikTok en FollowMe solo con tu @usuario público y sin contraseña. {rate} El paquete de alta retención incluye reposición de treinta días, empieza solo después de pagar con tarjeta y ayuda a creadores y marcas a verse consolidados desde sus primeros videos.",
    steps: [
      "Pon la cuenta en público y copia tu @usuario exacto.",
      "Elige el paquete de seguidores y revisa la reposición en la tabla.",
      "Escribe una cantidad entre el mínimo y el máximo.",
      "Recarga saldo con tarjeta mediante Stripe y confirma.",
      "Sigue la entrega en tu panel y pide reposición si hace falta.",
    ],
    faq: [
      { q: "¿Necesitan mi contraseña de TikTok?", a: "No. Solo el @usuario público. Nunca compartas tu contraseña, códigos de correo ni enlaces de acceso con nadie." },
      { q: "¿Los seguidores ayudan a hacer LIVE?", a: "TikTok exige un mínimo de seguidores y edad para activar LIVE. Un paquete ayuda a alcanzar la cifra, pero también debes cumplir las demás reglas de TikTok." },
      { q: "¿Qué cubre la reposición de treinta días?", a: "Si la cantidad entregada baja dentro de treinta días, pides la reposición desde la página del pedido y se reponen los seguidores faltantes." },
      { q: "¿Sirve para una cuenta privada?", a: "No. El perfil debe estar público durante la entrega. Vuelve a privado solo cuando termine el pedido." },
      { q: "¿Los seguidores verán mis videos?", a: "El paquete sube tu número de seguidores. Las vistas, likes y comentarios de cada video dependen del contenido y se venden como servicios aparte." },
      { q: "¿Cuentan para el programa de recompensas?", a: "TikTok revisa varias reglas, incluidas las vistas calificadas. El número de seguidores por sí solo no garantiza el acceso, así que lee la página oficial." },
    ],
    sections: [
      { heading: "Por qué importan los seguidores en TikTok", paragraphs: [
        "TikTok es famoso por hacer visibles a creadores desconocidos de un día para otro, pero el número de seguidores sigue marcando la primera impresión. Cuando alguien ama un video y abre tu perfil, una cifra sana le dice que otras personas ya decidieron seguirte. Marcas, agencias y colaboradores también la miran antes de responder una propuesta. Un paquete de seguidores te da esa credibilidad inicial mientras sigues publicando.",
      ] },
      { heading: "El paquete de alta retención", paragraphs: [
        "Los seguidores de TikTok de FollowMe son de alta retención con reposición de treinta días. Si TikTok elimina parte de los seguidores durante el primer mes, pides una recarga gratis desde la página del pedido. El pedido empieza solo después del pago, y la tabla muestra mínimo, máximo, precio por mil en dólares y tiempo medio de inicio, todo en vivo desde el catálogo.",
      ] },
      { heading: "LIVE y otras metas", paragraphs: [
        "Muchos creadores compran seguidores para llegar a la cifra que activa LIVE en TikTok. TikTok publica sus propias reglas, con edad y número mínimo de seguidores, y puede cambiarlas cuando quiera. Revisa la página oficial de requisitos enlazada aquí antes de planificar, porque el paquete ayuda con la cifra pero no reemplaza los demás requisitos. Durante el directo, el catálogo también ofrece espectadores en vivo.",
      ] },
      { heading: "Haz crecer seguidores y contenido a la vez", paragraphs: [
        "Los seguidores se quedan más cuando el perfil les da motivos. Fija tus tres mejores videos, escribe una biografía que diga qué publicas y con qué frecuencia, y mantén un formato reconocible. Publica cuando tu público está activo y responde comentarios con videos. El impulso de seguidores funciona mejor como primer paso de un plan de contenido, no como el plan completo.",
      ] },
      { heading: "Para agencias y revendedores", paragraphs: [
        "Si manejas cuentas de TikTok de clientes, los pedidos masivos envían varios usuarios y cantidades a la vez, y la API v2 conecta FollowMe con tu panel o automatización. Los paneles hijos de marca blanca te permiten revender con tu propia marca. Todo usa el mismo catálogo en vivo y el mismo saldo, así el precio es igual en todos tus canales de venta.",
      ] },
      { heading: "Respeta las reglas de TikTok", paragraphs: [
        "Las Normas de la Comunidad de TikTok sobre integridad y autenticidad prohíben la interacción falsa y pueden llevar a eliminar seguidores o restringir cuentas. Usa el paquete como impulso inicial para un creador o una marca real, mantén tu cuenta segura y lee las normas enlazadas en esta página antes de planear tu crecimiento.",
      ] },
    ],
    sources: [tiktokLive, tiktokGuidelines],
  },
};

export const tiktokLikes: GroupCopy = {
  group: "tiktok-likes",
  en: {
    intro:
      "Buy TikTok likes on FollowMe by pasting the video link, with no login required. {rate} The stable high-retention likes include a thirty-day refill and start within minutes, and a combo package adds likes on top of views when you want both counters to rise together.",
    steps: [
      "Open the video, tap share and copy the link.",
      "Choose the likes package or the views plus likes combo.",
      "Set the quantity based on your usual results.",
      "Pay by card and confirm the order.",
      "Reply to new comments while the likes arrive.",
    ],
    faq: [
      { q: "Do likes go to my profile or a video?", a: "Likes go to one video. Paste the video link so the order lands on the right clip." },
      { q: "What does the refill cover?", a: "The stable likes package has a thirty-day refill. If likes drop in that period, request a refill from the order page." },
      { q: "What is the views plus likes combo?", a: "It is a package that delivers views and adds a share of likes on the same video, useful when you want both numbers to move together." },
      { q: "Can I boost a video that is already old?", a: "Yes, any public video can receive likes. New videos benefit most because the first hours are when TikTok tests a clip with new viewers." },
      { q: "Does the video need to stay public?", a: "Yes. Keep it public and do not delete it while the order is delivering, or the order cannot be completed." },
      { q: "Can likes make a video viral?", a: "No package can promise virality. Likes add social proof, but watch time, rewatches and shares are what push a video further on TikTok." },
    ],
    sections: [
      { heading: "Why likes still matter on TikTok", paragraphs: [
        "The heart counter sits right next to every video, and viewers see it before they decide to watch to the end. A clip with a healthy number of likes feels approved by the crowd, which makes people more willing to engage and share. For brands testing a product video or creators launching a series, a likes boost makes the first impression stronger in the hours when it matters most.",
      ] },
      { heading: "Stable likes with refill", paragraphs: [
        "FollowMe's TikTok likes are a stable, high-retention package with a thirty-day refill. Delivery starts within minutes after payment, and you can track how many likes have been delivered from your dashboard. If some disappear during the refill window, a refill request brings the number back. Prices are per thousand likes and come live from the catalog, so the order form always shows the current total.",
      ] },
      { heading: "Combine views and likes", paragraphs: [
        "A video with many views and very few likes can look odd. The catalog includes a combo that delivers views and adds a proportion of likes on the same video, so both counters grow together. You can also place separate orders for views and likes when you want more control. Either way, keep the ratio believable for your account size.",
      ] },
      { heading: "Turn likes into followers", paragraphs: [
        "Likes are a moment; followers are a relationship. Make sure every boosted video has a reason to follow, such as a series, a recurring tip or a clear promise in the caption. Pin a comment that points to part two, and use the reply-with-video feature to answer questions. That way the extra attention from likes turns into people who come back.",
      ] },
      { heading: "Choosing the right quantity", paragraphs: [
        "Check the average likes on your last ten videos. Ordering a few times that average helps the new video stand out without looking out of place. For a paid campaign or a collaboration, a bigger order fits because more traffic is coming anyway. If you are unsure, start with the minimum and compare results before scaling.",
      ] },
      { heading: "Respect TikTok's integrity rules", paragraphs: [
        "TikTok's guidelines on integrity and authenticity prohibit fake engagement, and the platform can remove likes it considers inauthentic. Use likes to support real content and real launches. Keep your account secure, never share login details and read the guidelines linked on this page.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
  pt: {
    intro:
      "Compre curtidas no TikTok na FollowMe colando o link do vídeo, sem precisar de login. {rate} As curtidas estáveis de alta retenção têm reposição de trinta dias e começam em minutos, e um pacote combinado soma curtidas às visualizações para os dois números subirem juntos.",
    steps: [
      "Abra o vídeo, toque em compartilhar e copie o link.",
      "Escolha o pacote de curtidas ou o combo de visualizações com curtidas.",
      "Defina a quantidade com base nos seus resultados normais.",
      "Pague com Pix ou cartão e confirme.",
      "Responda os comentários novos enquanto as curtidas chegam.",
    ],
    faq: [
      { q: "A curtida vai para o perfil ou para o vídeo?", a: "Para um vídeo. Cole o link do vídeo para o pedido cair no lugar certo." },
      { q: "O que a reposição cobre?", a: "O pacote de curtidas estáveis tem reposição de trinta dias. Se cair nesse período, peça reposição na página do pedido." },
      { q: "O que é o combo de visualizações com curtidas?", a: "É um pacote que entrega visualizações e soma uma parte de curtidas no mesmo vídeo, útil quando você quer que os dois números subam juntos." },
      { q: "Posso impulsionar vídeo antigo?", a: "Pode, qualquer vídeo público recebe curtidas. Vídeo novo aproveita mais, porque as primeiras horas são quando o TikTok testa o vídeo com gente nova." },
      { q: "O vídeo precisa ficar público?", a: "Precisa. Mantenha público e não apague durante a entrega, senão o pedido não consegue ser concluído." },
      { q: "Curtida faz o vídeo viralizar?", a: "Nenhum pacote garante viral. A curtida traz prova social, mas tempo assistido, revisualização e compartilhamento são o que levam o vídeo mais longe." },
      { q: "Posso dividir as curtidas entre vários vídeos?", a: "Cada pedido vai para um vídeo. Se quiser impulsionar vários, faça um pedido por link, ou use o Pedido em Massa para mandar todos de uma vez." },
    ],
    sections: [
      { heading: "Por que curtida ainda importa no TikTok", paragraphs: [
        "O coração fica do lado de cada vídeo, e quem assiste vê o número antes de decidir ir até o fim. Um vídeo com bastante curtida parece aprovado pela galera, e isso deixa as pessoas mais dispostas a interagir e compartilhar. Para marca testando vídeo de produto ou criador lançando série, um impulso de curtidas deixa a primeira impressão mais forte nas horas que mais importam.",
      ] },
      { heading: "Curtidas estáveis com reposição", paragraphs: [
        "As curtidas de TikTok da FollowMe são um pacote estável de alta retenção com reposição de trinta dias. A entrega começa em minutos depois do pagamento e você acompanha quantas já chegaram no painel. Se algumas sumirem dentro do prazo, um pedido de reposição devolve o número. O preço é por mil curtidas em reais e vem ao vivo do catálogo, então o formulário sempre mostra o total atual.",
      ] },
      { heading: "Junte visualização e curtida", paragraphs: [
        "Vídeo com muita visualização e quase nenhuma curtida chama atenção. O catálogo tem um combo que entrega visualizações e soma uma proporção de curtidas no mesmo vídeo, para os dois números crescerem juntos. Também dá para fazer pedidos separados quando você quer mais controle. De qualquer jeito, mantenha a proporção crível para o tamanho da sua conta.",
      ] },
      { heading: "Transforme curtida em seguidor", paragraphs: [
        "Curtida é um momento; seguidor é relação. Garanta que cada vídeo impulsionado dê um motivo para seguir, como uma série, uma dica recorrente ou uma promessa clara na legenda. Fixe um comentário apontando para a parte dois e responda perguntas com vídeo. Assim a atenção extra das curtidas vira gente que volta.",
      ] },
      { heading: "Como escolher a quantidade", paragraphs: [
        "Veja a média de curtidas dos últimos dez vídeos. Pedir algumas vezes essa média destaca o vídeo novo sem destoar. Em campanha paga ou parceria, um pedido maior combina porque já vem mais tráfego. Se estiver em dúvida, comece pelo mínimo e compare os resultados antes de aumentar.",
      ] },
      { heading: "Respeite as regras de integridade do TikTok", paragraphs: [
        "As diretrizes do TikTok sobre integridade e autenticidade proíbem engajamento falso, e a plataforma pode remover curtidas que considera inautênticas. Use curtidas para apoiar conteúdo e lançamentos de verdade. Mantenha a conta segura, nunca passe dados de login e leia as diretrizes no link desta página.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
  es: {
    intro:
      "Compra likes de TikTok en FollowMe pegando el enlace del video, sin iniciar sesión. {rate} Los likes estables de alta retención incluyen reposición de treinta días y empiezan en minutos, y un paquete combinado suma likes a las vistas para que ambos contadores suban juntos.",
    steps: [
      "Abre el video, toca compartir y copia el enlace.",
      "Elige el paquete de likes o el combo de vistas con likes.",
      "Define la cantidad según tus resultados habituales.",
      "Paga con tarjeta y confirma el pedido.",
      "Responde los comentarios nuevos mientras llegan los likes.",
    ],
    faq: [
      { q: "¿Los likes van al perfil o a un video?", a: "A un video. Pega el enlace del video para que el pedido llegue al clip correcto." },
      { q: "¿Qué cubre la reposición?", a: "El paquete de likes estables tiene reposición de treinta días. Si bajan en ese periodo, pide la reposición desde la página del pedido." },
      { q: "¿Qué es el combo de vistas con likes?", a: "Es un paquete que entrega vistas y suma una parte de likes en el mismo video, útil cuando quieres que ambos números suban juntos." },
      { q: "¿Puedo impulsar un video antiguo?", a: "Sí, cualquier video público puede recibir likes. Los videos nuevos aprovechan más, porque las primeras horas son cuando TikTok prueba el clip con gente nueva." },
      { q: "¿El video debe seguir público?", a: "Sí. Mantenlo público y no lo borres durante la entrega, o el pedido no podrá completarse." },
      { q: "¿Los likes hacen viral un video?", a: "Ningún paquete garantiza viralidad. Los likes suman prueba social, pero el tiempo de visualización, las repeticiones y los compartidos son los que lo llevan más lejos." },
    ],
    sections: [
      { heading: "Por qué los likes siguen importando en TikTok", paragraphs: [
        "El contador de corazones está junto a cada video, y quien mira lo ve antes de decidir si llega al final. Un clip con buena cantidad de likes se siente aprobado por la gente, y eso aumenta las ganas de interactuar y compartir. Para una marca que prueba un video de producto o un creador que lanza una serie, un impulso de likes fortalece la primera impresión en las horas que más importan.",
      ] },
      { heading: "Likes estables con reposición", paragraphs: [
        "Los likes de TikTok de FollowMe son un paquete estable de alta retención con reposición de treinta días. La entrega empieza en minutos después del pago y puedes ver cuántos llegaron desde tu panel. Si algunos desaparecen dentro del plazo, una solicitud de reposición recupera la cifra. El precio es por cada mil likes en dólares y viene en vivo del catálogo, así el formulario siempre muestra el total actual.",
      ] },
      { heading: "Combina vistas y likes", paragraphs: [
        "Un video con muchas vistas y casi ningún like se ve raro. El catálogo incluye un combo que entrega vistas y suma una proporción de likes en el mismo video, para que ambos contadores crezcan juntos. También puedes hacer pedidos separados cuando quieres más control. En cualquier caso, mantén una proporción creíble para el tamaño de tu cuenta.",
      ] },
      { heading: "Convierte likes en seguidores", paragraphs: [
        "Un like es un momento; un seguidor es una relación. Asegúrate de que cada video impulsado dé una razón para seguirte, como una serie, un consejo recurrente o una promesa clara en el texto. Fija un comentario que lleve a la segunda parte y responde preguntas con video. Así la atención extra de los likes se convierte en gente que vuelve.",
      ] },
      { heading: "Cómo elegir la cantidad", paragraphs: [
        "Revisa el promedio de likes de tus últimos diez videos. Pedir unas cuantas veces ese promedio destaca el video nuevo sin desentonar. En una campaña pagada o una colaboración encaja un pedido mayor, porque llegará más tráfico de todos modos. Si dudas, empieza con el mínimo y compara antes de escalar.",
      ] },
      { heading: "Respeta las reglas de integridad de TikTok", paragraphs: [
        "Las normas de TikTok sobre integridad y autenticidad prohíben la interacción falsa, y la plataforma puede eliminar likes que considere no auténticos. Usa los likes para apoyar contenido y lanzamientos reales. Mantén tu cuenta segura, nunca compartas datos de acceso y lee las normas enlazadas en esta página.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
};

export const tiktokViews: GroupCopy = {
  group: "tiktok-views",
  en: {
    intro:
      "Buy TikTok views on FollowMe and choose the delivery speed that fits your video. {rate} Packages run from gentle daily speeds to several million views a day, some with refill from thirty days to lifetime, and every order needs only the public video link.",
    steps: [
      "Copy the link of the public video you want to boost.",
      "Compare speed per day and refill options in the table.",
      "Enter the number of views, respecting the minimum and maximum.",
      "Pay by card and confirm; delivery starts automatically.",
      "Check watch time and shares in TikTok analytics after a day.",
    ],
    faq: [
      { q: "Which speed should I choose?", a: "Slower daily speeds look more gradual and suit smaller accounts. Fast speeds fit launches and big campaigns where a quick jump is expected." },
      { q: "Do any TikTok views include refill?", a: "Yes. Some packages carry refill of thirty, sixty, ninety or three hundred sixty-five days, and one offers lifetime refill. The table shows which ones." },
      { q: "Are views counted as qualified for Creator Rewards?", a: "TikTok decides which views qualify for its rewards program. Purchased views should not be counted on for payouts, so read the official program rules." },
      { q: "Can I order views for a LIVE?", a: "LIVE needs a different product. The catalog has LIVE viewers for streams, while these packages are for published videos." },
      { q: "Is there a minimum order?", a: "Yes, the minimum is shown in the table and is low enough to test a single video before you scale up." },
      { q: "Does the video need to stay up?", a: "Yes. Keep the video public and online until delivery is complete." },
    ],
    sections: [
      { heading: "The first numbers people see on a TikTok", paragraphs: [
        "On TikTok the view counter appears on every thumbnail in your profile grid. A row of videos with a few hundred views makes a profile look quiet, while healthy numbers invite visitors to keep scrolling through your work. For new creators, small businesses and musicians promoting a sound, a views package helps each upload look alive from the start and supports the traffic you send from other channels.",
      ] },
      { heading: "Pick a speed that fits the video", paragraphs: [
        "FollowMe lists many TikTok views packages because one speed does not fit every account. Gentle packages deliver a few hundred thousand views per day, mid-range ones around one to two million and the fastest ones several million per day. Smaller accounts usually look best with gradual speeds. Brands launching a campaign may prefer speed. The table shows each option's speed, minimum, maximum and live price per thousand.",
      ] },
      { heading: "Refill options for long-term videos", paragraphs: [
        "Some videos stay on your profile for years: a product demo, a pinned introduction, a music clip. For those, refill matters. Several packages include refill windows of thirty, sixty, ninety or three hundred sixty-five days, and one includes lifetime refill. If the view count drops within the window, you request a refill from the order page. For short-lived trend videos, a package without refill is usually enough.",
      ] },
      { heading: "Views with likes for a natural ratio", paragraphs: [
        "When views climb and likes do not, the gap is visible. You can add a separate likes order or choose the combo package that delivers views plus a share of likes on the same video. Pair that with a strong hook in the first second, captions on screen and a reason to watch until the end. The more people finish the clip, the more the extra views work in your favor.",
      ] },
      { heading: "Plan a launch in three moves", paragraphs: [
        "First, publish at the hour your audience is most active. Second, add views within the first hour, together with a small likes order if needed. Third, reply to every comment in the first few hours and pin the best one. After a day, compare average watch time and shares with your previous videos. That routine shows whether the content deserves a bigger boost next time.",
      ] },
      { heading: "Know what TikTok allows", paragraphs: [
        "TikTok's integrity and authenticity guidelines prohibit fake engagement, and its rewards program pays only for views it considers qualified. Treat purchased views as visibility for a launch, not as income. Keep your account secure and read the guidelines linked on this page so your strategy stays sustainable.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
  pt: {
    intro:
      "Compre visualizações no TikTok na FollowMe e escolha a velocidade de entrega que combina com o vídeo. {rate} Há pacotes de ritmo suave a vários milhões por dia, alguns com reposição de trinta dias a vitalícia, e todo pedido precisa só do link público.",
    steps: [
      "Copie o link do vídeo público que quer impulsionar.",
      "Compare velocidade por dia e reposição na tabela.",
      "Digite a quantidade respeitando mínimo e máximo.",
      "Pague com Pix ou cartão e confirme; a entrega começa sozinha.",
      "Depois de um dia, confira tempo assistido e compartilhamentos nas estatísticas.",
    ],
    faq: [
      { q: "Qual velocidade escolher?", a: "Velocidades diárias menores parecem mais graduais e combinam com conta pequena. As rápidas servem para lançamento e campanha grande, em que um salto rápido é esperado." },
      { q: "Tem visualização de TikTok com reposição?", a: "Tem. Alguns pacotes têm reposição de trinta, sessenta, noventa ou trezentos e sessenta e cinco dias, e um tem reposição vitalícia. A tabela mostra quais." },
      { q: "Conta como visualização qualificada para recompensas?", a: "Quem decide o que é qualificado é o TikTok. Não conte com visualização comprada para receber pagamento e leia as regras oficiais do programa." },
      { q: "Serve para live?", a: "Live é outro produto. O catálogo tem espectadores ao vivo para transmissões; estes pacotes são para vídeos publicados." },
      { q: "Tem pedido mínimo?", a: "Tem, aparece na tabela e é baixo o bastante para testar um vídeo antes de aumentar." },
      { q: "O vídeo precisa ficar no ar?", a: "Precisa. Mantenha público e no ar até a entrega terminar." },
    ],
    sections: [
      { heading: "Os primeiros números que as pessoas veem", paragraphs: [
        "No TikTok o contador de visualizações aparece em cada miniatura da grade do perfil. Uma fileira de vídeos com poucas centenas de visualizações deixa o perfil com cara de parado, enquanto números saudáveis fazem o visitante continuar rolando. Para criador novo, pequeno negócio e músico divulgando um som, um pacote de visualizações deixa cada postagem viva desde o começo e reforça o tráfego que você manda de outros canais.",
      ] },
      { heading: "Escolha a velocidade certa", paragraphs: [
        "A FollowMe lista vários pacotes de visualizações de TikTok porque uma velocidade só não serve para toda conta. Os suaves entregam algumas centenas de milhares por dia, os intermediários entre um e dois milhões e os mais rápidos vários milhões por dia. Conta pequena costuma ficar melhor com ritmo gradual; marca em campanha pode preferir velocidade. A tabela mostra velocidade, mínimo, máximo e preço por mil ao vivo.",
      ] },
      { heading: "Reposição para vídeo que fica no perfil", paragraphs: [
        "Alguns vídeos ficam no perfil por anos: demonstração de produto, apresentação fixada, clipe de música. Para esses, reposição importa. Vários pacotes têm prazo de trinta, sessenta, noventa ou trezentos e sessenta e cinco dias, e um tem reposição vitalícia. Se o número cair dentro do prazo, você pede reposição na página do pedido. Para vídeo de trend, que dura pouco, pacote sem reposição costuma bastar.",
      ] },
      { heading: "Visualização com curtida para proporção natural", paragraphs: [
        "Quando a visualização sobe e a curtida não, a diferença aparece. Você pode fazer um pedido separado de curtidas ou escolher o combo que entrega visualizações com uma parte de curtidas no mesmo vídeo. Junte isso a um gancho forte no primeiro segundo, legenda na tela e um motivo para assistir até o fim. Quanto mais gente termina o vídeo, mais as visualizações extras trabalham a seu favor.",
      ] },
      { heading: "Um lançamento em três passos", paragraphs: [
        "Primeiro, publique no horário em que o seu público está mais ativo. Segundo, coloque as visualizações na primeira hora, com um pedido pequeno de curtidas se precisar. Terceiro, responda todo comentário nas primeiras horas e fixe o melhor. Depois de um dia, compare tempo médio assistido e compartilhamentos com os vídeos anteriores para saber se o conteúdo merece um impulso maior na próxima.",
      ] },
      { heading: "O que o TikTok permite", paragraphs: [
        "As diretrizes de integridade e autenticidade do TikTok proíbem engajamento falso, e o programa de recompensas paga só visualizações que ele considera qualificadas. Trate visualização comprada como visibilidade de lançamento, não como renda. Mantenha a conta segura e leia as diretrizes no link desta página.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
  es: {
    intro:
      "Compra vistas de TikTok en FollowMe y elige la velocidad de entrega que encaja con tu video. {rate} Hay paquetes de ritmo suave hasta varios millones al día, algunos con reposición de treinta días a vitalicia, y cada pedido solo necesita el enlace público.",
    steps: [
      "Copia el enlace del video público que quieres impulsar.",
      "Compara velocidad diaria y reposición en la tabla.",
      "Escribe la cantidad respetando el mínimo y el máximo.",
      "Paga con tarjeta y confirma; la entrega empieza sola.",
      "Al día siguiente, revisa tiempo de visualización y compartidos.",
    ],
    faq: [
      { q: "¿Qué velocidad elijo?", a: "Las velocidades diarias bajas se ven más graduales y encajan con cuentas pequeñas. Las rápidas sirven para lanzamientos y campañas grandes donde se espera un salto." },
      { q: "¿Hay vistas de TikTok con reposición?", a: "Sí. Algunos paquetes tienen reposición de treinta, sesenta, noventa o trescientos sesenta y cinco días, y uno es vitalicio. La tabla muestra cuáles." },
      { q: "¿Cuentan como vistas calificadas para recompensas?", a: "TikTok decide qué vistas califican. No cuentes con vistas compradas para cobrar y revisa las reglas oficiales del programa." },
      { q: "¿Sirven para un directo?", a: "El directo es otro producto. El catálogo tiene espectadores en vivo para transmisiones; estos paquetes son para videos publicados." },
      { q: "¿Hay pedido mínimo?", a: "Sí, aparece en la tabla y es lo bastante bajo para probar un video antes de escalar." },
      { q: "¿El video debe seguir publicado?", a: "Sí. Mantenlo público y en línea hasta que termine la entrega." },
    ],
    sections: [
      { heading: "Los primeros números que ve la gente", paragraphs: [
        "En TikTok el contador de vistas aparece en cada miniatura de tu perfil. Una fila de videos con unos cientos de vistas hace que el perfil parezca quieto, mientras que cifras sanas invitan a seguir mirando tu trabajo. Para creadores nuevos, pequeños negocios y músicos que promocionan un sonido, un paquete de vistas hace que cada publicación luzca viva desde el inicio y refuerza el tráfico que envías desde otros canales.",
      ] },
      { heading: "Elige la velocidad adecuada", paragraphs: [
        "FollowMe ofrece muchos paquetes de vistas de TikTok porque una sola velocidad no sirve para todas las cuentas. Los suaves entregan unos cientos de miles al día, los intermedios entre uno y dos millones y los más rápidos varios millones diarios. Las cuentas pequeñas suelen verse mejor con ritmo gradual; las marcas en campaña pueden preferir rapidez. La tabla muestra velocidad, mínimo, máximo y precio por mil en vivo.",
      ] },
      { heading: "Reposición para videos que se quedan", paragraphs: [
        "Algunos videos permanecen en tu perfil durante años: una demostración de producto, una presentación fijada, un clip musical. Para esos, la reposición importa. Varios paquetes incluyen plazos de treinta, sesenta, noventa o trescientos sesenta y cinco días, y uno es vitalicio. Si la cifra baja dentro del plazo, pides reposición desde la página del pedido. Para videos de tendencia, que duran poco, un paquete sin reposición suele bastar.",
      ] },
      { heading: "Vistas con likes para una proporción natural", paragraphs: [
        "Cuando las vistas suben y los likes no, la diferencia se nota. Puedes hacer un pedido aparte de likes o elegir el combo que entrega vistas con una parte de likes en el mismo video. Súmale un gancho fuerte en el primer segundo, subtítulos en pantalla y una razón para ver hasta el final. Cuanta más gente termina el clip, más te favorecen las vistas extra.",
      ] },
      { heading: "Un lanzamiento en tres movimientos", paragraphs: [
        "Primero, publica a la hora en que tu público está más activo. Segundo, agrega las vistas en la primera hora, con un pequeño pedido de likes si hace falta. Tercero, responde cada comentario en las primeras horas y fija el mejor. Al día siguiente, compara el tiempo medio de visualización y los compartidos con tus videos anteriores para saber si el contenido merece un impulso mayor.",
      ] },
      { heading: "Lo que TikTok permite", paragraphs: [
        "Las normas de integridad y autenticidad de TikTok prohíben la interacción falsa, y su programa de recompensas paga solo las vistas que considera calificadas. Trata las vistas compradas como visibilidad de lanzamiento, no como ingreso. Mantén tu cuenta segura y lee las normas enlazadas en esta página.",
      ] },
    ],
    sources: [tiktokGuidelines],
  },
};
