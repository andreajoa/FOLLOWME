import { SITE } from "@/lib/seo-origin";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";
import { GLOBAL_SERVED_COUNTRIES } from "@/lib/seo-guides";
import { isBrazilBlackFridayActive, toBlackFridayConfig } from "@/lib/black-friday";
import { applyEffectiveBrlPricing } from "@/lib/black-friday-server";
import {
  AppCurrency,
  AppLocale,
  formatCurrencyAmount,
  getLocalizedServiceName,
  getServiceMarketRate,
  inferMetricType,
} from "@/lib/i18n";
import { PublicHeader } from "./public-header";
import { PublicFooter } from "./public-footer";
import { PackageSelector, StorefrontService } from "./package-selector";
import { FaqAccordion } from "./faq-accordion";
import { ScrollReveal } from "./motion-primitives";
import { catalogHub } from "@/lib/seo/hubs";
import { metadataFor } from "@/lib/seo/presentation";

export type PlatformSlug = "instagram" | "tiktok" | "youtube";

export function buildPlatformMetadata(platform: PlatformSlug, locale: AppLocale, routePrefix: string): Metadata {
  return metadataFor(catalogHub(locale, platform), `${routePrefix}/${platform}`);
}

export async function PlatformSeoPage({
  platform,
  locale,
  currency,
  routePrefix = "",
}: {
  platform: PlatformSlug;
  locale: AppLocale;
  currency: AppCurrency;
  routePrefix?: "" | "/en" | "/pt";
}) {
  const [user, settings, rawServices] = await Promise.all([
    getCurrentUser().catch(() => null),
    getSiteSettings().catch(() => ({brandName:"FollowMe",supportEmail:"",supportWhatsapp:"",blackFridayEnabled:false})),
    prisma.service.findMany({
      where: { isActive: true, category: { isActive: true } },
      include: { category: { select: { name: true, nameEn: true, network: true } } },
      orderBy: [{ isFeatured: "desc" }, { id: "asc" }],
    }).catch(() => []),
  ]);

  const bfConfig = toBlackFridayConfig(settings);
  const blackFridayActive = isBrazilBlackFridayActive(bfConfig, locale, currency);
  const services = applyEffectiveBrlPricing(rawServices, bfConfig);

  const bundle = catalogHub(locale, platform);
  const appUrl = SITE;

  const storefrontServices: StorefrontService[] = services.map((s) => ({
    id: s.id,
    name: s.name,
    nameEn: s.nameEn,
    categoryName: locale === "pt" ? s.category.name : s.category.nameEn || s.category.name,
    network: s.category.network,
    metricType: s.metricType || inferMetricType(s.name, s.type),
    type: s.type,
    rate: s.rate,
    rateUsd: s.rateUsd,
    min: s.min,
    max: s.max,
    averageTime: s.averageTime,
    refill: s.refill,
    refillDays: s.refillDays,
    dripfeed: s.dripfeed,
  }));

  const platformOnly = storefrontServices.filter((s) => s.network === platform);


  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${appUrl}/#organization`,
        name: settings.brandName,
        url: appUrl,
        email: settings.supportEmail,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: settings.brandName, item: `${appUrl}${routePrefix || "/"}` },
          { "@type": "ListItem", position: 2, name: platform.toUpperCase(), item: `${appUrl}${routePrefix}/${platform}` },
        ],
      },
      {
        "@type": "Service",
        name: bundle.title,
        provider: { "@id": `${appUrl}/#organization` },
        areaServed: locale === "pt" ? ["BR", "PT"] : [...GLOBAL_SERVED_COUNTRIES],
        description: bundle.description,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${settings.brandName} ${platform} (${currency})`,
          itemListElement: platformOnly.slice(0, 10).map((s) => ({
            "@type": "Offer",
            name: getLocalizedServiceName(s, locale),
            price: getServiceMarketRate(s, currency).toFixed(2),
            priceCurrency: currency,
            availability: "https://schema.org/InStock",
            url: `${appUrl}${routePrefix}/${platform}`,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: bundle.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8fd] text-[#111015]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g,"\\u003c") }}
      />

      <div className="fn-hero-canvas border-b border-[#ece5f2]">
        <PublicHeader
          brandName={settings.brandName}
          user={user ? { username: user.username, role: user.role } : null}
          locale={locale}
          currency={currency}
          routePrefix={routePrefix}
          blackFridayActive={blackFridayActive}
        />

        <section>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="fn-eyebrow-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#18141d]">
                <span className="h-2 w-2 rounded-full bg-[#8c42ed]" />
                <span>{currency}</span>
              </div>
              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-black tracking-[-0.05em] leading-[1.05] text-[#111015]">
                {bundle.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg font-medium text-[#66616d] leading-relaxed max-w-[60ch]">
                {bundle.intro}
              </p>

              <ul className="mt-6 flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-[#3f3947]">
                {bundle.steps.map((b) => (
                  <li key={b} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#7c3ee9] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <PackageSelector
                services={storefrontServices}
                locale={locale}
                currency={currency}
                isLoggedIn={Boolean(user)}
                initialNetwork={platform}
                blackFridayActive={blackFridayActive}
              />
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {/* Transparent full list for this platform */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#111015] mb-6">
              {locale === "pt"
                ? `Todos os pacotes disponíveis para ${platform.charAt(0).toUpperCase() + platform.slice(1)}`
                : `All ${platform.charAt(0).toUpperCase() + platform.slice(1)} packages`}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {platformOnly.map((s) => {
                const rate = getServiceMarketRate(s, currency);
                return (
                  <div
                    key={s.id}
                    className="surface-card p-6 flex flex-col justify-between gap-5 hover:border-[#cbb6f0] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#796b89]">
                        <span>#{s.id}</span>
                        {s.refill && (
                          <span className="rounded-full bg-[#eafbf1] px-2.5 py-0.5 text-[#137a43] font-bold inline-flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            {s.refillDays}d refill
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
                        {getLocalizedServiceName(s, locale)}
                      </h3>
                    </div>

                    <div className="flex items-end justify-between border-t border-[#ece5f2] pt-4">
                      <div>
                        <div className="font-mono text-2xl font-extrabold text-[#7c3ee9]">
                          {formatCurrencyAmount(rate, currency)}
                        </div>
                        <div className="font-mono text-[11px] text-[#796b89]">
                          {s.type === "PACKAGE"
                            ? locale === "pt"
                              ? "pacote fechado"
                              : "flat package"
                            : locale === "pt"
                              ? "por 1.000"
                              : "per 1,000"}
                        </div>
                      </div>
                      <Link
                        href={
                          user
                            ? `/painel?service=${s.id}&qty=1000`
                            : `/login?tab=register&service=${s.id}&qty=1000`
                        }
                        className="btn-lime inline-flex h-10 items-center gap-1.5 px-4 text-xs font-bold uppercase tracking-wider"
                      >
                        {locale === "pt" ? "Pedir" : "Order"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* Platform FAQ inside FlowNexa Violet Band */}
        <section className="fn-violet-band py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[26px] bg-white p-7 sm:p-10 text-[#111015] shadow-[0_20px_50px_rgba(32,12,72,0.22)]">
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-black tracking-[-0.04em] mb-6">
                {locale === "pt" ? "Dúvidas frequentes" : "Frequently asked questions"}
              </h2>
              <FaqAccordion items={bundle.faq} />
            </div>
          </div>
        </section>
      </main>

      <PublicFooter
        brandName={settings.brandName}
        supportEmail={settings.supportEmail}
        supportWhatsapp={settings.supportWhatsapp}
        locale={locale}
        routePrefix={routePrefix}
      />
    </div>
  );
}
