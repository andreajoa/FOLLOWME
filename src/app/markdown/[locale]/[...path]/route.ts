import { lookup } from "@/lib/seo/lookup";
import { markdown } from "@/lib/seo/markdown";
import { loadOffers } from "@/lib/seo/catalog";
import { SITE } from "@/lib/seo-origin";
import { pathFor } from "@/lib/seo/presentation";

export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ locale: string; path: string[] }> },
) {
  const { locale, path } = await params;
  const slug = path.join("/");
  const page = slug.endsWith(".md") && lookup(locale, slug.slice(0, -3));
  if (!page) return new Response(null, { status: 404 });
  const offers = ["service", "comparison", "hub"].includes(page.kind)
    ? await loadOffers(page, locale as typeof page.locale, page.currency)
    : [];
  return new Response(markdown(page, offers), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${SITE}${pathFor(page)}>; rel="canonical"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
