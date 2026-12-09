// Community Autopilot marketing site. Static output, deployed on Vercel.
// The canonical address: canonical links, Open Graph URLs, structured data, the sitemap and robots.txt.
// It must be the host that answers without a redirect (the apex redirects to www). CANONICAL_URL
// overrides it; the old SITE_URL variable is ignored on purpose, because Vercel's was set to the apex.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Sitemap <lastmod> only where the date is real: each guide's `updated` (or `published`) date.
// Other pages leave it out rather than claim they changed on every build.
const guideDates = new Map(
  readdirSync('src/content/guides')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const front = readFileSync(`src/content/guides/${f}`, 'utf8').split('---')[1] ?? '';
      const day = (key) => front.match(new RegExp(`^${key}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
      return [`/guides/${f.replace(/\.md$/, '')}/`, day('updated') ?? day('published')];
    })
    .filter(([, d]) => d),
);

export default defineConfig({
  site: process.env.CANONICAL_URL || 'https://www.communityautopilot.app',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const day = guideDates.get(new URL(item.url).pathname);
        return day ? { ...item, lastmod: new Date(`${day}T00:00:00Z`).toISOString() } : item;
      },
    }),
  ],
  image: { responsiveStyles: false },
});
