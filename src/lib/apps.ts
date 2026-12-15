/**
 * The App Store and Google Play links for the member and staff apps, from the
 * app's public list (GET /public/apps on the API, ADR-090 in hoa-autopilot).
 * Administrators set them in the app under Platform → Mobile apps. The Mobile
 * apps page renders them at build time and again in the browser, so a link
 * added since the last deploy shows at once. Both use renderStores below.
 *
 * Buttons don't go to the store directly: they go to the web app's Get the app
 * page (getAppUrl), which sends a visitor straight on to the store, but first
 * lets someone signed in there hand their sign-in to the app (their name and
 * how they sign in, never their password).
 */

export type MobileApp = 'member' | 'staff';

export interface AppLinks {
  appStore: string | null;
  googlePlay: string | null;
  /** The web app's Get the app page for this app. */
  getAppUrl: string;
}

export type PublicApps = Record<MobileApp, AppLinks>;

export async function fetchApps(apiUrl: string, timeoutMs = 8000): Promise<PublicApps | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${apiUrl}/public/apps`, { signal: controller.signal, headers: { accept: 'application/json' } });
    if (!res.ok) return null;
    const data = (await res.json()) as PublicApps;
    return data?.member && data?.staff ? data : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

let cached: Promise<PublicApps | null> | null = null;

/** The links at build time, fetched once per build. */
export function buildApps(apiUrl: string): Promise<PublicApps | null> {
  cached ??= fetchApps(apiUrl);
  return cached;
}

/** True when either app is in either store. */
export const anyStore = (p: PublicApps | null) => !!p && (['member', 'staff'] as const).some((a) => p[a].appStore || p[a].googlePlay);

const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-4zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path fill="#34a853" d="M3.6 2.3 13.3 12l-9.7 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#fbbc04" d="m16.6 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1.1.6 1.1 1.6 0 2.2z"/><path fill="#ea4335" d="M16.6 15.3 13.3 12l-9.7 9.7c.4.2.8.2 1.3-.1z"/><path fill="#4285f4" d="M16.6 8.7 4.9 2.4c-.5-.3-.9-.3-1.3-.1l9.7 9.7z"/></svg>';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The store buttons for one app, or a "coming" note while it's in neither store. Same HTML at build and in the browser. */
export function renderStores(app: MobileApp, p: PublicApps | null): string {
  const l = p?.[app];
  const buttons: string[] = [];
  const missing: string[] = [];
  const go = (store: 'ios' | 'android') => esc(`${l!.getAppUrl}?store=${store}`);
  if (l?.appStore) buttons.push(`<a class="store" href="${go('ios')}" rel="nofollow" data-store="ios">${APPLE}<span><small>Download on the</small>App Store</span></a>`);
  else missing.push('the App Store');
  if (l?.googlePlay) buttons.push(`<a class="store" href="${go('android')}" rel="nofollow" data-store="android">${PLAY}<span><small>Get it on</small>Google Play</span></a>`);
  else missing.push('Google Play');
  if (!buttons.length) return `<p class="stores-soon"><span class="tag">Coming to the App Store and Google Play</span></p>`;
  const soon = missing.length ? `<p class="stores-note">Coming soon to ${missing.join(' and ')}.</p>` : '';
  return `<div class="store-row">${buttons.join('')}</div>${soon}`;
}
