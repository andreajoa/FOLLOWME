import { localizedRoute } from "@/components/seo-route";

export const dynamic = "force-dynamic";
const route = localizedRoute("es");
export const generateMetadata = route.metadata;
export default route.page;
