import type { Metadata } from "next";
import { getLandingCopy } from "@/lib/landing-copy";
import { buildInternationalAlternates } from "@/lib/seo-guides";
import { LandingPageView } from "@/components/landing-page-view";

export const dynamic = "force-dynamic";

const copy = getLandingCopy("es");

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: "/es",
    languages: buildInternationalAlternates("/en", "/pt", "/es"),
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    locale: "es_419",
    alternateLocale: ["es_MX", "es_AR", "es_CO", "es_CL", "es_PE", "en_US", "pt_BR"],
    type: "website",
    images: ["/media/hero-creator.jpg"],
  },
};

export default async function SpanishHomePage() {
  return <LandingPageView locale="es" currency="USD" routePrefix="/es" />;
}
