import { metadataFor } from "@/lib/seo/presentation";
import { catalogHub } from "@/lib/seo/hubs";
import { SITE } from "@/lib/seo-origin";
import { headers } from "next/headers";
import type { Metadata } from "next";
import "./globals.css";
import { getRequestPreferences } from "@/lib/auth";
import { AnalyticsTracker } from "@/components/analytics-tracker";

export async function generateMetadata(): Promise<Metadata> {
  const prefs = await getRequestPreferences();
  return {metadataBase:new URL(SITE), ...metadataFor(catalogHub(prefs.locale), "/"),
    robots:{index:true,follow:true,googleBot:{"max-snippet":-1,"max-image-preview":"large","max-video-preview":-1}}};
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const prefs = await getRequestPreferences().catch(() => ({
    locale: "en" as const,
    currency: "USD" as const,
  }));
  const locale = (await headers()).get("x-followme-page-language") || prefs.locale;
  const htmlLang = locale === "pt" ? "pt-BR" : locale === "es" ? "es" : "en";

  return (
    <html lang={htmlLang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#faf8fd] text-[#111015] antialiased">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
