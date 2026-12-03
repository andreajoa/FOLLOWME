import type { Draft } from "../content";
import en from "./en-reference.json";
import es from "./es-reference.json";
import pt from "./pt-reference.json";

type Section = { heading: string; paragraphs: string[] };
type Copy = Pick<Draft, "title" | "intro" | "steps" | "faq"> & {
  sections: Section[];
  referenceTopics: string[];
};

const references: Record<Draft["locale"], Record<string, Section>> = { en, es, pt };

export function readCopy(locale: Draft["locale"], copy: Copy) {
  const { referenceTopics, sections, ...content } = copy;
  return {
    ...content,
    sections: [...sections, ...referenceTopics.map(topic => references[locale][topic])],
  };
}

export const metaPolicy = {
  name: "Meta · Instagram",
  url: "https://about.fb.com/news/2019/04/preventing-inauthentic-behavior-on-instagram/",
};
export const youtubePolicy = {
  name: "YouTube · Fake engagement",
  url: "https://support.google.com/youtube/answer/3399767",
};
