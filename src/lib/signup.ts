/**
 * "Start for Free": every main call to action links to the app's sign-up page
 * with the free-trial promo code (ADR-086 in hoa-autopilot). Which code that is
 * is set in the app under Platform → Promo codes → Free trial, and the app's
 * public price list (GET /public/pricing) carries it as `trial`. The link is
 * worked out at build time and again in the browser (Header.astro), so a code
 * changed since the last deploy still applies. Without a trial the link is the
 * plain sign-up page; the app then gives no free trial.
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

export function signupHref(appUrl: string, trial: Pick<Trial, 'code'> | null | undefined) {
  return trial?.code ? `${appUrl}/signup?promo=${encodeURIComponent(trial.code)}` : `${appUrl}/signup`;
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
