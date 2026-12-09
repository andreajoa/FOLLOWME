import { prisma } from "../prisma";
import { applyEffectiveBrlPricing } from "../black-friday-server";
import { toBlackFridayConfig } from "../black-friday";
import {
  getLocalizedServiceName,
  getServiceMarketRate,
  type AppCurrency,
  type AppLocale,
} from "../i18n";
import type { Guide } from "./content";

type Scope = Pick<Guide, "platform" | "metric" | "categorySlug">;
const names: Record<string, RegExp> = {
  followers: /seguidor|seguidores|followers?|inscritos?|subscribers?/i,
  likes: /curtidas?|likes?|me gusta/i,
  comments: /coment[aá]rios?|comments?/i,
  stories: /stor(y|ies)/i,
  reels: /reels?/i,
  hours: /horas|watch (time|hours)/i,
  saves: /salvamentos?|\bsaves?\b/i,
  views: /visualiza|views?|reproducci/i,
  shares: /compartilhamentos?|\bshares?\b|retweets?/i,
  members: /membros?|members?/i,
  reactions: /rea[cç](?:ão|ões|ao|oes)|reactions?/i,
  live: /\blive\b/i,
  likesReactions: /curtidas?|likes?|rea[cç](?:ão|ões|ao|oes)|reactions?/i,
};
// Ações que pertencem a outra página (ex.: views de live não entram na página de views de vídeo).
const live = /\blive\b/i;
const onComment = /em coment[aá]rios?|comment likes?|\bcomentario\b/i;
const combo = /\s\+\s/;

export function matchesMetric(
  scope: Scope,
  service: {
    name: string;
    nameEn?: string | null;
    type: string;
    category: { slug: string; network: string };
  },
) {
  if (scope.platform && scope.platform !== service.category.network)
    return false;
  if (scope.categorySlug && scope.categorySlug !== service.category.slug)
    return false;
  if (!["DEFAULT", "CUSTOM_COMMENTS"].includes(service.type)) return false;
  const name = service.name + " " + (service.nameEn || "");
  if (!scope.metric) return true;
  if (scope.metric === "views" && names.hours.test(name)) return false;
  if (scope.metric !== "live" && live.test(name)) return false;
  if (scope.metric !== "comments" && onComment.test(name)) return false;
  // Combo de curtidas + visualizações não entra nem na página de curtidas nem na de views.
  if (combo.test(service.name) && names.likes.test(name) && names.views.test(name)) return false;
  if (scope.metric === "likes" && names.reactions.test(name)) return false;
  // Produto de seguidores que cita "likes" no nome não entra em página de curtidas/views.
  if (!["followers", "members"].includes(scope.metric) && names.followers.test(name)) return false;
  return Boolean(names[scope.metric]?.test(name));
}

export function localizedAverageTime(value: string, locale: AppLocale) {
  const terms: Record<string, [string, string, string]> = {
    minuto: ["minute", "minuto", "minuto"], minutos: ["minutes", "minutos", "minutos"],
    hora: ["hour", "hora", "hora"], horas: ["hours", "horas", "horas"],
    dia: ["day", "dia", "día"], dias: ["days", "dias", "días"],
    automático: ["automatic", "automático", "automático"],
  };
  if (/in[ií]cio imediato|instant start/i.test(value))
    return ["Instant start", "Início imediato", "Inicio inmediato"][locale === "en" ? 0 : locale === "pt" ? 1 : 2];
  return value.replace(/\b(minutos?|horas?|dias?|automático)\b/gi, (unit) =>
    terms[unit.toLowerCase()][locale === "en" ? 0 : locale === "pt" ? 1 : 2],
  );
}

export async function loadOffers(
  scope: Scope,
  locale: AppLocale,
  currency: AppCurrency,
) {
  try {
    const [settings, rows] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: "default" } }),
      prisma.service.findMany({
        where: {
          isActive: true,
          category: {
            isActive: true,
            // Redes da aba "Outras" (Kwai, Twitch, X…) são achadas pela categoria.
            network: scope.platform ?? (scope.categorySlug ? undefined : {
              in: ["instagram", "tiktok", "youtube", "facebook"],
            }),
            slug: scope.categorySlug,
          },
        },
        select: {
          id: true,
          name: true,
          nameEn: true,
          metricType: true,
          rate: true,
          rateUsd: true,
          min: true,
          max: true,
          type: true,
          averageTime: true,
          dripfeed: true,
          refill: true,
          refillDays: true,
          category: { select: { network: true, slug: true } },
        },
        orderBy: [{ isFeatured: "desc" }, { id: "asc" }],
      }),
    ]);
    const offers = applyEffectiveBrlPricing(
      rows.filter((s) => matchesMetric(scope, s)),
      toBlackFridayConfig(settings),
    ).map((s) => ({
      id: s.id,
      name: getLocalizedServiceName(s, locale),
      rate: getServiceMarketRate(
        { ...s, network: s.category.network },
        currency,
      ),
      min: s.min,
      max: s.max,
      refillDays: s.refill ? s.refillDays : null,
      dripfeed: s.dripfeed,
      time: localizedAverageTime(s.averageTime, locale),
    }));
    return tidyOffers(offers);
  } catch {
    return [];
  }
}

const MAX_OFFERS = 10;
/**
 * Tabela legível: preço com 2 casas (4 abaixo de 0,10), do mais barato ao mais caro. Com mais de
 * 10 opções, junta as repetidas (mesmo preço, reposição e limites) e mostra no máximo 10 linhas.
 */
export function tidyOffers<T extends { rate: number; refillDays: number | null; min: number; max: number }>(offers: T[]) {
  const seen = new Set<string>();
  const sorted = offers
    .map((o) => ({ ...o, rate: o.rate >= 0.1 ? Math.round(o.rate * 100) / 100 : Math.round(o.rate * 10000) / 10000 }))
    .sort((a, b) => a.rate - b.rate);
  if (sorted.length <= MAX_OFFERS) return sorted;
  return sorted
    .filter((o) => {
      const key = `${o.rate}|${o.refillDays}|${o.min}|${o.max}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MAX_OFFERS);
}
export async function fullCatalogLines() {
  try {
    const [settings, services] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: "default" } }),
      prisma.service.findMany({
        where: { isActive: true, category: { isActive: true } },
        select: {
          name: true,
          nameEn: true,
          category: { select: { network: true } },
          metricType: true,
          rate: true,
          rateUsd: true,
          type: true,
          min: true,
          max: true,
          refill: true,
          refillDays: true,
          averageTime: true,
        },
        orderBy: { id: "asc" },
      }),
    ]);
    return applyEffectiveBrlPricing(
      services,
      toBlackFridayConfig(settings),
    ).map((s) => {
      const service = { ...s, network: s.category.network };
      const unit = s.type === "PACKAGE" ? "package" : "1,000";
      const prices = (["USD", "BRL"] as const).map(
        (c) => c + " " + getServiceMarketRate(service, c).toFixed(2),
      );
      return `- ${getLocalizedServiceName(s, "en")} / ${s.name} · ${prices.join(" / ")} per ${unit} · ${s.min}–${s.max} · refill: ${s.refill ? s.refillDays + "d" : "—"} · ${s.averageTime}`;
    });
  } catch {
    return ["Current catalog unavailable."];
  }
}
export type CatalogOffer = Awaited<ReturnType<typeof loadOffers>>[number];
