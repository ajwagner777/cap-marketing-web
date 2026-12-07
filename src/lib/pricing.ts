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
  packages: { key: string; name: string; description: string; featureKeys: string[]; monthly: number | null; yearly: number | null }[];
  features: { key: string; name: string; description: string; dependsOn: string[]; monthly: number | null; yearly: number | null }[];
  /** Hundredths of a cent per message or letter. */
  usage: { meter: string; name: string; unit: string; rate: number | null }[];
  /** The referral program's rewards while it runs, else null or absent (ADR-078). */
  referral?: { referrerReward: Reward | null; refereeReward: Reward | null } | null;
  /** The free trial new communities get, else null or absent (ADR-086). */
  trial?: { code: string } | null;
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
  const long = m == null ? 'for as long as you’re billed' : m % 12 === 0 ? `for ${m / 12} ${m === 12 ? 'year' : 'years'}` : `for ${m} ${m === 1 ? 'month' : 'months'}`;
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
<p>Every community gets its own referral link on its Plan page. When another community signs up with it, ${parts.join(', and ')}. Rewards for several referrals add up. Messages by use aren’t discounted.</p>`;
}

export type Interval = 'month' | 'year';

/** The app's feature keys that have a page here under another name. */
const SLUG: Record<string, string> = { resale: 'closing-documents', chat: 'messages', contact_form: 'website-form' };
const SLUGS = new Set([
  'dues', 'payments', 'quickbooks', 'closing-documents', 'violations', 'properties', 'encounters', 'documents',
  'messages', 'announcements', 'email', 'voting', 'reservations', 'board', 'website-form',
]);
const featureHref = (key: string) => {
  const slug = SLUG[key] ?? key;
  return SLUGS.has(slug) ? `/features/${slug}/` : null;
};

/** The homes an example total is worked out for, until the visitor types their own. */
export const EXAMPLE_HOMES = 100;

export async function fetchPricing(apiUrl: string, timeoutMs = 8000): Promise<PublicPricing | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${apiUrl}/public/pricing`, { signal: controller.signal, headers: { accept: 'application/json' } });
    if (!res.ok) return null;
    const data = (await res.json()) as PublicPricing;
    return Array.isArray(data?.packages) && Array.isArray(data?.features) ? data : null;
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

function perHome(amount: number | null, interval: Interval) {
  return amount == null ? '<span class="ask">Ask us</span>' : `${money(amount)}<span class="per"> per home / ${interval}</span>`;
}

/** "$110.00 a month for 100 homes", kept current by the homes box (data-amount). */
function example(amount: number | null, interval: Interval, homes: number) {
  if (amount == null) return '';
  return `<span class="example" data-amount="${amount}" data-interval="${interval}">${money(amount * homes)} a ${interval} for <span data-homes>${homes}</span> homes</span>`;
}

/**
 * "Sign up" for one package, billed monthly or yearly: a link into the app's
 * sign-up wizard with that package already chosen (ADR-088 in hoa-autopilot).
 * It's a Start for Free link too (data-start-free), so the trial code is kept
 * current and the click is counted as a sign_up (Analytics.astro).
 */
function packageSignup(x: PublicPricing['packages'][number], interval: Interval, p: PublicPricing, to: SignupTarget) {
  const href = signupHref(to.appUrl, p.trial, { key: x.key, interval });
  return `<a class="button signup ${interval === 'year' ? 'y' : 'm'}" href="${esc(href)}" data-start-free data-app="${esc(to.appUrl)}" data-api="${esc(to.apiUrl)}" data-package="${esc(x.key)}" data-interval="${interval}" data-cta-location="pricing_package" aria-label="Sign up for ${esc(x.name)}, billed ${interval === 'year' ? 'yearly' : 'monthly'}">Sign up</a>`;
}

/** The plain sign-up link (no package), for the features table. */
function plainSignup(p: PublicPricing, to: SignupTarget, label: string, cls: string, where: string) {
  return `<a class="${cls}" href="${esc(signupHref(to.appUrl, p.trial))}" data-start-free data-app="${esc(to.appUrl)}" data-api="${esc(to.apiUrl)}" data-cta-location="${where}">${esc(label)}</a>`;
}

export function renderPricing(p: PublicPricing, to: SignupTarget, homes = EXAMPLE_HOMES): string {
  const names = new Map(p.features.map((f) => [f.key, f.name]));
  const priced = p.packages.filter((x) => x.monthly != null || x.yearly != null);

  const packageCards = priced
    .map((x) => {
      const saving = savingText(x.monthly, x.yearly);
      return `<article class="card package">
  <h3>${esc(x.name)}</h3>
  ${x.description ? `<p class="muted">${esc(x.description)}</p>` : ''}
  <p class="price">${both(perHome(x.monthly, 'month'), perHome(x.yearly, 'year'))}</p>
  <p class="small">${both(example(x.monthly, 'month', homes), `${example(x.yearly, 'year', homes)}${saving ? ` <span class="tag success">${saving}</span>` : ''}`)}</p>
  <ul class="checks small">${x.featureKeys.map((k) => `<li>${esc(names.get(k) ?? k)}</li>`).join('')}</ul>
  <div class="package-cta">${packageSignup(x, 'month', p, to)}${packageSignup(x, 'year', p, to)}</div>
</article>`;
    })
    .join('\n');

  const rows = p.features
    .map((f) => {
      const href = featureHref(f.key);
      const name = href ? `<a href="${href}">${esc(f.name)}</a>` : esc(f.name);
      const needs = f.dependsOn.length ? `<div class="muted small">Needs ${f.dependsOn.map((d) => esc(names.get(d) ?? d)).join(', ')}</div>` : '';
      const saving = savingText(f.monthly, f.yearly);
      return `<tr><td>${name}${needs}</td><td class="num">${both(perHome(f.monthly, 'month'), `${perHome(f.yearly, 'year')}${saving ? `<div class="saving small">${saving}</div>` : ''}`)}</td></tr>`;
    })
    .join('\n');

  const usage = p.usage
    .map((u) => `<tr><td>${esc(u.name)}</td><td class="num">${u.rate == null ? '<span class="muted">Not charged</span>' : `${rateText(u.rate)}<span class="per"> per ${esc(u.unit)}</span>`}</td></tr>`)
    .join('\n');

  return `${priced.length ? `<h2 class="h3 sub">Packages</h2>
<div class="grid packages">${packageCards}</div>` : ''}
<h2 class="h3 sub">Features on their own</h2>
<p class="muted">Add any feature to a package, or choose features one by one without a package.</p>
<div class="table-wrap"><table class="prices"><thead><tr><th>Feature</th><th class="num">${both('Billed monthly', 'Billed yearly')}</th></tr></thead><tbody>
${rows}
</tbody></table></div>
<div class="inline-cta"><p>Rather pick features one by one? Sign up, then choose them on the Plan page.</p>${plainSignup(p, to, 'Start for Free', 'button secondary small', 'pricing_features')}</div>
<h2 class="h3 sub">Messages by use</h2>
<p class="muted">Billed after each month on its own invoice, monthly or yearly plan alike. Sign-in emails and our own invoices are free.</p>
<div class="table-wrap"><table class="prices"><tbody>
${usage}
</tbody></table></div>
${referralNote(p)}
<p class="muted small asof">Prices in US dollars, current as of ${esc(dayText(p.asOf))}. A contract can set its own.</p>`;
}
