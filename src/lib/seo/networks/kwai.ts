import { page, src } from "./shared";

// Kwai é rede forte no Brasil e quase sem busca em inglês: páginas só em português.
const kwai = { categorySlug: "kwai" };

export const kwaiPages = [
  page({
    ...kwai,
    metric: "followers",
    locale: "pt",
    group: "kwai-followers",
    title: "Comprar seguidores no Kwai",
    description: "Compre seguidores brasileiros no Kwai com reposição de 365 dias. Preço ao vivo em reais, pagamento com Pix ou cartão, só o link do perfil, sem senha.",
    intro: "Comprar seguidores no Kwai na FollowMe leva poucos minutos: cole o link público do perfil, escolha a quantidade e pague com Pix ou cartão. {rate} Os seguidores são brasileiros, a opção tem reposição de 365 dias e a entrega começa logo após o pagamento, sem senha e sem instalar aplicativo.",
    steps: [
      "Abra seu perfil no Kwai e copie o link de compartilhar.",
      "Confira se a conta está pública.",
      "Escolha a quantidade de seguidores na tabela.",
      "Pague com Pix ou cartão e confirme o pedido.",
      "Acompanhe a entrega no painel da FollowMe.",
    ],
    comparison: "Seguidores ficam no perfil e mudam a primeira impressão de quem chega. Curtidas e visualizações ficam em cada vídeo e são pedidas separado.",
    faq: [
      { q: "Os seguidores são brasileiros?", a: "Sim. O serviço desta página entrega perfis brasileiros, o que combina com conteúdo em português." },
      { q: "O que é a reposição de 365 dias?", a: "Se parte dos seguidores cair dentro de um ano, você pede reposição na página do pedido, sem pagar de novo." },
      { q: "Preciso passar minha senha do Kwai?", a: "Não. O pedido usa só o link público do perfil. Ninguém da FollowMe pede senha ou código." },
      { q: "Qual a quantidade mínima?", a: "O mínimo e o máximo aparecem na tabela ao vivo. Dá para começar com pouco e aumentar depois." },
      { q: "Ajuda a monetizar no Kwai?", a: "Os programas de ganho do Kwai têm regras próprias, que mudam com o tempo. Seguidores ajudam na credibilidade, mas não substituem conteúdo e visualizações reais." },
      { q: "Posso dividir entre duas contas?", a: "Faça um pedido para cada perfil. Cada pedido vale para um link." },
    ],
    sections: [
      { heading: "Por que crescer no Kwai", paragraphs: [
        "O Kwai é um dos aplicativos de vídeo curto mais usados no Brasil, principalmente fora das capitais, e tem público fiel para humor, música, receitas, histórias e vendas. Quem chega a um perfil novo decide em segundos se vale seguir, e o número de seguidores pesa nessa decisão. Um perfil com base de seguidores brasileiros passa mais confiança para quem está assistindo do outro lado da tela.",
      ] },
      { heading: "Seguidores brasileiros com reposição longa", paragraphs: [
        "O serviço desta página entrega perfis do Brasil e vem com reposição de 365 dias, um prazo bem maior do que o comum. Isso protege o número caso o Kwai faça limpeza de contas durante o ano. Para quem publica em português, vende para o Brasil ou quer fechar parceria com marca nacional, a origem brasileira deixa o perfil coerente com o conteúdo.",
      ] },
      { heading: "Quantidade que parece natural", paragraphs: [
        "Olhe a média de visualizações dos seus vídeos antes de decidir. Um perfil com poucos vídeos e milhares de seguidores chama atenção pelo motivo errado. Começar com um pacote moderado, publicar com frequência e fazer outro pedido quando os vídeos crescerem mantém tudo proporcional, e o perfil parece ter crescido de forma orgânica.",
      ] },
      { heading: "Conteúdo que segura os novos seguidores", paragraphs: [
        "Fixe os três vídeos que melhor explicam o seu perfil, escreva uma bio dizendo o que você posta e poste em horários parecidos para o público se acostumar. Responda comentários e aproveite as tendências de som do próprio Kwai. Seguidores abrem a porta, mas é a constância que transforma visitante em fã.",
      ] },
      { heading: "Regras do Kwai", paragraphs: [
        "O Kwai tem termos e políticas próprios e pode remover contas ou interações que considera inautênticas. Use os seguidores como impulso para um perfil real, com conteúdo seu, mantenha a conta pública durante a entrega e nunca passe senha a terceiros. Os termos estão no link abaixo.",
      ] },
      { heading: "Kwai no Brasil inteiro", paragraphs: [
        "O Kwai tem público forte no Nordeste, no Norte e no interior de todos os estados, muitas vezes entre pessoas que usam pouco o Instagram. Isso faz dele uma vitrine importante para comerciantes locais, músicos de forró, sertanejo e brega, criadores de humor regional, vendedores de produtos naturais e pequenos negócios de cidade pequena. Seguidores brasileiros combinam com esse público e com a linguagem do conteúdo. Para tirar proveito do impulso, grave com o jeito de falar da sua região, mostre o seu dia a dia e use os sons que estão em alta no próprio aplicativo. Pague com Pix, que é o meio mais rápido, e acompanhe a entrega no painel. Quando o perfil ganhar ritmo, divulgue o Kwai nos seus grupos de WhatsApp para trazer também seguidores que já conhecem você. Assim o número inicial vira comunidade de verdade e o perfil passa a crescer sem depender só de pedidos.",
      ] },
    ],
    sources: [src.kwaiLegal],
  }),
  page({
    ...kwai,
    metric: "likes",
    locale: "pt",
    group: "kwai-likes",
    title: "Comprar curtidas no Kwai",
    description: "Compre curtidas brasileiras no Kwai com reposição de 30 dias. Preço ao vivo em reais por mil, Pix ou cartão, só o link do vídeo, sem senha.",
    intro: "Para comprar curtidas no Kwai na FollowMe, copie o link público do vídeo, escolha a quantidade e pague com Pix ou cartão: as curtidas brasileiras começam a chegar logo após o pagamento e têm reposição de 30 dias. {rate} Não é preciso senha nem conectar a conta.",
    steps: [
      "Abra o vídeo no Kwai e toque em compartilhar para copiar o link.",
      "Escolha a quantidade de curtidas na tabela.",
      "Pague com Pix ou cartão.",
      "Confirme o pedido com o link do vídeo.",
      "Acompanhe as curtidas subindo no próprio vídeo.",
    ],
    comparison: "Curtidas mostram aprovação num vídeo. Visualizações mostram alcance. Seguidores ficam no perfil. São três pedidos diferentes.",
    faq: [
      { q: "As curtidas são de perfis brasileiros?", a: "Sim. O serviço desta página entrega curtidas de perfis do Brasil." },
      { q: "Tem reposição?", a: "Tem reposição de 30 dias. Se o número cair nesse prazo, peça a reposição na página do pedido." },
      { q: "Posso colocar em vídeo antigo?", a: "Pode, desde que esteja público. Em vídeo recente o número combina melhor com as visualizações." },
      { q: "Quantas curtidas pedir?", a: "Use as visualizações do vídeo como referência. Curtidas bem menores que as visualizações parecem naturais." },
      { q: "Preciso passar senha?", a: "Não. Só o link público do vídeo." },
      { q: "Dá para juntar com visualizações?", a: "Dá. Faça um pedido de curtidas e outro de visualizações para o mesmo link." },
    ],
    sections: [
      { heading: "Para que servem curtidas no Kwai", paragraphs: [
        "No Kwai, o número de curtidas aparece do lado do vídeo e é uma das primeiras coisas que quem está rolando o feed vê. Vídeo com muitas curtidas parece aprovado por outras pessoas e ganha alguns segundos a mais de atenção, que é o que decide se alguém assiste até o fim. Criadores, lojas e artistas usam curtidas para dar força aos vídeos mais importantes.",
      ] },
      { heading: "Em quais vídeos colocar", paragraphs: [
        "Concentre as curtidas nos vídeos que carregam sua mensagem principal: o vídeo de apresentação, o lançamento de uma música, a demonstração do produto ou o vídeo que já começou a ir bem sozinho. Espalhar curtidas por todos os vídeos rende menos do que reforçar poucos vídeos estratégicos.",
      ] },
      { heading: "Mantenha a proporção", paragraphs: [
        "Um vídeo com poucas visualizações e milhares de curtidas parece estranho. Compare as curtidas com as visualizações e, se o vídeo ainda tem pouco alcance, peça visualizações junto. Números proporcionais deixam o vídeo com cara de sucesso de verdade.",
      ] },
      { heading: "Curtida puxa conversa", paragraphs: [
        "Curtida é o primeiro sinal, mas os comentários seguram o público. Termine o vídeo com uma pergunta, responda os comentários com vídeo e use sons em alta no Kwai. Quando a pessoa sente que tem alguém do outro lado, ela volta para o próximo vídeo.",
      ] },
      { heading: "Uso responsável", paragraphs: [
        "O Kwai pode remover interações que considera inautênticas, conforme os termos da plataforma. Use as curtidas como impulso para conteúdo próprio e verdadeiro, mantenha o vídeo público durante a entrega e nunca passe sua senha. Os termos estão no link abaixo.",
      ] },
      { heading: "Quem mais usa curtidas no Kwai", paragraphs: [
        "No Kwai, quem mais procura curtidas são criadores de humor, cantores lançando música, vendedores mostrando produto, perfis de receita caseira e páginas de notícia da cidade. Em todos esses casos, o vídeo precisa parecer aprovado nos primeiros minutos para segurar quem está rolando o feed. Um exemplo: um cantor de piseiro do interior da Bahia lança um clipe, pede curtidas e visualizações no mesmo vídeo e divulga o link no grupo de fãs. O vídeo chega com números coerentes e quem vem do grupo encontra um lançamento que parece estar dando certo. Faça o mesmo com o seu conteúdo principal: escolha um vídeo, peça curtidas proporcionais às visualizações e divulgue o link nos seus contatos. Pague com Pix e acompanhe a entrega no painel da FollowMe. Depois de alguns dias, compare as curtidas reais que chegaram com as dos seus outros vídeos para saber se o tema merece continuação. Esse histórico mostra qual tipo de vídeo o seu público aprova e ajuda a escolher com calma onde colocar o próximo pedido de curtidas.",
      ] },
    ],
    sources: [src.kwaiLegal],
  }),
  page({
    ...kwai,
    metric: "views",
    locale: "pt",
    group: "kwai-views",
    title: "Comprar visualizações no Kwai",
    description: "Compre visualizações brasileiras no Kwai para qualquer vídeo público. Preço ao vivo em reais por mil, Pix ou cartão, início rápido e sem senha.",
    intro: "Comprar visualizações no Kwai na FollowMe pede só o link público do vídeo e a quantidade: as visualizações vêm de perfis brasileiros e começam logo após o pagamento com Pix ou cartão. {rate} É o jeito mais barato de dar alcance inicial a um vídeo novo, sem senha e sem instalar nada.",
    steps: [
      "Copie o link público do vídeo no Kwai.",
      "Escolha a quantidade de visualizações na tabela.",
      "Pague com Pix ou cartão.",
      "Confirme o pedido.",
      "Confira o contador de visualizações no vídeo.",
    ],
    comparison: "Visualização mede quantas vezes o vídeo foi visto. Curtida mede aprovação. Para o vídeo parecer completo, os dois números precisam combinar.",
    faq: [
      { q: "As visualizações são brasileiras?", a: "Sim. O serviço desta página entrega visualizações de perfis do Brasil." },
      { q: "Quanto tempo demora?", a: "O tempo médio de início está na tabela. Na maioria dos pedidos a entrega começa em minutos." },
      { q: "Serve para vídeo antigo?", a: "Serve, desde que o vídeo esteja público." },
      { q: "Quantas visualizações pedir?", a: "Olhe a média dos seus vídeos e peça um número que faça sentido para o seu perfil, sem saltos enormes." },
      { q: "Preciso passar senha?", a: "Não. O pedido usa só o link público do vídeo." },
      { q: "Visualização vira dinheiro no Kwai?", a: "Os programas de ganho do Kwai têm regras próprias sobre quais visualizações contam. Não conte com visualizações compradas para monetização." },
    ],
    sections: [
      { heading: "Por que o contador de visualizações pesa", paragraphs: [
        "No Kwai, o número de visualizações aparece no vídeo e no perfil, e as pessoas usam esse número para decidir se vale assistir. Vídeo novo com poucas visualizações costuma ser pulado; o mesmo vídeo com um contador alto parece ter chamado a atenção de muita gente. Por isso as visualizações são o primeiro empurrão que muitos criadores dão num vídeo recém-publicado.",
      ] },
      { heading: "O melhor momento para pedir", paragraphs: [
        "As primeiras horas depois de publicar são as que mais contam. Fazer o pedido logo após postar deixa o vídeo com um contador forte enquanto ele ainda aparece para os seus seguidores. Em vídeos antigos, o pedido ajuda principalmente quando o vídeo está fixado no perfil ou vai ser divulgado em outro lugar.",
      ] },
      { heading: "Visualizações e curtidas juntas", paragraphs: [
        "Um vídeo com muitas visualizações e quase nenhuma curtida também chama atenção. A combinação mais natural é pedir visualizações e um número menor de curtidas no mesmo vídeo. Assim as estatísticas contam a mesma história: muita gente viu e uma parte gostou.",
      ] },
      { heading: "Faça o vídeo segurar quem chega", paragraphs: [
        "O gancho dos primeiros dois segundos decide se a pessoa fica. Comece pelo momento mais forte, use legenda na tela para quem assiste sem som e termine com um convite para seguir ou comentar. Visualizações trazem a pessoa até o vídeo; o conteúdo faz ela ficar.",
      ] },
      { heading: "Regras e cuidados", paragraphs: [
        "O Kwai tem termos próprios e pode desconsiderar visualizações que julga inautênticas, inclusive para os programas de ganho. Use as visualizações como impulso para conteúdo verdadeiro, deixe o vídeo público durante a entrega e nunca passe sua senha. Os termos estão no link abaixo.",
      ] },
      { heading: "Kwai para negócio local", paragraphs: [
        "Muitos negócios de cidade pequena descobriram no Kwai um jeito barato de aparecer: a padaria que mostra o pão saindo do forno, a loja de celular que faz unboxing, a oficina que filma o antes e depois, o salão que mostra o penteado pronto. Para esses vídeos, visualizações iniciais ajudam o conteúdo a parecer procurado quando o cliente da região encontra o perfil. Escreva na legenda o nome da cidade e do bairro, porque é assim que as pessoas procuram serviço perto de casa, e coloque o WhatsApp na bio. Pague com Pix, faça o pedido logo depois de postar e repita a estratégia nos vídeos que mostram o produto mais vendido. Com o tempo, acompanhe quais vídeos trazem mensagens de clientes e grave mais vídeos daquele tipo. Visualização boa é a que termina em conversa no WhatsApp e em venda no balcão. Guarde também os vídeos que mais trouxeram clientes e fixe no perfil, para que cada novo visitante veja primeiro o que mais convence.",
      ] },
    ],
    sources: [src.kwaiLegal],
  }),
];
