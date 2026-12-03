import type { GroupCopy } from "../overrides";

const metaPolicy = {
  name: "Instagram Help · Community Guidelines",
  url: "https://help.instagram.com/477434105621119",
};
const stripeSecurity = {
  name: "Stripe · Security at Stripe",
  url: "https://docs.stripe.com/security",
};
const bcbPix = {
  name: "Banco Central do Brasil · Pix",
  url: "https://www.bcb.gov.br/estabilidadefinanceira/pix",
};

export const noPassword: GroupCopy = {
  group: "no-password",
  en: {
    intro:
      "Yes, you can buy Instagram followers on FollowMe without a password: every order uses only your public @username or profile link. {rate} Nobody asks for your login, verification code or an app connection, and delivery starts automatically after payment.",
    steps: [
      "Open your profile while logged out to confirm it is public.",
      "Copy the exact @username or profile link.",
      "Choose a follower package and check its refill window.",
      "Pay by card and confirm without entering any Instagram credentials.",
      "Keep two-factor authentication on and track delivery in your dashboard.",
    ],
    faq: [
      { q: "Why does FollowMe never need my password?", a: "Followers are delivered to a public profile, so the service only needs to know which profile. Access to your account is never part of the process." },
      { q: "What should I do if a site asks for my password?", a: "Leave it. A follower service has no reason to log in as you, and sharing credentials can lead to a hijacked or restricted account." },
      { q: "Do I need to connect an app or grant permissions?", a: "No. There is no app to install, no Instagram login screen and no permissions to approve. You only paste a public link." },
      { q: "Can I keep two-factor authentication on?", a: "Yes, and you should. Two-factor authentication protects your account and does not affect the order in any way." },
      { q: "Does the profile have to be public?", a: "Yes, during delivery. You can switch back to private once the order is complete, but new deliveries and refills need a public profile." },
      { q: "Does password-free mean risk-free?", a: "It removes the risk of sharing access, but Instagram still applies its own rules to engagement. Read the guidelines linked below." },
    ],
    sections: [
      { heading: "Why password-free is the only safe way", paragraphs: [
        "Your Instagram login is the key to your messages, your audience and often your business. Any service that asks for it can change your email, post on your behalf or lock you out. Follower delivery does not require access to your account at all, because followers are added to a public profile from the outside. That is why FollowMe asks only for the @username and never for a password, a login code or an app connection.",
      ] },
      { heading: "Red flags to watch for", paragraphs: [
        "Be careful with any site that asks you to log in through its own page, to send a code you received by text, or to install an app that requests access to your account. Those are common ways accounts get stolen. Real follower services work with public data only. If you ever shared a password by mistake, change it right away and review the active sessions in your Instagram security settings.",
      ] },
      { heading: "What the order actually needs", paragraphs: [
        "A follower order needs three things: the public profile, the package you choose and the quantity. The profile must stay public while delivery runs, and you should avoid placing two orders for the same profile at the same time, because the starting count is used to measure the delivery and the refill. Everything else stays private, including your email, phone number and login.",
      ] },
      { heading: "Protect your account while you grow", paragraphs: [
        "Turn on two-factor authentication, use a unique password and check the login activity screen from time to time. These steps keep your account safe whether or not you use a growth service. They do not affect delivery in any way, so there is no reason to switch them off. If Instagram ever asks you to confirm a login, do it only inside the official app.",
      ] },
      { heading: "Platform rules still apply", paragraphs: [
        "Ordering without a password protects your access, but it does not change how Instagram treats engagement. Its Community Guidelines discourage artificial activity, and the platform can remove followers it considers inauthentic. Use a follower package as a starting push for a real profile with real content, choose a tier with refill when stability matters and read the guidelines linked on this page.",
      ] },
      { heading: "Recovering an account after sharing a password", paragraphs: [
        "If you already gave your password to a growth site, act quickly. Change the password from the official app, turn on two-factor authentication, sign out of every unknown session and remove any connected apps you do not recognize. Then update the email and phone on the account so recovery messages reach you. After that, you can order followers safely again, because a public profile link is all FollowMe needs.",
      ] },
    ],
    sources: [metaPolicy],
  },
};

export const card: GroupCopy = {
  group: "card",
  en: {
    intro:
      "Buy followers with a credit card on FollowMe: add balance through Stripe checkout in US dollars and use it on any Instagram, TikTok or YouTube service. {rate} Your card details stay with Stripe, the balance appears right after payment and orders start automatically.",
    steps: [
      "Create a free account and open the add funds page.",
      "Enter the top-up amount in US dollars.",
      "Pay on the Stripe checkout with a credit or debit card.",
      "Choose the follower package and paste the public profile link.",
      "Confirm the order and follow its status in the dashboard.",
    ],
    faq: [
      { q: "Which cards are accepted?", a: "Major credit and debit cards supported by Stripe checkout. Your bank may also ask you to confirm the payment in its own app." },
      { q: "Does FollowMe store my card number?", a: "No. Card details are entered on Stripe's checkout and processed by Stripe. FollowMe only receives the payment confirmation." },
      { q: "Why add balance instead of paying per order?", a: "Balance lets you place several orders, mass orders or API orders without checking out each time, and it makes refunds of unused amounts simpler." },
      { q: "What happens if an order is canceled or partial?", a: "The amount for the undelivered part returns automatically to your FollowMe balance, ready for another order." },
      { q: "In which currency am I charged?", a: "English pages show prices and top-ups in US dollars. Your bank converts the charge if your card uses another currency." },
      { q: "Can I use the same balance for TikTok and YouTube?", a: "Yes. One balance covers every service in the catalog, across all supported platforms." },
    ],
    sections: [
      { heading: "How card payments work on FollowMe", paragraphs: [
        "FollowMe uses a balance system. You add funds with a card through Stripe, the balance appears in your account as soon as the payment is confirmed and you spend it on any service in the catalog. This avoids a new checkout for every order and lets you place mass orders or API orders instantly. The live table on this page shows the cost per thousand for each follower package before you top up.",
      ] },
      { heading: "Your card details stay with Stripe", paragraphs: [
        "Card numbers are typed into Stripe's own checkout, not into a FollowMe form. Stripe is a payment processor used by millions of businesses and is certified to handle card data. FollowMe receives only the confirmation that the payment succeeded. Your bank may ask you to approve the charge with a code or in its app, which is an extra layer of protection on your side.",
      ] },
      { heading: "Dollars, conversion and receipts", paragraphs: [
        "English pages show prices and top-ups in US dollars. If your card is issued in another currency, your bank converts the charge using its own rate and may add a foreign transaction fee, so check your card terms. Stripe sends a receipt for each top-up, which helps agencies and freelancers keep their accounting in order and separate client costs from their own.",
      ] },
      { heading: "Refunds and unused balance", paragraphs: [
        "When an order is canceled before delivery or finishes as partial, the value of the undelivered part returns automatically to your balance. You can use it on any other service right away. Plan top-ups around the orders you actually intend to place, and check the minimum quantity of each package so the balance you add matches what you want to buy.",
      ] },
      { heading: "Who pays by card", paragraphs: [
        "Card checkout suits creators in the United States, Canada, the United Kingdom, Australia and Latin America who want to start an order in minutes. It also suits agencies that pay many small orders across clients. Customers in Brazil can choose Pix on the Portuguese pages instead. Whatever the method, the catalog, the delivery and the refill rules are the same.",
      ] },
      { heading: "Card checkout for agencies and teams", paragraphs: [
        "Agencies often pay for many small orders across different clients. With card checkout, one person can add balance once and the whole team spends it through the dashboard, mass orders or the API. Each order keeps its own record with service, link, quantity and cost, which makes it easy to bill clients accurately and to show them exactly what was delivered.",
      ] },
    ],
    sources: [stripeSecurity],
  },
};

export const pix: GroupCopy = {
  group: "pix",
  pt: {
    intro:
      "Comprar seguidores com Pix na FollowMe é simples: você adiciona saldo em reais pelo Pix, a confirmação sai em instantes e o saldo serve para qualquer serviço de Instagram, TikTok ou YouTube. {rate} Sem cartão, sem senha e com o pedido começando sozinho.",
    steps: [
      "Crie sua conta grátis e abra a página de adicionar saldo.",
      "Digite o valor em reais e escolha Pix.",
      "Pague pelo QR Code ou pelo Pix copia e cola no app do banco.",
      "Escolha o pacote de seguidores e cole o @ do perfil público.",
      "Confirme e acompanhe o pedido no painel.",
    ],
    faq: [
      { q: "Quanto tempo demora para o saldo cair?", a: "O Pix é instantâneo. Assim que o banco confirma, o saldo aparece na conta e você já pode fazer o pedido." },
      { q: "Pagar o Pix já cria o pedido?", a: "Não. O Pix adiciona saldo. Depois você escolhe o serviço, o perfil e a quantidade, e aí o pedido começa." },
      { q: "Posso pedir estorno do Pix?", a: "Saldo recarregado por Pix e ainda não usado pode ter estorno pedido por ticket em até sete dias corridos depois da recarga, conforme os termos." },
      { q: "E se o pedido terminar parcial?", a: "O valor da parte não entregue volta automaticamente como saldo na conta, pronto para outro pedido." },
      { q: "Preciso de CNPJ ou dados da empresa?", a: "Não. Pessoa física paga normalmente pelo Pix do próprio banco." },
      { q: "O preço em reais muda?", a: "As páginas em português mostram o preço ao vivo em reais, puxado do catálogo. O valor exibido no momento do pedido é o que vale." },
    ],
    sections: [
      { heading: "Por que pagar com Pix", paragraphs: [
        "O Pix é o jeito mais rápido de pagar no Brasil. Funciona a qualquer hora, inclusive fim de semana e feriado, não exige cartão de crédito e o dinheiro cai na hora. Na FollowMe, o Pix adiciona saldo em reais, e esse saldo vale para todo o catálogo: seguidores, curtidas, visualizações, comentários e horas de exibição. A tabela desta página mostra o preço por mil de cada pacote antes de você pagar.",
      ] },
      { heading: "Como funciona o saldo", paragraphs: [
        "Em vez de pagar pedido por pedido, você recarrega uma vez e usa aos poucos. Isso deixa o processo mais rápido, permite fazer vários pedidos seguidos, usar o Pedido em Massa e ligar a API v2 sem passar pelo pagamento toda hora. O saldo fica visível no painel e cada pedido mostra exatamente quanto foi descontado.",
      ] },
      { heading: "Segurança do pagamento", paragraphs: [
        "O pagamento é processado pela Stripe e confirmado pelo próprio app do seu banco, com o nome do recebedor na tela antes de você autorizar. Você não precisa informar senha do Instagram nem dado de cartão. Confira sempre o valor e o recebedor antes de confirmar e guarde o comprovante, que ajuda caso precise abrir um ticket.",
      ] },
      { heading: "Estorno, pedido parcial e cancelamento", paragraphs: [
        "Se um pedido for cancelado antes da entrega ou terminar como parcial, o valor da parte não entregue volta sozinho como saldo. Para saldo recarregado por Pix que ainda não foi usado, os termos permitem pedir estorno por ticket em até sete dias corridos depois da recarga. Leia a página de termos para conhecer todas as regras antes de recarregar.",
      ] },
      { heading: "Quanto recarregar", paragraphs: [
        "Some o custo dos pedidos que pretende fazer olhando o preço por mil e o pedido mínimo de cada pacote na tabela. Para testar, recarregue um valor pequeno e faça um pedido no mínimo. Para agência ou revenda, uma recarga maior evita interrupção quando chegam vários pedidos de clientes no mesmo dia.",
      ] },
      { heading: "Pix para agência e revendedor", paragraphs: [
        "Quem revende serviços de redes sociais recebe dos clientes por Pix e pode recarregar a FollowMe pelo mesmo caminho, no mesmo dia. O saldo serve para pedido manual, Pedido em Massa, API v2 e painel filho. Cada pedido fica registrado com serviço, link, quantidade e valor, o que ajuda a prestar contas ao cliente e a separar o custo de cada conta atendida.",
      ] },
    ],
    sources: [bcbPix],
  },
};

export const brFollowers: GroupCopy = {
  group: "br-followers",
  pt: {
    intro:
      "Comprar seguidores brasileiros no Instagram na FollowMe é escolher a categoria de perfis do Brasil, colar o @ público e pagar com Pix ou cartão. {rate} A tabela mostra cada opção brasileira com mínimo, máximo, reposição e tempo médio, para você comparar antes de pedir.",
    steps: [
      "Abra a categoria de seguidores brasileiros na tabela.",
      "Compare mínimo, máximo, reposição e tempo médio das opções.",
      "Copie o @ do perfil e confirme que ele está público.",
      "Pague com Pix ou cartão e confirme o pedido.",
      "Acompanhe a entrega e peça reposição se o pacote tiver.",
    ],
    faq: [
      { q: "Qual a diferença entre seguidor brasileiro e mundial?", a: "O brasileiro vem de uma categoria declarada como Brasil; o mundial não tem origem definida. Para negócio local, o brasileiro combina melhor com o público do perfil." },
      { q: "Seguidor brasileiro é mais caro?", a: "Costuma ser, porque a oferta é menor. Compare o preço por mil ao vivo na tabela com a opção mundial para decidir." },
      { q: "Os seguidores brasileiros vão comentar e comprar?", a: "O pacote aumenta o número de seguidores. Comentário e venda dependem do conteúdo, da oferta e do atendimento." },
      { q: "Tem reposição?", a: "Depende da opção. A tabela mostra o prazo de reposição de cada pacote brasileiro." },
      { q: "Funciona para perfil de empresa?", a: "Funciona para qualquer perfil público, pessoal, criador ou comercial. Só não pode estar privado durante a entrega." },
      { q: "Posso pagar em reais?", a: "Pode. As páginas em português mostram preço em reais e aceitam Pix e cartão pela Stripe." },
    ],
    sections: [
      { heading: "Por que escolher seguidores brasileiros", paragraphs: [
        "Para quem vende no Brasil, seguidor de outro país pode parecer estranho: o visitante olha os seguidores e não reconhece ninguém. A categoria brasileira resolve isso para lojas, clínicas, salões, restaurantes, prestadores de serviço e criadores que falam com o público daqui. O perfil fica coerente com a língua dos posts, com a cidade da empresa e com quem você quer atrair.",
      ] },
      { heading: "Como comparar as opções brasileiras", paragraphs: [
        "A categoria de seguidores brasileiros tem mais de uma opção, e elas mudam em mínimo, máximo, reposição e tempo médio de início. Para comparar de forma justa, use a mesma quantidade em todas e veja o total, não só o preço por mil. Se a estabilidade importa, prefira a opção com reposição. Se é um teste, comece pelo mínimo.",
      ] },
      { heading: "Brasileiro ou mundial: quando cada um faz sentido", paragraphs: [
        "Seguidor mundial é mais barato e serve quando a origem não importa, como em perfil de entretenimento ou em conteúdo em inglês. Seguidor brasileiro faz mais sentido quando o perfil vende para o Brasil, aparece em busca local ou trabalha com parcerias de marcas brasileiras, que costumam olhar a origem da audiência antes de fechar uma publi.",
      ] },
      { heading: "Transforme número em cliente", paragraphs: [
        "O seguidor brasileiro dá credibilidade, mas quem vende é o perfil. Deixe na bio o que você faz, a cidade e um botão de contato. Fixe três posts que mostrem produto, preço ou depoimento real. Use destaques para frete, formas de pagamento e perguntas frequentes. Responda direct rápido. Com isso, a prova social vira mensagem e a mensagem vira venda.",
        "Restaurante, academia, clínica e loja de bairro dependem de gente da região. Além da categoria brasileira, use marcação de localização nos posts, nome da cidade na bio e parcerias com perfis locais. Assim o Instagram entende onde está o seu público, a busca por região passa a mostrar o perfil e os seguidores novos encontram um negócio que faz sentido para eles.",
      ] },
      { heading: "Regras do Instagram", paragraphs: [
        "As Diretrizes da Comunidade do Instagram desencorajam engajamento artificial, e a plataforma pode remover seguidores que considera inautênticos. Use o pacote como impulso para um perfil real, com conteúdo real, prefira opções com reposição quando a estabilidade importar e nunca passe sua senha para ninguém. As diretrizes estão no link desta página.",
      ] },
      { heading: "Quantos seguidores brasileiros pedir", paragraphs: [
        "Comece pela realidade do perfil. Uma conta com poucas centenas de seguidores fica estranha se pular para dezenas de milhares de uma vez. Pedidos graduais, em etapas, deixam a curva mais natural e combinam melhor com o alcance dos posts. Para lançamento de loja ou de marca nova, um primeiro pedido moderado dá credibilidade, e os próximos podem acompanhar o crescimento do conteúdo.",
      ] },
    ],
    sources: [metaPolicy],
  },
};

export const budget: GroupCopy = {
  group: "budget",
  en: {
    intro:
      "A cheap SMM panel is one where the total you pay for the quantity you need is low, not just the headline rate per thousand. {rate} FollowMe shows every live rate, minimum and refill term in one table, so you compare real totals before adding balance.",
    steps: [
      "Decide the platform, metric and quantity you actually need.",
      "Filter the live table by that metric.",
      "Multiply each rate by your quantity and divide by one thousand.",
      "Check the minimum order and the refill window of the cheapest options.",
      "Add only the balance you need and place a small test order first.",
    ],
    faq: [
      { q: "Is the cheapest rate always the best deal?", a: "No. A low rate with a high minimum, no refill or a slow start can cost more in practice than a slightly higher rate with refill." },
      { q: "How do I calculate the cost of an order?", a: "For standard services, multiply the rate per thousand by the quantity and divide by one thousand. The order form shows the exact total before you confirm." },
      { q: "Are there hidden fees?", a: "The order total is shown before confirmation. Your bank may charge conversion or foreign transaction fees on card top-ups, depending on your card." },
      { q: "Is a refill worth paying a bit more for?", a: "For profiles and videos that will stay online for months, usually yes, because a refill replaces drops without a new purchase." },
      { q: "What is the smallest amount I can spend?", a: "Each package has a minimum quantity, shown in the table. Many minimums are low enough to test a service cheaply." },
      { q: "Do prices change?", a: "They can. Rates come live from the catalog, so the page always shows the current price instead of an old screenshot." },
    ],
    sections: [
      { heading: "What makes an SMM panel genuinely cheap", paragraphs: [
        "Many panels advertise a tiny rate per thousand on a service you will never use, or on a package with a minimum far above what a small account needs. The honest way to judge price is the total for your real order: the rate, multiplied by your quantity, plus whatever you lose if the count drops without refill. FollowMe publishes every rate live, so you can do that math in seconds.",
      ] },
      { heading: "Compare like with like", paragraphs: [
        "Followers belong to a profile; likes and views belong to a post. Comparing a follower rate with a views rate tells you nothing. Compare packages of the same metric, at the same quantity and in the same currency. Then look at start time, speed and refill, because two services with the same price can behave very differently once the order begins.",
      ] },
      { heading: "Refill, drop and the true cost", paragraphs: [
        "A package without refill can look cheaper, but if part of the delivery disappears, you pay again to restore the number. A package with a thirty-day or longer refill costs a little more upfront and replaces eligible drops for free. For a profile you plan to keep for years, the refill option is often the cheaper choice over time.",
      ] },
      { heading: "Spend less with smart habits", paragraphs: [
        "Test every new service at its minimum before scaling. Avoid ordering twice for the same link at the same time, because overlapping orders can void the refill. Add balance in amounts that match your plans, and use mass orders when you have many links. Canceled or partial orders return the undelivered value to your balance automatically, so nothing is lost.",
      ] },
      { heading: "Cheap and honest", paragraphs: [
        "A low price should never come with fake promises. FollowMe does not claim guaranteed virality, guaranteed monetization or risk-free growth, because no service can. Platforms such as Instagram, TikTok and YouTube apply their own rules to engagement. Use the catalog to compare totals, read each platform's guidelines and keep your account credentials private.",
      ] },
      { heading: "A quick worked example", paragraphs: [
        "Say you need two thousand followers. Option A costs less per thousand but has no refill; option B costs a little more and includes a thirty-day refill. If option A loses a tenth of the delivery in the first weeks, you buy again to restore it, and the gap closes. Run this comparison in the live table before every larger order.",
      ] },
    ],
  },
  pt: {
    intro:
      "Painel SMM barato é o que cobra pouco pelo total que você realmente precisa, não só o que anuncia o menor milheiro. {rate} A FollowMe mostra preço ao vivo, mínimo e reposição de cada serviço numa tabela só, para você comparar o total antes de recarregar com Pix ou cartão.",
    steps: [
      "Defina a rede, a métrica e a quantidade que você precisa.",
      "Filtre a tabela ao vivo por essa métrica.",
      "Multiplique o preço pela quantidade e divida por mil.",
      "Confira mínimo e reposição das opções mais baratas.",
      "Recarregue só o necessário e faça um pedido de teste.",
    ],
    faq: [
      { q: "O menor milheiro é sempre o melhor negócio?", a: "Não. Preço baixo com mínimo alto, sem reposição ou com início lento pode sair mais caro do que um preço um pouco maior com reposição." },
      { q: "Como calculo o valor do pedido?", a: "Nos serviços padrão, multiplique o preço por mil pela quantidade e divida por mil. O formulário mostra o total exato antes de confirmar." },
      { q: "Tem taxa escondida?", a: "O total aparece antes da confirmação. No Pix não há conversão de moeda; no cartão, depende das regras do seu banco." },
      { q: "Vale pagar um pouco mais pela reposição?", a: "Para perfil e vídeo que vão ficar no ar por meses, geralmente vale, porque a reposição cobre quedas sem nova compra." },
      { q: "Qual o menor valor que posso gastar?", a: "Cada pacote tem um mínimo na tabela. Muitos são baixos o bastante para testar barato." },
      { q: "O preço muda?", a: "Pode mudar. O preço vem ao vivo do catálogo, então a página mostra sempre o valor atual, nunca um print antigo." },
    ],
    sections: [
      { heading: "O que deixa um painel SMM barato de verdade", paragraphs: [
        "Muito painel anuncia um milheiro minúsculo num serviço que você nunca vai usar, ou num pacote com mínimo muito acima do que uma conta pequena precisa. O jeito honesto de julgar preço é o total do seu pedido real: preço vezes quantidade, mais o que você perde se o número cair sem reposição. A FollowMe publica todos os preços ao vivo, então essa conta leva segundos.",
      ] },
      { heading: "Compare coisas iguais", paragraphs: [
        "Seguidor é do perfil; curtida e visualização são do post. Comparar preço de seguidor com preço de visualização não diz nada. Compare pacotes da mesma métrica, na mesma quantidade e na mesma moeda. Depois olhe tempo de início, velocidade e reposição, porque dois serviços com o mesmo preço podem se comportar de jeitos bem diferentes.",
      ] },
      { heading: "Reposição, queda e custo real", paragraphs: [
        "Pacote sem reposição parece mais barato, mas se parte da entrega some, você paga de novo para recuperar. Pacote com reposição de trinta dias ou mais custa um pouco mais no começo e repõe as quedas elegíveis de graça. Para perfil que você vai manter por anos, a opção com reposição costuma sair mais barata no fim.",
      ] },
      { heading: "Gaste menos com bons hábitos", paragraphs: [
        "Teste todo serviço novo no mínimo antes de aumentar. Não faça dois pedidos para o mesmo link ao mesmo tempo, porque pedidos sobrepostos podem anular a reposição. Recarregue valores que combinam com o seu plano e use o Pedido em Massa quando tiver muitos links. Pedido cancelado ou parcial devolve o valor não entregue como saldo, então nada se perde.",
      ] },
      { heading: "Barato e honesto", paragraphs: [
        "Preço baixo não pode vir com promessa falsa. A FollowMe não promete viral garantido, monetização garantida nem crescimento sem risco, porque nenhum serviço consegue. Instagram, TikTok e YouTube aplicam as próprias regras ao engajamento. Use o catálogo para comparar totais, leia as regras de cada rede e nunca passe a senha da sua conta.",
      ] },
      { heading: "Um exemplo rápido", paragraphs: [
        "Imagine que você precisa de dois mil seguidores. A opção A custa menos por mil, mas não tem reposição; a opção B custa um pouco mais e tem reposição de trinta dias. Se a opção A perder um décimo da entrega nas primeiras semanas, você compra de novo para recuperar, e a diferença some. Faça essa comparação na tabela ao vivo antes de todo pedido maior.",
      ] },
    ],
  },
  es: {
    intro:
      "Un panel SMM barato es el que cobra poco por el total que realmente necesitas, no el que anuncia la tarifa por mil más baja. {rate} FollowMe muestra cada precio en vivo, mínimo y reposición en una sola tabla, para comparar totales antes de recargar con tarjeta.",
    steps: [
      "Define la red, la métrica y la cantidad que necesitas.",
      "Filtra la tabla en vivo por esa métrica.",
      "Multiplica la tarifa por la cantidad y divide entre mil.",
      "Revisa el mínimo y la reposición de las opciones más baratas.",
      "Recarga solo lo necesario y haz primero un pedido de prueba.",
    ],
    faq: [
      { q: "¿La tarifa más baja siempre es la mejor?", a: "No. Una tarifa baja con mínimo alto, sin reposición o con inicio lento puede salir más cara que una un poco mayor con reposición." },
      { q: "¿Cómo calculo el costo de un pedido?", a: "En los servicios estándar, multiplica la tarifa por mil por la cantidad y divide entre mil. El formulario muestra el total exacto antes de confirmar." },
      { q: "¿Hay cargos ocultos?", a: "El total aparece antes de confirmar. Tu banco puede cobrar conversión de moneda o comisión internacional según tu tarjeta." },
      { q: "¿Vale la pena pagar más por reposición?", a: "Para perfiles y videos que seguirán en línea durante meses, normalmente sí, porque la reposición cubre caídas sin una nueva compra." },
      { q: "¿Cuál es el gasto mínimo?", a: "Cada paquete tiene un mínimo en la tabla. Muchos son lo bastante bajos para probar un servicio con poco dinero." },
      { q: "¿Los precios cambian?", a: "Pueden cambiar. Las tarifas vienen en vivo del catálogo, así que la página siempre muestra el precio actual." },
    ],
    sections: [
      { heading: "Qué hace barato de verdad a un panel SMM", paragraphs: [
        "Muchos paneles anuncian una tarifa diminuta en un servicio que nunca usarás, o en un paquete con un mínimo muy por encima de lo que necesita una cuenta pequeña. La forma honesta de juzgar el precio es el total de tu pedido real: tarifa por cantidad, más lo que pierdes si la cifra baja sin reposición. FollowMe publica todas las tarifas en vivo, así que ese cálculo toma segundos.",
      ] },
      { heading: "Compara lo comparable", paragraphs: [
        "Los seguidores son del perfil; los likes y las vistas son de la publicación. Comparar la tarifa de seguidores con la de vistas no dice nada. Compara paquetes de la misma métrica, con la misma cantidad y en la misma moneda. Luego mira el tiempo de inicio, la velocidad y la reposición, porque dos servicios con el mismo precio pueden comportarse muy distinto.",
      ] },
      { heading: "Reposición, caída y costo real", paragraphs: [
        "Un paquete sin reposición parece más barato, pero si parte de la entrega desaparece, pagas otra vez para recuperarla. Un paquete con reposición de treinta días o más cuesta un poco más al inicio y repone gratis las caídas elegibles. Para un perfil que mantendrás durante años, la opción con reposición suele salir más barata con el tiempo.",
      ] },
      { heading: "Gasta menos con buenos hábitos", paragraphs: [
        "Prueba cada servicio nuevo con el mínimo antes de escalar. No hagas dos pedidos para el mismo enlace al mismo tiempo, porque los pedidos superpuestos pueden anular la reposición. Recarga montos acordes con tu plan y usa los pedidos masivos cuando tengas muchos enlaces. Los pedidos cancelados o parciales devuelven el valor no entregado a tu saldo.",
      ] },
      { heading: "Barato y honesto", paragraphs: [
        "Un precio bajo nunca debería venir con promesas falsas. FollowMe no promete viralidad garantizada, monetización garantizada ni crecimiento sin riesgo, porque ningún servicio puede hacerlo. Instagram, TikTok y YouTube aplican sus propias reglas a la interacción. Usa el catálogo para comparar totales, lee las normas de cada red y nunca compartas tu contraseña.",
      ] },
      { heading: "Un ejemplo rápido", paragraphs: [
        "Imagina que necesitas dos mil seguidores. La opción A cuesta menos por mil pero no tiene reposición; la opción B cuesta un poco más e incluye reposición de treinta días. Si la opción A pierde una décima parte de la entrega en las primeras semanas, vuelves a comprar para recuperarla y la diferencia desaparece. Haz esta comparación en la tabla en vivo antes de cada pedido grande.",
      ] },
    ],
  },
};

export const resellers: GroupCopy = {
  group: "resellers",
  en: {
    intro:
      "FollowMe works as an SMM panel for resellers: buy at live catalog rates, set your own client prices and fulfill orders by hand, by mass order, through API v2 or from a white-label child panel. {rate} One balance covers Instagram, TikTok and YouTube services.",
    steps: [
      "Create an account and add balance by card.",
      "Pick the services you will resell and note their minimum and refill terms.",
      "Set your client prices with room for support time and payment fees.",
      "Fulfill orders manually, by mass order or through API v2.",
      "Launch a white-label child panel when you want clients to order on their own.",
    ],
    faq: [
      { q: "Can I resell FollowMe services under my own brand?", a: "Yes. You set your own prices and talk to your clients directly. A white-label child panel lets clients order on a site with your brand and domain." },
      { q: "What is a child panel?", a: "It is a separate panel with your brand, connected to FollowMe's catalog. Your clients add funds and order there, and the orders are fulfilled through your FollowMe balance." },
      { q: "How do mass orders work?", a: "Paste one order per line in the format service ID, link and quantity. The panel validates every line and creates the orders in one step." },
      { q: "Can I connect my own panel or automation?", a: "Yes. API v2 follows the common SMM panel standard, with actions for services, add, status, refill, cancel and balance." },
      { q: "How do I protect my margin when rates change?", a: "Read the services list from the API regularly and update your client prices when a rate moves. The live catalog is the source of truth." },
      { q: "Do you offer special rates for agencies?", a: "Agencies and resellers can apply through the partnership page. Terms depend on volume and are agreed directly." },
    ],
    sections: [
      { heading: "Why resellers choose a wholesale panel", paragraphs: [
        "Agencies, freelancers and social media managers often need followers, likes or views for several clients at once. Buying from a wholesale panel lets you control cost, timing and service choice in one place. FollowMe shows every rate live, so you know your cost before quoting a client. You keep the client relationship and set the final price that fits your service.",
      ] },
      { heading: "Four ways to fulfill orders", paragraphs: [
        "Small resellers can place each order by hand. When a client sends a list, mass orders take one line per order with the service ID, link and quantity. Larger operations connect their own system through API v2, which reads the catalog, places orders and checks status. Finally, a white-label child panel gives your clients a site with your brand where they order on their own.",
      ] },
      { heading: "Build a quote that protects your margin", paragraphs: [
        "A good reseller quote lists the service, the unit, the minimum, the currency and the refill terms, then adds your margin on top. Separate the fulfillment cost from your time spent on support and from payment fees. Keep a record of the exact service you used for each client, so you can check delivery or request a refill later without guessing.",
      ] },
      { heading: "White-label child panels", paragraphs: [
        "A child panel is a separate SMM panel with your brand and domain, connected to the FollowMe catalog. Your clients see your name, add funds on your site and place orders there, while fulfillment runs through your FollowMe balance. It is the fastest route from freelancer to SMM business, without building a platform from scratch. The panel's monthly fee is shown in the dashboard.",
      ] },
      { heading: "Resell responsibly", paragraphs: [
        "Your clients trust you to explain what they are buying. Tell them that platforms apply their own rules to engagement, never promise guaranteed results and never ask a client for their password. Avoid overlapping orders on the same link, which can void the refill. Honest expectations keep clients longer than any discount.",
      ] },
      { heading: "Choosing services for your menu", paragraphs: [
        "Do not list every service on day one. Start with a short menu of reliable options per platform, such as followers with refill, fast likes and views at two speeds. Test each one with a minimum order, note how it behaves and only then offer it to clients. A curated menu reduces support questions and makes your offer easier to sell.",
      ] },
    ],
  },
  pt: {
    intro:
      "A FollowMe funciona como painel SMM para revenda: você compra pelo preço ao vivo do catálogo, define o seu preço para o cliente e entrega à mão, por Pedido em Massa, pela API v2 ou por um painel filho com a sua marca. {rate} Um saldo só cobre Instagram, TikTok e YouTube.",
    steps: [
      "Crie a conta e recarregue com Pix ou cartão.",
      "Escolha os serviços que vai revender e anote mínimo e reposição.",
      "Defina o preço do cliente contando atendimento e taxas.",
      "Entregue à mão, por Pedido em Massa ou pela API v2.",
      "Abra um painel filho quando quiser que o cliente peça sozinho.",
    ],
    faq: [
      { q: "Posso revender com a minha marca?", a: "Pode. Você define o preço e fala direto com o cliente. O painel filho white-label permite que ele peça num site com a sua marca e o seu domínio." },
      { q: "O que é painel filho?", a: "É um painel separado com a sua marca, ligado ao catálogo da FollowMe. O cliente recarrega e pede lá, e a entrega sai pelo seu saldo na FollowMe." },
      { q: "Como funciona o Pedido em Massa?", a: "Cole um pedido por linha no formato ID do serviço, link e quantidade. O painel confere cada linha e cria todos os pedidos de uma vez." },
      { q: "Dá para ligar meu painel ou automação?", a: "Dá. A API v2 segue o padrão comum dos painéis SMM, com as ações services, add, status, refill, cancel e balance." },
      { q: "Como protejo minha margem se o preço mudar?", a: "Consulte a lista de serviços pela API com frequência e atualize o preço do cliente quando a tarifa mudar. O catálogo ao vivo é a referência." },
      { q: "Tem condição especial para agência?", a: "Agências e revendedores podem se cadastrar na página de parcerias. As condições dependem do volume e são combinadas diretamente." },
    ],
    sections: [
      { heading: "Por que revendedor usa painel no atacado", paragraphs: [
        "Agência, freelancer e social media costumam precisar de seguidores, curtidas ou visualizações para vários clientes ao mesmo tempo. Comprar num painel de atacado deixa custo, prazo e escolha do serviço num lugar só. A FollowMe mostra todos os preços ao vivo em reais, então você sabe o seu custo antes de passar orçamento. O cliente continua sendo seu, e o preço final é você quem define.",
      ] },
      { heading: "Quatro jeitos de entregar", paragraphs: [
        "Quem está começando faz cada pedido à mão. Quando o cliente manda uma lista, o Pedido em Massa aceita uma linha por pedido com ID do serviço, link e quantidade. Operação maior liga o próprio sistema pela API v2, que lê o catálogo, cria pedidos e consulta status. E o painel filho white-label dá ao cliente um site com a sua marca para pedir sozinho.",
      ] },
      { heading: "Monte um orçamento que protege a margem", paragraphs: [
        "Um bom orçamento de revenda lista serviço, unidade, mínimo, moeda e reposição, e só então soma a sua margem. Separe o custo da entrega do tempo de atendimento e das taxas de pagamento. Guarde qual serviço exato você usou para cada cliente, assim dá para conferir a entrega ou pedir reposição depois sem adivinhar.",
      ] },
      { heading: "Painel filho com a sua marca", paragraphs: [
        "O painel filho é um painel SMM separado, com a sua marca e o seu domínio, ligado ao catálogo da FollowMe. O cliente vê o seu nome, recarrega no seu site e faz os pedidos lá, enquanto a entrega roda pelo seu saldo na FollowMe. É o caminho mais curto de freelancer para negócio de SMM, sem construir plataforma do zero. A mensalidade aparece no painel.",
      ] },
      { heading: "Revenda com responsabilidade", paragraphs: [
        "O cliente confia em você para explicar o que está comprando. Diga que as redes têm regras próprias sobre engajamento, nunca prometa resultado garantido e nunca peça a senha do cliente. Evite dois pedidos ao mesmo tempo no mesmo link, o que pode anular a reposição. Expectativa honesta segura cliente por mais tempo que qualquer desconto.",
      ] },
      { heading: "Escolha os serviços do seu cardápio", paragraphs: [
        "Não coloque todo o catálogo no primeiro dia. Comece com poucas opções confiáveis por rede, como seguidores com reposição, curtidas rápidas e visualizações em duas velocidades. Teste cada uma com pedido mínimo, veja como se comporta e só então ofereça ao cliente. Um cardápio enxuto reduz dúvidas no atendimento e deixa a oferta mais fácil de vender.",
      ] },
    ],
  },
  es: {
    intro:
      "FollowMe funciona como panel SMM para revendedores: compras a la tarifa en vivo del catálogo, fijas tu precio para el cliente y entregas a mano, con pedidos masivos, con la API v2 o desde un panel hijo de marca blanca. {rate} Un solo saldo cubre Instagram, TikTok y YouTube.",
    steps: [
      "Crea una cuenta y recarga saldo con tarjeta.",
      "Elige los servicios que revenderás y anota mínimo y reposición.",
      "Define el precio para el cliente contando soporte y comisiones.",
      "Entrega a mano, con pedidos masivos o con la API v2.",
      "Abre un panel hijo cuando quieras que el cliente pida por su cuenta.",
    ],
    faq: [
      { q: "¿Puedo revender con mi propia marca?", a: "Sí. Tú fijas el precio y tratas directamente con el cliente. El panel hijo de marca blanca permite que pida en un sitio con tu marca y tu dominio." },
      { q: "¿Qué es un panel hijo?", a: "Es un panel separado con tu marca, conectado al catálogo de FollowMe. El cliente recarga y pide allí, y la entrega se paga con tu saldo en FollowMe." },
      { q: "¿Cómo funcionan los pedidos masivos?", a: "Pega un pedido por línea con el formato ID del servicio, enlace y cantidad. El panel valida cada línea y crea todos los pedidos de una vez." },
      { q: "¿Puedo conectar mi panel o automatización?", a: "Sí. La API v2 sigue el estándar común de los paneles SMM, con las acciones services, add, status, refill, cancel y balance." },
      { q: "¿Cómo protejo mi margen si cambian las tarifas?", a: "Consulta la lista de servicios con la API de forma regular y actualiza tus precios cuando cambie una tarifa. El catálogo en vivo es la referencia." },
      { q: "¿Hay condiciones especiales para agencias?", a: "Las agencias y revendedores pueden postularse en la página de alianzas. Las condiciones dependen del volumen y se acuerdan directamente." },
    ],
    sections: [
      { heading: "Por qué los revendedores usan un panel mayorista", paragraphs: [
        "Agencias, freelancers y community managers suelen necesitar seguidores, likes o vistas para varios clientes a la vez. Comprar en un panel mayorista concentra costo, tiempos y elección de servicio en un solo lugar. FollowMe muestra todas las tarifas en vivo en dólares, así conoces tu costo antes de cotizar. El cliente sigue siendo tuyo y el precio final lo decides tú.",
      ] },
      { heading: "Cuatro formas de entregar", paragraphs: [
        "Quien empieza hace cada pedido a mano. Cuando un cliente envía una lista, los pedidos masivos aceptan una línea por pedido con ID del servicio, enlace y cantidad. Una operación más grande conecta su propio sistema con la API v2, que lee el catálogo, crea pedidos y consulta estados. Y el panel hijo de marca blanca da al cliente un sitio con tu marca para pedir solo.",
      ] },
      { heading: "Arma una cotización que proteja tu margen", paragraphs: [
        "Una buena cotización de reventa indica servicio, unidad, mínimo, moneda y reposición, y luego suma tu margen. Separa el costo de la entrega del tiempo de soporte y de las comisiones de pago. Guarda qué servicio exacto usaste para cada cliente, así puedes revisar la entrega o pedir reposición después sin adivinar.",
      ] },
      { heading: "Paneles hijos de marca blanca", paragraphs: [
        "Un panel hijo es un panel SMM separado, con tu marca y tu dominio, conectado al catálogo de FollowMe. Tus clientes ven tu nombre, recargan en tu sitio y hacen sus pedidos allí, mientras la entrega se paga con tu saldo en FollowMe. Es el camino más corto de freelancer a negocio SMM, sin construir una plataforma desde cero. La cuota mensual aparece en el panel.",
      ] },
      { heading: "Revende con responsabilidad", paragraphs: [
        "Tus clientes confían en que les expliques lo que compran. Diles que las redes aplican sus propias reglas a la interacción, nunca prometas resultados garantizados y nunca pidas la contraseña de un cliente. Evita dos pedidos simultáneos en el mismo enlace, porque pueden anular la reposición. Las expectativas honestas retienen clientes más que cualquier descuento.",
      ] },
      { heading: "Elige los servicios de tu menú", paragraphs: [
        "No publiques todo el catálogo el primer día. Empieza con pocas opciones confiables por red, como seguidores con reposición, likes rápidos y vistas en dos velocidades. Prueba cada una con un pedido mínimo, observa cómo se comporta y solo entonces ofrécela a tus clientes. Un menú corto reduce las consultas de soporte y hace tu oferta más fácil de vender.",
      ] },
    ],
  },
};

export const api: GroupCopy = {
  group: "api",
  en: {
    intro:
      "The FollowMe SMM panel API v2 lets your system read the live catalog, place orders, check status, request refills and read your balance with one API key. {rate} It follows the common SMM panel standard, so most panel scripts and automation tools connect without custom code.",
    steps: [
      "Create an account and generate your API key in Account & API.",
      "Call the services action to read the live catalog with IDs, rates and limits.",
      "Send add with service, link and quantity to place an order.",
      "Poll status with the returned order ID to track delivery.",
      "Use refill, cancel and balance to manage the order lifecycle.",
    ],
    faq: [
      { q: "Which actions does the API support?", a: "services, add, status, refill, refill_status, cancel and balance, plus add for drip-feed and subscription services where the service type allows it." },
      { q: "Is it compatible with other SMM panels?", a: "Yes. API v2 follows the widely used SMM panel format, so panels and tools that expect that format can usually connect with the URL and key." },
      { q: "How do I avoid duplicate orders?", a: "Only call add once per order. To check progress, call status with the order ID. Calling add again creates a new order and spends balance." },
      { q: "Where should I keep the API key?", a: "On your server only, never in front-end code or public repositories. If you suspect exposure, rotate the key in Account & API." },
      { q: "Can I use drip-feed and subscriptions?", a: "Yes, on services that support them. Drip-feed splits an order into runs over time, and subscriptions watch a profile for new posts." },
      { q: "Is there a sandbox?", a: "Test with a minimum-quantity order on a real service. The documentation lists every parameter and the response format for each action." },
    ],
    sections: [
      { heading: "What the API is for", paragraphs: [
        "If you run your own SMM panel, a reseller website, a Telegram bot or an automation in tools such as n8n, the API removes manual work. Your system reads the catalog, shows services to your customers, sends orders to FollowMe and updates their status automatically. Your balance pays for each order, and the live rates mean you always know your cost before your customer pays.",
      ] },
      { heading: "The core actions", paragraphs: [
        "The services action returns the catalog with service ID, name, rate, minimum, maximum and type. The add action creates an order from a service ID, link and quantity and returns an order ID. The status action reads progress, start count and remaining quantity. Refill, refill_status and cancel handle after-sales, and balance tells you how much credit is left before a big batch.",
      ] },
      { heading: "Drip-feed and subscriptions", paragraphs: [
        "Some services support drip-feed, which splits a large order into smaller runs spaced over time for a more gradual curve. Subscription services watch a profile and deliver to new posts automatically within the limits you set. Both use the same add action with extra parameters, documented on the API page, so your integration grows without a second system.",
      ] },
      { heading: "Integration best practices", paragraphs: [
        "Keep the key on your server and rotate it if it might have leaked. Cache the services list and refresh it on a schedule, so price changes reach your storefront. Store every order ID you receive, poll status at a reasonable interval instead of every second and never resend add to check an order. Handle errors such as low balance or an invalid link gracefully.",
      ] },
      { heading: "Who uses the API", paragraphs: [
        "Panel owners use it as a provider, agencies use it to automate client campaigns and developers use it to build bots and dashboards. If you prefer not to build anything, the white-label child panel gives you a ready-made site on the same catalog. Either way, your FollowMe balance and the live rates stay at the center of the operation.",
      ] },
      { heading: "A typical integration flow", paragraphs: [
        "A common setup has three jobs. A scheduled task calls services every few hours and updates your product list. A checkout handler calls add right after your customer pays and stores the order ID. A second scheduled task calls status for open orders and updates each one in your database. With those three pieces, most panels and bots run without daily attention.",
      ] },
    ],
  },
  pt: {
    intro:
      "A API v2 da FollowMe deixa o seu sistema ler o catálogo ao vivo, criar pedidos, consultar status, pedir reposição e ver o saldo com uma chave só. {rate} Ela segue o padrão comum dos painéis SMM e conecta sem código sob medida.",
    steps: [
      "Crie a conta e gere a chave em Conta & API.",
      "Chame a ação services para ler o catálogo com IDs, preços e limites.",
      "Envie add com serviço, link e quantidade para criar o pedido.",
      "Consulte status com o ID retornado para acompanhar a entrega.",
      "Use refill, cancel e balance para cuidar do resto do ciclo.",
    ],
    faq: [
      { q: "Quais ações a API tem?", a: "services, add, status, refill, refill_status, cancel e balance, além de add para drip-feed e assinaturas quando o tipo do serviço permite." },
      { q: "É compatível com outros painéis SMM?", a: "É. A API v2 segue o formato mais usado pelos painéis SMM, então painéis e ferramentas que esperam esse formato costumam conectar só com a URL e a chave." },
      { q: "Como evito pedido duplicado?", a: "Chame add uma vez por pedido. Para acompanhar, use status com o ID. Chamar add de novo cria outro pedido e gasta saldo." },
      { q: "Onde guardo a chave?", a: "Só no servidor, nunca no front-end nem em repositório público. Se suspeitar de vazamento, gere outra em Conta & API." },
      { q: "Dá para usar drip-feed e assinatura?", a: "Dá, nos serviços que aceitam. O drip-feed divide o pedido em etapas ao longo do tempo, e a assinatura acompanha o perfil e entrega nos posts novos." },
      { q: "Tem ambiente de teste?", a: "Teste com um pedido de quantidade mínima num serviço real. A documentação lista cada parâmetro e o formato de resposta de cada ação." },
    ],
    sections: [
      { heading: "Para que serve a API", paragraphs: [
        "Se você tem painel SMM próprio, site de revenda, bot de Telegram ou automação em ferramentas como o n8n, a API tira o trabalho manual. O seu sistema lê o catálogo, mostra os serviços para o cliente, manda o pedido para a FollowMe e atualiza o status sozinho. O saldo paga cada pedido, e o preço ao vivo mostra o seu custo antes do cliente pagar.",
      ] },
      { heading: "As ações principais", paragraphs: [
        "A ação services devolve o catálogo com ID, nome, preço, mínimo, máximo e tipo do serviço. A ação add cria o pedido a partir do ID, do link e da quantidade e devolve o número do pedido. A ação status mostra o progresso, a contagem inicial e o que falta. Refill, refill_status e cancel cuidam do pós-venda, e balance mostra quanto crédito sobra antes de um lote grande.",
      ] },
      { heading: "Drip-feed e assinaturas", paragraphs: [
        "Alguns serviços aceitam drip-feed, que divide um pedido grande em etapas menores ao longo do tempo para uma curva mais gradual. Os serviços de assinatura acompanham um perfil e entregam nos posts novos automaticamente, dentro dos limites que você define. Os dois usam a mesma ação add com parâmetros extras, documentados na página da API.",
      ] },
      { heading: "Boas práticas de integração", paragraphs: [
        "Mantenha a chave no servidor e troque se houver risco de vazamento. Guarde a lista de serviços em cache e atualize em intervalos, para as mudanças de preço chegarem à sua loja. Salve cada ID de pedido, consulte status com intervalo razoável em vez de a cada segundo e nunca reenvie add para conferir pedido. Trate erros como saldo baixo ou link inválido com mensagem clara.",
      ] },
      { heading: "Quem usa a API", paragraphs: [
        "Dono de painel usa como fornecedor, agência usa para automatizar campanha de cliente e desenvolvedor usa para criar bot e dashboard. Se você prefere não programar nada, o painel filho white-label entrega um site pronto no mesmo catálogo. De qualquer jeito, o seu saldo na FollowMe e o preço ao vivo ficam no centro da operação.",
      ] },
      { heading: "Um fluxo de integração típico", paragraphs: [
        "Uma configuração comum tem três rotinas. Uma tarefa agendada chama services a cada poucas horas e atualiza a lista de produtos. O fechamento da compra chama add logo depois que o cliente paga e guarda o ID do pedido. Outra tarefa agendada chama status para os pedidos abertos e atualiza cada um no seu banco. Com essas três peças, a maioria dos painéis e bots roda sem atenção diária.",
      ] },
    ],
  },
  es: {
    intro:
      "La API v2 de FollowMe permite que tu sistema lea el catálogo en vivo, cree pedidos, consulte estados, pida reposiciones y vea el saldo con una sola clave. {rate} Sigue el estándar común de los paneles SMM y se conecta sin código a medida.",
    steps: [
      "Crea una cuenta y genera tu clave en Cuenta y API.",
      "Llama a la acción services para leer el catálogo con IDs, tarifas y límites.",
      "Envía add con servicio, enlace y cantidad para crear el pedido.",
      "Consulta status con el ID devuelto para seguir la entrega.",
      "Usa refill, cancel y balance para el resto del ciclo.",
    ],
    faq: [
      { q: "¿Qué acciones tiene la API?", a: "services, add, status, refill, refill_status, cancel y balance, además de add para goteo y suscripciones cuando el tipo de servicio lo permite." },
      { q: "¿Es compatible con otros paneles SMM?", a: "Sí. La API v2 sigue el formato más usado por los paneles SMM, así que paneles y herramientas que esperan ese formato suelen conectarse solo con la URL y la clave." },
      { q: "¿Cómo evito pedidos duplicados?", a: "Llama a add una sola vez por pedido. Para seguir el avance, usa status con el ID. Llamar a add de nuevo crea otro pedido y gasta saldo." },
      { q: "¿Dónde guardo la clave?", a: "Solo en tu servidor, nunca en el front-end ni en repositorios públicos. Si sospechas una filtración, genera otra en Cuenta y API." },
      { q: "¿Puedo usar goteo y suscripciones?", a: "Sí, en los servicios que lo admiten. El goteo divide un pedido en etapas a lo largo del tiempo, y la suscripción sigue un perfil y entrega en las publicaciones nuevas." },
      { q: "¿Hay un entorno de pruebas?", a: "Prueba con un pedido de cantidad mínima en un servicio real. La documentación detalla cada parámetro y el formato de respuesta de cada acción." },
    ],
    sections: [
      { heading: "Para qué sirve la API", paragraphs: [
        "Si tienes tu propio panel SMM, un sitio de reventa, un bot de Telegram o una automatización en herramientas como n8n, la API elimina el trabajo manual. Tu sistema lee el catálogo, muestra los servicios a tus clientes, envía los pedidos a FollowMe y actualiza su estado solo. Tu saldo paga cada pedido y las tarifas en vivo te muestran tu costo antes de que el cliente pague.",
      ] },
      { heading: "Las acciones principales", paragraphs: [
        "La acción services devuelve el catálogo con ID, nombre, tarifa, mínimo, máximo y tipo de servicio. La acción add crea un pedido a partir del ID, el enlace y la cantidad, y devuelve el número del pedido. La acción status muestra el avance, el conteo inicial y lo que falta. Refill, refill_status y cancel cubren la posventa, y balance indica el crédito disponible antes de un lote grande.",
      ] },
      { heading: "Goteo y suscripciones", paragraphs: [
        "Algunos servicios admiten goteo, que divide un pedido grande en etapas más pequeñas a lo largo del tiempo para una curva gradual. Los servicios de suscripción siguen un perfil y entregan en las publicaciones nuevas automáticamente, dentro de los límites que definas. Ambos usan la misma acción add con parámetros extra, documentados en la página de la API.",
      ] },
      { heading: "Buenas prácticas de integración", paragraphs: [
        "Guarda la clave en tu servidor y cámbiala si pudo filtrarse. Almacena la lista de servicios en caché y actualízala periódicamente, para que los cambios de tarifa lleguen a tu tienda. Registra cada ID de pedido, consulta status con un intervalo razonable en lugar de cada segundo y nunca reenvíes add para revisar un pedido. Maneja errores como saldo insuficiente o enlace inválido con mensajes claros.",
      ] },
      { heading: "Quién usa la API", paragraphs: [
        "Los dueños de paneles la usan como proveedor, las agencias para automatizar campañas de clientes y los desarrolladores para crear bots y tableros. Si prefieres no programar, el panel hijo de marca blanca te da un sitio listo con el mismo catálogo. En cualquier caso, tu saldo en FollowMe y las tarifas en vivo quedan en el centro de la operación.",
      ] },
      { heading: "Un flujo de integración típico", paragraphs: [
        "Una configuración común tiene tres rutinas. Una tarea programada llama a services cada pocas horas y actualiza tu lista de productos. El cierre de compra llama a add justo después de que el cliente paga y guarda el ID del pedido. Otra tarea programada llama a status para los pedidos abiertos y actualiza cada uno en tu base de datos. Con esas tres piezas, la mayoría de paneles y bots funciona sin atención diaria.",
      ] },
    ],
  },
};
