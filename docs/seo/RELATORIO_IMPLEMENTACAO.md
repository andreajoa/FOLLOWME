# FollowMe — SEO/GEO de cauda longa: relatório de implementação (03/12/2026)

## O que foi feito
- **94 páginas geradas** pelo sistema SEO (EN/PT/ES), todas com texto editorial próprio: serviço/hub ≥ 600 palavras visíveis, guia ≥ 700, comparação ≥ 500, ferramenta ≥ 300 (fora menu, rodapé e tabela). Medido no HTML renderizado (crawl local de todas as URLs do sitemap).
- Cada página: H1 com a busca exata → resposta direta de 40–60 palavras com o **preço inicial ao vivo** do catálogo → linha “Atualizado em” → tabela de pacotes ao vivo → 4–6 seções H2 → comparação → passo a passo → 5–8 FAQs (FAQPage JSON-LD igual ao texto) → 6+ links internos.
- Nenhum preço fixo no texto (teste bloqueia moeda + dígito). Preços dos concorrentes só na tabela datada, com link da fonte, **conferidos ao vivo em 03/12/2026** (o do Top Fama tinha mudado e foi corrigido).
- Fontes oficiais citadas com honestidade: Diretrizes do Instagram, Integridade e Autenticidade do TikTok, elegibilidade do LIVE, política de engajamento falso do YouTube e requisitos do Programa de Parcerias. Nada de “100% seguro”, avaliação inventada ou monetização garantida.
- Similaridade (Jaccard 5-gramas) entre qualquer par de páginas < 0,30 (teste). Antes: até 0,88.
- Páginas EN país × métrica removidas do sitemap e redirecionadas **301** para `/en/buy-followers-<país>` (middleware + teste).
- Domínio sem www → 301 para `https://www.followm.click` (GET/HEAD, exceto /api). `/es` deixou de apontar para localhost; hreflang en/pt/es + es-MX/AR/CO/CL/PE.
- Páginas de venda originais (home, /en|/pt instagram/tiktok/youtube, FAQ, termos, API) preservadas; só os números fixos viraram preço ao vivo.

## Verificação (saída real)
- `npx tsc --noEmit` → OK
- `npx vitest run` → **60 passed (60)**
- `next build` → OK
- Crawl local das 114 URLs do sitemap: 94 páginas novas com 200 e 610+ palavras; as páginas antigas que dependem do banco dão 500 só localmente (sem banco).

## URLs e palavras visíveis (HTML renderizado)

### Inglês (EUA, Canadá, Reino Unido, Austrália) — 32 páginas

| URL | Palavras |
|---|---|
| `/en/alternatives/growvib` | 723 |
| `/en/best-smm-panel-global` | 1053 |
| `/en/buy-followers-australia` | 1069 |
| `/en/buy-followers-canada` | 1058 |
| `/en/buy-followers-uk` | 1084 |
| `/en/buy-followers-usa` | 1089 |
| `/en/buy-followers-with-a-credit-card` | 816 |
| `/en/buy-instagram-comments` | 815 |
| `/en/buy-instagram-followers` | 881 |
| `/en/buy-instagram-followers-without-a-password` | 867 |
| `/en/buy-instagram-likes` | 849 |
| `/en/buy-instagram-reels-views` | 846 |
| `/en/buy-instagram-story-views` | 826 |
| `/en/buy-instagram-views` | 850 |
| `/en/buy-tiktok-followers` | 838 |
| `/en/buy-tiktok-likes` | 795 |
| `/en/buy-tiktok-views` | 841 |
| `/en/buy-youtube-likes` | 805 |
| `/en/buy-youtube-subscribers` | 833 |
| `/en/buy-youtube-views` | 816 |
| `/en/buy-youtube-watch-hours` | 842 |
| `/en/cheap-smm-panel-compare-costs` | 829 |
| `/en/guides` | 1170 |
| `/en/guides/how-many-followers-to-get-paid-on-tiktok` | 1060 |
| `/en/guides/is-it-safe-to-buy-instagram-followers` | 1072 |
| `/en/guides/which-youtube-watch-hours-count-towards-eligibi` | 1051 |
| `/en/smm-panel-api-for-catalog-and-order-status` | 829 |
| `/en/smm-panel-for-resellers` | 835 |
| `/en/tools/caption-character-counter` | 699 |
| `/en/tools/engagement-rate-calculator` | 610 |
| `/en/tools/tiktok-and-youtube-creator-earnings-calculator.h` | 802 |
| `/en/vs/folzora` | 773 |

### Português (Brasil) — 28 páginas

| URL | Palavras |
|---|---|
| `/pt/alternativas/sigai` | 745 |
| `/pt/api-de-painel-smm-para-catalogo-e-pedidos` | 843 |
| `/pt/comprar-comentarios-instagram` | 821 |
| `/pt/comprar-curtidas-instagram` | 848 |
| `/pt/comprar-curtidas-tiktok` | 821 |
| `/pt/comprar-curtidas-youtube` | 823 |
| `/pt/comprar-horas-de-exibicao-youtube` | 860 |
| `/pt/comprar-inscritos-youtube` | 873 |
| `/pt/comprar-seguidores-brasileiros-no-instagram` | 852 |
| `/pt/comprar-seguidores-com-pix` | 802 |
| `/pt/comprar-seguidores-instagram` | 851 |
| `/pt/comprar-seguidores-tiktok` | 858 |
| `/pt/comprar-visualizacoes-instagram` | 843 |
| `/pt/comprar-visualizacoes-reels-instagram` | 842 |
| `/pt/comprar-visualizacoes-stories-instagram` | 855 |
| `/pt/comprar-visualizacoes-tiktok` | 820 |
| `/pt/comprar-visualizacoes-youtube` | 829 |
| `/pt/guides` | 1180 |
| `/pt/guides/como-calcular-engajamento-por-seguidores` | 1073 |
| `/pt/guides/como-funciona-a-reposicao-de-seguidores` | 1086 |
| `/pt/guides/como-ganhar-seguidores-brasileiros-no-instagram` | 1097 |
| `/pt/painel-smm-barato` | 804 |
| `/pt/painel-smm-brasil` | 1080 |
| `/pt/painel-smm-para-revender-seguidores` | 855 |
| `/pt/tools/calculadora-de-ganhos-no-tiktok-e-youtube` | 794 |
| `/pt/tools/calculadora-de-taxa-de-engajamento` | 649 |
| `/pt/tools/contador-de-caracteres-de-legenda` | 696 |
| `/pt/vs/top-fama` | 747 |

### Espanhol (América Latina) — 34 páginas

| URL | Palavras |
|---|---|
| `/es/alternativas/ganareninsta` | 756 |
| `/es/api-de-panel-smm-para-catalogo-y-pedidos` | 880 |
| `/es/comprar-comentarios-instagram` | 834 |
| `/es/comprar-horas-de-reproduccion-youtube` | 880 |
| `/es/comprar-likes-instagram` | 857 |
| `/es/comprar-likes-tiktok` | 824 |
| `/es/comprar-likes-youtube` | 861 |
| `/es/comprar-seguidores-instagram` | 857 |
| `/es/comprar-seguidores-tiktok` | 855 |
| `/es/comprar-suscriptores-youtube` | 875 |
| `/es/comprar-vistas-de-historias-instagram` | 863 |
| `/es/comprar-vistas-instagram` | 847 |
| `/es/comprar-vistas-reels-instagram` | 872 |
| `/es/comprar-vistas-tiktok` | 831 |
| `/es/comprar-vistas-youtube` | 853 |
| `/es/guides` | 1201 |
| `/es/guides/como-comparar-seguidores-locales-y-globales.htm` | 1091 |
| `/es/guides/que-es-un-panel-smm` | 1076 |
| `/es/guides/que-vistas-de-tiktok-generan-ingresos` | 1088 |
| `/es/instagram` | 1062 |
| `/es/panel-smm-ar` | 1102 |
| `/es/panel-smm-barato` | 822 |
| `/es/panel-smm-cl` | 1103 |
| `/es/panel-smm-co` | 1095 |
| `/es/panel-smm-latino` | 1081 |
| `/es/panel-smm-mx` | 1097 |
| `/es/panel-smm-para-revendedores` | 855 |
| `/es/panel-smm-pe` | 1099 |
| `/es/tiktok` | 1048 |
| `/es/tools/calculadora-de-ingresos-de-tiktok-y-youtube` | 773 |
| `/es/tools/calculadora-de-tasa-de-interaccion` | 693 |
| `/es/tools/contador-de-caracteres-de-descripcion` | 702 |
| `/es/vs/sumafans` | 749 |
| `/es/youtube` | 1055 |

## Páginas removidas (301)
`/en/buy-{instagram-(followers|likes|views|reels-views|story-views|comments)|tiktok-(followers|likes|views)|youtube-(subscribers|views|likes|watch-hours)}-{usa|uk|canada|australia}` → `/en/buy-followers-{país}`.

## Pendências externas (prioridade)
1. **Google Search Console**: enviar `https://www.followm.click/sitemap.xml` e pedir indexação das 14 URLs antigas e dos hubs de país.
2. **Bing Webmaster Tools** (é o índice que o ChatGPT usa): importar do Search Console e enviar o sitemap; IndexNow já configurado (`scripts/indexnow.mjs`).
3. Presença independente: perfil da empresa no Trustpilot (sem avaliação comprada) e listas “best SMM panel”; comunidades de revenda só com conta da marca e sem spam.
4. Decidir com o André: serviços “Website Design” e “SEO” de preço muito alto aparecem no catálogo junto aos de redes sociais; nomes PT dizem “Brasileiros” e os EN não.

## Concorrentes conferidos ao vivo em 03/12/2026
| Concorrente | Item | Preço publicado |
|---|---|---|
| Folzora | 1.000 seguidores Instagram mundiais (reposição 30 dias) | 13.91 USD |
| GrowVib | 1.000 inscritos YouTube, tier Standard | 47.104 USD (como impresso) |
| sigaí | 1.000 seguidores brasileiros Instagram | 97,90 BRL |
| Top Fama | 1.000 curtidas Instagram mundiais R30 | 0,97 BRL |
| GanarEnInsta | Plano Básico México (assinatura, 10–20/dia) | 9 USD/mês |
| SumaFans | 1.000 seguidores Instagram Argentina (revisado 23/10/2026) | 16.990 ARS |

Pesquisa completa: `CONCORRENTES_2026-12.md` e `PALAVRAS_CHAVE_2026-12.md`.
