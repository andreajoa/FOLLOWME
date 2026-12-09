import { slugify, type Draft } from "../content";

// Páginas de cauda longa das redes e ações que entraram no catálogo em 08/12/2026
// (lives, compartilhamentos, salvamentos, Facebook, Kwai, Twitch, X, Threads, Telegram, LinkedIn).
// Cada página tem texto próprio, preço ao vivo em {rate} (USD nas páginas em inglês, BRL em português)
// e só mostra os produtos que batem com o escopo (platform/categorySlug + metric) em seo/catalog.ts.
export type NetworkPage = Omit<Draft, "kind" | "slug"> & { slug?: string };

export const page = (d: NetworkPage): Draft => ({
  kind: "service",
  ...d,
  slug: d.slug ?? slugify(d.title),
});

export const src = {
  tiktokIntegrity: {
    name: "TikTok · Community Guidelines: Integrity and Authenticity",
    url: "https://www.tiktok.com/community-guidelines/en/integrity-authenticity",
  },
  tiktokLive: {
    name: "TikTok Support · LIVE eligibility",
    url: "https://support.tiktok.com/en/live-gifts-wallet/tiktok-live/live-eligibility",
  },
  metaInauthentic: {
    name: "Meta · Community Standards: Inauthentic Behavior",
    url: "https://transparency.meta.com/policies/community-standards/inauthentic-behavior/",
  },
  instagramGuidelines: {
    name: "Instagram Help · Community Guidelines",
    url: "https://help.instagram.com/477434105621119",
  },
  kwaiLegal: { name: "Kwai · Termos e políticas", url: "https://www.kwai.com/legal" },
  twitchGuidelines: {
    name: "Twitch · Community Guidelines",
    url: "https://safety.twitch.tv/s/article/Community-Guidelines",
  },
  twitchTerms: { name: "Twitch · Terms of Service", url: "https://legal.twitch.com/legal/terms-of-service/" },
  xManipulation: {
    name: "X Help Center · Platform manipulation and spam policy",
    url: "https://help.x.com/en/rules-and-policies/platform-manipulation",
  },
  telegramTos: { name: "Telegram · Terms of Service", url: "https://telegram.org/tos" },
  linkedinPolicies: {
    name: "LinkedIn · Professional Community Policies",
    url: "https://www.linkedin.com/legal/professional-community-policies",
  },
};
