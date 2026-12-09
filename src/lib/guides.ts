/** The published guides (src/content/guides), newest first. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

export async function publishedGuides(): Promise<Guide[]> {
  const all = await getCollection('guides', (g) => !g.data.draft);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime() || a.data.title.localeCompare(b.data.title));
}

/** "December 9, 2026". */
export const dayText = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
