import { page, src } from "./shared";

const twitch = { categorySlug: "twitch" };

export const twitchPages = [
  page({
    ...twitch,
    metric: "followers",
    locale: "en",
    group: "twitch-followers",
    title: "Buy Twitch followers",
    description: "Buy Twitch followers with a one-year refill for any public channel. Live USD rate per 1,000, card checkout, channel name only, no password or stream key.",
    intro: "You can buy Twitch followers on FollowMe with only your public channel link: the tier includes a one-year refill and starts after card payment. {rate} FollowMe never asks for your password or stream key, and Twitch's own rules on artificial engagement are explained below.",
    steps: [
      "Copy your public channel link, for example twitch.tv/yourname.",
      "Check the minimum, maximum and refill window in the table.",
      "Choose a quantity that fits your current average viewers.",
      "Pay by card through Stripe and confirm the order.",
      "Track delivery in your FollowMe dashboard.",
    ],
    comparison: "Followers stay on the channel and get notified when you go live. Live viewers only count during a stream. Affiliate requirements are measured by Twitch on real activity.",
    faq: [
      { q: "Do I need to share my stream key or password?", a: "No. Only the public channel link is used. Never share your stream key or password with anyone." },
      { q: "What does the one-year refill cover?", a: "If part of the followers drop within a year, request a top-up from the order page at no extra cost." },
      { q: "Will this make me a Twitch Affiliate?", a: "Not by itself. Twitch checks several requirements, such as broadcast time and average viewers, and it measures real activity." },
      { q: "Does Twitch allow bought followers?", a: "Twitch's Community Guidelines prohibit artificially inflating channel metrics and can lead to enforcement. Read the guidelines linked below before ordering." },
      { q: "How many followers should I order?", a: "Keep the number proportional to your typical live audience so the channel looks consistent." },
      { q: "Can I order for someone else's channel?", a: "Only for channels you own or manage with permission." },
    ],
    sections: [
      { heading: "Why new streamers look at follower counts", paragraphs: [
        "Twitch has millions of channels, and a viewer browsing a category often decides in a few seconds whether to stay. The follower count on the channel page is part of that first impression. New streamers use a follower package so their channel page does not look abandoned while they build a schedule and a community.",
      ] },
      { heading: "Followers and notifications", paragraphs: [
        "Real followers receive a notification when you go live, which is why organic follows are so valuable. Bought followers raise the count but do not watch your streams, so treat them as a cosmetic starting point, not as an audience. The audience comes from a regular schedule, good titles and interaction in chat.",
      ] },
      { heading: "The one-year refill", paragraphs: [
        "The follower tier listed here includes a one-year refill window. If Twitch removes part of the followers during that time, you can request a top-up from your order page. Keep your channel public and the channel name unchanged during delivery so the order can be measured correctly.",
      ] },
      { heading: "What actually grows a Twitch channel", paragraphs: [
        "Stream on a fixed schedule, pick categories where you can appear on the first page, write clear titles and talk to every person in chat by name. Clip your best moments and post them on TikTok, YouTube Shorts and Instagram Reels with a link to the channel. Collaborations and raids with streamers of a similar size bring real viewers who can follow you.",
      ] },
      { heading: "Twitch's rules, in plain words", paragraphs: [
        "Twitch's Community Guidelines and Terms of Service prohibit artificially inflating follows, views and other channel metrics, and Twitch can remove followers or take action against a channel. Buying followers is therefore a risk that you take on your own account. Read the guidelines linked below, never share your password or stream key, and do not use the count to mislead sponsors.",
      ] },
      { heading: "Streamers in the US, UK, Canada, Australia and New Zealand", paragraphs: [
        "English-speaking Twitch categories are crowded, and small streamers in the United States, the United Kingdom, Canada, Australia and New Zealand compete with thousands of channels at the same hour. Time zone choice matters: an Australian streamer going live in the evening reaches North American early risers, while a UK streamer can catch the US afternoon. Whatever your schedule, a channel page with a credible follower count makes a better first impression on people arriving from raids or clips. Pay by card in US dollars, then post your weekly schedule on the profile and in a pinned Discord message so real viewers know exactly when to come back. Follow up each stream with a short clip on social media that links back to the channel. If you plan to apply for sponsorships, report organic follower growth separately so the brand sees an honest picture.",
      ] },
    ],
    sources: [src.twitchGuidelines, src.twitchTerms],
  }),
  page({
    ...twitch,
    metric: "followers",
    locale: "pt",
    group: "twitch-followers",
    title: "Comprar seguidores na Twitch",
    description: "Compre seguidores na Twitch com reposição de 365 dias para qualquer canal público. Preço ao vivo em reais, Pix ou cartão, sem senha nem chave de transmissão.",
    intro: "Comprar seguidores na Twitch na FollowMe pede só o link público do canal: a opção tem reposição de um ano e começa depois do Pix ou cartão. {rate} A FollowMe nunca pede senha nem chave de transmissão, e as regras da Twitch sobre engajamento artificial estão explicadas abaixo.",
    steps: [
      "Copie o link público do canal, por exemplo twitch.tv/seucanal.",
      "Confira mínimo, máximo e reposição na tabela.",
      "Escolha uma quantidade compatível com sua média de espectadores.",
      "Pague com Pix ou cartão e confirme o pedido.",
      "Acompanhe a entrega no painel da FollowMe.",
    ],
    comparison: "Seguidores ficam no canal e recebem aviso quando você entra ao vivo. Espectadores só contam durante a live. Os requisitos de Afiliado são medidos pela Twitch com atividade real.",
    faq: [
      { q: "Preciso passar senha ou chave de transmissão?", a: "Não. Só o link público do canal. Nunca passe sua chave de transmissão ou senha para ninguém." },
      { q: "O que cobre a reposição de 365 dias?", a: "Se parte dos seguidores cair dentro de um ano, você pede reposição na página do pedido, sem pagar de novo." },
      { q: "Isso me deixa Afiliado da Twitch?", a: "Não sozinho. A Twitch confere vários requisitos, como tempo de transmissão e média de espectadores, medidos com atividade real." },
      { q: "A Twitch permite seguidores comprados?", a: "As Diretrizes da Comunidade da Twitch proíbem inflar métricas do canal de forma artificial e podem levar a punições. Leia as diretrizes no link abaixo antes de pedir." },
      { q: "Quantos seguidores pedir?", a: "Mantenha o número proporcional à sua audiência média para o canal parecer coerente." },
      { q: "Posso pedir para o canal de outra pessoa?", a: "Só para canais que você tem ou administra com permissão." },
    ],
    sections: [
      { heading: "Por que streamer novo olha o número de seguidores", paragraphs: [
        "A Twitch tem milhões de canais, e quem navega por uma categoria decide em segundos se fica. O número de seguidores na página do canal faz parte dessa primeira impressão. Streamers começando usam um pacote de seguidores para o canal não parecer abandonado enquanto montam uma rotina de lives e uma comunidade.",
      ] },
      { heading: "Seguidor e notificação", paragraphs: [
        "Seguidor real recebe aviso quando você entra ao vivo, e por isso o seguidor orgânico vale tanto. Seguidor comprado aumenta o número, mas não assiste às lives, então trate como ponto de partida visual, não como público. O público vem de horário fixo, título bom e conversa no chat.",
      ] },
      { heading: "Reposição de 365 dias", paragraphs: [
        "A opção desta página tem um ano de reposição. Se a Twitch remover parte dos seguidores nesse prazo, você pede reposição na página do pedido. Mantenha o canal público e o nome do canal igual durante a entrega para o pedido ser medido corretamente.",
      ] },
      { heading: "O que faz um canal crescer de verdade", paragraphs: [
        "Faça live em horário fixo, escolha categorias em que você aparece na primeira página, escreva títulos claros e converse com cada pessoa do chat pelo nome. Recorte os melhores momentos e publique no TikTok, no YouTube Shorts e nos Reels com o link do canal. Parcerias e raids com streamers do mesmo tamanho trazem espectadores reais que podem seguir você.",
      ] },
      { heading: "As regras da Twitch, sem rodeio", paragraphs: [
        "As Diretrizes da Comunidade e os Termos de Serviço da Twitch proíbem inflar seguidores, visualizações e outras métricas do canal de forma artificial, e a Twitch pode remover seguidores ou punir o canal. Comprar seguidores é, portanto, um risco assumido por você. Leia as diretrizes no link abaixo, nunca passe senha ou chave de transmissão e não use o número para enganar patrocinadores.",
      ] },
      { heading: "Twitch brasileira", paragraphs: [
        "O Brasil tem uma das maiores comunidades da Twitch, com canais de futebol, Free Fire, GTA RP, conversa e música. Nas categorias em português, um canal pequeno disputa atenção com streamers enormes no mesmo horário, e a página do canal com um número de seguidores razoável ajuda na primeira impressão de quem chega por raid ou por recorte. Pague com Pix e, depois do pedido, publique sua agenda semanal no perfil e num canal fixo do seu Discord, para o público real saber quando voltar. Poste recortes curtos no TikTok e nos Reels com o link do canal e participe das comunidades brasileiras do seu jogo. Se você pretende buscar patrocínio, mostre separado o crescimento orgânico de seguidores para a marca ver um retrato honesto do canal.",
      ] },
    ],
    sources: [src.twitchGuidelines, src.twitchTerms],
  }),
  page({
    ...twitch,
    metric: "live",
    locale: "en",
    group: "twitch-live",
    title: "Buy Twitch viewers",
    description: "Twitch live viewer packages from 5 minutes to 4 hours, with live USD rates per 1,000. Read Twitch's viewbotting rules before you order. No password.",
    intro: "FollowMe lists Twitch live viewer packages that run from 5 minutes to 4 hours on a stream that is already live, paid by card. {rate} Before ordering, know that Twitch calls artificial viewers viewbotting, prohibits it and can suspend channels, so read the rules section below first.",
    steps: [
      "Read Twitch's rules on artificial engagement linked on this page.",
      "Go live and copy your public channel link.",
      "Pick a package whose duration covers your stream.",
      "Enter the number of concurrent viewers and pay by card.",
      "Stay live for the whole package duration.",
    ],
    comparison: "Live viewers raise the concurrent count during one stream. Followers stay on the channel. Twitch measures both and treats artificial inflation of either as a violation.",
    faq: [
      { q: "Is buying Twitch viewers allowed?", a: "No. Twitch's Community Guidelines prohibit viewbotting and artificially inflating channel metrics. Twitch can remove views and suspend channels. The risk is yours." },
      { q: "When do I place the order?", a: "After you go live. The viewers need an active stream." },
      { q: "What do the durations mean?", a: "Each package keeps viewers for a fixed time, from 5 minutes to 4 hours." },
      { q: "Will viewers chat?", a: "No. They only change the viewer count. Chat comes from real people." },
      { q: "Do viewers count toward Affiliate or Partner?", a: "Twitch measures real activity for those programs and removes artificial views it detects. Do not rely on bought viewers for eligibility." },
      { q: "Do I need to share my stream key?", a: "No. Never share your stream key or password." },
    ],
    sections: [
      { heading: "What these packages do", paragraphs: [
        "A live viewer package raises the concurrent viewer count on your stream for a fixed duration, between 5 minutes and 4 hours depending on the option. The viewers do not chat, follow or subscribe. The count is what browsing users see in the category list and on the stream, which is why some streamers use packages to avoid starting a broadcast at zero.",
      ] },
      { heading: "The rule you must know first", paragraphs: [
        "Twitch calls artificial viewers viewbotting and prohibits it explicitly. Its Community Guidelines and Terms of Service ban the artificial inflation of views, follows and other channel metrics, and Twitch actively removes such views and can issue suspensions. FollowMe lists these packages, but the decision and the risk belong to the channel owner. If your channel is your income, weigh that risk seriously.",
      ] },
      { heading: "Matching the package to the stream", paragraphs: [
        "If you still decide to order, choose a duration at least as long as your broadcast. A package that ends mid-stream makes the count drop suddenly, which is easy for viewers and for Twitch to notice. Keep the number modest and in line with your usual audience rather than jumping to a level the channel has never reached.",
      ] },
      { heading: "Safer ways to grow live audience", paragraphs: [
        "Raids and hosts from friendly streamers, a fixed schedule posted on your profile, clips shared on short-video platforms and collaboration streams all bring real viewers who can chat and follow. Joining Discord communities for your game and streaming in less crowded categories also helps a small channel appear higher in the list.",
      ] },
      { heading: "Protect your account", paragraphs: [
        "Never share your stream key, password or two-factor codes with any service. FollowMe only needs the public channel link. Keep two-factor authentication on and review connected apps in your Twitch settings. The guidelines and terms are linked below.",
      ] },
      { heading: "If you stream for income, read this twice", paragraphs: [
        "For streamers in the US, UK, Canada, Australia and New Zealand who earn from subscriptions, bits or sponsorships, the risk deserves extra weight. Twitch can remove artificial views, and sponsors increasingly check chat activity against viewer counts. A channel that shows hundreds of viewers and an empty chat raises questions that are hard to answer. If you still decide to order, keep packages small and short, never use them during sponsored segments and never report the inflated count to a brand. A more durable alternative is to spend the same budget on a better microphone, a clean overlay or a small promotion of your clips, which brings real people who can chat and subscribe. Real chat activity is what Twitch rewards, and it also gives sponsors numbers they can trust.",
      ] },
    ],
    sources: [src.twitchGuidelines, src.twitchTerms],
  }),
  page({
    ...twitch,
    metric: "live",
    locale: "pt",
    group: "twitch-live",
    title: "Comprar espectadores na Twitch",
    description: "Pacotes de espectadores para live na Twitch de 5 minutos a 4 horas, com preço ao vivo em reais. Leia as regras da Twitch antes de pedir. Sem senha.",
    intro: "A FollowMe lista pacotes de espectadores para live na Twitch, de 5 minutos a 4 horas, numa transmissão já no ar, pagos com Pix ou cartão. {rate} Antes de pedir, saiba que a Twitch chama isso de viewbot, proíbe a prática e pode suspender canais; leia as regras abaixo.",
    steps: [
      "Leia as regras da Twitch sobre engajamento artificial no link desta página.",
      "Entre ao vivo e copie o link público do canal.",
      "Escolha um pacote com duração que cubra a live.",
      "Informe quantos espectadores quer ao mesmo tempo e pague com Pix ou cartão.",
      "Fique ao vivo até o fim do pacote.",
    ],
    comparison: "Espectadores aumentam o número de quem assiste durante uma live. Seguidores ficam no canal. A Twitch mede os dois e trata o aumento artificial de qualquer um como violação.",
    faq: [
      { q: "Comprar espectadores é permitido na Twitch?", a: "Não. As Diretrizes da Comunidade da Twitch proíbem viewbot e o aumento artificial de métricas. A Twitch pode remover visualizações e suspender canais. O risco é seu." },
      { q: "Quando fazer o pedido?", a: "Depois de entrar ao vivo. Os espectadores precisam de uma live ativa." },
      { q: "O que significam as durações?", a: "Cada pacote mantém os espectadores por um tempo fixo, de 5 minutos a 4 horas." },
      { q: "Os espectadores falam no chat?", a: "Não. Eles só mudam o número de espectadores. O chat vem de pessoas reais." },
      { q: "Contam para Afiliado ou Parceiro?", a: "A Twitch mede atividade real para esses programas e remove visualizações artificiais que detecta. Não conte com espectadores comprados para isso." },
      { q: "Preciso passar a chave de transmissão?", a: "Não. Nunca passe chave de transmissão ou senha para ninguém." },
    ],
    sections: [
      { heading: "O que estes pacotes fazem", paragraphs: [
        "Um pacote de espectadores aumenta o número de pessoas assistindo à sua live por um tempo fixo, entre 5 minutos e 4 horas, conforme a opção. Os espectadores não falam no chat, não seguem e não se inscrevem. O número é o que aparece na lista da categoria e na própria live, e por isso alguns streamers usam pacotes para não começar a transmissão no zero.",
      ] },
      { heading: "A regra que você precisa saber antes", paragraphs: [
        "A Twitch chama espectador artificial de viewbot e proíbe isso de forma explícita. As Diretrizes da Comunidade e os Termos de Serviço vetam o aumento artificial de visualizações, seguidores e outras métricas, e a Twitch remove essas visualizações e pode suspender o canal. A FollowMe lista os pacotes, mas a decisão e o risco são do dono do canal. Se o canal é a sua fonte de renda, pese esse risco com seriedade.",
      ] },
      { heading: "Pacote do tamanho da live", paragraphs: [
        "Se mesmo assim decidir pedir, escolha uma duração igual ou maior que a live. Pacote que acaba no meio faz o número despencar de repente, o que fica fácil de notar. Mantenha a quantidade modesta e parecida com sua audiência normal, sem pular para um nível que o canal nunca teve.",
      ] },
      { heading: "Caminhos mais seguros para encher a live", paragraphs: [
        "Raids de streamers amigos, agenda fixa publicada no perfil, recortes postados em plataformas de vídeo curto e lives em parceria trazem espectadores reais que conversam e seguem. Participar de comunidades no Discord do seu jogo e fazer live em categorias menos concorridas também ajuda um canal pequeno a aparecer mais alto na lista.",
      ] },
      { heading: "Proteja sua conta", paragraphs: [
        "Nunca passe chave de transmissão, senha ou código de verificação para nenhum serviço. A FollowMe precisa só do link público do canal. Mantenha a verificação em duas etapas ativa e revise os aplicativos conectados nas configurações da Twitch. As diretrizes e os termos estão no link abaixo.",
      ] },
      { heading: "Se a live é sua renda, pense duas vezes", paragraphs: [
        "Para streamers brasileiros que vivem de inscrições, bits, doações por Pix na live ou patrocínio, o risco pesa mais. A Twitch pode remover visualizações artificiais, e as marcas cada vez mais comparam a atividade do chat com o número de espectadores. Canal com centenas de espectadores e chat parado levanta perguntas difíceis de responder. Se mesmo assim decidir pedir, mantenha pacotes pequenos e curtos, nunca use durante ação patrocinada e nunca informe o número inflado a uma marca. Uma alternativa mais duradoura é investir o mesmo valor num microfone melhor, num overlay limpo ou na divulgação dos seus recortes, o que traz gente real que conversa e se inscreve.",
      ] },
    ],
    sources: [src.twitchGuidelines, src.twitchTerms],
  }),
];
