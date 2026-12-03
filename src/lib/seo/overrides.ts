import type { Draft } from "./content";
import r_en_creator_pay from "./resource-copy/en-creator-pay";
import r_en_engagement from "./resource-copy/en-engagement";
import r_en_ig_risk from "./resource-copy/en-ig-risk";
import r_en_yt_hours from "./resource-copy/en-yt-hours";
import r_es_qualified from "./resource-copy/es-qualified";
import r_es_regional from "./resource-copy/es-regional";
import r_es_what_panel from "./resource-copy/es-what-panel";
import r_pt_engagement from "./resource-copy/pt-engagement";
import r_pt_measure_per_post from "./resource-copy/pt-measure-per-post";
import r_pt_organic_br from "./resource-copy/pt-organic-br";
import r_pt_refill from "./resource-copy/pt-refill";

// Full editorial copy keyed by locale/slug. Fields here replace the generated draft.
type Copy = Partial<Draft> & { locale: Draft["locale"]; slug: string };
const copies: Copy[] = [
  r_en_creator_pay,
  r_en_engagement,
  r_en_ig_risk,
  r_en_yt_hours,
  r_es_qualified,
  r_es_regional,
  r_es_what_panel,
  r_pt_engagement,
  r_pt_measure_per_post,
  r_pt_organic_br,
  r_pt_refill,
];

export type LocalCopy = Pick<Draft, "intro" | "steps" | "faq" | "sections"> &
  Partial<Pick<Draft, "comparison" | "sources" | "source" | "benchmark">>;
export type GroupCopy = { group: string } & Partial<Record<Draft["locale"], LocalCopy>>;
import { groupCopies } from "./metric-copy";

export function withCopy(draft: Draft): Draft {
  const key = `${draft.locale}/${draft.slug}`;
  const bySlug = copies.find((c) => `${c.locale}/${c.slug}` === key);
  const byGroup = groupCopies.find((c) => c.group === draft.group)?.[draft.locale];
  const copy = bySlug || byGroup;
  if (!copy) return draft;
  return {
    ...draft,
    ...copy,
    slug: draft.slug,
    locale: draft.locale,
    kind: draft.kind,
    group: draft.group,
  };
}
