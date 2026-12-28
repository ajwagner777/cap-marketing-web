/**
 * Site-wide settings. Everything that depends on the production domain or on
 * accounts outside this repo reads from here, so changing them is one edit
 * (or one Vercel environment variable).
 */
const env = import.meta.env;

/**
 * A copy of the site for testing talks to the app's sandbox, runs no analytics
 * even if PUBLIC_GTM_ID is set, asks search engines to stay away, and says what
 * it is. Vercel's previews are copies on their own (Vercel sets
 * PUBLIC_VERCEL_ENV); PUBLIC_SITE_ENV=sandbox makes one anywhere else. Nothing
 * else decides it, so a mistyped address can't hide the real site.
 */
const LIVE_APP = 'https://web.communityautopilot.app';
const SANDBOX_APP = 'https://sandbox.communityautopilot.app';
const vercelEnv = (env.PUBLIC_VERCEL_ENV || '').trim().toLowerCase();
const siteEnv = (env.PUBLIC_SITE_ENV || (vercelEnv && vercelEnv !== 'production' ? 'sandbox' : 'production')).trim().toLowerCase();
if (siteEnv !== 'production' && siteEnv !== 'sandbox') throw new Error(`PUBLIC_SITE_ENV must be production or sandbox, not "${siteEnv}".`);
const production = siteEnv === 'production';

/** An address from the settings. A copy for testing never gets the live app's, even from a setting ticked for every environment. */
function address(name: string, value: string | undefined, fallback: string): string {
  const url = (value || '').trim().replace(/\/+$/, '');
  if (!url) return fallback;
  const live = new URL(url).hostname === new URL(LIVE_APP).hostname;
  if (!production && live) {
    console.warn(`${name} is the live app, so this test copy of the site uses ${fallback} instead.`);
    return fallback;
  }
  if (production && !live) console.warn(`${name} is ${url}, not the live app (${LIVE_APP}). Is that meant?`);
  return url;
}
const appUrl = address('PUBLIC_APP_URL', env.PUBLIC_APP_URL, production ? LIVE_APP : SANDBOX_APP);
const apiUrl = address('PUBLIC_API_URL', env.PUBLIC_API_URL, appUrl);

function gtmId(value: string | undefined): string {
  const id = (value || '').trim().toUpperCase();
  if (!id) return '';
  if (/^GTM-[A-Z0-9]+$/.test(id)) return id;
  console.warn(`PUBLIC_GTM_ID "${value}" isn't a Tag Manager container ID (GTM-XXXXXXX); analytics is off.`);
  return '';
}

export const site = {
  /** False for a copy of the site for testing (see above). */
  production,
  name: 'Community Autopilot',
  description:
    'Software for homeowners associations and the people who run them: dues and payments, violation letters, voting, reservations, documents, messages and native apps, in one place.',
  /** The web app members and staff sign in to. */
  appUrl,
  /**
   * The API the pricing page reads live prices from (/public/pricing). The app
   * serves its API on the same address, so this follows PUBLIC_APP_URL unless set.
   */
  apiUrl,
  /** Where the contact form falls back to (and where people can always write). */
  email: env.PUBLIC_CONTACT_EMAIL || 'hello@communityautopilot.com',
  /**
   * Public key of the website form on Community Autopilot's own community in the app.
   * With it, the contact page posts to the app's website-form endpoint; without it,
   * the form opens the visitor's email app instead.
   */
  contactFormKey: env.PUBLIC_CONTACT_FORM_KEY || '',
  /**
   * Google Tag Manager container ID (GTM-XXXXXXX). Google Analytics runs through it.
   * Unset (local builds, previews) means no tag and no tracking at all, and it's ignored outside production.
   */
  gtmId: production ? gtmId(env.PUBLIC_GTM_ID) : '',
};

/** The main menu. An entry with `items` opens a list of them. */
export const nav: ({ label: string; href: string } | { label: string; items: { label: string; href: string; text: string }[] })[] = [
  { href: '/features/', label: 'Features' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/mobile/', label: 'Mobile apps' },
  {
    label: 'Resources',
    items: [
      { href: '/guides/', label: 'Guides', text: 'How-tos for volunteer boards' },
      { href: '/knowledge-base/', label: 'Knowledge base', text: 'Help for people using Community Autopilot' },
    ],
  },
  { href: '/about/', label: 'About' },
];
