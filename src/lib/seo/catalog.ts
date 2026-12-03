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
};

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
  return Boolean(names[scope.metric]?.test(name));
}

export function localizedAverageTime(value: string, locale: AppLocale) {
  const terms: Record<string, [string, string, string]> = {
    minuto: ["minute", "minuto", "minuto"], minutos: ["minutes", "minutos", "minutos"],
    hora: ["hour", "hora", "hora"], horas: ["hours", "horas", "horas"],
    dia: ["day", "dia", "día"], dias: ["days", "dias", "días"],
    automático: ["automatic", "automático", "automático"],
  };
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
            network: scope.platform ?? {
              in: ["instagram", "tiktok", "youtube"],
            },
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
    return applyEffectiveBrlPricing(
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
  } catch {
    return [];
  }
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
