/**
 * Guides: practical articles for self-managed boards, one Markdown file each in
 * src/content/guides/. The file name is the address (/guides/<file name>/).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: ({ image }) => z.object({
    /** The H1 and the start of the tab title. Phrase it the way people search. */
    title: z.string(),
    /** Meta description, under about 160 characters. */
    description: z.string(),
    /** The short answer shown first, 40 to 60 words. Assistants and search snippets quote it. */
    answer: z.string(),
    /** Shown above the title. */
    label: z.string().default('Guide'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Feature pages this guide is about (slugs in src/data/features.ts). */
    features: z.array(z.string()).default([]),
    /** Shows the current price list from the app under the short answer. */
    prices: z.boolean().default(false),
    /**
     * The photo behind the title, from src/assets/guides/. Decorative, so it has no alt text.
     * Only photos whose license allows commercial use without attribution; `source` is the
     * photo's own page, kept so anyone can check it. Without a cover the title sits on a plain dark band.
     */
    cover: z.object({
      image: image(),
      /** The part to keep in view when it's cropped (CSS object-position). */
      position: z.string().default('center'),
      photographer: z.string(),
      source: z.url(),
      license: z.string(),
    }).optional(),
    /** Leave out of the guides list and the sitemap while it's being written. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
