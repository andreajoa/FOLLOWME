import { GeoKeywordPage } from "@/components/geo-keyword-page";
import { catalogHub } from "@/lib/seo/hubs";
import { metadataFor } from "@/lib/seo/presentation";

export const dynamic = "force-dynamic";
const home = catalogHub("es");
export const metadata = metadataFor(home);
export default function SpanishHome() {
  return <GeoKeywordPage config={home} />;
}
