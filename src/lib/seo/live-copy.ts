import type { CatalogOffer } from "./catalog";
import { local, type Guide } from "./content";

export function catalogPrice(page: Guide, rate: number) {
  return new Intl.NumberFormat(page.locale, {
    style: "currency",
    currency: page.currency,
    currencyDisplay: "code",
    maximumFractionDigits: Math.max(2, Math.min(6, (String(rate).split(".")[1] || "").length)),
  }).format(rate);
}

export function summarizeOffers(offers: CatalogOffer[]) {
  if (!offers.length) return null;
  const days = offers.flatMap((offer) => offer.refillDays === null ? [] : [offer.refillDays]);
  return {
    floor: Math.min(...offers.map((s) => s.rate)),
    count: offers.length,
    min: Math.min(...offers.map((s) => s.min)),
    max: Math.max(...offers.map((s) => s.max)),
    dripfeed: offers.some((s) => s.dripfeed),
    refill: days.length ? [Math.min(...days), Math.max(...days)] : null,
    times: Array.from(new Set(offers.map((s) => s.time).filter(Boolean))),
  };
}

export function directAnswer(page: Guide, offers: CatalogOffer[]) {
  const summary = summarizeOffers(offers);
  const price = summary && catalogPrice(page, summary.floor);
  const sentence = price
    ? local(page.locale, [
        `Rates start at ${price} per 1,000 units.`,
        `As tarifas começam em ${price} por mil unidades.`,
        `Las tarifas parten de ${price} por mil unidades.`,
      ])
    : local(page.locale, [
        "Check the service catalog for the current rate.",
        "Consulte a tarifa atual no catálogo de serviços.",
        "Consulta la tarifa vigente en el catálogo de servicios.",
      ]);
  return page.intro.replace("{rate}", sentence);
}
