import type { GroupCopy } from "../overrides";

const yppSource = {
  name: "YouTube Help · YouTube Partner Program overview",
  url: "https://support.google.com/youtube/answer/72851",
};
const tiktokRewards = {
  name: "TikTok · Creator Rewards Program",
  url: "https://support.tiktok.com/en/business-and-creator/creator-rewards-program/creator-rewards-program",
};

export const earnings: GroupCopy = {
  group: "earnings",
  en: {
    intro:
      "This free calculator estimates what a TikTok or YouTube video could pay you. Multiply eligible views by your RPM, the revenue per thousand views shown in your creator dashboard, and divide by one thousand. Change the inputs to compare a slow week, a normal week and a viral week in seconds.",
    steps: [
      "Open your TikTok Studio or YouTube Studio analytics for the period you want to model.",
      "Copy the number of eligible or qualified views, not the raw view counter.",
      "Copy the RPM your dashboard shows for the same platform and the same dates.",
      "Enter both numbers and read the estimate in the currency of your dashboard.",
      "Change only one input at a time to see which lever moves your income most.",
    ],
    faq: [
      { q: "What is RPM?", a: "RPM means revenue per mille: what you actually earned for every thousand views after the platform's share. It is different from CPM, which is what advertisers pay." },
      { q: "Why is my estimate higher than my payout?", a: "Only eligible views earn money. Short views, views from regions without ads or views that fail the program rules do not count, so the payout follows the eligible total." },
      { q: "Do I need to be in a monetization program first?", a: "Yes. TikTok pays through the Creator Rewards Program and YouTube through the YouTube Partner Program. Each one has its own entry requirements and review." },
      { q: "Can I compare TikTok and YouTube with one calculator?", a: "Yes, run the calculation twice with each platform's own views and RPM. Mixing the views of one platform with the RPM of the other gives a meaningless number." },
      { q: "Does buying views raise my earnings?", a: "Purchased views are not a reliable path to revenue. Both platforms filter views they consider invalid, and YouTube's fake engagement policy can remove them. Plan earnings around views your audience generates." },
    ],
    sections: [
      { heading: "The formula behind the number", paragraphs: [
        "The calculator uses one line of arithmetic: eligible views divided by one thousand, multiplied by RPM. If a video collected 250,000 eligible views and your dashboard RPM is 0.60, the estimate is 250 times 0.60, which equals 150 in your payout currency. Nothing else is hidden in the result. That transparency matters, because many online calculators inflate numbers with optimistic default rates. Here the RPM always comes from you, so the answer reflects your channel, your niche and your audience.",
      ] },
      { heading: "Where creators usually get it wrong", paragraphs: [
        "The most common mistake is typing the public view counter. TikTok's Creator Rewards Program pays on qualified views, which exclude very short watches and some traffic sources. YouTube pays on monetized playbacks, and Shorts revenue is pooled differently from long videos. The second mistake is borrowing an RPM from a blog post about another niche. Finance and software channels often earn far more per thousand views than entertainment or gaming. Your own analytics already contain the right number, so use it.",
      ] },
      { heading: "Use scenarios to plan content", paragraphs: [
        "Run the calculation for your median video, your best video of the quarter and a realistic target. The gap between the three tells you whether the next big step is more uploads, longer watch time or a niche with stronger advertisers. Keep a short log with the date, the platform and the result, so next month you can compare like with like. When you pitch a sponsor, real dashboard numbers beat any estimate.",
      ] },
      { heading: "From estimate to growth", paragraphs: [
        "Earnings follow reach, and reach follows content people finish. If you also use FollowMe to give a new upload extra visibility, label that campaign in your notes and keep it out of the revenue model, because the programs decide which views qualify. Start with the official requirements linked on this page, then use the calculator to set goals you can actually measure.",
      ] },
      { heading: "Program entry rules at a glance", paragraphs: [
        "YouTube's Partner Program asks for 1,000 subscribers plus 4,000 public watch hours in the last twelve months, or 1,000 subscribers plus 10 million public Shorts views in ninety days. TikTok's Creator Rewards Program asks for an adult account, 10,000 followers, 100,000 views in the last thirty days and videos longer than one minute. Rules change, so confirm them on the official pages linked below before you plan.",
      ] },
    ],
    sources: [tiktokRewards, yppSource],
  },
  pt: {
    intro:
      "Esta calculadora grátis estima quanto um vídeo no TikTok ou no YouTube pode render. Multiplique as visualizações elegíveis pelo seu RPM, a receita por mil visualizações que aparece no painel de criador, e divida por mil. Troque os números e compare em segundos uma semana fraca, uma normal e uma viral.",
    steps: [
      "Abra o TikTok Studio ou o YouTube Studio no período que você quer simular.",
      "Copie as visualizações elegíveis ou qualificadas, não o contador público.",
      "Copie o RPM que o painel mostra para a mesma rede e as mesmas datas.",
      "Digite os dois números e leia a estimativa na moeda do seu painel.",
      "Mude um dado por vez para descobrir o que mais pesa no seu ganho.",
    ],
    faq: [
      { q: "O que é RPM?", a: "RPM é a receita por mil visualizações que chega para você depois da parte da plataforma. É diferente do CPM, que é quanto o anunciante paga." },
      { q: "Por que a estimativa ficou maior que o pagamento?", a: "Só visualizações elegíveis geram dinheiro. Exibições muito curtas, de regiões sem anúncio ou fora das regras do programa ficam de fora do cálculo da plataforma." },
      { q: "Preciso estar num programa de monetização?", a: "Sim. O TikTok paga pelo Programa de Recompensas para Criadores e o YouTube pelo Programa de Parcerias. Cada um tem requisitos de entrada e análise próprios." },
      { q: "Dá para comparar TikTok e YouTube?", a: "Dá, rodando o cálculo duas vezes, cada um com as visualizações e o RPM da própria rede. Misturar dados das duas plataformas gera um número sem sentido." },
      { q: "Comprar visualizações aumenta o meu ganho?", a: "Não é um caminho confiável para receita. As duas redes filtram visualizações que consideram inválidas, e o YouTube remove engajamento falso. Planeje o ganho com a audiência real." },
    ],
    sections: [
      { heading: "A conta por trás do resultado", paragraphs: [
        "A calculadora faz uma conta só: visualizações elegíveis divididas por mil, vezes o RPM. Se um vídeo teve 250 mil visualizações elegíveis e o seu RPM é 0,60, a estimativa é 250 vezes 0,60, ou seja, 150 na moeda do seu painel. Não existe taxa escondida nem valor padrão otimista. Quem informa o RPM é você, então o resultado reflete o seu canal, o seu nicho e o seu público, e não a média de um blog qualquer.",
      ] },
      { heading: "Os erros mais comuns de quem calcula", paragraphs: [
        "O erro número um é usar o contador público. O programa do TikTok paga por visualizações qualificadas, que descartam exibições curtas e algumas origens de tráfego. O YouTube paga por reproduções monetizadas, e o Shorts divide receita de outro jeito. O segundo erro é copiar o RPM de outro nicho: canais de finanças e tecnologia costumam render bem mais por mil do que humor ou games. O número certo já está no seu painel.",
      ] },
      { heading: "Simule cenários para planejar conteúdo", paragraphs: [
        "Calcule o vídeo mediano, o melhor vídeo do trimestre e uma meta realista. A distância entre os três mostra se o próximo passo é postar mais, prender a atenção por mais tempo ou falar de um tema que atrai anunciantes melhores. Anote data, rede e resultado para comparar no mês seguinte. Na hora de negociar com marcas, número real do painel vale mais que qualquer estimativa.",
      ] },
      { heading: "Da estimativa ao crescimento", paragraphs: [
        "Ganho vem de alcance, e alcance vem de vídeo que as pessoas assistem até o fim. Se você também usa a FollowMe para dar visibilidade extra a um lançamento, marque essa campanha nas suas anotações e deixe-a fora da previsão de receita, porque quem decide o que conta são os programas. Leia os requisitos oficiais nos links desta página e use a calculadora para definir metas que dá para medir.",
      ] },
      { heading: "Requisitos dos programas em resumo", paragraphs: [
        "O Programa de Parcerias do YouTube pede 1.000 inscritos e 4.000 horas públicas de exibição nos últimos doze meses, ou 1.000 inscritos e 10 milhões de visualizações públicas de Shorts em noventa dias. O programa do TikTok pede conta de maior de idade, 10 mil seguidores, 100 mil visualizações nos últimos trinta dias e vídeos com mais de um minuto. As regras mudam, então confira nas páginas oficiais linkadas abaixo.",
      ] },
    ],
    sources: [tiktokRewards, yppSource],
  },
  es: {
    intro:
      "Esta calculadora gratis estima cuánto puede pagarte un video de TikTok o YouTube. Multiplica las vistas válidas por tu RPM, el ingreso por cada mil vistas que muestra tu panel de creador, y divide entre mil. Cambia los datos y compara al instante una semana floja, una normal y una viral.",
    steps: [
      "Abre TikTok Studio o YouTube Studio en el periodo que quieres simular.",
      "Copia las vistas válidas o calificadas, no el contador público.",
      "Copia el RPM que muestra tu panel para la misma red y las mismas fechas.",
      "Escribe los dos números y lee la estimación en la moneda de tu panel.",
      "Cambia un dato a la vez para ver qué palanca mueve más tus ingresos.",
    ],
    faq: [
      { q: "¿Qué es el RPM?", a: "RPM es el ingreso por cada mil vistas que te queda después de la parte de la plataforma. No es lo mismo que el CPM, que es lo que paga el anunciante." },
      { q: "¿Por qué mi estimación supera el pago real?", a: "Solo pagan las vistas válidas. Las reproducciones muy cortas, las de países sin anuncios o las que no cumplen las reglas del programa quedan fuera." },
      { q: "¿Necesito estar en un programa de monetización?", a: "Sí. TikTok paga mediante el Programa de Recompensas para Creadores y YouTube mediante el Programa de Socios. Cada uno tiene requisitos y revisión propios." },
      { q: "¿Puedo comparar TikTok y YouTube?", a: "Sí, haciendo el cálculo dos veces con las vistas y el RPM de cada red. Mezclar datos de ambas plataformas da un número sin sentido." },
      { q: "¿Comprar vistas aumenta mis ingresos?", a: "No es una vía fiable. Ambas redes filtran las vistas que consideran inválidas y YouTube elimina la interacción falsa. Planifica tus ingresos con la audiencia real." },
    ],
    sections: [
      { heading: "La fórmula detrás del resultado", paragraphs: [
        "La calculadora hace una sola operación: vistas válidas entre mil, por el RPM. Si un video tuvo 250 mil vistas válidas y tu RPM es 0,60, la estimación es 250 por 0,60, es decir 150 en la moneda de tu panel. No hay tarifas ocultas ni valores por defecto inflados. El RPM lo pones tú, así que el resultado refleja tu canal, tu nicho y tu público, no un promedio sacado de internet.",
      ] },
      { heading: "Los errores más comunes", paragraphs: [
        "El primer error es usar el contador público. El programa de TikTok paga por vistas calificadas, que descartan reproducciones cortas y algunas fuentes de tráfico. YouTube paga por reproducciones monetizadas y los Shorts reparten ingresos de otra forma. El segundo error es copiar el RPM de otro nicho: finanzas y tecnología suelen pagar mucho más por mil que humor o videojuegos. El número correcto ya está en tu panel.",
      ] },
      { heading: "Simula escenarios para planificar", paragraphs: [
        "Calcula tu video promedio, tu mejor video del trimestre y una meta realista. La diferencia entre los tres te dice si conviene publicar más, retener más tiempo de visualización o elegir temas con mejores anunciantes. Apunta la fecha, la red y el resultado para comparar el mes siguiente. Al negociar con marcas, los datos reales del panel valen más que cualquier estimación.",
      ] },
      { heading: "De la estimación al crecimiento", paragraphs: [
        "Los ingresos siguen al alcance, y el alcance sigue a los videos que la gente termina de ver. Si además usas FollowMe para dar visibilidad extra a un lanzamiento, marca esa campaña en tus notas y déjala fuera del cálculo de ingresos, porque son los programas quienes deciden qué vistas cuentan. Revisa los requisitos oficiales enlazados aquí y usa la calculadora para fijar metas medibles.",
      ] },
      { heading: "Requisitos de los programas en resumen", paragraphs: [
        "El Programa de Socios de YouTube pide 1.000 suscriptores y 4.000 horas públicas de visualización en los últimos doce meses, o 1.000 suscriptores y 10 millones de vistas públicas de Shorts en noventa días. El programa de TikTok pide una cuenta de mayor de edad, 10 mil seguidores, 100 mil vistas en los últimos treinta días y videos de más de un minuto. Las reglas cambian, así que confírmalas en las páginas oficiales enlazadas abajo.",
      ] },
    ],
    sources: [tiktokRewards, yppSource],
  },
};

export const caption: GroupCopy = {
  group: "caption",
  en: {
    intro:
      "Paste your caption and this free counter shows the exact number of characters, including spaces, line breaks, hashtags and emoji. Use it before posting on Instagram, TikTok or YouTube so your text is not cut, your hook stays visible and every hashtag you planned actually makes it into the post.",
    steps: [
      "Write or paste the full caption, exactly as you will publish it.",
      "Check the count against the limit of the network you are posting to.",
      "Move the hook into the first line, before the text collapses behind more.",
      "Trim filler words and repeated hashtags until the count fits with room to spare.",
    ],
    faq: [
      { q: "What is the Instagram caption limit?", a: "Instagram accepts captions up to 2,200 characters. Only the first line or two show in the feed before the more link, so open with the strongest sentence." },
      { q: "How long can a TikTok caption be?", a: "TikTok captions can reach 4,000 characters. Long captions work for tutorials and recipes, but the first words still decide whether people keep reading." },
      { q: "What about YouTube titles and descriptions?", a: "YouTube titles accept 100 characters and descriptions up to 5,000. Put the search phrase early in the title and the key links in the first lines of the description." },
      { q: "Why does my count differ from the app?", a: "This tool counts Unicode code points. Some joined emoji contain several code points, and each app may apply its own counting rule, so leave a small margin." },
      { q: "Do hashtags count as characters?", a: "Yes. The hash sign, the letters and the spaces between tags all count toward the limit, so long tag lists eat into the room for your message." },
    ],
    sections: [
      { heading: "Why caption length matters", paragraphs: [
        "A caption has two jobs: stop the scroll and push people to act. The feed only shows the opening before it collapses the text, so the first sentence carries most of the weight. Knowing the exact count helps you keep the hook short, place the call to action where people will see it and avoid the error message that appears when a caption is over the limit right as you hit publish.",
      ] },
      { heading: "How this counter works", paragraphs: [
        "The tool counts every Unicode code point in the box: letters, numbers, spaces, punctuation, line breaks and emoji. Nothing is sent to a server, so drafts stay on your device. Because some emoji, such as flags or skin tone variants, combine several code points, the count can be slightly higher than what an app displays. Leave a margin of a few characters when you are close to the limit.",
      ] },
      { heading: "A quick editing routine", paragraphs: [
        "Paste the draft, read only the first line and ask whether it makes sense on its own. Then cut adjectives that do not add information, merge sentences that repeat the same idea and keep hashtags specific to the post. Check the count again and publish. This routine takes a minute and makes captions easier to read on a phone.",
      ] },
      { heading: "Pair a strong caption with early momentum", paragraphs: [
        "A clear caption helps the people who see your post decide to like, save or comment. If you are launching an important post, a FollowMe likes or views package can add early activity while your audience discovers it. Keep the caption focused on the real message so new visitors understand the post quickly.",
      ] },
      { heading: "Other limits worth remembering", paragraphs: [
        "Captions are not the only field with a ceiling. An Instagram bio holds 150 characters, a TikTok bio 80 and a YouTube title 100. Usernames, link stickers and comment replies have their own rules too. Paste any of these texts into the counter to check them before you update your profile, and keep a short list of your best opening lines so you can reuse the structure that works.",
      ] },
    ],
  },
  pt: {
    intro:
      "Cole a legenda e este contador grátis mostra o número exato de caracteres, contando espaços, quebras de linha, hashtags e emojis. Use antes de postar no Instagram, no TikTok ou no YouTube para o texto não ser cortado, o gancho aparecer logo de cara e todas as hashtags planejadas entrarem no post.",
    steps: [
      "Escreva ou cole a legenda completa, exatamente como vai publicar.",
      "Compare a contagem com o limite da rede onde vai postar.",
      "Leve o gancho para a primeira linha, antes do texto recolher em mais.",
      "Corte palavras de enchimento e hashtags repetidas até sobrar folga.",
    ],
    faq: [
      { q: "Qual o limite de legenda do Instagram?", a: "O Instagram aceita até 2.200 caracteres. No feed aparecem só a primeira ou as duas primeiras linhas antes do mais, então abra com a frase mais forte." },
      { q: "Quantos caracteres cabem no TikTok?", a: "A legenda do TikTok chega a 4.000 caracteres. Texto longo funciona para tutorial e receita, mas as primeiras palavras continuam decidindo se a pessoa lê o resto." },
      { q: "E no título e na descrição do YouTube?", a: "O título aceita 100 caracteres e a descrição até 5.000. Coloque a frase de busca no começo do título e os links importantes nas primeiras linhas da descrição." },
      { q: "Por que a contagem é diferente do aplicativo?", a: "A ferramenta conta pontos de código Unicode. Alguns emojis compostos têm vários pontos, e cada aplicativo usa a própria regra, então deixe uma pequena margem." },
      { q: "Hashtag conta como caractere?", a: "Conta. O símbolo, as letras e os espaços entre as tags entram no limite, então listas longas de hashtags tiram espaço da sua mensagem." },
    ],
    sections: [
      { heading: "Por que o tamanho da legenda importa", paragraphs: [
        "A legenda tem duas missões: parar a rolagem e levar a pessoa a agir. O feed mostra só o começo antes de recolher o texto, então a primeira frase carrega quase todo o peso. Saber a contagem exata ajuda a manter o gancho curto, colocar a chamada para ação onde ela é vista e evitar o aviso de limite estourado justo na hora de publicar.",
      ] },
      { heading: "Como o contador funciona", paragraphs: [
        "A ferramenta conta cada ponto de código Unicode da caixa: letras, números, espaços, pontuação, quebras de linha e emojis. Nada é enviado para servidor, o rascunho fica no seu aparelho. Como alguns emojis, como bandeiras e variações de tom de pele, juntam vários pontos, a contagem pode ficar um pouco acima da do aplicativo. Perto do limite, deixe alguns caracteres de folga.",
      ] },
      { heading: "Uma rotina rápida de edição", paragraphs: [
        "Cole o rascunho, leia só a primeira linha e veja se ela faz sentido sozinha. Depois corte adjetivos que não informam nada, junte frases que repetem a mesma ideia e mantenha hashtags específicas do post. Confira a contagem de novo e publique. Leva um minuto e deixa a legenda muito mais fácil de ler no celular.",
      ] },
      { heading: "Legenda forte com impulso inicial", paragraphs: [
        "Uma legenda clara ajuda quem vê o post a curtir, salvar ou comentar. Se for um post importante de lançamento, um pacote de curtidas ou visualizações da FollowMe pode trazer movimento logo no início enquanto o seu público descobre o conteúdo. Mantenha a legenda focada na mensagem real para o visitante novo entender o post rápido.",
      ] },
      { heading: "Outros limites que vale lembrar", paragraphs: [
        "A legenda não é o único campo com teto. A bio do Instagram aceita 150 caracteres, a do TikTok 80 e o título do YouTube 100. Nome de usuário, figurinha de link e resposta a comentário têm regras próprias. Cole qualquer um desses textos no contador antes de atualizar o perfil e guarde uma lista das suas melhores frases de abertura para repetir a estrutura que funciona.",
      ] },
    ],
  },
  es: {
    intro:
      "Pega tu texto y este contador gratis muestra el número exacto de caracteres, con espacios, saltos de línea, hashtags y emojis. Úsalo antes de publicar en Instagram, TikTok o YouTube para que la descripción no se corte, el gancho se vea desde el inicio y entren todas las etiquetas que planeaste.",
    steps: [
      "Escribe o pega el texto completo, tal como lo vas a publicar.",
      "Compara el conteo con el límite de la red donde vas a publicar.",
      "Lleva el gancho a la primera línea, antes de que el texto se oculte tras más.",
      "Recorta relleno y hashtags repetidos hasta que quede margen.",
    ],
    faq: [
      { q: "¿Cuál es el límite de texto en Instagram?", a: "Instagram acepta hasta 2.200 caracteres. En el feed solo se ven la primera o las dos primeras líneas antes de más, así que empieza con la frase más fuerte." },
      { q: "¿Cuántos caracteres admite TikTok?", a: "La descripción de TikTok llega a 4.000 caracteres. Los textos largos sirven para tutoriales y recetas, pero las primeras palabras siguen decidiendo si la gente sigue leyendo." },
      { q: "¿Y el título y la descripción de YouTube?", a: "El título admite 100 caracteres y la descripción hasta 5.000. Pon la frase de búsqueda al inicio del título y los enlaces clave en las primeras líneas." },
      { q: "¿Por qué el conteo no coincide con la app?", a: "La herramienta cuenta puntos de código Unicode. Algunos emojis compuestos tienen varios, y cada app aplica su propia regla, así que deja un pequeño margen." },
      { q: "¿Los hashtags cuentan como caracteres?", a: "Sí. El símbolo, las letras y los espacios entre etiquetas cuentan para el límite, así que una lista larga le quita espacio a tu mensaje." },
    ],
    sections: [
      { heading: "Por qué importa la longitud", paragraphs: [
        "Una descripción tiene dos tareas: detener el scroll y llevar a la acción. El feed solo muestra el comienzo antes de ocultar el resto, así que la primera frase carga casi todo el peso. Conocer el conteo exacto ayuda a mantener el gancho corto, ubicar la llamada a la acción donde se ve y evitar el aviso de límite superado justo al publicar.",
      ] },
      { heading: "Cómo funciona el contador", paragraphs: [
        "La herramienta cuenta cada punto de código Unicode: letras, números, espacios, puntuación, saltos de línea y emojis. No se envía nada a ningún servidor, el borrador se queda en tu dispositivo. Como algunos emojis, como banderas o tonos de piel, combinan varios puntos, el conteo puede salir un poco más alto que en la app. Cerca del límite, deja unos caracteres libres.",
      ] },
      { heading: "Una rutina rápida de edición", paragraphs: [
        "Pega el borrador, lee solo la primera línea y comprueba si se entiende sola. Luego quita adjetivos que no aportan, une frases que repiten la misma idea y deja solo hashtags propios del post. Revisa el conteo otra vez y publica. Toma un minuto y hace que el texto se lea mucho mejor en el celular.",
      ] },
      { heading: "Un buen texto con impulso inicial", paragraphs: [
        "Una descripción clara ayuda a que quien ve el post dé like, guarde o comente. Si es un lanzamiento importante, un paquete de likes o vistas de FollowMe puede sumar actividad temprana mientras tu público lo descubre. Mantén el texto centrado en el mensaje real para que los visitantes nuevos entiendan el post rápido.",
      ] },
      { heading: "Otros límites que conviene recordar", paragraphs: [
        "La descripción no es el único campo con tope. La biografía de Instagram admite 150 caracteres, la de TikTok 80 y el título de YouTube 100. El nombre de usuario, el sticker de enlace y las respuestas a comentarios tienen sus propias reglas. Pega cualquiera de esos textos en el contador antes de actualizar tu perfil y guarda tus mejores frases de apertura para repetir la estructura que funciona.",
      ] },
    ],
  },
};

export const engagementEs: GroupCopy = {
  group: "engagement",
  es: {
    intro:
      "Esta calculadora gratis muestra tu tasa de interacción por publicación en segundos. Suma likes, comentarios y guardados de varios posts, divide entre el número de posts y entre tus seguidores, y multiplica por cien. Así comparas tu cuenta con la de otros creadores usando la misma regla.",
    steps: [
      "Elige un grupo de publicaciones del mismo periodo, por ejemplo las últimas diez.",
      "Suma las interacciones de esos posts usando siempre los mismos tipos de acción.",
      "Escribe el total, la cantidad de posts y tus seguidores actuales.",
      "Lee el porcentaje y guárdalo junto con la fecha para comparar el mes siguiente.",
    ],
    faq: [
      { q: "¿Qué es una buena tasa de interacción?", a: "Depende del tamaño y del nicho. Las cuentas pequeñas suelen tener tasas más altas que las grandes, así que compárate con perfiles de tamaño parecido." },
      { q: "¿Qué interacciones debo sumar?", a: "Elige un conjunto, por ejemplo likes y comentarios, y mantenlo siempre igual. Si un mes sumas guardados y otro no, los porcentajes dejan de ser comparables." },
      { q: "¿Puedo usar el alcance en lugar de los seguidores?", a: "Esta fórmula usa seguidores. La tasa por alcance usa otro divisor y da otro número, así que no mezcles las dos al comparar." },
      { q: "¿Sirve para TikTok y YouTube?", a: "Sí, siempre que uses las interacciones y los seguidores o suscriptores de la misma red y del mismo periodo." },
      { q: "¿Las marcas miran esta métrica?", a: "Muchas sí, junto con alcance, audiencia y resultados de campañas anteriores. Lleva el porcentaje acompañado de los números que lo forman." },
    ],
    sections: [
      { heading: "La fórmula paso a paso", paragraphs: [
        "Supón que tres publicaciones recibieron 30, 50 y 40 interacciones. El total es 120. Divide 120 entre 3 y obtienes 40 interacciones por post. Si tienes 2.000 seguidores, 40 entre 2.000 da 0,02, y por cien da una tasa de 2 por ciento por publicación. Escribe 120, 3 y 2000 en la calculadora para comprobarlo. La herramienta hace la misma cuenta y evita errores de coma.",
      ] },
      { heading: "Compara muestras justas", paragraphs: [
        "Un post publicado hoy tuvo menos tiempo para sumar reacciones que uno de hace un mes. Compara publicaciones con una exposición parecida y anota si alguna tuvo pauta pagada o colaboración. Si tus seguidores cambiaron mucho durante el periodo, calcula cada post con los seguidores de su fecha para no castigar a los más antiguos.",
      ] },
      { heading: "Errores que distorsionan la tasa", paragraphs: [
        "El error más común es mezclar periodos: interacciones de un mes con seguidores de otro. El segundo es comparar un carrusel educativo con un sorteo, que atrae comentarios por obligación. El tercero es incluir publicaciones fijadas que llevan meses acumulando reacciones. Separa por formato, usa fechas cercanas y tu tasa reflejará de verdad cómo responde tu audiencia.",
      ] },
      { heading: "Qué hacer con el resultado", paragraphs: [
        "Mira el porcentaje junto con los números que lo forman. Revisa qué publicación generó más preguntas y conviértela en tu próximo video. Si en algún lanzamiento usas un paquete de likes de FollowMe, regístralo aparte para que la interacción orgánica siga siendo fácil de leer y sepas qué contenido funcionó por sí solo.",
      ] },
      { heading: "Úsala también con otras redes", paragraphs: [
        "La misma cuenta sirve para TikTok y YouTube si tomas las interacciones y los seguidores o suscriptores de la misma red. En YouTube, por ejemplo, suma likes y comentarios de tus últimos diez videos y divide entre diez y entre tus suscriptores. En TikTok puedes sumar también los compartidos, que suelen indicar contenido que la gente recomienda. Haz el cálculo cada mes con las mismas reglas, anota el resultado en una hoja simple y verás con claridad si tu contenido mejora de verdad o si solo cambió el tamaño de la cuenta.",
      ] },
    ],
  },
};
