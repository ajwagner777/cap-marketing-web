/**
 * Social preview images (Open Graph, 1200×630) for inner pages, drawn at build time:
 * the logo, a small label, the page's title and one line under it, in Public Sans.
 *
 * Text is drawn as SVG outlines from og-glyphs.json (below), then sharp turns the SVG into
 * a PNG. If either is missing, the page falls back to the site-wide public/og.png.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const W = 1200;
const H = 630;
const PAD = 80;
const INK = '#16201c';
const INK2 = '#3a4641';
const MUTED = '#5d6964';
const ACCENT = '#1e5d57';
const CANVAS = '#f2f4f3';

export interface OgCard { label: string; title: string; text?: string }

/**
 * Public Sans outlines at the three weights the cards use, for the characters they need
 * (printable ASCII plus curly quotes, dashes and the ellipsis), written by scripts/og-glyphs.py
 * from public/fonts/public-sans-var.woff2: `{ unitsPerEm, weights: { "750": { "A": [advance, "svg path"] } } }`.
 * Precomputed because no JavaScript font library here reads a variable WOFF2 at a chosen weight.
 * A character that isn't in it is drawn as a space. Without the file, pages use og.png.
 */
type Font = { unitsPerEm: number; glyphs: Record<string, [number, string]> };
type GlyphFile = { unitsPerEm: number; weights: Record<string, Record<string, [number, string]>> };

let glyphFile: Promise<GlyphFile | null> | null = null;
const loadGlyphs = () =>
  (glyphFile ??= readFile(join(process.cwd(), 'src/lib/og-glyphs.json'), 'utf8')
    .then((t) => JSON.parse(t) as GlyphFile)
    .catch((e) => {
      console.warn(`Open Graph images: no glyphs (${(e as Error).message}); run scripts/og-glyphs.py. Using og.png.`);
      return null;
    }));

function fontsFrom(data: GlyphFile) {
  return { at: (weight: 420 | 650 | 750): Font => ({ unitsPerEm: data.unitsPerEm, glyphs: data.weights[String(weight)]! }) };
}
const glyph = (font: Font, ch: string): [number, string] => font.glyphs[ch] ?? font.glyphs[' '] ?? [font.unitsPerEm / 4, ''];

const widthOf = (font: Font, text: string, size: number) =>
  [...text].reduce((w, ch) => w + glyph(font, ch)[0], 0) * (size / font.unitsPerEm);

/** Greedy word wrap; the last allowed line ends in an ellipsis if the text doesn't fit. */
function wrap(font: Font, text: string, size: number, max: number, lines: number): string[] {
  const out: string[] = [];
  let line = '';
  const words = text.split(/\s+/);
  for (let i = 0; i < words.length; i++) {
    const next = line ? `${line} ${words[i]}` : words[i]!;
    if (widthOf(font, next, size) <= max || !line) {
      line = next;
      continue;
    }
    out.push(line);
    line = words[i]!;
    if (out.length === lines) return ellipsize(font, out, size, max);
  }
  if (line) out.push(line);
  return out.length > lines ? ellipsize(font, out.slice(0, lines), size, max) : out;
}

function ellipsize(font: Font, lines: string[], size: number, max: number) {
  let last = lines[lines.length - 1]!;
  while (last && widthOf(font, `${last}…`, size) > max) last = last.replace(/\s*\S+$/, '');
  lines[lines.length - 1] = `${last}…`;
  return lines;
}

/** One line of text as glyph outlines, left edge at x, baseline at y. */
function textPath(font: Font, text: string, size: number, x: number, y: number, fill: string, tracking = 0) {
  const s = size / font.unitsPerEm;
  let pen = x;
  const parts: string[] = [];
  for (const ch of text) {
    const [advance, d] = glyph(font, ch);
    if (d) parts.push(`<path transform="translate(${pen.toFixed(2)} ${y}) scale(${s.toFixed(5)} ${(-s).toFixed(5)})" d="${d}"/>`);
    pen += advance * s + tracking;
  }
  return `<g fill="${fill}">${parts.join('')}</g>`;
}

function svg(fonts: ReturnType<typeof fontsFrom>, card: OgCard) {
  const bold = fonts.at(750);
  const semi = fonts.at(650);
  const regular = fonts.at(420);
  const maxW = W - PAD * 2 - 120;

  // The title shrinks until it fits in three lines.
  let size = 76;
  let title = wrap(bold, card.title, size, maxW, 3);
  while (size > 52 && title.some((l) => l.endsWith('…'))) {
    size -= 4;
    title = wrap(bold, card.title, size, maxW, 3);
  }
  const lead = 1.12 * size;
  const titleTop = 232;
  const textTop = titleTop + title.length * lead + 30;
  // The line under the title gets what room is left above the footer: two lines, one, or none.
  const room = Math.min(2, Math.floor((H - 104 - textTop) / 42));
  const text = card.text && room > 0 ? wrap(regular, card.text, 30, maxW, room) : [];

  const parts: string[] = [];
  parts.push(`<rect width="${W}" height="${H}" fill="${CANVAS}"/>`);
  parts.push(`<rect x="0" y="0" width="${W}" height="10" fill="${ACCENT}"/>`);
  // The mark, large and faint, off the right edge.
  parts.push(`<g transform="translate(905 300) scale(17)" opacity="0.09"><rect width="24" height="24" rx="6" fill="${ACCENT}"/></g>`);
  parts.push(`<g transform="translate(905 300) scale(17)" opacity="0.16"><path d="M6 12.5 12 7.5l6 5" fill="none" stroke="${ACCENT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 16.5h7" stroke="${ACCENT}" stroke-width="1.6" stroke-linecap="round"/></g>`);
  // Logo.
  parts.push(`<g transform="translate(${PAD} 72) scale(2.25)"><rect width="24" height="24" rx="6" fill="${ACCENT}"/><path d="M6 12.5 12 7.5l6 5" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 16.5h7" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></g>`);
  parts.push(textPath(bold, 'Community Autopilot', 32, PAD + 72, 112, INK, -0.3));
  // Label, title, line under it.
  parts.push(textPath(semi, card.label.toUpperCase(), 22, PAD, titleTop - 54, ACCENT, 2.2));
  title.forEach((l, i) => parts.push(textPath(bold, l, size, PAD, titleTop + i * lead + size * 0.78, INK, -size * 0.018)));
  text.forEach((l, i) => parts.push(textPath(regular, l, 30, PAD, textTop + i * 42 + 24, INK2)));
  parts.push(textPath(semi, 'communityautopilot.app', 22, PAD, H - 56, MUTED));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
}

/** The PNG for one card, or the site-wide og.png when it can't be drawn. */
export async function ogPng(card: OgCard): Promise<Buffer> {
  const data = await loadGlyphs();
  if (data) {
    try {
      const sharp = (await import('sharp')).default;
      return await sharp(Buffer.from(svg(fontsFrom(data), card))).png({ compressionLevel: 9, palette: true }).toBuffer();
    } catch (e) {
      console.warn(`Open Graph image for "${card.title}" failed (${(e as Error).message}); using og.png.`);
    }
  }
  return readFile(join(process.cwd(), 'public/og.png'));
}
