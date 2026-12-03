import { indexText } from "@/lib/seo/llms";
import { GEO_KEYWORD_PAGES } from "@/lib/seo-guides";
import { markdown } from "@/lib/seo/markdown";
import { fullCatalogLines } from "@/lib/seo/catalog";

export const dynamic = "force-dynamic";
export async function GET() {
  const prices = await fullCatalogLines();
  return new Response(
    [
      indexText(),
      "## Active service catalog",
      ...prices,
      ...GEO_KEYWORD_PAGES.map((p) => markdown(p)),
    ].join("\n\n"),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}
