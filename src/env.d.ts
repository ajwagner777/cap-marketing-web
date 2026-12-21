/// <reference types="astro/client" />
interface ImportMetaEnv {
  readonly CANONICAL_URL?: string;
  readonly PUBLIC_SITE_ENV?: string;
  /** Set by Vercel: production, preview or development. */
  readonly PUBLIC_VERCEL_ENV?: string;
  readonly PUBLIC_APP_URL?: string;
  readonly PUBLIC_API_URL?: string;
  readonly PUBLIC_CONTACT_FORM_KEY?: string;
  readonly PUBLIC_CONTACT_EMAIL?: string;
  readonly PUBLIC_GTM_ID?: string;
}
