/**
 * Which of the app's help topics the knowledge base shows, and how a topic that reads
 * differently on the web and in the apps becomes one page. The topics are written in
 * hoa-autopilot (help/topics) and served by the API at /help-content/topics (ADR-072 there).
 *
 * No Astro imports: scripts/update-help-snapshot.mjs runs this file with plain Node.
 */

export const SURFACES = ['web', 'member-app', 'staff-app'] as const;
export type Surface = (typeof SURFACES)[number];

/** A topic as the API sends it. The API resolves wording and links for each surface. */
export interface ApiTopic {
  id: string;
  title: string;
  summary: string;
  section: string;
  audience: 'members' | 'staff' | 'everyone' | 'platform';
  order: number;
  keywords: string[];
  related: string[];
  body: string;
}
export type Catalogs = Record<Surface, ApiTopic[]>;

/**
 * The part of a topic's id before the dot → the feature page it belongs to (null: none).
 * A topic from an area that isn't listed is left out and the build says so, so help for
 * something new isn't public before someone decides it should be. Add the area here to publish it.
 */
export const AREAS: Record<string, string | null> = {
  start: null,
  account: null,
  members: null,
  admin: null,
  home: 'properties',
  properties: 'properties',
  property: 'properties',
  dues: 'dues',
  payments: 'payments',
  money: 'dues',
  finances: 'finances',
  documents: 'documents',
  requests: 'requests',
  announcements: 'announcements',
  board: 'board',
  voting: 'voting',
  calendar: 'calendar',
  reservations: 'reservations',
  messages: 'messages',
  email: 'email',
  violations: 'violations',
  encounters: 'encounters',
  contactform: 'website-form',
  website: 'website-form',
  resale: 'closing-documents',
  quickbooks: 'quickbooks',
  office: null,
  community: null,
};

/** Topics with a feature page of their own, instead of their area's. */
const FEATURE: Record<string, string | null> = {
  'home.welcome-postcard': null,
  'dues.statements': 'statements',
  'dues.past-due': 'statements',
  'dues.board-report': 'board-report',
  'finances.reserves': 'reserves',
  'documents.florida': 'florida-records',
  'documents.florida-meetings': 'florida-records',
  'documents.florida-directors': 'florida-records',
  'documents.florida-contracts': 'florida-records',
  'documents.official-records': 'florida-records',
  'properties.items': 'spaces-keys',
  'properties.leases': 'leasing',
  'properties.insurance': 'insurance',
  'resale.estoppel': 'estoppel-certificates',
  'admin.chat-apps': 'chat-integrations',
  'office.messages': 'messages',
  'office.encounters': 'encounters',
  'office.website-form': 'website-form',
  'office.closing': 'closing-documents',
  'money.payments': 'payments',
  'property.documents': 'documents',
  'community.announcements': 'announcements',
  'community.email': 'email',
  'community.reservations': 'reservations',
  'community.voting': 'voting',
  'community.board': 'board',
};
export const featureSlugFor = (id: string) => (id in FEATURE ? FEATURE[id]! : (AREAS[id.split('.')[0]!] ?? null));

/**
 * Websites we host, which not every community can have yet. Its topics (website.*, except the
 * blocks for a website made elsewhere) are left out, and so is what other topics say about it.
 * When Platform → Websites opens to every community, delete this block and what uses it.
 */
const hostedSites = {
  topic: (id: string) => id.startsWith('website.') && id !== 'website.blocks',
  /** Whole parts of a topic, by their heading. */
  headings: ['Change the website from your phone'],
  /** Taken out of a sentence that also says something else. */
  phrases: [
    [", it was sent within seconds, or, on the website we host, it didn't pass Cloudflare's check that a person sent it. An ad blocker can stop that check for a real person, so look", ', or it was sent within seconds. Look'],
    [", a booking or the website's domain needing attention", ' or a booking'],
    [", and quick changes to it: the notice, the home photo, and what's on it", ''],
  ] as [string, string][],
  /** Any other sentence that mentions it goes. */
  words: /\bwebsites? we host|\bwe host (?:the|your|a)\b|\bWebsite Pro\b|\bcapsite\b|\bwebsite's domain\b|\bwebsite editor\b/i,
};

/** Sentences about our own staff's side of the app, inside topics for everyone. */
const internal = /Community Autopilot's own Administrators/i;

/** Also left out: how the app's own Help button works, which means nothing here. */
const held = (id: string) => hostedSites.topic(id) || id === 'start.help';

export type Audience = 'owners' | 'staff' | 'everyone';
export interface Variant { surfaces: Surface[]; body: string }
export interface Topic {
  id: string;
  slug: string;
  title: string;
  summary: string;
  section: string;
  audience: Audience;
  keywords: string[];
  related: string[];
  feature: string | null;
  /** The web's wording first. Surfaces with the same text share one. */
  variants: Variant[];
}

export const SECTIONS: { key: string; title: string; text: string; icon: string }[] = [
  { key: 'start', title: 'Getting started', text: 'Accounts, sign-in, notifications, the apps, and setting up a new community.', icon: 'key' },
  { key: 'money', title: 'Dues and payments', text: 'Balances, assessments, autopay, statements, payment plans and the treasurer’s reports.', icon: 'ledger' },
  { key: 'home', title: 'Homes and documents', text: 'Properties, owners, the document library, leases, insurance and official records.', icon: 'building' },
  { key: 'community', title: 'Community life', text: 'Announcements, events, bookings, voting, messages and the board.', icon: 'people' },
  { key: 'violations', title: 'Violations', text: 'Notices, letters, hearings and fines, for owners and for the board.', icon: 'alert' },
  { key: 'office', title: 'Running the office', text: 'Members, owner requests, contact history, closing documents, QuickBooks and your website.', icon: 'clipboard' },
  { key: 'admin', title: 'Plan, billing and settings', text: 'Your plan, invoices, community settings and data download.', icon: 'card' },
];
/** The staff app names one section differently. */
const SECTION_ALIAS: Record<string, string> = { property: 'home' };

export const slugFor = (id: string) => id.replace(/\./g, '-');

/** The API's catalogs with only what's public, so a committed copy never holds the rest. */
export function publicCatalogs(all: Catalogs): { catalogs: Catalogs; unknown: string[] } {
  const unknown = new Set<string>();
  const keep = (t: ApiTopic) => {
    if (t.audience === 'platform' || t.section === 'platform' || t.id.startsWith('platform.') || held(t.id)) return false;
    const section = SECTION_ALIAS[t.section] ?? t.section;
    if (!(t.id.split('.')[0]! in AREAS) || !SECTIONS.some((s) => s.key === section)) {
      unknown.add(t.id);
      return false;
    }
    return true;
  };
  const catalogs = Object.fromEntries(
    SURFACES.map((s) => {
      const kept = all[s].filter(keep);
      const ids = new Set(kept.map((t) => t.id));
      return [
        s,
        kept.map((t) => ({
          id: t.id, title: t.title, summary: withoutHeld(t.summary, ids), section: SECTION_ALIAS[t.section] ?? t.section, audience: t.audience,
          order: t.order, keywords: t.keywords.filter((k) => !hostedSites.words.test(k)), related: t.related.filter((r) => ids.has(r)), body: withoutHeld(t.body, ids),
        })),
      ];
    }),
  ) as Catalogs;
  return { catalogs, unknown: [...unknown] };
}

/**
 * Text without what isn't public: the sentence that links to a topic left out, or mentions
 * websites we host or our own staff's pages, goes, and the whole list item or table row when nothing else is left in it.
 */
export function withoutHeld(text: string, ids: Set<string>): string {
  const dead = (s: string) => hostedSites.words.test(s) || internal.test(s) || [...s.matchAll(/\]\(help:([^)\s]+)/g)].some((m) => !ids.has(m[1]!));
  for (const [from, to] of hostedSites.phrases) text = text.replace(from, () => to);
  let skipping = 0; // the level of the heading whose part is being left out
  const out: string[] = [];
  for (const line of text.split('\n')) {
    const heading = /^(#+) (.*)$/.exec(line);
    if (heading && (!skipping || heading[1]!.length <= skipping)) skipping = hostedSites.headings.includes(heading[2]!.trim()) ? heading[1]!.length : 0;
    if (skipping) continue;
    if (!dead(line)) {
      out.push(line);
      continue;
    }
    if (/^\s*\|/.test(line)) continue;
    const lead = /^\s*(?:>\s*)?(?:[-*]\s+|\d+\.\s+)?/.exec(line)![0];
    // A sentence ends at . ! or ? (and any closing ** or bracket) before a space and a new sentence.
    const kept = line.slice(lead.length).split(/(?<=[.!?](?:\*\*|\)|")?)\s+(?=[A-Z*["(])/).filter((s) => !dead(s)).join(' ');
    // "**Label**:" with nothing after it isn't worth keeping.
    if (kept && !/^\*\*[^*]+\*\*:?$/.test(kept)) out.push(lead + kept);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** One page per topic, in the app's own Help order. */
export function mergeTopics(catalogs: Catalogs): Topic[] {
  const topics = new Map<string, Topic & { order: number }>();
  for (const surface of SURFACES) {
    for (const t of catalogs[surface]) {
      const variant = { surfaces: [surface], body: t.body };
      const have = topics.get(t.id);
      if (!have) {
        topics.set(t.id, {
          id: t.id,
          slug: slugFor(t.id),
          // Topics only the staff app has often share a name with the web's.
          title: surface === 'web' ? t.title : `${t.title} in the ${surface === 'staff-app' ? 'staff' : 'member'} app`,
          summary: t.summary,
          section: t.section,
          audience: surface === 'staff-app' || t.audience === 'staff' ? 'staff' : t.audience === 'members' ? 'owners' : 'everyone',
          keywords: t.keywords,
          related: [...t.related],
          feature: featureSlugFor(t.id),
          variants: [variant],
          order: surface === 'web' ? t.order : 100 + t.order,
        });
        continue;
      }
      const same = have.variants.find((v) => v.body === t.body);
      if (same) same.surfaces.push(surface);
      else have.variants.push(variant);
      for (const r of t.related) if (!have.related.includes(r)) have.related.push(r);
    }
  }
  const list = [...topics.values()];
  // Two topics can share a title, one for owners and one for staff. Tab titles and lists need to tell them apart.
  const uses = new Map<string, number>();
  for (const t of list) uses.set(t.title, (uses.get(t.title) ?? 0) + 1);
  for (const t of list) {
    if (uses.get(t.title)! > 1) t.title += t.audience === 'staff' ? ' (for the board and staff)' : ' (for owners)';
  }
  const place = new Map(SECTIONS.map((s, i) => [s.key, i]));
  return list
    .sort((a, b) => place.get(a.section)! - place.get(b.section)! || a.order - b.order || a.title.localeCompare(b.title))
    .map(({ order: _order, ...t }) => t);
}

const LABEL: Record<Surface, string> = { web: 'On the web', 'member-app': 'In the member app', 'staff-app': 'In the staff app' };
/** "On the web", "In the member app and the staff app". */
export function surfaceLabel(surfaces: Surface[]): string {
  return surfaces.map((s, i) => (i === 0 ? LABEL[s] : LABEL[s].charAt(0).toLowerCase() + LABEL[s].slice(1))).join(' and ').replace('app and in the', 'app and the');
}
