// Saves the app's public help topics to src/data/help-snapshot.json, the copy the knowledge
// base falls back to when the API can't be reached during a build. Run: npm run help:snapshot
import { writeFileSync } from 'node:fs';
import { SURFACES, publicCatalogs } from '../src/lib/help-topics.ts';

const api = (process.env.PUBLIC_API_URL || process.env.PUBLIC_APP_URL || 'https://web.communityautopilot.app').replace(/\/+$/, '');
const all = {};
for (const surface of SURFACES) {
  const res = await fetch(`${api}/help-content/topics?surface=${surface}`);
  if (!res.ok) throw new Error(`${api} answered ${res.status} for ${surface}`);
  const data = await res.json();
  if (data.format !== 1 || !data.topics?.length) throw new Error(`${surface}: not a help catalog this site knows (format ${data.format})`);
  all[surface] = data.topics;
}
const { catalogs, unknown } = publicCatalogs(all);
writeFileSync(new URL('../src/data/help-snapshot.json', import.meta.url), `${JSON.stringify(catalogs, null, 1)}\n`);
console.log(SURFACES.map((s) => `${s}: ${catalogs[s].length} topics`).join(', '));
if (unknown.length) console.warn(`Left out, from areas the site doesn't know (AREAS in src/lib/help-topics.ts): ${unknown.join(', ')}`);
