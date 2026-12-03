import { catalogHub } from "@/lib/seo/hubs";
import { metadataFor } from "@/lib/seo/presentation";
import { LandingPageView } from "@/components/landing-page-view";

export const dynamic = "force-dynamic";

export const metadata = metadataFor(catalogHub("pt"));

export default async function PortugueseHomePage() {
  return <LandingPageView locale="pt" currency="BRL" routePrefix="/pt" />;
}
