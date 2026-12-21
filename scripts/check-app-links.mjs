// Fails the build if any page in dist/ links to the web app without rel="nofollow".
// The app (sign in, sign up) isn't for search engines, and the marketing site
// shouldn't pass ranking to it. Runs after `astro build` (package.json "build").
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The live app, its sandbox (test copies), and any address set for this build.
const appHosts = new Set(['https://web.communityautopilot.app', 'https://sandbox.communityautopilot.app', process.env.PUBLIC_APP_URL].filter(Boolean).map((u) => new URL(u).host));
const bad = [];

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) check(p);
  }
}

function check(file) {
  const html = readFileSync(file, 'utf8');
  for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = tag.match(/\bhref\s*=\s*["']([^"']*)["']/i)?.[1];
    if (!href) continue;
    let host;
    try { host = new URL(href.replace(/&amp;/g, '&')).host; } catch { continue; }
    if (!appHosts.has(host)) continue;
    const rel = tag.match(/\brel\s*=\s*["']([^"']*)["']/i)?.[1] ?? '';
    if (!rel.split(/\s+/).includes('nofollow')) bad.push(`${file}: ${tag}`);
  }
}

walk('dist');
if (bad.length) {
  console.error(`Links to the web app (${[...appHosts].join(', ')}) need rel="nofollow":\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`App links checked: every link to ${[...appHosts].join(', ')} has rel="nofollow".`);
