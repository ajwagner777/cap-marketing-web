/**
 * "Start for Free": every main call to action links to the app's sign-up page
 * with the free-trial promo code (ADR-086 in hoa-autopilot). Which code that is
 * is set in the app under Platform → Promo codes → Free trial, and the app's
 * public price list (GET /public/pricing) carries it as `trial`. The link is
 * worked out at build time and again in the browser (Header.astro), so a code
 * changed since the last deploy still applies. Without a trial the link is the
 * plain sign-up page; the app then gives no free trial.
 *
 * A visitor whose link to this site carried a promo code (`?promo=CODE`,
 * PromoLink.astro) gets that code instead of the free-trial one.
 */
import { site } from '../data/site';
import { fetchPricing } from './pricing';

export interface Trial {
  code: string;
  kind: 'percent' | 'amount';
  percentOff: number | null;
  amountOff: number | null;
  durationMonths: number;
  signupUrl: string;
}

/** A package to have already chosen in the app's sign-up wizard (ADR-088 in hoa-autopilot). */
export interface SignupPackage { key: string; interval?: 'month' | 'year' | null }

/** The promo code the visitor's link to this site carried, if any. In the browser only; never at build time. */
export function visitorPromo(): string | null {
  return typeof document === 'undefined' ? null : document.documentElement.dataset.promo || null;
}

/**
 * APP_URL/signup, with the visitor's own promo code or else the free-trial
 * code when there is one, and the package
 * the visitor picked (`package=KEY&interval=month|year`). The app ignores a
 * package it no longer offers and shows the usual choice instead.
 */
export function signupHref(appUrl: string, trial: Pick<Trial, 'code'> | null | undefined, pkg?: SignupPackage | null) {
  const q = new URLSearchParams();
  const code = visitorPromo() ?? trial?.code;
  if (code) q.set('promo', code);
  if (pkg?.key) {
    q.set('package', pkg.key);
    if (pkg.interval) q.set('interval', pkg.interval);
  }
  const query = q.toString();
  return query ? `${appUrl}/signup?${query}` : `${appUrl}/signup`;
}

/** The package on a sign-up link's data attributes (data-package, data-interval), if any. */
export function linkPackage(a: HTMLElement): SignupPackage | null {
  const key = a.dataset.package;
  if (!key) return null;
  const iv = a.dataset.interval;
  return { key, interval: iv === 'year' || iv === 'month' ? iv : null };
}

/** "3 months free", "50% off for 3 months". Null without a trial. */
export function trialText(t: Trial | null | undefined): string | null {
  if (!t) return null;
  const m = t.durationMonths;
  const months = m % 12 === 0 ? `${m / 12} ${m === 12 ? 'year' : 'years'}` : `${m} ${m === 1 ? 'month' : 'months'}`;
  if (t.kind === 'percent' && t.percentOff === 100) return `${months} free`;
  if (t.kind === 'percent') return `${t.percentOff}% off for ${months}`;
  return `${((t.amountOff ?? 0) / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })} off a month for ${months}`;
}

let cached: Promise<Trial | null> | null = null;

/** The trial at build time, fetched once per build. */
export function buildTrial(): Promise<Trial | null> {
  cached ??= fetchPricing(site.apiUrl).then((p) => ((p as { trial?: Trial | null } | null)?.trial ?? null));
  return cached;
}
