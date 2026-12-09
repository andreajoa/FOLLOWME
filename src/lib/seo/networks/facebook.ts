import { page, src } from "./shared";

const followers = { platform: "facebook" as const, metric: "followers" };
const likes = { platform: "facebook" as const, metric: "likesReactions" };
const live = { platform: "facebook" as const, metric: "live" };

export const facebookPages = [
  page({
    ...followers,
    locale: "en",
    group: "facebook-followers",
    title: "Buy Facebook followers",
    description: "Buy Facebook followers for a Page or a personal profile, with refill tiers. Live USD rates per 1,000, card checkout, no password or admin access.",
    intro: "You can buy Facebook followers on FollowMe for a public Page or a personal profile by pasting its link: no password, no admin access and no app connection. {rate} Some tiers include a refill window, and every option shows its minimum, maximum and average start time in the live table below.",
    steps: [
      "Open the Page or profile while logged out and confirm it is public.",
      "Decide whether you need Page followers or profile followers.",
      "Compare price per 1,000 and refill window in the table.",
      "Pay by card through Stripe and paste the public link.",
      "Track delivery in your FollowMe dashboard.",
    ],
    comparison: "Page followers and Page likes are different counters on Facebook. Profile followers apply to personal accounts with Follow turned on. Pick the option that matches where the number appears.",
    faq: [
      { q: "Page or profile: which option do I need?", a: "Use Page followers for a business or creator Page. Use profile followers for a personal account that has the Follow button enabled." },
      { q: "Do I have to make someone an admin?", a: "No. FollowMe never needs admin roles, Business Manager access or your password. Only the public link is used." },
      { q: "Is there a refill?", a: "Some tiers include a refill window. If part of the followers drop during that period, request a top-up from the order page." },
      { q: "Can followers come from my country?", a: "Only if the service name states a region. Most Facebook tiers are worldwide." },
      { q: "Will followers interact with my posts?", a: "Followers raise the count. Likes, comments and shares come from your real audience or from separate services." },
      { q: "How long does delivery take?", a: "The average start time of each option is in the table. Most orders begin shortly after payment." },
    ],
    sections: [
      { heading: "Why the follower count still matters on Facebook", paragraphs: [
        "When people find a business on Facebook, through a search, a shared post or an ad, they often glance at the follower count before they read anything else. A Page with a handful of followers can look inactive even when the business is busy. Local shops, restaurants, clinics, tradespeople and community groups use follower packages to give a new or quiet Page a credible starting point.",
      ] },
      { heading: "Page followers versus profile followers", paragraphs: [
        "Facebook Pages show followers and, on many Pages, likes. Personal profiles show followers only when the Follow option is enabled in the profile settings. Choose the option that matches where you want the number to grow, and check the link you paste: a Page link and a profile link look similar but lead to different counters.",
      ] },
      { heading: "Choosing between price and refill", paragraphs: [
        "The cheapest tier works when you need a quick boost before a launch. Refill tiers cost a little more and protect the count for thirty days, which matters if you plan to run ads or send customers to the Page. Facebook periodically removes accounts it considers inauthentic, so a refill window gives you a way to restore the number if that happens.",
      ] },
      { heading: "Make the Page worth following", paragraphs: [
        "A higher count gets attention, but the Page still has to convince visitors. Complete the About section with hours, address and contact, pin a post with your current offer, and publish at a steady rhythm. Reply to messages and reviews quickly, because Facebook shows responsiveness on the Page. These basics turn new visitors into customers.",
      ] },
      { heading: "Meta's rules on inauthentic behavior", paragraphs: [
        "Meta's Community Standards prohibit inauthentic behavior and Facebook can remove followers it considers fake. Use a follower package as a starting push for a real Page with real content, never to mislead people about a business, and never share your password or admin access with a third party. The policy is linked below.",
      ] },
      { heading: "Local businesses in the US, UK, Canada, Australia and New Zealand", paragraphs: [
        "Facebook is still where many local customers in the United States, the United Kingdom, Canada, Australia and New Zealand check a business before they call or visit. Restaurants, salons, gyms, real-estate agents and trades use the Page as a second website, and a solid follower count helps it look established next to competitors in the same town. Pay in US dollars by card; your bank converts to pounds, Canadian, Australian or New Zealand dollars at its own rate. After the order, add your service area, opening hours and booking link, and ask happy customers to leave a recommendation, because reviews and recommendations carry real weight with local shoppers. Keep ads, reviews and followers on the same Page so every number points to one place.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
  page({
    ...followers,
    locale: "pt",
    group: "facebook-followers",
    title: "Comprar seguidores no Facebook",
    description: "Compre seguidores no Facebook para página ou perfil pessoal, com opções de reposição de 30 dias. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Comprar seguidores no Facebook na FollowMe é colar o link público da página ou do perfil, escolher a quantidade e pagar com Pix ou cartão, sem senha e sem virar administrador. {rate} Algumas opções têm reposição, e a tabela mostra mínimo, máximo e tempo médio de início.",
    steps: [
      "Abra a página ou o perfil sem estar logado e confirme que está público.",
      "Decida se quer seguidores para página ou para perfil pessoal.",
      "Compare o preço por mil e a reposição na tabela.",
      "Pague com Pix ou cartão e cole o link público.",
      "Acompanhe a entrega no painel da FollowMe.",
    ],
    comparison: "Seguidores da página e curtidas da página são contadores diferentes no Facebook. Seguidores de perfil valem para conta pessoal com o botão Seguir ativado.",
    faq: [
      { q: "Página ou perfil: qual escolher?", a: "Use seguidores de página para empresa ou criador com página. Use seguidores de perfil para conta pessoal com o botão Seguir ativo." },
      { q: "Preciso colocar alguém como administrador?", a: "Não. A FollowMe nunca pede função de administrador, acesso ao Gerenciador de Negócios ou senha. Só o link público." },
      { q: "Tem reposição?", a: "Algumas opções têm reposição de 30 dias. Se parte dos seguidores cair nesse prazo, peça a reposição na página do pedido." },
      { q: "Os seguidores são brasileiros?", a: "Só quando o nome do serviço diz a região. A maioria das opções de Facebook é mundial." },
      { q: "Os seguidores interagem nos posts?", a: "Eles aumentam o número. Curtidas, comentários e compartilhamentos vêm do seu público real ou de serviços separados." },
      { q: "Quanto tempo leva?", a: "O tempo médio de início de cada opção está na tabela. A maioria começa logo após o pagamento." },
    ],
    sections: [
      { heading: "Por que o número de seguidores ainda conta", paragraphs: [
        "Quem encontra uma empresa no Facebook, pela busca, por um post compartilhado ou por um anúncio, costuma olhar o número de seguidores antes de ler qualquer coisa. Página com poucos seguidores parece parada mesmo quando o negócio está cheio de clientes. Lojas, restaurantes, clínicas, prestadores de serviço e igrejas usam seguidores para dar a uma página nova um ponto de partida com credibilidade.",
      ] },
      { heading: "Seguidores de página ou de perfil", paragraphs: [
        "Páginas do Facebook mostram seguidores e, em muitas, curtidas. Perfis pessoais mostram seguidores apenas quando a opção Seguir está ativada nas configurações. Escolha a opção que corresponde ao lugar onde você quer ver o número subir e confira o link: link de página e link de perfil são parecidos, mas levam a contadores diferentes.",
      ] },
      { heading: "Preço menor ou reposição", paragraphs: [
        "A opção mais barata serve para um impulso rápido antes de um lançamento. As com reposição custam um pouco mais e protegem o número por trinta dias, o que faz diferença se você vai anunciar ou mandar clientes para a página. O Facebook remove de tempos em tempos contas que considera inautênticas, e a reposição permite recuperar o número.",
      ] },
      { heading: "Deixe a página pronta para receber visitas", paragraphs: [
        "O número chama atenção, mas quem convence é a página. Preencha o Sobre com horário, endereço e WhatsApp, fixe um post com a oferta atual e publique com frequência. Responda mensagens e avaliações rápido, porque o Facebook mostra a velocidade de resposta na página. Esse básico transforma visitante em cliente.",
      ] },
      { heading: "Regras da Meta", paragraphs: [
        "Os Padrões da Comunidade da Meta proíbem comportamento inautêntico e o Facebook pode remover seguidores que considera falsos. Use os seguidores como impulso para uma página real com conteúdo real, nunca para enganar sobre um negócio, e nunca passe senha ou acesso de administrador a terceiros. A política está no link abaixo.",
      ] },
      { heading: "Facebook ainda vende no Brasil", paragraphs: [
        "Em muitas cidades brasileiras, principalmente no interior e entre o público acima dos 35 anos, o Facebook continua sendo onde o cliente procura uma loja, uma clínica ou um prestador de serviço antes de chamar no WhatsApp. Grupos de bairro, de compra e venda e de igreja levam gente direto para as páginas. Por isso, uma página com bom número de seguidores passa segurança na hora da escolha. Depois do pedido, ligue a página ao WhatsApp Business, publique fotos reais do seu trabalho e peça aos clientes satisfeitos que deixem uma recomendação. Pague com Pix e mantenha a página ativa com pelo menos alguns posts por semana.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
  page({
    ...likes,
    locale: "en",
    group: "facebook-likes",
    title: "Buy Facebook likes and reactions",
    description: "Buy Facebook post likes, Page likes and reactions (Love, Haha, Wow, Care, Sad, Angry). Live USD rates per 1,000, refill tiers, no password.",
    intro: "Buying Facebook likes and reactions on FollowMe works with the public link of a post or Page: choose likes, Page likes or a reaction such as Love, Haha, Wow or Care, and pay by card. {rate} Most reaction tiers include a refill window, with no password needed.",
    steps: [
      "Copy the link of the public post, or the Page link for Page likes.",
      "Pick plain likes, Page likes or the reaction that fits the post.",
      "Enter the quantity and check the refill window.",
      "Pay by card through Stripe and confirm.",
      "Watch the reactions appear under the post.",
    ],
    comparison: "Post likes and reactions sit on one publication. Page likes sit on the Page itself. Comments and shares are separate actions with their own counters.",
    faq: [
      { q: "Can I choose which reaction I get?", a: "Yes. Each reaction, Love, Haha, Wow, Care, Sad and Angry, is a separate option in the table, alongside plain likes." },
      { q: "What is the difference between post likes and Page likes?", a: "Post likes appear on one publication. Page likes appear on the Page and work like a follower count for many visitors." },
      { q: "Is there a refill?", a: "Many tiers include a refill window. The table shows the refill window of each option." },
      { q: "Which reaction should I use?", a: "Match the post: Love for a launch or testimonial, Haha for humor, Wow for news or results, Care for support messages." },
      { q: "Do I need to share my login?", a: "No. Only the public link of the post or Page is used." },
      { q: "Can one order cover several posts?", a: "No. Place one order per post link." },
    ],
    sections: [
      { heading: "Why reactions matter on Facebook", paragraphs: [
        "Facebook shows the reaction icons and total right under every post, and people use them as a quick signal of whether a post is worth reading. A product post with a few reactions can scroll past unnoticed, while the same post with a healthy count looks approved by other people. Businesses use likes and reactions on offers, launches, events and customer stories.",
      ] },
      { heading: "Picking the right reaction", paragraphs: [
        "Reactions carry emotion, so match them to the content. Love fits a new product, a testimonial or a milestone. Haha belongs on humor. Wow suits impressive results, before-and-after photos or surprising news. Care fits community and support messages. A mismatched reaction, such as Haha on a serious announcement, looks odd to readers, so choose deliberately.",
      ] },
      { heading: "Post likes, Page likes and refill", paragraphs: [
        "Post likes and reactions boost one publication. Page likes raise the number shown on the Page itself and help new visitors trust the business. Refill tiers protect the count for thirty or sixty days, which is useful for pinned posts and Pages you send customers to. Check the refill column before you choose.",
      ] },
      { heading: "Combine with real interaction", paragraphs: [
        "Reactions draw the eye; comments and replies keep people reading. Ask a question at the end of the post, answer every comment the same day and share the post to your Story or to relevant groups you belong to. A post with reactions and an active comment thread looks alive, which is what turns a visitor into a customer.",
      ] },
      { heading: "Meta's policy", paragraphs: [
        "Meta's Community Standards prohibit inauthentic behavior and Facebook can remove reactions it considers fake. Use likes and reactions to support genuine posts, never to mislead people about a product, and keep the post public during delivery. The policy is linked below.",
      ] },
      { heading: "Reactions on posts that sell", paragraphs: [
        "In the United States, the United Kingdom, Canada, Australia and New Zealand, Facebook posts still drive event attendance, local sales and community fundraising. A post announcing a weekend market, a grand opening or a limited offer gets more attention when it already shows a healthy row of reactions, because people scrolling past read that as interest from their neighbours. Use plain likes on routine updates and save Love or Wow for the posts that carry your main message. Pay by card in US dollars and place the order soon after publishing. Then share the post in relevant local groups you belong to, reply to every question in the comments and pin it to the top of your Page until the event or offer ends.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
  page({
    ...likes,
    locale: "pt",
    group: "facebook-likes",
    title: "Comprar curtidas e reações no Facebook",
    description: "Compre curtidas no Facebook para post ou página e reações (Amei, Haha, Uau, Força, Triste, Grr). Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Comprar curtidas e reações no Facebook na FollowMe usa só o link público do post ou da página: escolha curtidas, curtidas na página ou uma reação como Amei, Haha, Uau ou Força, e pague com Pix ou cartão. {rate} A maioria das reações tem reposição, sem senha.",
    steps: [
      "Copie o link do post público ou da página, no caso de curtidas na página.",
      "Escolha curtidas, curtidas na página ou a reação que combina com o post.",
      "Defina a quantidade e confira a reposição.",
      "Pague com Pix ou cartão e confirme.",
      "Veja as reações aparecerem embaixo do post.",
    ],
    comparison: "Curtidas e reações ficam numa publicação. Curtidas na página ficam na própria página. Comentários e compartilhamentos são outras ações, com contador próprio.",
    faq: [
      { q: "Posso escolher a reação?", a: "Pode. Cada reação, Amei, Haha, Uau, Força, Triste e Grr, é uma opção separada na tabela, além da curtida comum." },
      { q: "Qual a diferença entre curtida no post e na página?", a: "A curtida no post aparece numa publicação. A curtida na página aparece na própria página e funciona como um número de fãs para quem visita." },
      { q: "Tem reposição?", a: "Muitas opções têm reposição de 30 dias. A tabela mostra o prazo de cada uma." },
      { q: "Qual reação usar?", a: "Combine com o post: Amei para lançamento ou depoimento, Haha para humor, Uau para resultado ou novidade, Força para mensagem de apoio." },
      { q: "Preciso passar minha senha?", a: "Não. Só o link público do post ou da página." },
      { q: "Um pedido vale para vários posts?", a: "Não. Faça um pedido por link de publicação." },
    ],
    sections: [
      { heading: "Por que reação conta no Facebook", paragraphs: [
        "O Facebook mostra os ícones de reação e o total logo embaixo de cada post, e as pessoas usam isso como sinal rápido de que vale a pena ler. Post de produto com poucas reações passa batido; o mesmo post com um bom número parece aprovado por outras pessoas. Empresas usam curtidas e reações em ofertas, lançamentos, eventos e depoimentos de clientes.",
      ] },
      { heading: "Escolha a reação certa", paragraphs: [
        "Reação carrega emoção, então combine com o conteúdo. Amei serve para produto novo, depoimento e conquista. Haha é para humor. Uau combina com resultado impressionante, antes e depois e novidade. Força combina com mensagens de apoio. Reação trocada, como Haha num comunicado sério, chama atenção pelo motivo errado, então escolha com cuidado.",
      ] },
      { heading: "Curtida no post, na página e reposição", paragraphs: [
        "Curtidas e reações reforçam uma publicação. Curtidas na página aumentam o número da própria página e ajudam quem chega a confiar no negócio. As opções com reposição protegem o número por trinta ou sessenta dias, útil para post fixado e para a página que você divulga para clientes. Confira a coluna de reposição antes de escolher.",
      ] },
      { heading: "Junte com conversa de verdade", paragraphs: [
        "Reação chama o olho; comentário e resposta seguram a leitura. Termine o post com uma pergunta, responda cada comentário no mesmo dia e compartilhe o post no Story ou em grupos de que você participa. Post com reações e conversa ativa parece vivo, e é isso que transforma visitante em cliente.",
      ] },
      { heading: "Política da Meta", paragraphs: [
        "Os Padrões da Comunidade da Meta proíbem comportamento inautêntico e o Facebook pode remover reações que considera falsas. Use curtidas e reações para apoiar posts verdadeiros, nunca para enganar sobre um produto, e deixe o post público durante a entrega. A política está no link abaixo.",
      ] },
      { heading: "Reações em post que vende", paragraphs: [
        "No Brasil, post de Facebook ainda enche bazar de igreja, divulga promoção de loja de bairro, chama para show na cidade e ajuda em rifa e vaquinha. Quando o post já mostra uma boa fileira de reações, quem passa entende que muita gente se interessou e para para ler. Use curtida comum nas atualizações do dia a dia e guarde Amei ou Uau para os posts que carregam a mensagem principal. Pague com Pix e faça o pedido logo depois de publicar. Em seguida, compartilhe o post nos grupos da sua cidade de que você participa, responda cada pergunta nos comentários e fixe o post no topo da página até a oferta ou o evento acabar. Assim as reações compradas abrem caminho e a conversa real fecha a venda.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
  page({
    ...live,
    locale: "en",
    group: "facebook-live",
    title: "Buy Facebook live viewers",
    description: "Buy Facebook Live viewers that join within 10 minutes and stay 15 minutes to 5 hours. Live USD rates per 1,000, card checkout, no password.",
    intro: "You can buy Facebook Live viewers on FollowMe by pasting the link of a running broadcast: viewers join within about ten minutes and stay for the length you choose, from 15 minutes to 5 hours. {rate} Only the public link of the live video is needed, never a password.",
    steps: [
      "Go live on your Page or profile and make the broadcast public.",
      "Copy the link of the live video.",
      "Choose a package at least as long as your broadcast.",
      "Enter how many viewers you want at the same time and pay by card.",
      "Stay live for the full duration of the package.",
    ],
    comparison: "Live viewers raise the concurrent count while the broadcast runs. Reels views count plays of a short video. Choose the metric that matches the format.",
    faq: [
      { q: "When should I place the order?", a: "After the broadcast starts. The service needs a running live video to deliver viewers." },
      { q: "What do the durations mean?", a: "Each package keeps viewers for a set time, from 15 minutes to 5 hours. Pick one at least as long as your broadcast." },
      { q: "How fast do viewers join?", a: "These packages start within about ten minutes of payment." },
      { q: "Does it work on a Page and a profile?", a: "Yes, as long as the live video is public." },
      { q: "Will viewers comment?", a: "No. They raise the viewer count. Comments and questions come from your real audience." },
      { q: "Is there anything for Reels?", a: "Yes. Facebook Reels views are a separate service in the FollowMe catalog, priced per 1,000 plays." },
    ],
    sections: [
      { heading: "The empty-room problem on Facebook Live", paragraphs: [
        "The first minutes of a Facebook Live are the hardest. Notifications take time to reach followers, and anyone who arrives early sees a low viewer count and leaves. Churches, coaches, shops running live sales and musicians use live viewers to fill that gap, so the people who arrive see an active broadcast and stay.",
      ] },
      { heading: "Matching duration to the broadcast", paragraphs: [
        "Packages run from 15 minutes to 5 hours. A weekly service or class of one hour needs the 60-minute option; a long sale or event needs one of the longer packages. If the package ends before the broadcast, the count drops on screen, so choose a duration that covers the whole live, with a few minutes to spare.",
      ] },
      { heading: "Keep the audience you attract", paragraphs: [
        "Introduce the topic in the first minute, greet people as they arrive and repeat the main point every few minutes for latecomers. For sales, show the product, the price and how to buy, and pin a comment with the link. After the live, share the replay with a short description so it keeps collecting views.",
      ] },
      { heading: "Reels views for short videos", paragraphs: [
        "If your content is a short vertical video rather than a broadcast, Reels views are the matching metric. They are a separate service in the catalog, priced per 1,000 plays and delivered to any public Reel. Use live viewers for broadcasts and Reels views for clips, and report the two numbers separately.",
      ] },
      { heading: "Platform rules", paragraphs: [
        "Meta's Community Standards prohibit inauthentic behavior, and Facebook can limit live videos or remove engagement it considers fake. Use live viewers as a short push for genuine broadcasts and never to mislead an audience or a sponsor. The policy is linked below.",
      ] },
      { heading: "Facebook Live across time zones", paragraphs: [
        "Churches, coaches, auction houses and live-selling boutiques in the US, UK, Canada, Australia and New Zealand often broadcast to people in several time zones at once. A Sunday service streamed from Texas reaches viewers in California an hour or two later; an Auckland boutique going live at night reaches Sydney during the evening too. Viewer packages help the opening minutes look active while the real audience is still arriving from notifications. Pay by card in US dollars, start the order only once you are live, and pick a package that covers the whole broadcast. Announce the live a day ahead with a scheduled event, and post the replay afterwards so people in other time zones can catch up. Check the replay views a few days later to see which time slot brought the most real viewers.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
  page({
    ...live,
    locale: "pt",
    group: "facebook-live",
    title: "Comprar espectadores para live no Facebook",
    description: "Compre espectadores para live no Facebook que entram em até 10 min e ficam de 15 min a 5 h. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Para comprar espectadores para live no Facebook na FollowMe, comece a transmissão e cole o link: os espectadores entram em até dez minutos e ficam pelo tempo escolhido, de 15 minutos a 5 horas. {rate} O pedido usa só o link público da live, nunca senha nem acesso à página.",
    steps: [
      "Entre ao vivo na página ou no perfil com a transmissão pública.",
      "Copie o link do vídeo ao vivo.",
      "Escolha um pacote com duração igual ou maior que a live.",
      "Informe quantos espectadores quer ao mesmo tempo e pague com Pix ou cartão.",
      "Fique ao vivo até o fim do pacote.",
    ],
    comparison: "Espectadores de live aumentam o número de quem assiste ao mesmo tempo. Visualizações de Reels contam reproduções de vídeo curto. Escolha pelo formato.",
    faq: [
      { q: "Quando fazer o pedido?", a: "Depois que a transmissão começar. O serviço precisa de uma live ativa para entregar." },
      { q: "O que significam as durações?", a: "Cada pacote mantém os espectadores por um tempo fixo, de 15 minutos a 5 horas. Escolha um igual ou maior que a sua live." },
      { q: "Em quanto tempo eles entram?", a: "Estes pacotes começam em até dez minutos após o pagamento." },
      { q: "Funciona em página e em perfil?", a: "Funciona, desde que a live esteja pública." },
      { q: "Os espectadores comentam?", a: "Não. Eles aumentam o contador. Comentários e perguntas vêm do seu público real." },
      { q: "Tem algo para Reels?", a: "Tem. Visualizações de Reels do Facebook são outro serviço do catálogo da FollowMe, com preço por mil." },
    ],
    sections: [
      { heading: "O problema da live vazia", paragraphs: [
        "Os primeiros minutos de uma live no Facebook são os mais difíceis. A notificação demora para chegar aos seguidores, e quem entra cedo vê pouca gente e sai. Igrejas, professores, lojas com live de vendas e músicos usam espectadores para cobrir esse começo, e assim quem chega encontra uma transmissão movimentada e fica.",
      ] },
      { heading: "Duração certa para cada live", paragraphs: [
        "Os pacotes vão de 15 minutos a 5 horas. Um culto ou aula semanal de uma hora pede o de 60 minutos; um bazar ou evento longo pede um dos maiores. Se o pacote terminar antes da live, o número cai na tela, então escolha uma duração que cubra a transmissão inteira, com alguns minutos de folga.",
      ] },
      { heading: "Segure quem chega", paragraphs: [
        "Apresente o assunto no primeiro minuto, cumprimente quem entra e repita o ponto principal a cada poucos minutos para quem chegou depois. Em live de vendas, mostre o produto, o preço e como comprar, e fixe um comentário com o link. Depois, compartilhe a gravação com uma descrição curta para ela continuar sendo vista.",
      ] },
      { heading: "Visualizações de Reels", paragraphs: [
        "Se o conteúdo for vídeo curto vertical e não transmissão, a métrica certa é visualização de Reels. Ela é outro serviço do catálogo, com preço por mil reproduções, entregue em qualquer Reel público. Use espectadores para live e visualizações para Reels, e acompanhe os dois números separados.",
      ] },
      { heading: "Regras da plataforma", paragraphs: [
        "Os Padrões da Comunidade da Meta proíbem comportamento inautêntico, e o Facebook pode limitar lives ou remover engajamento que considera falso. Use os espectadores como impulso para transmissões verdadeiras, nunca para enganar público ou patrocinador. A política está no link abaixo.",
      ] },
      { heading: "Lives de culto, aula e bazar no Brasil", paragraphs: [
        "No Brasil, o Facebook Live é muito usado por igrejas que transmitem culto e missa, professores de cursinho, lojas de roupa com bazar ao vivo, leilões de gado e artistas regionais. Nessas transmissões, o público costuma chegar aos poucos, conforme recebe o aviso no celular. Um pacote de espectadores cobre esse começo e deixa a live com cara de movimentada desde o primeiro minuto. Pague com Pix, faça o pedido só depois de entrar ao vivo e escolha uma duração que cubra a transmissão toda. Divulgue a live com antecedência criando um evento na página e mandando o aviso nos grupos de WhatsApp da sua comunidade. Depois, compartilhe a gravação para quem não conseguiu assistir na hora e veja nas estatísticas qual horário reuniu mais gente de verdade, para repetir esse mesmo horário nas próximas transmissões da sua página.",
      ] },
    ],
    sources: [src.metaInauthentic],
  }),
];
