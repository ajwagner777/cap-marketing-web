import { signupHref } from './signup';

/**
 * Live prices from the app's public price list (GET /public/pricing on the API,
 * ADR-076 in hoa-autopilot). The pricing page renders them at build time, then
 * fetches the list again in the browser so a price changed since the last
 * deploy still shows. Both use renderPricing below, so they can't drift.
 * When the list can't be reached, or no prices are set yet, the page keeps
 * its "ask us for a price" wording instead.
 */

export interface PublicPricing {
  currency: string;
  basis: 'per_unit';
  asOf: string;
  /** `popular`: the one package marked "Most popular" under Platform → Prices (ADR-091 in the app). */
  packages: { key: string; name: string; description: string; featureKeys: string[]; monthly: number | null; yearly: number | null; popular?: boolean }[];
  /**
   * `addOn`: an integration, sold only by itself and never part of a package (ADR-128 in the app).
   * `free`: a free add-on, never priced or billed, such as Slack, Microsoft Teams and Google Chat (ADR-156 in the app).
   */
  features: { key: string; name: string; description: string; dependsOn: string[]; monthly: number | null; yearly: number | null; addOn?: boolean; free?: boolean }[];
  /**
   * Hundredths of a cent per message. Letters by post are priced per letter
   * instead (ADR-094 in the app): `perPiece` says how, and `from` is a
   * one-page First Class letter, in cents; their `rate` is null.
   */
  usage: { meter: string; name: string; unit: string; rate: number | null; perPiece?: string | null; from?: number | null }[];
  /** The referral program's rewards while it runs, else null or absent (ADR-078). */
  referral?: { referrerReward: Reward | null; refereeReward: Reward | null } | null;
  /** The free trial new communities get, else null or absent (ADR-086). */
  trial?: { code: string } | null;
  /** The top of the "Homes in your community" slider, set in the app under Platform → Prices (ADR-089). */
  maxHomes?: number;
}

/** Where sign-up buttons point: the app (and the API, for refreshing the trial code; Header.astro). */
export interface SignupTarget { appUrl: string; apiUrl: string }

export interface Reward {
  kind: 'percent' | 'amount';
  percentOff: number | null;
  /** Cents off per month. */
  amountOff: number | null;
  /** Null: for as long as the community is billed. */
  durationMonths: number | null;
}

/** "15% off for 6 months", "$25.00 off a month for 1 year". */
export function rewardText(r: Reward) {
  const what = r.kind === 'percent' ? `${r.percentOff}% off` : `${money(r.amountOff ?? 0)} off a month`;
  const m = r.durationMonths;
  const long = m == null ? `for as long as you're billed` : m % 12 === 0 ? `for ${m / 12} ${m === 12 ? 'year' : 'years'}` : `for ${m} ${m === 1 ? 'month' : 'months'}`;
  return `${what} ${long}`;
}

/** The referral note, or '' when no program runs. */
function referralNote(p: PublicPricing) {
  const r = p.referral;
  if (!r || (!r.referrerReward && !r.refereeReward)) return '';
  const parts = [
    r.refereeReward ? `they get ${esc(rewardText(r.refereeReward))} from their first invoice` : null,
    r.referrerReward ? `once they pay their first invoice, you get ${esc(rewardText(r.referrerReward))}` : null,
  ].filter(Boolean);
  return `<h2 class="h3 sub">Refer a community</h2>
<p>Every community gets its own referral link on its Plan page. When another community signs up with it, ${parts.join(', and ')}. Rewards for several referrals add up. Messages by use aren't discounted.</p>`;
}

export type Interval = 'month' | 'year';

/** The app's feature keys that have a page here under another name. */
const SLUG: Record<string, string> = {
  resale: 'closing-documents',
  chat: 'messages',
  contact_form: 'website-form',
  // Three integrations in the app, one page here.
  slack: 'chat-integrations',
  teams: 'chat-integrations',
  google_chat: 'chat-integrations',
};
const SLUGS = new Set([
  'dues', 'payments', 'quickbooks', 'closing-documents', 'violations', 'properties', 'encounters', 'documents',
  'messages', 'announcements', 'email', 'voting', 'reservations', 'calendar', 'board', 'website-form', 'requests',
  'chat-integrations',
]);
const featureHref = (key: string) => {
  const slug = SLUG[key] ?? key;
  return SLUGS.has(slug) ? `/features/${slug}/` : null;
};

/** The app's feature key for one of this site's feature pages (dues → dues, messages → chat). */
export function featureKeyForSlug(slug: string) {
  return Object.entries(SLUG).find(([, s]) => s === slug)?.[0] ?? slug;
}

/** Integrations the app sold before its price list said which features are add-ons. */
const KNOWN_INTEGRATIONS = new Set(['quickbooks']);

/** True for an integration: an add-on in the app, sold only by itself and never in a package. */
export function isIntegration(f: { key: string; addOn?: boolean }) {
  return f.addOn ?? KNOWN_INTEGRATIONS.has(f.key);
}

/**
 * An integration that costs nothing: a free add-on in the app, or one whose
 * prices are set to $0. It reads "Free with every plan", never "Ask us".
 */
export function isFreeIntegration(f: { key: string; addOn?: boolean; free?: boolean; monthly: number | null; yearly: number | null }) {
  if (!isIntegration(f)) return false;
  if (f.free) return true;
  return f.monthly === 0 && f.yearly === 0;
}

/**
 * Each brand's own logo, from its own website (public/integrations/). Slack,
 * Microsoft Teams and Google Chat are the files as served there. QuickBooks
 * doesn't allow its round symbol by itself, so it gets the full logo: Intuit's
 * ball and lettering from its site header, joined as the header shows them. The
 * dark file only switches the lettering to white, as in Intuit's reversed logo.
 */
const INTEGRATION_LOGOS: Record<string, { file: string; dark?: string; width: number; height: number }> = {
  quickbooks: { file: 'quickbooks', dark: 'quickbooks-dark', width: 138, height: 36 },
  slack: { file: 'slack', width: 36, height: 36 },
  teams: { file: 'microsoft-teams', width: 40, height: 40 },
  google_chat: { file: 'google-chat', width: 40, height: 40 },
};

/** An integration's logo, or '' for one without a file yet. The name follows as text, so the picture has no alt. */
function integrationLogo(key: string) {
  const l = INTEGRATION_LOGOS[key];
  if (!l) return '';
  const img = (file: string, cls = '') => `<img${cls} src="/integrations/${file}.svg" alt="" width="${l.width}" height="${l.height}" />`;
  return `<span class="integration-logo${l.dark ? ' has-dark' : ''}">${l.dark ? img(l.file, ' class="theme-light"') + img(l.dark, ' class="theme-dark"') : img(l.file)}</span>`;
}

const FREE_WITH_EVERY_PLAN = 'Free with every plan';

/** The app's descriptions open "A free integration: …"; the card's tag already says so. */
function freeDescription(d: string) {
  const rest = d.replace(/^A free integration:\s*/i, '');
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

/**
 * An integration is never part of a package. An API from before that rule can
 * still send a package that lists one, so every package loses its integrations
 * as the price list is read, and nothing after this has to think about it.
 */
export function withoutIntegrationsInPackages(p: PublicPricing): PublicPricing {
  const integration = (key: string) => {
    const own = p.features.find((f) => f.key === key);
    return own ? isIntegration(own) : KNOWN_INTEGRATIONS.has(key);
  };
  return { ...p, packages: p.packages.map((x) => ({ ...x, featureKeys: x.featureKeys.filter((k) => !integration(k)) })) };
}

/**
 * The plan pills on a feature's card (features page): one per priced package
 * that includes it, cheapest first; "Integration" for an integration, which no
 * package ever includes; or "On its own" when no package includes it but it
 * has its own price. Nothing when it has neither, such as a new feature not priced yet.
 */
export function planPills(p: PublicPricing, key: string): string {
  const inPackages = sortPackages(p.packages).filter((x) => (x.monthly != null || x.yearly != null) && x.featureKeys.includes(key));
  const own = p.features.find((f) => f.key === key);
  if (own && isFreeIntegration(own)) return `<span class="sr-only">Integration: </span><span class="tag plan free">${FREE_WITH_EVERY_PLAN}</span>`;
  if (own ? isIntegration(own) : KNOWN_INTEGRATIONS.has(key)) return `<span class="sr-only">Added to any plan: </span><span class="tag plan addon">Integration</span>`;
  if (!inPackages.length && !(own && (own.monthly != null || own.yearly != null))) return '';
  if (!inPackages.length) return `<span class="sr-only">Not in a package: </span><span class="tag plan addon">On its own</span>`;
  return `<span class="sr-only">Included in </span>${inPackages.map((x) => `<span class="tag plan">${esc(x.name)}</span>`).join('<span class="sr-only">, </span>')}`;
}

/** The homes an example total is worked out for, until the visitor moves the slider. */
export const EXAMPLE_HOMES = 100;

/** The slider's top when the price list doesn't say (an API from before ADR-089). */
export const DEFAULT_MAX_HOMES = 500;

/** The slider's top: Platform → Prices in the app, else 500. */
export function maxHomesOf(p: PublicPricing | null): number {
  const n = p?.maxHomes;
  return typeof n === 'number' && Number.isInteger(n) && n >= 10 ? n : DEFAULT_MAX_HOMES;
}

/** A package's price for sorting: monthly, else a twelfth of yearly; null when it has neither. */
const sortPrice = (x: { monthly: number | null; yearly: number | null }) => x.monthly ?? (x.yearly != null ? x.yearly / 12 : null);

/** Packages cheapest first, unpriced last; ties keep the app's order. The app sends them sorted too. */
export function sortPackages<T extends { monthly: number | null; yearly: number | null }>(list: readonly T[]): T[] {
  return list
    .map((x, i) => ({ x, i, p: sortPrice(x) }))
    .sort((a, b) => (a.p == null ? 1 : 0) - (b.p == null ? 1 : 0) || (a.p ?? 0) - (b.p ?? 0) || a.i - b.i)
    .map((e) => e.x);
}

export async function fetchPricing(apiUrl: string, timeoutMs = 8000): Promise<PublicPricing | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${apiUrl}/public/pricing`, { signal: controller.signal, headers: { accept: 'application/json' } });
    if (!res.ok) return null;
    const data = (await res.json()) as PublicPricing;
    return Array.isArray(data?.packages) && Array.isArray(data?.features) ? withoutIntegrationsInPackages(data) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** True when there's anything worth showing: at least one package or feature price. */
export function hasPrices(p: PublicPricing | null): p is PublicPricing {
  return !!p && [...p.packages, ...p.features].some((x) => x.monthly != null || x.yearly != null);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** "$1.10", "$0.45", "$1,250.00". */
export function money(cents: number) {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
}

/** "$0.002", "$1.10": a usage rate in hundredths of a cent, with as few decimals as it needs (at least two). */
export function rateText(rate: number) {
  const dollars = rate / 10000;
  const decimals = Math.max(2, Math.min(4, (String(dollars).split('.')[1] ?? '').length));
  return `$${dollars.toFixed(decimals)}`;
}

/** One usage row's price: a rate per message, or for letters by post a price per letter. */
function usageCell(u: PublicPricing['usage'][number]) {
  if (u.perPiece) {
    const example = u.from != null ? `, e.g. ${money(u.from)} for a one-page First Class letter` : '';
    return `Per letter, by postage and pages<span class="per">${esc(example)}</span>`;
  }
  return u.rate == null ? '<span class="muted">Not charged</span>' : `${rateText(u.rate)}<span class="per"> per ${esc(u.unit)}</span>`;
}

/** "December 6, 2026" from YYYY-MM-DD. */
function dayText(day: string) {
  const d = new Date(`${day}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? day : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** "Save 17%" when a year costs less than twelve months, else null. */
export function savingText(monthly: number | null, yearly: number | null) {
  if (!monthly || yearly == null || yearly >= monthly * 12) return null;
  const months = monthly * 12;
  const pct = Math.round(((months - yearly) / months) * 100);
  return pct >= 1 ? `Save ${pct}%` : null;
}

/** The largest yearly saving across everything priced both ways, for the toggle's label. */
export function bestSaving(p: PublicPricing) {
  let best = 0;
  for (const x of [...p.packages, ...p.features]) {
    if (x.monthly && x.yearly != null && x.yearly < x.monthly * 12) best = Math.max(best, Math.round(((x.monthly * 12 - x.yearly) / (x.monthly * 12)) * 100));
  }
  return best >= 1 ? best : null;
}

/**
 * Both intervals are in the HTML (`.m` and `.y`); the page's monthly/yearly
 * switch shows one with CSS, so it works without JavaScript too.
 */
function both(monthly: string, yearly: string) {
  return `<span class="m">${monthly}</span><span class="y">${yearly}</span>`;
}

/** "$0.30 on its own", under a feature's name in the comparison table (its heading says per home / month). */
function addon(amount: number | null) {
  return amount == null ? '<span class="ask">Ask us for its price on its own</span>' : `${money(amount)} on its own`;
}

function perHome(amount: number | null, interval: Interval) {
  return amount == null ? '<span class="ask">Ask us</span>' : `${money(amount)}<span class="per"> per home / ${interval}</span>`;
}

/** "$110.00 a month for 100 homes", kept current by the homes slider (data-amount). */
function example(amount: number | null, interval: Interval, homes: number) {
  if (amount == null) return '';
  return `<span class="example" data-amount="${amount}" data-interval="${interval}"><span data-total>${money(amount * homes)}</span> a ${interval} for <span data-homes>${homes}</span> homes</span>`;
}

const CHECK = '<svg class="tick" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M3.5 8.4 6.6 11.4 12.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/**
 * "Sign up" for one package, billed monthly or yearly: a link into the app's
 * sign-up wizard with that package already chosen (ADR-088 in hoa-autopilot).
 * It's a Start for Free link too (data-start-free), so the trial code is kept
 * current and the click is counted as a sign_up (Analytics.astro).
 */
function packageSignup(x: PublicPricing['packages'][number], interval: Interval, p: PublicPricing, to: SignupTarget, cls = 'button', where = 'pricing_package') {
  const href = signupHref(to.appUrl, p.trial, { key: x.key, interval });
  return `<a class="${cls} signup ${interval === 'year' ? 'y' : 'm'}" href="${esc(href)}" rel="nofollow" data-start-free data-app="${esc(to.appUrl)}" data-api="${esc(to.apiUrl)}" data-package="${esc(x.key)}" data-interval="${interval}" data-cta-location="${where}" aria-label="Sign up for ${esc(x.name)}, billed ${interval === 'year' ? 'yearly' : 'monthly'}">Sign up</a>`;
}

/** The plain sign-up link (no package), for the features table. */
function plainSignup(p: PublicPricing, to: SignupTarget, label: string, cls: string, where: string) {
  return `<a class="${cls}" href="${esc(signupHref(to.appUrl, p.trial))}" rel="nofollow" data-start-free data-app="${esc(to.appUrl)}" data-api="${esc(to.apiUrl)}" data-cta-location="${where}">${esc(label)}</a>`;
}

/** "Contact form" from "contact_form": only if the price list ever leaves a name out, so visitors never see a key. */
const readable = (key: string) => {
  const s = key.replace(/^package:/, '').replace(/[_-]+/g, ' ').trim();
  return s ? s[0]!.toUpperCase() + s.slice(1) : key;
};

export function renderPricing(p: PublicPricing, to: SignupTarget, homes = EXAMPLE_HOMES): string {
  const names = new Map(p.features.map((f) => [f.key, f.name?.trim() || readable(f.key)]));
  const label = (k: string) => names.get(k) ?? readable(k);
  const priced = sortPackages(p.packages.filter((x) => x.monthly != null || x.yearly != null));

  const anyPopular = priced.some((x) => x.popular);
  const packageCards = priced
    .map((x) => {
      const saving = savingText(x.monthly, x.yearly);
      // The package marked "Most popular" in the app gets a bigger, highlighted card; the others' buttons step back.
      const star = !!x.popular;
      const btn = star || !anyPopular ? 'button' : 'button secondary';
      return `<article class="card package${star ? ' popular' : ''}"${star ? ' aria-label="' + esc(x.name) + ', most popular"' : ''}>
  ${star ? '<span class="badge">Most popular</span>' : ''}
  <h3>${esc(x.name)}</h3>
  ${x.description ? `<p class="muted">${esc(x.description)}</p>` : ''}
  <p class="price">${both(perHome(x.monthly, 'month'), perHome(x.yearly, 'year'))}</p>
  <p class="small">${both(example(x.monthly, 'month', homes), `${example(x.yearly, 'year', homes)}${saving ? ` <span class="tag success">${saving}</span>` : ''}`)}</p>
  <ul class="checks small">${x.featureKeys.map((k) => `<li>${esc(label(k))}</li>`).join('')}</ul>
  <div class="package-cta">${packageSignup(x, 'month', p, to, btn)}${packageSignup(x, 'year', p, to, btn)}</div>
</article>`;
    })
    .join('\n');

  // Features in more packages first, so the table reads as each package adding to the one before.
  const inCount = (k: string) => priced.filter((x) => x.featureKeys.includes(k)).length;
  // Integrations are never in a package, so they get their own section instead of a row of dashes.
  // Paid integrations first, then the free ones.
  const integrations = [...p.features.filter((f) => isIntegration(f) && !isFreeIntegration(f)), ...p.features.filter(isFreeIntegration)];
  const features = p.features.filter((f) => !isIntegration(f)).map((f, i) => ({ f, i, n: inCount(f.key) })).sort((a, b) => b.n - a.n || a.i - b.i).map((e) => e.f);

  const pkgHeads = priced
    .map((x) => `<th scope="col" class="pkg${x.popular ? ' popular' : ''}">${x.popular ? '<span class="pkg-badge">Most popular</span>' : ''}${esc(x.name)}<span class="pkg-price">${both(x.monthly == null ? 'Ask us' : `${money(x.monthly)} per home / month`, x.yearly == null ? 'Ask us' : `${money(x.yearly)} per home / year`)}</span></th>`)
    .join('');

  const rows = features
    .map((f) => {
      const href = featureHref(f.key);
      const name = href ? `<a href="${href}">${esc(label(f.key))}</a>` : esc(label(f.key));
      const needsText = f.dependsOn.length ? `Needs ${f.dependsOn.map((d) => label(d)).join(', ')}` : '';
      // An "i" with a tooltip: hover, keyboard focus or a tap shows it; screen readers get the label.
      const needs = needsText ? ` <span class="info" tabindex="0" role="img" aria-label="${esc(needsText)}" data-tip="${esc(needsText)}">i</span>` : '';
      const saving = savingText(f.monthly, f.yearly);
      const cells = priced
        .map((x) => (x.featureKeys.includes(f.key)
          ? `<td class="inc yes">${CHECK}<span class="sr-only">Included in ${esc(x.name)}</span></td>`
          : `<td class="inc no"><span aria-hidden="true">-</span><span class="sr-only">Not in ${esc(x.name)}</span></td>`))
        .join('');
      return `<tr><th scope="row">${name}${needs}<div class="addon small">${both(addon(f.monthly), `${addon(f.yearly)}${saving ? ` <span class="saving">${saving}</span>` : ''}`)}</div></th>${cells}</tr>`;
    })
    .join('\n');

  const signupRow = priced.length
    ? `<tfoot><tr><th scope="row" class="muted small">Sign up</th>${priced.map((x) => `<td class="inc">${packageSignup(x, 'month', p, to, 'button small secondary', 'pricing_compare')}${packageSignup(x, 'year', p, to, 'button small secondary', 'pricing_compare')}</td>`).join('')}</tr></tfoot>`
    : '';

  const integrationCards = integrations
    .map((f) => {
      const href = featureHref(f.key);
      const name = href ? `<a href="${href}">${esc(label(f.key))}</a>` : esc(label(f.key));
      const saving = savingText(f.monthly, f.yearly);
      const needs = f.dependsOn.length ? `<p class="muted small">Needs ${esc(f.dependsOn.map((d) => label(d)).join(', '))}.</p>` : '';
      if (isFreeIntegration(f)) {
        return `<article class="card integration free">
  <div class="integration-head">${integrationLogo(f.key)}<span class="tag plan free">Free integration</span></div>
  <h3>${name}</h3>
  ${f.description ? `<p class="muted">${esc(freeDescription(f.description))}</p>` : ''}
  <p class="price">${FREE_WITH_EVERY_PLAN}</p>
  ${f.free ? '' : '<p class="small muted">Turn it on under Add-ons on the Plan page.</p>'}
  ${needs}
</article>`;
      }
      return `<article class="card integration">
  <div class="integration-head">${integrationLogo(f.key)}<span class="tag plan addon">Integration</span></div>
  <h3>${name}</h3>
  ${f.description ? `<p class="muted">${esc(f.description)}</p>` : ''}
  <p class="price">${both(perHome(f.monthly, 'month'), perHome(f.yearly, 'year'))}</p>
  <p class="small">${both(example(f.monthly, 'month', homes), `${example(f.yearly, 'year', homes)}${saving ? ` <span class="tag success">${saving}</span>` : ''}`)}</p>
  ${needs}
</article>`;
    })
    .join('\n');
  const integrationsSection = integrations.length
    ? `<h2 class="h3 sub" id="integrations">Integrations</h2>
<p class="muted">Connections to other software you already use. An integration is never part of a package: add it to any package, or to features chosen one by one. ${integrations.some((f) => !isFreeIntegration(f)) ? 'A paid integration is billed on its own; turn it on under Add-ons on the Plan page. ' : ''}${integrations.some((f) => f.free) ? 'Free integrations come with every plan and are never billed.' : integrations.some(isFreeIntegration) ? 'Free integrations come with every plan.' : ''}</p>
<div class="grid integrations">${integrationCards}</div>`
    : '';

  const usage = p.usage
    .map((u) => `<tr><td>${esc(u.name)}</td><td class="num">${usageCell(u)}</td></tr>`)
    .join('\n');

  return `${priced.length ? `<h2 class="h3 sub">Packages</h2>
<div class="grid packages">${packageCards}</div>` : ''}
<h2 class="h3 sub">${priced.length ? 'Compare packages' : 'Features on their own'}</h2>
<p class="muted">${priced.length ? 'What each package includes, and what each feature costs on its own. Add any feature to a package, or choose features one by one without one.' : 'Choose features one by one. Each is priced per lot or unit.'}</p>
<div class="table-wrap compare-wrap"><table class="prices compare${priced.length ? '' : ' solo'}">
<caption class="sr-only">${priced.length ? 'Packages compared, with each feature\'s own price per home' : 'Each feature\'s own price per home'}</caption>
<thead><tr><th scope="col">Feature<span class="pkg-price">${both('On its own, per home / month', 'On its own, per home / year')}</span></th>${pkgHeads}</tr></thead>
<tbody>
${rows}
</tbody>${signupRow}</table></div>
<div class="inline-cta"><p>Rather pick features one by one? Sign up, then choose them on the Plan page.</p>${plainSignup(p, to, 'Start for Free', 'button secondary small', 'pricing_features')}</div>
${integrationsSection}
<h2 class="h3 sub">Messages by use</h2>
<p class="muted">Billed after each month on its own invoice, monthly or yearly plan alike. Sign-in emails and our own invoices are free. Letters by post are priced per letter, by the postage you choose (Standard, First Class, Certified or Priority Mail) and the pages printed.</p>
<div class="table-wrap"><table class="prices"><tbody>
${usage}
</tbody></table></div>
${referralNote(p)}
<p class="muted small asof">Prices in US dollars, current as of ${esc(dayText(p.asOf))}.</p>`;
}
