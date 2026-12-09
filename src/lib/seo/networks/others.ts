import { page, src } from "./shared";

const x = { categorySlug: "x-twitter" };
const threads = { categorySlug: "threads", metric: "followers" };
const telegram = { categorySlug: "telegram" };
const linkedin = { categorySlug: "linkedin" };

export const otherNetworkPages = [
  page({
    ...x,
    locale: "en",
    group: "x-twitter",
    title: "Buy X (Twitter) views, likes and retweets",
    description: "Buy X (Twitter) post views, likes and retweets for any public post. Live USD rates per 1,000, card checkout, post link only, no password.",
    intro: "On FollowMe you can buy X (Twitter) views, likes and retweets for any public post by pasting its link and paying by card, with no password. {rate} Views are the cheapest per 1,000, retweets spread the post to new timelines, and likes show approval on the post itself.",
    steps: [
      "Open the post on X and copy its link from the share menu.",
      "Choose views, likes or retweets in the table.",
      "Enter a quantity within the minimum and maximum shown.",
      "Pay by card through Stripe and confirm.",
      "Check the numbers under the post and in its analytics.",
    ],
    comparison: "Views count how many times the post was displayed. Likes show approval. Retweets repost it to other timelines. Each one is ordered separately for the same link.",
    faq: [
      { q: "Which metric should I start with?", a: "Views are the cheapest and give a post visible reach. Add likes and a smaller number of retweets so the numbers look consistent." },
      { q: "Does it work on threads and replies?", a: "Yes. Each post in a thread has its own link. Order for the post you want to promote." },
      { q: "Is the account required to be public?", a: "Yes. Protected accounts cannot receive deliveries." },
      { q: "Do I need to share my X password?", a: "No. Only the public post link is used." },
      { q: "Will retweets come with comments?", a: "No. Retweets are plain reposts. Replies and quotes come from your audience." },
      { q: "How long does it take?", a: "Each option shows its average start time in the table. Most begin shortly after payment." },
    ],
    sections: [
      { heading: "Why numbers on a post matter on X", paragraphs: [
        "X shows the view count, likes and reposts right under every post, and people scrolling quickly use them to judge whether a post is worth reading. An announcement with a few dozen views can look ignored, while the same post with thousands of views looks like part of the conversation. Founders, journalists, musicians and brands use views, likes and retweets on launches, threads and announcements.",
      ] },
      { heading: "Views, likes and retweets compared", paragraphs: [
        "Views are the lowest cost per 1,000 and change the most visible number on the post. Likes show that people approved of what they read. Retweets copy the post to other timelines and are the strongest signal of reach. A natural-looking post has many more views than likes and fewer retweets than likes, so keep that proportion when you combine orders.",
      ] },
      { heading: "Which posts to boost", paragraphs: [
        "Focus on the posts that carry your message: a product launch, a pinned thread, a job announcement or a post with a link to your site. Pin the boosted post to your profile so new visitors see it first. Boosting a post that people will land on repeatedly gives more value than spreading orders across old posts.",
      ] },
      { heading: "Start real conversations", paragraphs: [
        "Numbers bring attention; replies keep it. Ask a direct question, reply to the first comments quickly and quote-post good answers. Threads that teach something specific tend to collect bookmarks and replies on their own, which turns a boosted post into an ongoing discussion.",
      ] },
      { heading: "X's platform manipulation policy", paragraphs: [
        "X's rules prohibit platform manipulation, including artificially inflating engagement, and X can remove engagement or limit accounts it considers inauthentic. Use these services to support genuine posts, never to mislead people about a product or an event, and never share your password. The policy is linked below.",
      ] },
      { heading: "Posts for US, UK, Canadian and Australian audiences", paragraphs: [
        "X remains a fast news and opinion channel in the United States, the United Kingdom, Canada, Australia and New Zealand, especially around sport, politics, tech launches and live TV. Timing matters more than on most networks: a post about a match, an earnings call or a product launch is relevant for hours, not days. Place the order right after posting so the post shows traction while the topic is still trending in your target market. Pay by card in US dollars. For a launch, combine views with a modest number of retweets on the main announcement post and pin it, then reply to your own post with extra details, a demo or a link. Watch the post analytics for profile visits and link clicks; those are the numbers that show real interest. If a thread performs well in one country, repost a variation at the peak hour of the next time zone.",
      ] },
    ],
    sources: [src.xManipulation],
  }),
  page({
    ...x,
    locale: "pt",
    group: "x-twitter",
    title: "Comprar visualizações, curtidas e retweets no X (Twitter)",
    description: "Compre visualizações, curtidas e retweets no X (Twitter) para qualquer post público. Preço ao vivo em reais por mil, Pix ou cartão, sem senha.",
    intro: "Na FollowMe você compra visualizações, curtidas e retweets no X (Twitter) para qualquer post público: cole o link e pague com Pix ou cartão, sem senha. {rate} Visualização é a mais barata por mil, retweet leva o post a outras linhas do tempo e curtida mostra aprovação.",
    steps: [
      "Abra o post no X e copie o link pelo menu de compartilhar.",
      "Escolha visualizações, curtidas ou retweets na tabela.",
      "Defina a quantidade entre o mínimo e o máximo.",
      "Pague com Pix ou cartão e confirme.",
      "Confira os números embaixo do post e nas estatísticas.",
    ],
    comparison: "Visualização conta quantas vezes o post apareceu. Curtida mostra aprovação. Retweet republica em outras linhas do tempo. Cada uma é um pedido separado para o mesmo link.",
    faq: [
      { q: "Por qual métrica começar?", a: "Visualização é a mais barata e dá alcance visível ao post. Some curtidas e menos retweets para os números ficarem coerentes." },
      { q: "Funciona em fio e em resposta?", a: "Funciona. Cada post de um fio tem link próprio. Peça para o post que você quer destacar." },
      { q: "A conta precisa ser pública?", a: "Sim. Conta protegida não recebe entrega." },
      { q: "Preciso passar minha senha do X?", a: "Não. Só o link público do post." },
      { q: "Retweet vem com comentário?", a: "Não. É republicação simples. Respostas e citações vêm do seu público." },
      { q: "Quanto tempo leva?", a: "O tempo médio de cada opção está na tabela. A maioria começa logo após o pagamento." },
    ],
    sections: [
      { heading: "Por que o número do post importa no X", paragraphs: [
        "O X mostra visualizações, curtidas e republicações embaixo de cada post, e quem rola a tela rápido usa esses números para decidir se vale ler. Um anúncio com poucas dezenas de visualizações parece ignorado; o mesmo post com milhares parece fazer parte da conversa. Empreendedores, jornalistas, músicos e marcas usam visualizações, curtidas e retweets em lançamentos, fios e comunicados.",
      ] },
      { heading: "Visualização, curtida e retweet", paragraphs: [
        "Visualização tem o menor custo por mil e muda o número mais visível do post. Curtida mostra que as pessoas aprovaram. Retweet copia o post para outras linhas do tempo e é o sinal mais forte de alcance. Um post natural tem muito mais visualizações do que curtidas e menos retweets do que curtidas; mantenha essa proporção ao juntar pedidos.",
      ] },
      { heading: "Quais posts reforçar", paragraphs: [
        "Priorize os posts que carregam sua mensagem: lançamento de produto, fio fixado, vaga de emprego ou post com link para o site. Fixe o post reforçado no perfil para quem chega ver primeiro. Reforçar um post que muita gente vai ver rende mais do que espalhar pedidos em posts antigos.",
      ] },
      { heading: "Puxe conversa de verdade", paragraphs: [
        "Número traz atenção; resposta segura. Faça uma pergunta direta, responda rápido os primeiros comentários e cite as boas respostas. Fios que ensinam algo específico costumam receber salvamentos e respostas sozinhos, e o post reforçado vira uma discussão que continua.",
      ] },
      { heading: "Política de manipulação do X", paragraphs: [
        "As regras do X proíbem manipulação da plataforma, inclusive inflar engajamento de forma artificial, e o X pode remover interações ou limitar contas que considera inautênticas. Use estes serviços para apoiar posts verdadeiros, nunca para enganar sobre um produto ou evento, e nunca passe sua senha. A política está no link abaixo.",
      ] },
      { heading: "O X no Brasil", paragraphs: [
        "No Brasil, o X é onde se comenta futebol ao vivo, reality show, política, lançamento de música e notícia de última hora. O assunto do momento dura poucas horas, então o tempo do pedido faz toda a diferença: um post sobre o jogo ou sobre o episódio da noite precisa parecer movimentado enquanto o tema ainda está nos assuntos do momento. Faça o pedido logo depois de postar e pague com Pix, que é confirmado na hora. Para divulgar um produto ou um trabalho, combine visualizações com alguns retweets no post principal, fixe o post no perfil e responda a ele mesmo com detalhes, prints ou o link. Acompanhe nas estatísticas do post as visitas ao perfil e os cliques no link, porque são esses números que mostram interesse de verdade. Quando um fio funcionar bem, reaproveite o tema em outro dia com um gancho novo.",
      ] },
    ],
    sources: [src.xManipulation],
  }),
  page({
    ...threads,
    locale: "en",
    group: "threads-followers",
    title: "Buy Threads followers",
    description: "Buy Threads followers for any public profile, worldwide tier with refill. Live USD rates per 1,000, card checkout, username only, no password.",
    intro: "To buy Threads followers on FollowMe, paste your public profile link, pick a tier and pay by card: one worldwide option has a refill window, another is higher quality, and no password is needed. {rate} Threads profiles are tied to Instagram, so keep the account public during delivery.",
    steps: [
      "Open your Threads profile and copy the link (threads.net/@username).",
      "Confirm the Threads profile is public.",
      "Compare the worldwide refill tier and the high-quality tier.",
      "Pay by card and confirm the order.",
      "Check the follower count on Threads after delivery.",
    ],
    comparison: "Threads followers are separate from Instagram followers even though the accounts are linked. Order for the network where you want the number to grow.",
    faq: [
      { q: "Do Threads followers also follow me on Instagram?", a: "No. The Threads and Instagram follower counts are separate. Order for each network on its own page." },
      { q: "Which tier should I pick?", a: "The worldwide tier with refill is the cheaper option. The high-quality tier costs more per 1,000. Compare both in the table." },
      { q: "Do I need to share my Instagram password?", a: "No. Only the public Threads profile link is used." },
      { q: "Does my profile need to be public?", a: "Yes, during delivery." },
      { q: "Will followers reply to my posts?", a: "No. They raise the count. Replies come from your real audience." },
      { q: "How fast is delivery?", a: "Each tier shows its average start time in the table." },
    ],
    sections: [
      { heading: "Why Threads follower counts matter", paragraphs: [
        "Threads grew quickly as a text-first network from Meta, and many accounts started from zero even when they had a large Instagram audience. When someone discovers a post and taps your profile, the follower count is part of how they decide whether to follow. Writers, coaches, founders and brands use a follower package to give a new Threads profile a credible starting number.",
      ] },
      { heading: "Two tiers, two price points", paragraphs: [
        "The worldwide tier includes a refill window and is the lower-cost option per 1,000. The high-quality tier costs more and suits profiles where the look of the follower list matters more. Both deliver to the public profile link and both are shown with their minimum, maximum and average start time in the live table.",
      ] },
      { heading: "Linking Threads and Instagram", paragraphs: [
        "A Threads profile uses your Instagram username, but the two follower counts are independent. If you want both to grow, place one order on this page and another on an Instagram followers page. Keep both profiles public while the orders run so each delivery can be measured.",
      ] },
      { heading: "Write posts that earn follows", paragraphs: [
        "Threads rewards conversation. Post short opinions, practical tips and questions, reply to others in your niche and quote interesting posts with your own take. A steady rhythm of posts and replies makes new visitors see an active account, which is what turns a follower count into an audience.",
      ] },
      { heading: "Meta's rules apply", paragraphs: [
        "Threads follows Instagram's Community Guidelines, which discourage artificial engagement, and Meta can remove followers it considers inauthentic. Use followers as a starting push for a real profile, keep it public during delivery and never share your password. The guidelines are linked below.",
      ] },
      { heading: "Threads in the US, UK, Canada and Australia", paragraphs: [
        "Threads has grown fastest among people who already use Instagram, and in the United States, the United Kingdom, Canada, Australia and New Zealand it has become a place for creators, journalists, marketers and small business owners to post short opinions and behind-the-scenes updates. Many accounts that are large on Instagram still have a small Threads following, which can look odd to visitors who arrive from a viral post. A follower package closes that gap while you build a posting habit. Pay by card in US dollars. Then cross-promote: share your best Threads posts to your Instagram Story, reply to bigger accounts in your niche with useful comments, and post at the start of the working day in your main market, when people check the app on their commute. Reply to every comment in the first hour, because early conversation is what keeps a post circulating. Over a few weeks, compare which topics bring new followers and keep writing about those.",
      ] },
    ],
    sources: [src.instagramGuidelines, src.metaInauthentic],
  }),
  page({
    ...threads,
    locale: "pt",
    group: "threads-followers",
    title: "Comprar seguidores no Threads",
    description: "Compre seguidores no Threads para qualquer perfil público, opção mundial com reposição de 30 dias. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Para comprar seguidores no Threads na FollowMe, cole o link público do perfil, escolha a opção e pague com Pix ou cartão: uma é mundial com reposição, outra é de alta qualidade, sempre sem senha. {rate} Como o Threads é ligado ao Instagram, mantenha a conta pública na entrega.",
    steps: [
      "Abra seu perfil no Threads e copie o link (threads.net/@usuario).",
      "Confirme que o perfil do Threads está público.",
      "Compare a opção mundial com reposição e a de alta qualidade.",
      "Pague com Pix ou cartão e confirme.",
      "Confira o número de seguidores no Threads depois da entrega.",
    ],
    comparison: "Seguidores do Threads são separados dos do Instagram, mesmo com as contas ligadas. Peça na rede em que você quer ver o número subir.",
    faq: [
      { q: "Quem segue no Threads passa a seguir no Instagram?", a: "Não. Os dois números são independentes. Peça para cada rede na página dela." },
      { q: "Qual opção escolher?", a: "A mundial com reposição de 30 dias é a mais barata. A de alta qualidade custa mais por mil. Compare as duas na tabela." },
      { q: "Preciso passar a senha do Instagram?", a: "Não. Só o link público do perfil no Threads." },
      { q: "O perfil precisa estar público?", a: "Sim, durante a entrega." },
      { q: "Os seguidores respondem meus posts?", a: "Não. Eles aumentam o número. Respostas vêm do seu público real." },
      { q: "Quanto tempo demora?", a: "Cada opção mostra o tempo médio de início na tabela." },
    ],
    sections: [
      { heading: "Por que o número de seguidores importa no Threads", paragraphs: [
        "O Threads cresceu rápido como a rede de texto da Meta, e muita gente começou do zero mesmo tendo público grande no Instagram. Quando alguém descobre um post e abre o seu perfil, o número de seguidores pesa na decisão de seguir. Escritores, professores, empreendedores e marcas usam um pacote de seguidores para o perfil novo começar com um número que passa credibilidade.",
      ] },
      { heading: "Duas opções, dois preços", paragraphs: [
        "A opção mundial tem reposição de 30 dias e o menor preço por mil. A de alta qualidade custa mais e combina com perfis em que a aparência da lista de seguidores importa mais. As duas são entregues pelo link público do perfil e aparecem na tabela ao vivo com mínimo, máximo e tempo médio.",
      ] },
      { heading: "Threads e Instagram juntos", paragraphs: [
        "O perfil do Threads usa o seu nome do Instagram, mas os dois números de seguidores são independentes. Se quiser crescer nos dois, faça um pedido nesta página e outro numa página de seguidores do Instagram. Deixe os dois perfis públicos enquanto os pedidos rodam.",
      ] },
      { heading: "Posts que fazem as pessoas seguirem", paragraphs: [
        "O Threads valoriza conversa. Publique opiniões curtas, dicas práticas e perguntas, responda pessoas do seu nicho e cite posts interessantes com a sua visão. Um ritmo constante de posts e respostas mostra a quem chega que a conta está viva, e é isso que transforma número em público.",
      ] },
      { heading: "As regras da Meta valem aqui", paragraphs: [
        "O Threads segue as Diretrizes da Comunidade do Instagram, que desencorajam engajamento artificial, e a Meta pode remover seguidores que considera inautênticos. Use os seguidores como impulso para um perfil real, mantenha a conta pública durante a entrega e nunca passe sua senha. As diretrizes estão no link abaixo.",
      ] },
      { heading: "Threads no Brasil", paragraphs: [
        "O Threads cresceu no Brasil entre quem já usa Instagram: criadores de conteúdo, jornalistas, profissionais de marketing, advogados, nutricionistas e pequenos empreendedores que querem conversar em texto. Muita conta grande no Instagram ainda tem poucos seguidores no Threads, o que fica estranho para quem chega por um post que viralizou. Um pacote de seguidores fecha essa diferença enquanto você cria o hábito de postar. Pague com Pix. Depois, divulgue: compartilhe seus melhores posts do Threads no Story do Instagram, responda contas maiores do seu nicho com comentários úteis e publique no começo do dia e na hora do almoço, quando as pessoas abrem o aplicativo no celular. Responda todo comentário na primeira hora, porque a conversa no começo é o que mantém o post circulando. Em algumas semanas, veja quais temas trouxeram mais seguidores e continue escrevendo sobre eles com a sua própria voz.",
      ] },
    ],
    sources: [src.instagramGuidelines, src.metaInauthentic],
  }),
  page({
    ...telegram,
    locale: "en",
    group: "telegram-members",
    title: "Buy Telegram members",
    description: "Buy Telegram members for a public group or channel with a refill window, plus positive post reactions. Live USD rates per 1,000, card checkout, no login.",
    intro: "You can buy Telegram members on FollowMe for any public group or channel by pasting its t.me link: members arrive after card payment and the tier includes a refill window. {rate} Positive reactions for channel posts are also available, and FollowMe never asks for your phone number, login code or admin rights.",
    steps: [
      "Make the group or channel public and copy its t.me link.",
      "Choose members, or reactions for a specific post.",
      "Enter the quantity and check the refill window.",
      "Pay by card through Stripe and confirm.",
      "Watch the member count in the group or channel info.",
    ],
    comparison: "Members raise the subscriber count of a group or channel. Reactions appear under one post. Post views are counted by Telegram from real opens.",
    faq: [
      { q: "Does it work for private groups?", a: "No. The group or channel needs a public t.me link during delivery." },
      { q: "Do I need to give my phone number or login code?", a: "No. Never share your Telegram login code. Only the public link is used." },
      { q: "What does the refill window cover?", a: "If part of the members leave within 30 days, request a top-up from your order page." },
      { q: "Will members post messages?", a: "No. They raise the member count. Messages come from real participants." },
      { q: "What are positive reactions?", a: "Reactions such as thumbs up, heart and fire under a channel post. Copy the post link to order them." },
      { q: "Can I order for a group I do not own?", a: "Only for groups and channels you own or manage with permission." },
    ],
    sections: [
      { heading: "Why member counts matter on Telegram", paragraphs: [
        "Telegram channels and groups are used for news, deals, communities, courses and crypto updates, and the member count is shown right at the top. New visitors use it to judge whether a channel is active and trusted. A channel with a few dozen members can look abandoned, while the same channel with a healthy count invites people to join and stay.",
      ] },
      { heading: "Members with a refill window", paragraphs: [
        "The member tier listed here includes a refill window window. Telegram groups naturally lose some members over time, so the refill lets you request a top-up if the count drops during the first month. Keep the link public and unchanged while the order runs.",
      ] },
      { heading: "Reactions for channel posts", paragraphs: [
        "Positive reactions, such as thumbs up, hearts and fire, appear under each channel post. They make an announcement look noticed and are cheap per 1,000. Order them on important posts, such as a launch, a promo code or a pinned welcome message, using the link of that specific post.",
      ] },
      { heading: "Keep new members interested", paragraphs: [
        "Pin a welcome post that explains what the channel offers and how often you post. Publish on a regular schedule, use polls to get people involved and avoid flooding members with too many messages a day. Clear rules and active moderation keep groups useful, which is what keeps members from muting or leaving.",
      ] },
      { heading: "Telegram's terms", paragraphs: [
        "Telegram's Terms of Service prohibit spam and scams, and channels that mislead users can be restricted. Use members and reactions to support a genuine community, never to promote fraudulent offers, and never share your login code. The terms are linked below.",
      ] },
      { heading: "Telegram communities in English-speaking markets", paragraphs: [
        "In the United States, the United Kingdom, Canada, Australia and New Zealand, Telegram is used for deal alerts, crypto and trading news, gaming clans, study groups, local community updates and creators who want a direct channel that no algorithm controls. A new channel competes for attention with established ones, and the member count is the first thing a visitor sees in the preview. Pay by card in US dollars. After the order, link the channel from your website, newsletter and other social profiles, and post a clear schedule so members know what to expect. If you run promotions, publish the terms in a pinned message and never promise returns or prizes you cannot deliver, because misleading offers break Telegram's terms and destroy trust. Use the channel statistics to see which posts get the most views and forwards, and publish more of that type. A smaller channel with steady views is worth more to members and sponsors than a large one nobody opens.",
      ] },
    ],
    sources: [src.telegramTos],
  }),
  page({
    ...telegram,
    locale: "pt",
    group: "telegram-members",
    title: "Comprar membros no Telegram",
    description: "Compre membros para grupo ou canal público no Telegram com reposição de 30 dias, mais reações positivas. Preço ao vivo em reais, Pix ou cartão.",
    intro: "Comprar membros no Telegram na FollowMe é colar o link t.me do grupo ou canal público, escolher a quantidade e pagar com Pix ou cartão; a opção tem reposição. {rate} Há também reações positivas para posts, e a FollowMe nunca pede telefone, código de login ou administração.",
    steps: [
      "Deixe o grupo ou canal público e copie o link t.me.",
      "Escolha membros, ou reações para um post específico.",
      "Defina a quantidade e confira a reposição.",
      "Pague com Pix ou cartão e confirme.",
      "Acompanhe o número de membros nas informações do grupo.",
    ],
    comparison: "Membros aumentam o número de inscritos do grupo ou canal. Reações aparecem embaixo de um post. Visualizações de post são contadas pelo Telegram a partir de aberturas reais.",
    faq: [
      { q: "Funciona em grupo privado?", a: "Não. O grupo ou canal precisa de link t.me público durante a entrega." },
      { q: "Preciso passar telefone ou código de login?", a: "Não. Nunca passe o código de login do Telegram. Só o link público." },
      { q: "O que cobre a reposição de 30 dias?", a: "Se parte dos membros sair em 30 dias, peça reposição na página do pedido." },
      { q: "Os membros mandam mensagem?", a: "Não. Eles aumentam o número de membros. Mensagens vêm dos participantes reais." },
      { q: "O que são reações positivas?", a: "Reações como joinha, coração e fogo embaixo de um post do canal. Copie o link do post para pedir." },
      { q: "Posso pedir para grupo que não é meu?", a: "Só para grupos e canais seus ou que você administra com permissão." },
    ],
    sections: [
      { heading: "Por que o número de membros conta no Telegram", paragraphs: [
        "Canais e grupos do Telegram são usados para notícias, promoções, comunidades, cursos e avisos, e o número de membros aparece logo no topo. Quem chega usa esse número para avaliar se o canal é ativo e confiável. Canal com poucas dezenas de membros parece abandonado; o mesmo canal com um bom número convida a entrar e ficar.",
      ] },
      { heading: "Membros com reposição de 30 dias", paragraphs: [
        "A opção de membros desta página tem reposição de 30 dias. Grupos do Telegram perdem alguns membros naturalmente com o tempo, e a reposição permite recuperar o número se ele cair no primeiro mês. Mantenha o link público e sem mudança enquanto o pedido roda.",
      ] },
      { heading: "Reações para posts do canal", paragraphs: [
        "Reações positivas, como joinha, coração e fogo, aparecem embaixo de cada post do canal. Elas fazem um aviso parecer notado e custam pouco por mil. Peça em posts importantes, como um lançamento, um cupom ou a mensagem de boas-vindas fixada, usando o link daquele post.",
      ] },
      { heading: "Mantenha os novos membros interessados", paragraphs: [
        "Fixe uma mensagem de boas-vindas explicando o que o canal oferece e com que frequência você posta. Publique em horários regulares, use enquetes para envolver as pessoas e evite encher os membros de mensagens no mesmo dia. Regras claras e moderação ativa deixam o grupo útil, e é isso que evita que as pessoas silenciem ou saiam.",
      ] },
      { heading: "Termos do Telegram", paragraphs: [
        "Os Termos de Serviço do Telegram proíbem spam e golpes, e canais que enganam usuários podem ser restringidos. Use membros e reações para apoiar uma comunidade verdadeira, nunca para divulgar oferta fraudulenta, e nunca passe seu código de login. Os termos estão no link abaixo.",
      ] },
      { heading: "Telegram no Brasil", paragraphs: [
        "No Brasil, o Telegram é muito usado para canais de promoção e cupom, grupos de estudo para concurso, notícias de futebol, comunidades de jogos, avisos de igreja e cursos online. Um canal novo disputa atenção com canais antigos, e o número de membros é a primeira coisa que aparece na prévia do link. Pague com Pix e, depois do pedido, divulgue o link no Instagram, no WhatsApp e no seu site, com uma descrição clara do que o canal oferece. Se você faz sorteio ou promoção, publique as regras numa mensagem fixada e nunca prometa ganho ou prêmio que não pode cumprir, porque oferta enganosa viola os termos do Telegram e acaba com a confiança. Use as estatísticas do canal para ver quais posts têm mais visualizações e encaminhamentos e publique mais daquele tipo. Canal menor com leitura constante vale mais para membros e patrocinadores do que um canal grande que ninguém abre.",
      ] },
    ],
    sources: [src.telegramTos],
  }),
  page({
    ...linkedin,
    locale: "en",
    group: "linkedin",
    title: "Buy LinkedIn followers and likes",
    description: "Buy LinkedIn profile followers, post likes and comments for public profiles and posts. Live USD rates per 1,000, card checkout, no password.",
    intro: "FollowMe sells LinkedIn profile followers, post likes and comments for public profiles and posts, paid by card with no password. {rate} LinkedIn engagement costs more per 1,000 than other networks, so the live table shows each option's minimum order to help you plan a small, targeted purchase.",
    steps: [
      "Copy the public link of your profile, or of the post for likes and comments.",
      "Pick followers, post likes or comments in the table.",
      "Check the minimum order and refill window.",
      "Pay by card through Stripe and confirm.",
      "Follow the delivery in your FollowMe dashboard.",
    ],
    comparison: "Followers sit on a profile and see your future posts in their feed. Likes and comments sit on one post. Connections are a separate LinkedIn relationship and are not sold here.",
    faq: [
      { q: "Why is LinkedIn more expensive?", a: "LinkedIn accounts are harder to create and maintain, so supplier costs per 1,000 are much higher than on Instagram or TikTok." },
      { q: "What is the smallest order?", a: "Each option shows its minimum in the table. Some start at a few units, which keeps the total low." },
      { q: "Is it followers or connections?", a: "Followers. Connections require mutual acceptance and are not part of these services." },
      { q: "Does it work for company pages?", a: "The follower option listed here is for personal profiles. Use public post links for likes and comments." },
      { q: "Do I need to share my password?", a: "No. Only public links are used." },
      { q: "Is there a refill?", a: "One post-likes tier includes a refill window. The table shows which." },
    ],
    sections: [
      { heading: "Why social proof matters on LinkedIn", paragraphs: [
        "On LinkedIn, recruiters, clients and partners often look at a profile's follower count and at the reactions on recent posts before they reply. A thought-leadership post with two likes can look ignored, even when the content is strong. Consultants, founders and job seekers use small, targeted orders to make sure their best posts and profile look established.",
      ] },
      { heading: "Followers, likes and comments", paragraphs: [
        "Profile followers raise the number shown on your profile and see your future posts. Post likes show approval on a specific article or update. Comments add visible discussion under the post. Because LinkedIn engagement is expensive per 1,000, choose the single metric that best supports your goal rather than ordering all three at once.",
      ] },
      { heading: "Plan a small, precise order", paragraphs: [
        "Use the minimum order to test on one post first. A profile with a few hundred followers does not need thousands of likes on one update; a modest increase in line with your network looks natural. Focus on the post that carries your offer, a case study or a hiring announcement.",
      ] },
      { heading: "Content that keeps the momentum", paragraphs: [
        "Write posts that share a specific lesson or result, use short paragraphs and end with a question for your network. Reply to every comment in the first hour and comment thoughtfully on posts from people in your industry. Real conversations on LinkedIn bring profile visits, connection requests and business enquiries.",
      ] },
      { heading: "LinkedIn's professional community policies", paragraphs: [
        "LinkedIn's Professional Community Policies prohibit fake accounts and inauthentic engagement, and LinkedIn can remove engagement or restrict profiles. Use these services only to support genuine content, never to misrepresent your experience or results, and never share your password. The policies are linked below.",
      ] },
      { heading: "LinkedIn in the US, UK, Canada, Australia and New Zealand", paragraphs: [
        "LinkedIn is the main professional network in the United States, the United Kingdom, Canada, Australia and New Zealand, and recruiters, buyers and investors there routinely check a profile before a call. Consultants, agency owners, B2B founders and job seekers use small orders to support a launch post, a case study or a hiring announcement, so the post looks noticed when a decision-maker opens it. Pay by card in US dollars. Keep orders modest: on LinkedIn, a post with a believable number of reactions and a few thoughtful comments looks stronger than one with an inflated count. Post early on a weekday in your target market, tag colleagues or clients who genuinely took part, and follow up in direct messages with people who engaged. Track profile views and connection requests in the following week; they show whether the post reached the right audience. Those conversations, not the count itself, are where new clients and job offers come from.",
      ] },
    ],
    sources: [src.linkedinPolicies],
  }),
  page({
    ...linkedin,
    locale: "pt",
    group: "linkedin",
    title: "Comprar seguidores e curtidas no LinkedIn",
    description: "Compre seguidores de perfil, curtidas e comentários no LinkedIn para perfis e posts públicos. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "A FollowMe vende seguidores de perfil, curtidas e comentários no LinkedIn para perfis e posts públicos, com Pix ou cartão e sem senha. {rate} Engajamento no LinkedIn custa mais por mil que nas outras redes, então a tabela mostra o pedido mínimo de cada opção para uma compra pequena e certeira.",
    steps: [
      "Copie o link público do perfil, ou do post para curtidas e comentários.",
      "Escolha seguidores, curtidas ou comentários na tabela.",
      "Confira o pedido mínimo e a reposição.",
      "Pague com Pix ou cartão e confirme.",
      "Acompanhe a entrega no painel da FollowMe.",
    ],
    comparison: "Seguidores ficam no perfil e veem seus próximos posts. Curtidas e comentários ficam num post. Conexões são outra relação do LinkedIn e não são vendidas aqui.",
    faq: [
      { q: "Por que o LinkedIn é mais caro?", a: "Contas do LinkedIn são mais difíceis de criar e manter, então o custo por mil é bem maior que no Instagram ou no TikTok." },
      { q: "Qual o menor pedido?", a: "Cada opção mostra o mínimo na tabela. Algumas começam com poucas unidades, o que deixa o total baixo." },
      { q: "São seguidores ou conexões?", a: "Seguidores. Conexão exige aceite dos dois lados e não faz parte destes serviços." },
      { q: "Funciona para página de empresa?", a: "A opção de seguidores desta página é para perfil pessoal. Para curtidas e comentários, use o link do post público." },
      { q: "Preciso passar minha senha?", a: "Não. Só links públicos." },
      { q: "Tem reposição?", a: "Uma das opções de curtidas tem reposição de 30 dias. A tabela mostra qual." },
    ],
    sections: [
      { heading: "Por que prova social pesa no LinkedIn", paragraphs: [
        "No LinkedIn, recrutadores, clientes e parceiros costumam olhar o número de seguidores do perfil e as reações dos posts recentes antes de responder. Um post de autoridade com duas curtidas parece ignorado, mesmo quando o conteúdo é bom. Consultores, empreendedores e profissionais em busca de vaga usam pedidos pequenos e certeiros para que seus melhores posts e o perfil pareçam consolidados.",
      ] },
      { heading: "Seguidores, curtidas e comentários", paragraphs: [
        "Seguidores aumentam o número do perfil e veem seus próximos posts. Curtidas mostram aprovação num artigo ou atualização. Comentários colocam discussão visível embaixo do post. Como engajamento no LinkedIn é caro por mil, escolha a métrica que mais ajuda o seu objetivo em vez de pedir as três de uma vez.",
      ] },
      { heading: "Planeje um pedido pequeno e preciso", paragraphs: [
        "Use o pedido mínimo para testar primeiro num post. Um perfil com algumas centenas de seguidores não precisa de milhares de curtidas numa atualização; um aumento modesto e proporcional à sua rede parece natural. Concentre no post que traz sua oferta, um estudo de caso ou um anúncio de vaga.",
      ] },
      { heading: "Conteúdo que mantém o ritmo", paragraphs: [
        "Escreva posts com uma lição ou resultado específico, em parágrafos curtos, terminando com uma pergunta para sua rede. Responda cada comentário na primeira hora e comente com atenção posts de pessoas do seu setor. Conversa de verdade no LinkedIn traz visitas ao perfil, pedidos de conexão e contatos de negócio.",
      ] },
      { heading: "Políticas da comunidade do LinkedIn", paragraphs: [
        "As Políticas da Comunidade Profissional do LinkedIn proíbem contas falsas e engajamento inautêntico, e o LinkedIn pode remover interações ou restringir perfis. Use estes serviços só para apoiar conteúdo verdadeiro, nunca para inventar experiência ou resultado, e nunca passe sua senha. As políticas estão no link abaixo.",
      ] },
      { heading: "LinkedIn no Brasil", paragraphs: [
        "No Brasil, o LinkedIn é a rede de quem busca emprego, de recrutadores, de consultores e de empresas que vendem para outras empresas. Antes de uma entrevista ou reunião comercial, é comum alguém olhar o seu perfil e os seus posts recentes. Consultores, donos de agência, advogados, contadores e profissionais em transição de carreira usam pedidos pequenos para apoiar um post de lançamento, um estudo de caso ou uma vaga aberta. Pague com Pix. Mantenha o pedido modesto: no LinkedIn, um post com um número crível de reações e alguns comentários bons parece mais forte que um número exagerado. Publique cedo, num dia útil, marque colegas ou clientes que participaram de verdade e depois chame no privado quem interagiu. Acompanhe na semana seguinte as visitas ao perfil e os pedidos de conexão; eles mostram se o post chegou ao público certo e é dessas conversas que saem clientes e oportunidades de trabalho.",
      ] },
    ],
    sources: [src.linkedinPolicies],
  }),
];
