import type { Draft } from "../content";

export default {
  "locale": "pt",
  "group": "engagement",
  "title": "Calculadora de taxa de engajamento",
  "slug": "tools/calculadora-de-taxa-de-engajamento",
  "kind": "tool",
  "intro": "A calculadora da FollowMe mostra quantas interações cada post recebeu, em média, em relação à base de seguidores. Some as ações observadas, informe a quantidade de publicações e a base do período. A ferramenta divide esses valores e multiplica por cem para expressar a relação em porcentagem.",
  "steps": [
    "Defina as ações e o conjunto de posts.",
    "Some as interações que atendem ao critério.",
    "Informe o número de publicações e a base do período.",
    "Leia o percentual junto da distribuição por receita."
  ],
  "comparison": "Esta fórmula usa seguidores. A taxa por alcance tem outro denominador.",
  "faq": [
    {
      "q": "Incluo todas as fotos do carrossel na quantidade de posts?",
      "a": "Conte uma publicação para o carrossel inteiro."
    },
    {
      "q": "Um seguidor pode gerar várias interações?",
      "a": "Pode curtir, comentar e salvar. Cada ação escolhida entra na soma."
    },
    {
      "q": "Qual base de seguidores usar?",
      "a": "Use uma referência observada no período dos posts e anote a data."
    },
    {
      "q": "Como comparo uma receita que foi impulsionada?",
      "a": "Marque a distribuição paga no relatório e procure uma comparação com exposição semelhante."
    },
    {
      "q": "Posso deixar o campo de seguidores em zero?",
      "a": "O cálculo exige uma base positiva porque divide as interações médias pelo número de seguidores."
    }
  ],
  "tool": "engagement",
  "sections": [
    {
      "heading": "Quais números colocar nos campos?",
      "paragraphs": [
        "Escolha um conjunto de publicações e decida se vai medir só curtidas ou também comentários, compartilhamentos e salvamentos. Mantenha o mesmo critério do começo ao fim. Some todas as ações e digite o resultado no primeiro campo. No segundo, informe quantas publicações entraram nessa soma. Um carrossel conta como um post, ainda que tenha diversas fotos. O último campo recebe o tamanho da base de seguidores usada como referência para esse conjunto."
      ]
    },
    {
      "heading": "Exemplo com uma sequência de receitas",
      "paragraphs": [
        "Imagine uma conta com mil e quinhentos seguidores que publicou quatro receitas. Juntas, elas tiveram cento e oitenta interações. A média é de quarenta e cinco ações por receita. Divida quarenta e cinco por mil e quinhentos e multiplique o resultado por cem. A taxa média é três por cento. Para reproduzir o exemplo, preencha os campos com 180, 4 e 1500. Você pode retirar uma receita da análise se descontar também todas as ações dessa publicação."
      ]
    },
    {
      "heading": "Como evitar que a média esconda uma diferença?",
      "paragraphs": [
        "Uma receita compartilhada por outro criador pode concentrar grande parte das reações. Confira como as ações se distribuíram antes de apresentar a média como desempenho típico. Também vale comparar posts que ficaram disponíveis por tempo semelhante. Anote a data em que contou os seguidores e marque as publicações com mídia paga. Se a base variou bastante entre as receitas, faça a conta individual com a referência correspondente a cada uma."
      ]
    },
    {
      "heading": "O que escrever junto do resultado?",
      "paragraphs": [
        "Registre a taxa, o número de posts e quais interações entraram no cálculo. Alguém que salvou e curtiu a receita contribuiu com duas ações quando ambas fazem parte da fórmula. Por isso a taxa não revela quantas pessoas diferentes reagiram. Se você compara curtidas de Instagram para um post específico, identifique qualquer intervenção no registro da análise. Para medir intenção de preparar a receita, observe também perguntas sobre os ingredientes, salvamentos e pedidos de substituição."
      ]
    },
    {
      "heading": "Use também no TikTok e no YouTube",
      "paragraphs": [
        "A mesma conta vale para TikTok e YouTube, desde que interações e seguidores ou inscritos venham da mesma rede e do mesmo período. Repita todo mês com as mesmas regras e você enxerga se o conteúdo está melhorando de verdade."
      ]
    }
  ],
  "platform": "instagram",
  "metric": "likes"
} satisfies Draft;
