import { page, src } from "./shared";

const live = { platform: "tiktok" as const, metric: "live" };
const shares = { platform: "tiktok" as const, metric: "shares" };
const saves = { platform: "tiktok" as const, metric: "saves" };

export const tiktokExtraPages = [
  page({
    ...live,
    locale: "en",
    group: "tiktok-live",
    title: "Buy TikTok live viewers",
    description: "Buy TikTok LIVE viewers that join within minutes for 60, 90 minutes, 2 or 6 hours, plus LIVE likes. Live USD rates per 1,000, no password.",
    intro: "You can buy TikTok LIVE viewers on FollowMe by pasting the link of a stream that is already live: viewers join within about five minutes and stay for the duration you pick, from 30 minutes to 6 hours. {rate} LIVE likes are sold separately, and no password is needed.",
    steps: [
      "Start the LIVE on TikTok and copy the link of the stream or your profile while it is broadcasting.",
      "Pick the package whose duration matches how long you plan to stay live.",
      "Enter the number of viewers you want on screen at the same time.",
      "Pay by card and place the order while the stream is running.",
      "Keep the LIVE open for the whole duration so the viewers have somewhere to stay.",
    ],
    comparison: "Viewers change the number on the LIVE screen while the stream runs. LIVE likes add taps on the stream. Followers stay on the profile after the LIVE ends, so treat them as a separate goal.",
    faq: [
      { q: "Do I have to be live when I order?", a: "Yes. The service needs an active stream to deliver viewers. Start the LIVE first, then place the order with the stream or profile link." },
      { q: "What does the duration mean?", a: "It is how long the viewers stay in the stream. A 60-minute package keeps them for about an hour, so choose a duration at least as long as your broadcast." },
      { q: "How fast do viewers arrive?", a: "The packages listed here start within about five minutes of payment. The exact start time of each option is shown in the table." },
      { q: "Can I buy LIVE likes too?", a: "Yes. LIVE likes are a separate option in the same table, priced per 1,000 taps, and they work on any active stream." },
      { q: "Will viewers comment or send gifts?", a: "No. Viewers raise the on-screen count. Comments, gifts and real conversations come from your actual audience." },
      { q: "What happens if I end the LIVE early?", a: "Viewers leave with the stream. Delivery cannot be moved to another broadcast, so only order when you are ready to stay live." },
    ],
    sections: [
      { heading: "Why the viewer count matters on a LIVE", paragraphs: [
        "When someone swipes into a TikTok LIVE, the first thing they see is how many people are already watching. A stream with a handful of viewers often gets skipped, while the same stream with a busy counter looks worth a few seconds. Creators use LIVE viewers to get past that empty-room moment at the start of a broadcast, when real followers are still arriving from notifications.",
      ] },
      { heading: "Matching the package to your stream", paragraphs: [
        "Each package has a fixed duration. If you plan a one-hour Q&A, choose the 60-minute option and order right after you go live. For a long sales stream or gaming session, the two-hour or six-hour options keep the count steady for longer. Ordering a shorter package than your stream means the counter drops halfway through, which looks worse than a smaller but stable number.",
      ] },
      { heading: "Turning extra viewers into real engagement", paragraphs: [
        "A full counter buys you attention, but the stream still has to hold it. Say hello to new arrivals by name, pin a comment that explains what the LIVE is about, and ask simple questions people can answer in one word. If you sell products, show the price and the link early and repeat them every few minutes, because people join at different times.",
      ] },
      { heading: "LIVE likes and other signals", paragraphs: [
        "LIVE likes are the taps that make hearts float up the screen. They are cheap per thousand and work well for celebrations, giveaways and countdowns. Viewers and likes measure different things, so decide which one supports your goal. For a launch, viewers show that the room is full. For a giveaway, likes make the moment feel lively.",
      ] },
      { heading: "LIVE eligibility and TikTok's rules", paragraphs: [
        "TikTok sets its own requirements for going LIVE, including a minimum age and, in many regions, a follower threshold. Check the official eligibility page linked below, because buying viewers does not unlock the LIVE button. TikTok's Community Guidelines also prohibit fake engagement and can limit streams it considers inauthentic, so use viewers as a short push for real content, never to mislead buyers about a product.",
      ] },
    ],
    sources: [src.tiktokLive, src.tiktokIntegrity],
  }),
  page({
    ...live,
    locale: "pt",
    group: "tiktok-live",
    title: "Comprar espectadores para live no TikTok",
    description: "Compre espectadores para live no TikTok por 60 ou 90 min, 2 h ou 6 h, mais curtidas na live. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Para comprar espectadores para live no TikTok na FollowMe, comece a live e cole o link: as pessoas entram em até cinco minutos e ficam pelo tempo do pacote, de 30 minutos a 6 horas. {rate} Curtidas na live são vendidas à parte, com Pix ou cartão e sem senha.",
    steps: [
      "Abra a live no TikTok e copie o link da transmissão ou do perfil enquanto ela está no ar.",
      "Escolha o pacote com a duração igual ou maior que o tempo da sua live.",
      "Informe quantos espectadores quer ao mesmo tempo na tela.",
      "Pague com Pix ou cartão com a live ainda rodando.",
      "Mantenha a live aberta até o fim do pacote para os espectadores continuarem lá.",
    ],
    comparison: "Espectadores mudam o número da tela durante a live. Curtidas na live são os coraçõezinhos. Seguidores ficam no perfil depois que a live acaba, então são outro objetivo.",
    faq: [
      { q: "Preciso estar ao vivo na hora do pedido?", a: "Sim. O serviço só entrega em live ativa. Comece a transmissão e depois faça o pedido com o link da live ou do perfil." },
      { q: "O que significa a duração do pacote?", a: "É o tempo que os espectadores ficam na live. O de 60 minutos segura o número por cerca de uma hora; escolha uma duração igual ou maior que a da transmissão." },
      { q: "Em quanto tempo eles entram?", a: "Os pacotes desta página começam em até cinco minutos após o pagamento. O tempo médio de cada opção está na tabela." },
      { q: "Dá para comprar curtidas na live?", a: "Dá. As curtidas na live são outra opção da mesma tabela, com preço por mil, e funcionam em qualquer live ativa." },
      { q: "Os espectadores comentam ou mandam presentes?", a: "Não. Eles aumentam o número de quem está assistindo. Comentários e presentes vêm do seu público de verdade." },
      { q: "E se eu encerrar a live antes?", a: "Os espectadores saem junto. A entrega não passa para outra live, então só faça o pedido quando estiver pronto para ficar no ar." },
    ],
    sections: [
      { heading: "Por que o número de espectadores pesa", paragraphs: [
        "Quem cai numa live do TikTok olha primeiro quantas pessoas já estão assistindo. Live com três pessoas costuma ser pulada; a mesma live com o contador cheio parece valer alguns segundos. Criadores e lojas usam espectadores para vencer aquele começo vazio da transmissão, quando os seguidores ainda estão chegando pela notificação.",
      ] },
      { heading: "Escolha o pacote pelo tempo da live", paragraphs: [
        "Cada pacote tem duração fixa. Para uma live de perguntas de uma hora, pegue o de 60 minutos e peça logo depois de entrar ao vivo. Em live de vendas ou de jogo mais longa, as opções de 2 ou 6 horas mantêm o número estável. Pedir um pacote mais curto que a live faz o contador cair no meio, o que parece pior do que um número menor e constante.",
      ] },
      { heading: "Como transformar visita em conversa", paragraphs: [
        "O contador cheio chama atenção, mas quem segura o público é você. Cumprimente quem chega pelo nome, fixe um comentário dizendo do que é a live e faça perguntas que se respondem com uma palavra. Se estiver vendendo, mostre o preço e o link logo no início e repita a cada poucos minutos, porque as pessoas entram em horários diferentes.",
      ] },
      { heading: "Curtidas na live e sorteios", paragraphs: [
        "Curtida na live é o toque que faz os corações subirem na tela. Custa pouco por mil e combina com comemoração, sorteio e contagem regressiva. Espectadores e curtidas medem coisas diferentes: num lançamento, espectadores mostram sala cheia; num sorteio, as curtidas deixam o momento animado. Escolha pelo objetivo da live.",
      ] },
      { heading: "Regras do TikTok para live", paragraphs: [
        "O TikTok define quem pode fazer live, com idade mínima e, em muitos países, número mínimo de seguidores. Confira a página oficial no link abaixo, porque comprar espectadores não libera o botão de live. As Diretrizes da Comunidade também proíbem engajamento falso e podem limitar transmissões consideradas inautênticas, então use os espectadores como impulso para conteúdo real, nunca para enganar quem compra.",
      ] },
      { heading: "Live de vendas no Brasil", paragraphs: [
        "Lojas de roupa, semijoias, cosméticos e eletrônicos fazem live de vendas no TikTok em todo o Brasil, de São Paulo e Goiânia ao Recife e Fortaleza. Para esse formato, programe a live para o horário em que seu público está livre, geralmente à noite, deixe o link de pagamento pronto e combine o pacote de espectadores com a duração da transmissão. Quem entra e vê movimento pergunta preço, e cada pergunta respondida ao vivo puxa a próxima venda.",
      ] },
    ],
    sources: [src.tiktokLive, src.tiktokIntegrity],
  }),
  page({
    ...shares,
    locale: "en",
    group: "tiktok-shares",
    title: "Buy TikTok shares",
    description: "Buy TikTok shares for any public video from USD per 1,000, with an optional refill. Paste the video link, pay by card, no password needed.",
    intro: "Buying TikTok shares on FollowMe takes a public video link and a quantity: shares start right after card payment, with an optional refill tier. {rate} Shares signal that a video is worth passing on, so they suit content people would naturally send to a friend.",
    steps: [
      "Open the video on TikTok and copy its share link.",
      "Choose standard shares or the tier with a refill window.",
      "Enter a quantity that fits the video's current views.",
      "Pay by card through Stripe and confirm the order.",
      "Compare the share count in the video's analytics after delivery.",
    ],
    comparison: "Likes show approval, saves show someone wants to return, and shares show someone passed the video on. Each is ordered and measured separately.",
    faq: [
      { q: "Where do shares show up?", a: "The share count appears under the arrow icon on the video and in the video's analytics in TikTok Studio." },
      { q: "What is the difference between the two tiers?", a: "One is the lowest price per 1,000. The other includes a refill window, so if part of the count drops in the first month you can request a top-up." },
      { q: "Does it work on old videos?", a: "Yes, as long as the video is public. Shares on a recent video usually fit better with its other numbers." },
      { q: "How many shares should I order?", a: "Look at your video's views and likes. A share count that is a small fraction of the likes looks natural on most content." },
      { q: "Do I need to give my login?", a: "No. The order only needs the public video link." },
      { q: "Can I split one order across videos?", a: "No. Each order targets one video. Place separate orders for each link." },
    ],
    sections: [
      { heading: "Why shares carry weight on TikTok", paragraphs: [
        "A like takes one tap, but a share means someone decided the video was worth sending to another person or posting elsewhere. That is why creators and brands watch the share count closely: it shows a video has reach potential beyond the people who already follow the account. Tutorials, funny moments, product demos and useful tips are the kinds of videos that collect shares naturally.",
      ] },
      { heading: "Choosing videos to boost", paragraphs: [
        "Focus on videos that already perform well or that carry your main message, such as a product launch, a how-to or a video with a clear call to action. Boosting a weak video rarely helps, while a good video with a higher share count looks like something people are passing around. Keep the numbers proportional to views and likes so the video's stats tell a consistent story.",
      ] },
      { heading: "Standard shares or refill", paragraphs: [
        "The standard tier has the lowest price per 1,000 and suits short campaigns. The refill tier costs a little more but lets you request a top-up if TikTok removes part of the shares during the first month. If the video will stay pinned on your profile or appear in ads, the refill tier protects the number longer.",
      ] },
      { heading: "Encourage real sharing too", paragraphs: [
        "End the video with a reason to share, such as tagging a friend who needs the tip or sending it to the group chat. Reply to comments with video replies, which often get shared again, and post a follow-up when a video takes off. Bought shares open the door; content that people want to forward keeps it open.",
      ] },
      { heading: "Stay within TikTok's rules", paragraphs: [
        "TikTok's Community Guidelines prohibit fake engagement and the platform can remove interactions it considers inauthentic. Use shares to support genuine content, keep the video public during delivery and never use engagement numbers to mislead people about a product or service. The guidelines are linked below.",
      ] },
      { heading: "Shares for US, UK, Canadian and Australian audiences", paragraphs: [
        "Creators and small brands in the United States, the United Kingdom, Canada, Australia and New Zealand often run the same video across several time zones. A share count that is already visible when the video reaches each market makes the post feel like something people pass around, which matters for recipe creators, comedy accounts, travel pages and local businesses that rely on word of mouth. Pay in US dollars by card, schedule the order for the hours your main market wakes up, and keep comparing the share count with comments and saves in TikTok analytics. If shares grow but nobody comments, add a clear question or a tag-a-friend prompt to the caption so real viewers have a reason to send the video on. Track each market separately so you know which version travels best.",
      ] },
    ],
    sources: [src.tiktokIntegrity],
  }),
  page({
    ...shares,
    locale: "pt",
    group: "tiktok-shares",
    title: "Comprar compartilhamentos no TikTok",
    description: "Compre compartilhamentos no TikTok para qualquer vídeo público, com opção de reposição de 30 dias. Preço ao vivo em reais, Pix ou cartão, sem senha.",
    intro: "Comprar compartilhamentos no TikTok na FollowMe pede só o link público do vídeo e a quantidade: a entrega começa logo após o Pix ou cartão, com opção de reposição. {rate} Compartilhamento mostra que o vídeo vale ser repassado, então combina com conteúdo que as pessoas mandariam a um amigo.",
    steps: [
      "Abra o vídeo no TikTok e copie o link de compartilhar.",
      "Escolha o compartilhamento simples ou o com reposição de 30 dias.",
      "Defina uma quantidade compatível com as visualizações do vídeo.",
      "Pague com Pix ou cartão e confirme o pedido.",
      "Confira o número de compartilhamentos nas estatísticas do vídeo.",
    ],
    comparison: "Curtida mostra aprovação, salvamento mostra vontade de voltar e compartilhamento mostra que alguém repassou o vídeo. Cada um é pedido e medido separado.",
    faq: [
      { q: "Onde aparecem os compartilhamentos?", a: "No ícone de seta embaixo do vídeo e nas estatísticas do vídeo no TikTok Studio." },
      { q: "Qual a diferença entre as duas opções?", a: "Uma tem o menor preço por mil. A outra tem reposição de 30 dias: se parte do número cair no primeiro mês, você pede a reposição." },
      { q: "Funciona em vídeo antigo?", a: "Funciona, desde que o vídeo esteja público. Em vídeo recente o número costuma combinar melhor com as outras métricas." },
      { q: "Quantos compartilhamentos pedir?", a: "Olhe as visualizações e as curtidas do vídeo. Um número de compartilhamentos menor que o de curtidas parece natural na maioria dos conteúdos." },
      { q: "Preciso passar minha senha?", a: "Não. O pedido usa só o link público do vídeo." },
      { q: "Posso dividir um pedido entre vídeos?", a: "Não. Cada pedido vale para um vídeo. Faça um pedido por link." },
    ],
    sections: [
      { heading: "Por que compartilhamento pesa no TikTok", paragraphs: [
        "Curtir é um toque; compartilhar é decidir que o vídeo merece ir para outra pessoa ou para outro lugar. Por isso criadores e marcas acompanham esse número de perto: ele indica que o vídeo pode alcançar gente além de quem já segue a conta. Tutoriais, momentos engraçados, demonstração de produto e dicas úteis são os vídeos que mais recebem compartilhamentos naturalmente.",
      ] },
      { heading: "Em quais vídeos colocar", paragraphs: [
        "Priorize vídeos que já vão bem ou que carregam sua mensagem principal: lançamento de produto, passo a passo, vídeo com chamada para comprar. Reforçar vídeo fraco ajuda pouco, enquanto um vídeo bom com mais compartilhamentos parece algo que está circulando. Mantenha o número proporcional às visualizações e curtidas para as estatísticas contarem uma história coerente.",
      ] },
      { heading: "Simples ou com reposição", paragraphs: [
        "A opção simples tem o menor preço por mil e serve para campanhas curtas. A com reposição custa um pouco mais, mas permite pedir reposição se o TikTok remover parte dos compartilhamentos no primeiro mês. Se o vídeo vai ficar fixado no perfil ou virar anúncio, a reposição protege o número por mais tempo.",
      ] },
      { heading: "Estimule o compartilhamento de verdade", paragraphs: [
        "Termine o vídeo com um motivo para compartilhar, como marcar o amigo que precisa da dica ou mandar no grupo da família. Responda comentários com vídeo, que costuma ser repassado de novo, e publique uma continuação quando um vídeo pegar. O pedido abre a porta; conteúdo que dá vontade de repassar mantém ela aberta.",
      ] },
      { heading: "Regras do TikTok", paragraphs: [
        "As Diretrizes da Comunidade do TikTok proíbem engajamento falso e a plataforma pode remover interações que considera inautênticas. Use os compartilhamentos para apoiar conteúdo verdadeiro, deixe o vídeo público durante a entrega e nunca use números para enganar sobre um produto ou serviço. As diretrizes estão no link abaixo.",
      ] },
      { heading: "Compartilhamento é o boca a boca do TikTok", paragraphs: [
        "No Brasil, muito vídeo bom viraliza porque alguém mandou no grupo da família, no WhatsApp do trabalho ou no direct de um amigo. Compartilhamento é exatamente esse boca a boca, e por isso pesa tanto. Receitas, dicas de economia, humor regional, vídeos de pet e conteúdo de concurso público costumam ser repassados com facilidade. Se o seu vídeo é desse tipo, um número inicial de compartilhamentos reforça a impressão de que vale enviar. Escreva na legenda um convite direto, como manda para quem precisa ver isso, e responda quem marcar amigos nos comentários. Pague com Pix, que cai na hora, e acompanhe nas estatísticas do TikTok se os compartilhamentos reais crescem depois do pedido. Compare também com as curtidas, porque um vídeo muito compartilhado e pouco curtido parece desequilibrado.",
      ] },
    ],
    sources: [src.tiktokIntegrity],
  }),
  page({
    ...saves,
    locale: "en",
    group: "tiktok-saves",
    title: "Buy TikTok saves",
    description: "Buy TikTok saves (favorites) for any public video, with an optional refill. Live USD rates per 1,000, card checkout, no password required.",
    intro: "To buy TikTok saves on FollowMe, paste the public link of a video, choose standard saves or the tier with a refill window and pay by card: delivery starts right after payment. {rate} Saves, the favorites people bookmark to watch again, suit useful videos such as recipes, tutorials, lists and product reviews.",
    steps: [
      "Copy the link of a public TikTok video.",
      "Choose standard saves or the refill tier.",
      "Enter a quantity in line with the video's likes.",
      "Pay by card and confirm the order.",
      "Check the save count on the video and in its analytics.",
    ],
    comparison: "A save means someone bookmarked the video to come back to it. Likes and shares measure different actions and are ordered separately.",
    faq: [
      { q: "What is a save on TikTok?", a: "It is when someone taps the bookmark icon to add the video to their favorites. The count shows under the bookmark on the video." },
      { q: "Which videos benefit most?", a: "Useful content people want to revisit: recipes, workouts, tutorials, shopping lists, travel tips and product comparisons." },
      { q: "Is there a refill option?", a: "Yes. One tier includes a refill window, so you can request a top-up if part of the saves drop in the first month." },
      { q: "Do saves work on private accounts?", a: "No. The video must be public during delivery." },
      { q: "Do I need to share my password?", a: "No. Only the public video link is used." },
      { q: "Can I combine saves with likes?", a: "Yes. Place one order for each metric on the same video link." },
    ],
    sections: [
      { heading: "What saves tell viewers and TikTok", paragraphs: [
        "Saving a video is a quiet but strong action: the viewer is telling TikTok they want to come back to it. A high save count also appears publicly under the bookmark icon, so new viewers see that others found the video useful. That combination makes saves popular with educational creators, coaches, cooks and shops that publish how-to content.",
      ] },
      { heading: "Content that people bookmark", paragraphs: [
        "Step-by-step tutorials, recipes with measurements, workout routines, packing lists, product comparisons and quick tips are the videos people save on their own. Boosting saves on that kind of content fits naturally. A dance trend or a meme collects likes and shares more than saves, so choose the metric that matches the video.",
      ] },
      { heading: "Refill or standard", paragraphs: [
        "Standard saves have the lowest price per 1,000 and suit a short push. The refill tier includes thirty days of protection: if TikTok removes part of the saves during that period, you can request a top-up from your order page. Choose refill for videos you plan to keep pinned or reuse in ads.",
      ] },
      { heading: "Write videos that earn saves", paragraphs: [
        "Say in the first second what the viewer will learn, number the steps on screen and end with a reminder to save the video for later. Put key details, such as quantities or prices, in on-screen text so the video is worth rewatching. These habits raise organic saves and keep bought saves in line with the content.",
      ] },
      { heading: "Use saves responsibly", paragraphs: [
        "TikTok's Community Guidelines prohibit fake engagement and the platform can discount interactions it considers inauthentic. Use saves to give useful content an early push, keep the video public during delivery and never share your password. The guidelines are linked below.",
      ] },
      { heading: "Saves for tutorials, recipes and reviews", paragraphs: [
        "Saves fit content people want to come back to: a recipe, a workout, a budget template, a skincare routine or a product review. In the US, UK, Canada, Australia and New Zealand, creators in these niches use the save count as social proof that a video is genuinely useful. A tutorial with a visible save count tells new viewers it is worth keeping. To get the most from an order, make the video easy to reuse: list the steps on screen, put the key numbers or ingredients in the caption, and end with a reminder to save it for later. Pay by card in US dollars and place the order soon after posting, while the video still reaches your followers. Then watch real saves in TikTok analytics; if they keep growing, the content is doing its job and you can make a follow-up video on the same topic.",
      ] },
    ],
    sources: [src.tiktokIntegrity],
  }),
  page({
    ...saves,
    locale: "pt",
    group: "tiktok-saves",
    title: "Comprar salvamentos no TikTok",
    description: "Compre salvamentos (favoritos) no TikTok para qualquer vídeo público, com opção de reposição de 30 dias. Preço ao vivo em reais, Pix ou cartão.",
    intro: "Para comprar salvamentos no TikTok na FollowMe, cole o link público do vídeo, escolha a opção simples ou com reposição e pague com Pix ou cartão. {rate} Salvamento é quando alguém guarda o vídeo nos favoritos para rever, e combina com receita, tutorial, lista e análise de produto.",
    steps: [
      "Copie o link de um vídeo público do TikTok.",
      "Escolha salvamentos simples ou com reposição de 30 dias.",
      "Defina uma quantidade compatível com as curtidas do vídeo.",
      "Pague com Pix ou cartão e confirme.",
      "Confira o número no ícone de favoritos e nas estatísticas do vídeo.",
    ],
    comparison: "Salvamento mostra que a pessoa quer voltar ao vídeo. Curtidas e compartilhamentos medem outras ações e são pedidos separado.",
    faq: [
      { q: "O que é salvamento no TikTok?", a: "É quando alguém toca no marcador e guarda o vídeo nos favoritos. O número aparece embaixo do ícone no próprio vídeo." },
      { q: "Em quais vídeos faz mais sentido?", a: "Em conteúdo útil que as pessoas querem rever: receita, treino, tutorial, lista de compras, dica de viagem e comparação de produtos." },
      { q: "Tem reposição?", a: "Tem uma opção com reposição de 30 dias. Se parte dos salvamentos cair no primeiro mês, você pede a reposição." },
      { q: "Funciona em conta privada?", a: "Não. O vídeo precisa estar público durante a entrega." },
      { q: "Preciso passar minha senha?", a: "Não. O pedido usa só o link público do vídeo." },
      { q: "Posso juntar com curtidas?", a: "Pode. Faça um pedido para cada métrica no mesmo link." },
    ],
    sections: [
      { heading: "O que o salvamento mostra", paragraphs: [
        "Salvar um vídeo é uma ação discreta, mas forte: a pessoa está dizendo ao TikTok que quer voltar a ele. O total também aparece para todo mundo embaixo do ícone de favoritos, então quem chega vê que outras pessoas acharam o vídeo útil. Por isso criadores de conteúdo educativo, professores, cozinheiros e lojas com vídeo de como usar acompanham esse número.",
      ] },
      { heading: "Conteúdos que o público guarda", paragraphs: [
        "Passo a passo, receita com medidas, treino, lista de mala, comparação de produtos e dicas rápidas são vídeos que as pessoas salvam sozinhas. Reforçar salvamentos nesse tipo de conteúdo combina com o vídeo. Dancinha ou meme recebe mais curtidas e compartilhamentos do que salvamentos, então escolha a métrica que combina com cada vídeo.",
      ] },
      { heading: "Com reposição ou simples", paragraphs: [
        "O salvamento simples tem o menor preço por mil e serve para um impulso curto. A opção com reposição dá trinta dias de proteção: se o TikTok remover parte dos salvamentos nesse período, você pede a reposição na página do pedido. Escolha a reposição para vídeos que vão ficar fixados ou virar anúncio.",
      ] },
      { heading: "Como gravar vídeos que as pessoas salvam", paragraphs: [
        "Diga no primeiro segundo o que a pessoa vai aprender, numere os passos na tela e termine lembrando de salvar o vídeo para depois. Coloque informações importantes, como quantidades ou preços, em texto na tela para o vídeo valer a pena rever. Esses hábitos aumentam os salvamentos naturais e deixam o pedido coerente com o conteúdo.",
      ] },
      { heading: "Uso responsável", paragraphs: [
        "As Diretrizes da Comunidade do TikTok proíbem engajamento falso e a plataforma pode desconsiderar interações inautênticas. Use os salvamentos como impulso para conteúdo útil de verdade, mantenha o vídeo público durante a entrega e nunca passe sua senha. As diretrizes estão no link abaixo.",
      ] },
      { heading: "Salvamento combina com conteúdo útil", paragraphs: [
        "Salvamento é a métrica do conteúdo que a pessoa quer rever: receita, treino, planilha de gastos, passo a passo de maquiagem, dica de concurso ou análise de produto. No Brasil, perfis de culinária, finanças pessoais, estudos e beleza usam o número de salvamentos como prova de que o vídeo é útil de verdade. Um tutorial com muitos salvamentos convida quem chega a guardar também. Para aproveitar o pedido, deixe o vídeo fácil de reaproveitar: escreva os passos na tela, coloque ingredientes ou números na legenda e termine pedindo para salvar e ver depois. Pague com Pix e faça o pedido logo após postar, enquanto o vídeo ainda aparece para os seus seguidores. Depois acompanhe os salvamentos reais nas estatísticas; se continuarem subindo, vale gravar uma continuação sobre o mesmo assunto.",
      ] },
    ],
    sources: [src.tiktokIntegrity],
  }),
];
