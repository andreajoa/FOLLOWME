import { notFound } from "next/navigation";
import type { AppLocale } from "@/lib/i18n";
import { lookup } from "@/lib/seo/lookup";
import { metadataFor } from "@/lib/seo/presentation";
import { GeoKeywordPage } from "./geo-keyword-page";

type Context = { params: Promise<{ slug: string[] }> };
export function localizedRoute(locale: AppLocale) {
  const resolve = async ({ params }: Context) =>
    lookup(locale, (await params).slug.join("/")) || notFound();
  return {
    metadata: async (ctx: Context) => metadataFor(await resolve(ctx)),
    page: async (ctx: Context) => (
      <GeoKeywordPage config={await resolve(ctx)} />
    ),
  };
}
