import type { AppLocale } from "../i18n";
import {
  guide,
  local,
  networks,
  type Platform,
  type Translation,
} from "./content";

import { directories } from "./hub-copy/directories";
import { spanishPlatforms } from "./hub-copy/platforms";

export function catalogHub(
  locale: AppLocale,
  platform?: Platform,
  directory = false,
) {
  const t = (v: Translation) => local(locale, v);
  const name = platform ? networks[platform] : "Instagram, TikTok & YouTube";
  const title = directory
    ? t([
        "Guides, markets and free tools",
        "Guias, mercados e ferramentas grátis",
        "Guías, mercados y herramientas gratis",
      ])
    : platform
      ? t([
          `${name} services and package guide`,
          `Guia de serviços e pacotes para ${name}`,
          `Guía de servicios y paquetes para ${name}`,
        ])
      : t([
          "FollowMe | Instagram, TikTok & YouTube services",
          "FollowMe | Serviços para Instagram, TikTok e YouTube",
          "FollowMe | Panel SMM para Instagram, TikTok y YouTube",
        ]);
  const intro = t([
    `Explore ${name} services by metric. Choose a public profile, channel or publication, then check its quantity limits and refill terms in the live catalog.`,
    `Consulte os serviços de ${name} por métrica. Escolha o perfil, canal ou publicação e confira os limites de quantidade e reposição no catálogo ativo.`,
    `Consulta los servicios de ${name} por métrica. Elige el perfil, canal o publicación y comprueba los límites de cantidad y reposición en el catálogo activo.`,
  ]);
  return guide({
    locale,
    platform,
    title,
    intro,
    slug: directory ? "guides" : platform || "",
    group: directory ? "directory" : platform || "home",
    kind: "hub",
    comparison: t([
      "Compare rates for the same unit. Followers belong to a profile or channel, while likes and plays belong to individual publications.",
      "Compare tarifas para a mesma unidade. Seguidores pertencem ao perfil ou canal, enquanto curtidas e reproduções ficam nas publicações.",
      "Compara tarifas para la misma unidad. Los seguidores corresponden al perfil o canal, mientras los likes y las vistas corresponden a publicaciones.",
    ]),
    steps: [
      t([
        "Select the network and metric.",
        "Escolha a rede e a métrica.",
        "Elige la red y la métrica.",
      ]),
      t([
        "Review the live rate, destination and quantity before placing an order.",
        "Confira tarifa, destino e quantidade antes de pedir.",
        "Revisa la tarifa, el destino y la cantidad antes de pedir.",
      ]),
    ],
    faq: [
      {
        q: t([
          "Where are current rates published?",
          "Onde encontro as tarifas atuais?",
          "¿Dónde consulto las tarifas actuales?",
        ]),
        a: t([
          "The active service catalog lists rates and conditions for each tier.",
          "O catálogo de serviços ativos apresenta tarifas e condições por modalidade.",
          "El catálogo de servicios activos indica las tarifas y condiciones de cada modalidad.",
        ]),
      },
    ],
    ...(directory ? directories[locale] : locale === "es" && platform && platform !== "facebook" ? spanishPlatforms[platform] : {}),
  });
}
