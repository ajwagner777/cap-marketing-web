/**
 * Social-share pictures (og:image) for pages that have their own: one PNG per feature,
 * comparison and guide, drawn at build time from the page's own words (src/lib/og.ts).
 * Pages without one use /og.png.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { features } from '../../data/features';
import { competitors } from '../../data/compare';
import { publishedGuides } from '../../lib/guides';
import { ogPng, type OgCard } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const guides = await publishedGuides();
  const cards: { path: string; card: OgCard }[] = [
    ...features.map((f) => ({ path: `features/${f.slug}`, card: { label: f.name, title: f.headline, text: f.summary } })),
    ...competitors.map((c) => ({
      path: `compare/${c.slug}`,
      card: {
        label: 'Compare',
        title: c.slug === 'spreadsheets' ? 'Community Autopilot vs spreadsheets and email' : `Community Autopilot vs ${c.name}`,
        text: c.summary,
      },
    })),
    ...guides.map((g) => ({ path: `guides/${g.id}`, card: { label: g.data.label, title: g.data.title, text: g.data.description } })),
  ];
  return cards.map(({ path, card }) => ({ params: { path }, props: { card } }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogPng((props as { card: OgCard }).card);
  return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } });
};
