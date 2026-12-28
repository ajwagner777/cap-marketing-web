/**
 * The knowledge base (/knowledge-base/), built from the app's own help topics, so there's
 * one copy to keep up to date. The build reads them from the API; when it can't, or a test
 * copy's sandbox has none, it uses the copy in src/data/help-snapshot.json
 * (`npm run help:snapshot` refreshes that). See README, "Knowledge base".
 */
import { Marked, type Tokens } from 'marked';
import sharp from 'sharp';
import snapshot from '../data/help-snapshot.json';
import { site } from '../data/site';
import { SURFACES, mergeTopics, publicCatalogs, slugFor, type Catalogs, type Topic } from './help-topics';

export * from './help-topics';
export const KB = '/knowledge-base/';
export const topicPath = (t: Pick<Topic, 'slug'>) => `${KB}${t.slug}/`;

async function get(path: string, signal = AbortSignal.timeout(15000)): Promise<Response | null> {
  try {
    const res = await fetch(`${site.apiUrl}${path}`, { signal });
    return res.ok ? res : null;
  } catch {
    return null;
  }
}

/** `live` is false when the topics are the saved copy, because the API couldn't be read. */
async function loadTopics(): Promise<{ topics: Topic[]; live: boolean }> {
  const all = await Promise.all(
    SURFACES.map(async (s) => {
      const data = await get(`/help-content/topics?surface=${s}`).then((r) => r?.json()).catch(() => null);
      return data?.format === 1 && Array.isArray(data.topics) && data.topics.length ? ([s, data.topics] as const) : null;
    }),
  );
  if (all.every((x) => x)) {
    try {
      const { catalogs, unknown } = publicCatalogs(Object.fromEntries(all as [string, unknown][]) as Catalogs);
      const topics = mergeTopics(catalogs);
      if (unknown.length) console.warn(`Knowledge base: left out topics from areas it doesn't know (AREAS in src/lib/help-topics.ts): ${unknown.join(', ')}`);
      return { topics, live: true };
    } catch (e) {
      console.warn(`Knowledge base: the help topics from ${site.apiUrl} aren't in the shape this site knows (${(e as Error).message}).`);
    }
  }
  console.warn(`Knowledge base: no help topics from ${site.apiUrl}, so using the saved copy (src/data/help-snapshot.json), without screenshots.`);
  return { topics: mergeTopics(publicCatalogs(snapshot as unknown as Catalogs).catalogs), live: false };
}

let loading: ReturnType<typeof loadTopics> | null = null;
const load = () => (loading ??= loadTopics());
export const helpTopics = () => load().then((l) => l.topics);

/* Screenshots: copied from the API into the site, so pages don't load anything from the app. */

export interface Screen { name: string; bytes: Buffer; width: number; height: number }
const SCREEN = /\/help-content\/screens\/([\w-]+)\.webp(?:\?v=\w+)?/g;

let screensLoading: Promise<Map<string, Screen>> | null = null;
export const helpScreens = () =>
  (screensLoading ??= (async () => {
    const { topics, live } = await load();
    const screens = new Map<string, Screen>();
    if (!live) return screens;
    const paths = new Map<string, string>();
    for (const t of topics) for (const v of t.variants) for (const m of v.body.matchAll(SCREEN)) paths.set(m[1]!, m[0]);
    const deadline = AbortSignal.timeout(60000); // for all of them together
    const missing: string[] = [];
    const queue = [...paths];
    const worker = async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [name, path] = next;
        try {
          const bytes = Buffer.from(await (await get(path, deadline))!.arrayBuffer());
          const { width, height } = await sharp(bytes).metadata();
          screens.set(name, { name, bytes, width: width!, height: height! });
        } catch {
          missing.push(name);
        }
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    if (missing.length) console.warn(`Knowledge base: ${missing.length} of ${paths.size} screenshots couldn't be read, so those pages go without them.`);
    return screens;
  })());
export const screenPath = (name: string) => `${KB}screens/${name}.webp`;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/**
 * A topic's Markdown as HTML. `top` is the level its highest heading gets, and `prefix`
 * keeps heading ids apart when a page holds two versions of a topic.
 */
export async function renderHelp(body: string, { top, prefix }: { top: number; prefix: string }): Promise<string> {
  const [topics, screens] = await Promise.all([helpTopics(), helpScreens()]);
  const slugs = new Set(topics.map((t) => t.slug));
  const levels = [...body.matchAll(/^(#{1,6}) /gm)].map((m) => m[1]!.length);
  const shift = top - (levels.length ? Math.min(...levels) : top);
  const ids = new Map<string, number>();

  const md = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }: Tokens.Heading) {
        const base = prefix + (text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'part');
        const n = ids.get(base) ?? 0;
        ids.set(base, n + 1);
        const level = Math.min(6, depth + shift);
        return `<h${level} id="${n ? `${base}-${n + 1}` : base}">${this.parser.parseInline(tokens)}</h${level}>\n`;
      },
      link({ href, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        if (href.startsWith('help:')) {
          const slug = slugFor(href.slice(5));
          return slugs.has(slug) ? `<a href="${KB}${slug}/">${text}</a>` : text;
        }
        // Pages of the app itself. They aren't for search engines (scripts/check-app-links.mjs).
        if (href.startsWith('/')) return `<a href="${esc(site.appUrl + href)}" rel="nofollow">${text}</a>`;
        if (/^https?:|^mailto:/.test(href)) return `<a href="${esc(href)}">${text}</a>`;
        return text;
      },
      image({ href, text, title }: Tokens.Image) {
        const screen = screens.get(/\/screens\/([\w-]+)\.webp/.exec(href)?.[1] ?? '');
        if (!screen) return '';
        return `<img src="${screenPath(screen.name)}" alt="${esc(text)}" width="${screen.width}" height="${screen.height}" loading="lazy" decoding="async"${title ? ` title="${esc(title)}"` : ''}>`;
      },
      // Topics are plain Markdown: anything that looks like HTML is text.
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return esc(text);
      },
    },
  });
  const html = await md.parse(body);
  return html
    .replace(/<p>\s*(<img [^>]*>)\s*<\/p>/g, '<figure>$1</figure>')
    .replace(/<p>\s*<\/p>\n?/g, '')
    .replace(/<table>/g, '<div class="table"><table>')
    .replace(/<\/table>/g, '</table></div>');
}
