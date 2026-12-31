/**
 * The companies that handle personal information for Community Autopilot (our
 * subprocessors). Two pages read this list, so they can't drift apart:
 *
 * - the privacy policy's "Service providers we use" table (name, what, data);
 * - the trust page's subprocessor list (name, what, where, when).
 *
 * Written from the app's own code (apps/api config and .do/app.yaml) in
 * December 2026. When a service is added to or removed from the app, change
 * it here, set `subprocessorsUpdated` below, and move the privacy policy's
 * effective date (src/data/legal.ts), since its table changes too.
 */

export interface Subprocessor {
  name: string;
  /** Their website, for the trust page. */
  url: string;
  /** What it does for us. */
  what: string;
  /** What it receives (privacy policy). */
  data: string;
  /** Where it handles the data. */
  where: string;
  /** Always, or only when someone turns something on. */
  when: 'always' | 'optional';
  /** For optional services: what turns it on, read after "Only if" (lower case). */
  onlyIf?: string;
  /** The app and phone apps, or this marketing website and our own marketing. */
  scope: 'service' | 'website';
}

/** The date the list last changed, shown on the trust page. */
export const subprocessorsUpdated = 'Dec 25, 2026';

export const subprocessors: Subprocessor[] = [
  {
    name: 'DigitalOcean',
    url: 'https://www.digitalocean.com/trust',
    what: 'Hosting the app and its data, and storing uploaded files (photos and documents) in private storage.',
    data: 'Everything stored in the app',
    where: 'United States (New York)',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'Cloudflare',
    url: 'https://www.cloudflare.com/trust-hub/',
    what: 'The network in front of the app, this website and the public websites we host for communities: DNS, secure connections (including for a community’s own domain name), copies of a community’s public pages kept close to visitors, and blocking abusive traffic. On some hosted websites, its Turnstile service checks that a person is sending the contact form, and it can do the same when someone logs in or signs up in the web app with a password, and before we email a title company a sign-in code for closing documents.',
    data: 'Standard web request data, such as IP address; requests to the app and to hosted websites pass through it on their way to our servers, including what visitors send through a hosted website’s forms. From Turnstile, technical signals from the visitor’s browser. The domain names communities connect',
    where: 'Global network',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'Stripe',
    url: 'https://stripe.com/security',
    what: 'Card and bank payments. Owners pay into their community’s own Stripe account; communities pay us for their subscription through Stripe too.',
    data: 'Name, email, billing address, payment details (entered directly with Stripe), amounts',
    where: 'United States',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'Postmark',
    url: 'https://postmarkapp.com',
    what: 'Sending email: sign-in links, notices, receipts, announcements and community email.',
    data: 'Name, email address, message content',
    where: 'United States',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'PostHog',
    url: 'https://posthog.com',
    what: 'Understanding how the app and the phone apps are used, session recordings with what’s on screen hidden, error reports and server logs, so we can fix problems and improve the service. See How we see the app being used.',
    data: 'Your account’s internal identifier, your role, your community’s identifier, name (as its staff entered it), plan, size and setup progress, general facts about your account (when it was opened, how many communities it belongs to, which sign-in options it uses, whether two-step sign-in is on, and the app and version you last used), the screens you open and actions you complete, masked session recordings, error reports, device and browser type, approximate location from your IP address, and server logs with email addresses and phone numbers removed',
    where: 'United States',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'Google Firebase',
    url: 'https://firebase.google.com',
    what: 'Delivering push notifications to the iPhone and Android apps (through Apple’s push service on iPhone).',
    data: 'Device notification token, notification text',
    where: 'United States and Google’s global network',
    when: 'optional',
    onlyIf: 'you allow notifications in a phone app',
    scope: 'service',
  },
  {
    name: 'Twilio',
    url: 'https://www.twilio.com',
    what: 'Sending text messages, for members who choose texts, and text sign-in codes.',
    data: 'Mobile number, message content',
    where: 'United States',
    when: 'optional',
    onlyIf: 'you choose texts, or a text code for two-step sign-in',
    scope: 'service',
  },
  {
    name: 'DocuPost',
    url: 'https://www.docupost.com',
    what: 'Printing and mailing letters, such as violation letters and dues notices.',
    data: 'Name, mailing address, letter content',
    where: 'United States',
    when: 'optional',
    onlyIf: 'your community sends letters by post',
    scope: 'service',
  },
  {
    name: 'Intuit QuickBooks Online',
    url: 'https://quickbooks.intuit.com',
    what: 'Accounting sync in both directions, only if your community connects its QuickBooks company.',
    data: 'Sent: owner names, property addresses, charges, payments and payouts. Read back: customers, and the invoices, payments and credit memos entered there for owners',
    where: 'United States',
    when: 'optional',
    onlyIf: 'your community connects QuickBooks',
    scope: 'service',
  },
  {
    name: 'Apple, Google, Facebook',
    url: '',
    what: 'Signing in, only if you choose to sign in with one of them.',
    data: 'Your name, email and an account identifier from that service',
    where: 'United States',
    when: 'optional',
    onlyIf: 'you sign in with one of them',
    scope: 'service',
  },
  {
    name: 'US Census Bureau',
    url: 'https://geocoding.geo.census.gov',
    what: 'Finding where each property is on the map from its street address, so staff on the phone app can pick the nearest home first.',
    data: 'Property street addresses (no names)',
    where: 'United States',
    when: 'always',
    scope: 'service',
  },
  {
    name: 'Brevo',
    url: 'https://www.brevo.com',
    what: 'Sending our own emails to the staff who set up a new community: a welcome and setup tips over its first few weeks.',
    data: 'Name, email address, staff role, the community’s name, time zone, plan, trial dates, number of homes and setup progress, and which features it has turned on and uses',
    where: 'European Union',
    when: 'optional',
    onlyIf: 'you set up a new community as its staff',
    scope: 'service',
  },
  {
    name: 'Vercel',
    url: 'https://vercel.com',
    what: 'Hosting this marketing website.',
    data: 'Standard web request data, such as IP address',
    where: 'Global network',
    when: 'always',
    scope: 'website',
  },
  {
    name: 'Google Analytics and Tag Manager',
    url: 'https://marketingplatform.google.com',
    what: 'Counting visits to this marketing website, which pages and buttons are used, and which visits and email campaigns lead to an account, a community and a payment. Not used to follow what you do in the app, and not in the phone apps. See This website and cookies. Also counting visits to the public websites we host for communities, in a property kept apart from this one.',
    data: 'Pages visited, clicks on sign-up buttons, that the contact form was sent (not what it says), a random browser identifier in a cookie, approximate location, device and browser type; from the app’s server, that an account or community was created, a plan or card was first saved, or a payment was made, with its amount. From hosted websites: pages opened, links followed, documents downloaded and that a contact form was sent (not what it says), with the same identifier, location and device details',
    where: 'United States',
    when: 'optional',
    onlyIf: 'your browser doesn’t send Global Privacy Control',
    scope: 'website',
  },
];
