/**
 * Site-wide settings. Everything that depends on the production domain or on
 * accounts outside this repo reads from here, so changing them is one edit
 * (or one Vercel environment variable).
 */
const env = import.meta.env;

function gtmId(value: string | undefined): string {
  const id = (value || '').trim().toUpperCase();
  if (!id) return '';
  if (/^GTM-[A-Z0-9]+$/.test(id)) return id;
  console.warn(`PUBLIC_GTM_ID "${value}" isn't a Tag Manager container ID (GTM-XXXXXXX); analytics is off.`);
  return '';
}

export const site = {
  name: 'Community Autopilot',
  description:
    'Software for homeowners associations and the people who run them: dues and payments, violation letters, voting, reservations, documents, messages and native apps, in one place.',
  /** The web app members and staff sign in to. */
  appUrl: (env.PUBLIC_APP_URL || 'https://web.communityautopilot.app').replace(/\/$/, ''),
  /**
   * The API the pricing page reads live prices from (/public/pricing). The app
   * serves its API on the same address, so this follows PUBLIC_APP_URL unless set.
   */
  apiUrl: (env.PUBLIC_API_URL || env.PUBLIC_APP_URL || 'https://web.communityautopilot.app').replace(/\/$/, ''),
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
   * Unset (local builds, previews) means no tag and no tracking at all.
   */
  gtmId: gtmId(env.PUBLIC_GTM_ID),
};

export const nav = [
  { href: '/features/', label: 'Features' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/mobile/', label: 'Mobile apps' },
  { href: '/guides/', label: 'Guides' },
  { href: '/about/', label: 'About' },
];
