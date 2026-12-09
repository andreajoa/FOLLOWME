import descriptions from "./descriptions.json";
import type { AppCurrency, AppLocale } from "../i18n";

export type Platform = "instagram" | "tiktok" | "youtube" | "facebook";
export type Translation = readonly [string, string, string];
export const locales = ["en", "pt", "es"] as const;
export const networks = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  facebook: "Facebook",
};
export const local = (locale: AppLocale, words: Translation) =>
  words[locales.indexOf(locale)];
export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export type Tool = "engagement" | "earnings" | "caption";
export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}
export interface Source {
  name: string;
  url: string;
}
export interface Guide {
  locale: AppLocale;
  currency: AppCurrency;
  slug: string;
  group: string;
  region?: string;
  platform?: Platform;
  metric?: string;
  categorySlug?: string;
  kind: "service" | "hub" | "article" | "comparison" | "tool";
  title: string;
  description: string;
  intro: string;
  steps: string[];
  faq: { q: string; a: string }[];
  comparison: string;
  tool?: Tool;
  source?: Source;
  sources?: Source[];
  sections?: EditorialSection[];
  benchmark?: {
    name: string;
    date: string;
    unit: string;
    price: string;
    currency: string;
    url: string;
  };
}
export type Draft = Omit<Guide, "currency" | "description"> & {
  description?: string;
};

export function guide(draft: Draft): Guide {
  const snippets: Record<string, string> = descriptions;
  const description =
    draft.description ?? snippets[`${draft.locale}/${draft.slug}`];
  return {
    ...draft,
    description,
    currency: draft.locale === "pt" ? "BRL" : "USD",
  };
}
