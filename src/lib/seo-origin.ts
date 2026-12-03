export const SITE = "https://www.followm.click";
export const ES_REGIONS = ["MX", "AR", "CO", "CL", "PE"] as const;

export function buildInternationalAlternates(
  en: string,
  pt: string,
  es = en.replace(/^\/en/, "/es"),
): Record<string, string> {
  return {
    en,
    ...Object.fromEntries(
      ["US", "CA", "GB", "AU", "NZ", "IE"].map((code) => [`en-${code}`, en]),
    ),
    pt,
    "pt-BR": pt,
    "pt-PT": pt,
    es,
    "es-419": es,
    ...Object.fromEntries(ES_REGIONS.map((code) => [`es-${code}`, es])),
    "x-default": ["/en", "/en/instagram", "/en/tiktok", "/en/youtube"].includes(
      en,
    )
      ? en.slice(3) || "/"
      : en,
  };
}

export function absolutePaths(paths: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(paths).map(([tag, path]) => [tag, SITE + path]),
  );
}
