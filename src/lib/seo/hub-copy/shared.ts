import type { Draft } from "../content";

export type HubCopy = Pick<Draft, "intro" | "steps" | "faq" | "sections" | "comparison" | "sources">;
export function section(heading: string, ...paragraphs: string[]) {
  return { heading, paragraphs };
}
export function answer(q: string, a: string) {
  return { q, a };
}
