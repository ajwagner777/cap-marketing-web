// Community Autopilot marketing site. Static output, deployed on Vercel.
// The canonical address: canonical links, Open Graph URLs, structured data, the sitemap and robots.txt.
// It must be the host that answers without a redirect (the apex redirects to www). CANONICAL_URL
// overrides it; the old SITE_URL variable is ignored on purpose, because Vercel's was set to the apex.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.CANONICAL_URL || 'https://www.communityautopilot.app',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: { responsiveStyles: false },
});
