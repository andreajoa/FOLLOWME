import { catalogHub } from "@/lib/seo/hubs";
import { metadataFor } from "@/lib/seo/presentation";
import { LandingPageView } from "@/components/landing-page-view";

export const dynamic = "force-dynamic";

export const metadata = metadataFor(catalogHub("en"));

export default async function EnglishHomePage() {
  return <LandingPageView locale="en" currency="USD" routePrefix="/en" />;
}
