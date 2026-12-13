import { defineI18n } from "fumadocs-core/i18n";
import { loader } from "fumadocs-core/source";
import { defineCollections } from "fumadocs-mdx/macro";
import { z } from "zod";
import { routing } from "@/i18n/routing";

const notes = defineCollections({
  type: "doc",
  dir: "content/notes",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.iso.date(),
    updated: z.iso.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
  postprocess: { includeProcessedMarkdown: false },
});

export const i18n = defineI18n({
  languages: [...routing.locales],
  defaultLanguage: routing.defaultLocale,
  fallbackLanguage: "zh-TW",
  hideLocale: "default-locale",
});

export const source = loader({
  source: notes.toFumadocsSource(),
  baseUrl: "/notes",
  i18n,
});

export type Note = ReturnType<typeof source.getPages>[number];

export function isFallbackNote(note: Note, locale: string) {
  return locale !== "zh-TW" && note.data.info.fullPath.endsWith(".zh-TW.md");
}

export function noteLocales(slug: string) {
  return routing.locales.filter((locale) => {
    const note = source.getPage([slug], locale);
    return note !== undefined && !isFallbackNote(note, locale);
  });
}
