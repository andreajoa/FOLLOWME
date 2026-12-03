import { SITE } from "@/lib/seo-origin";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = SITE;
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
        ],
        allow: ["/", "/en/", "/pt/", "/es/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin", "/dashboard", "/painel", "/api/admin", "/api/dashboard", "/api/auth", "/api/", "/login", "/esqueci-senha"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
