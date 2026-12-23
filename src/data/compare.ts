/**
 * Comparison pages (/compare/…): Community Autopilot next to the other software
 * self-managed boards shop between, plus the spreadsheet most of them use today.
 *
 * Rules for this file (decided with Aaron, December 2026):
 * - Only products sold to self-managed HOAs and condos. No comparisons with
 *   software built for management companies.
 * - Every fact about another product comes from that product's own public
 *   website, read on `checked`, and the page links to it. Re-check before
 *   changing a row, and update `checked` when you do. Prices change often.
 * - Where they don't say, write "Not listed on their site", never "No".
 * - Where the other product is the better fit, say so in `theyFit`.
 *   No claims about quality, support or reviews: facts and prices only.
 */

export interface Row {
  topic: string;
  /** What Community Autopilot does. `null` means "use the live price line" (see [slug].astro). */
  us: string | null;
  them: string;
}

export interface Competitor {
  slug: string;
  name: string;
  /** Their own website, linked from the page. */
  site: string;
  /** When the facts below were read on their site (YYYY-MM-DD). */
  checked: string;
  /** One line on the hub and home cards. */
  summary: string;
  /** The page's headline. */
  headline: string;
  /** Who they are, fairly, in a short paragraph. */
  intro: string;
  /** Where Community Autopilot is the stronger choice, and why. */
  standOut: { icon: string; title: string; text: string }[];
  /** Where the other product is the better fit. Honest, specific. */
  theyFit: string[];
  /** Side by side. */
  rows: Row[];
  /** Pages on their site the rows come from. */
  sources: { label: string; url: string }[];
  /** "Who each is for", one sentence each. */
  usFor: string;
  themFor: string;
}

/** What Community Autopilot does, worded once so every page says it the same way. */
export const us = {
  trial: 'Free white-glove onboarding for every community: we import your homes, owners and balances and set up dues and payments with you. Or Start for Free and set it up yourself, no sales call',
  apps: 'Native iPhone and Android apps: one for owners, and one for the board and staff',
  payouts: 'Owner payments go into the association\'s own Stripe account and are paid out to its bank. We never hold the money and take no cut',
  cardFee: 'Stripe\'s 2.9% + 30¢. The association can have owners who pay by credit card cover the fee',
  bankFee: 'Stripe\'s 0.8%, never more than $5',
  dues: 'Dues and assessments post on schedule, the same for every home or split by ownership interest, with reminders, autopay, late fees, special assessments in installments, payment plans, owner statements and automatic past-due notices',
  books: 'A ledger for every property, reserves with a 30-year plan, monthly treasurer reports and a board report PDF. Stays in step with QuickBooks Online, both ways, if the treasurer uses it',
  violations: 'Notices by email, text or post; reminders and final notices go out on their own; owners answer from the notice; hearings and fines',
  mail: '$1.50 Standard, $1.78 First Class for one page. Certified Mail and Priority too',
  voting: 'Elections and resolutions with secret ballots, quorum, proxies, paper ballots and weighted votes',
  requests: 'Architectural and maintenance requests, with the board\'s decision on record',
  reservations: 'Clubhouse, courts and guest suites booked online, with fees and deposits; parking and storage assigned; elevator move-ins with a checklist',
  documents: 'Searchable library with versions, board-only documents and records folders. For Florida condos with 25 or more units, a list of the records to post, with what\'s missing or late',
  closing: 'A public page where title companies order resale certificates, balance statements, and other closing documents required by state law or community rules, including Florida estoppel certificates',
  events: 'An events calendar with RSVPs, guest limits, a waitlist and optional paid tickets. An event can hold the clubhouse so nobody books it',
  website: 'Keeps the website you already have up to date: announcements, documents, the board, amenities and upcoming events, plus a contact form. Works on any site, with a WordPress plugin',
  security: 'Industry standard multi-factor with your preferred authenticator app, passkey, text message, and email',
};

export const competitors: Competitor[] = [
  {
    slug: 'payhoa',
    name: 'PayHOA',
    site: 'https://www.payhoa.com',
    checked: '2026-12-08',
    summary: 'Widely used by self-managed boards, with published prices. How the two line up on price, fees, apps and accounting.',
    headline: 'Community Autopilot or PayHOA?',
    intro:
      'PayHOA is a widely used choice for self-managed associations. They have many of the same features as Community Autopilot: dues, payments, violations, voting, requests and documents. Here is where we shine.',
    standOut: [
      {
        icon: 'phone',
        title: 'Real apps for owners and the board',
        text: 'Owners pay, book, vote and answer notices in a native iPhone or Android app. The board has its own app to log a call, open a violation with a photo or answer a message from anywhere. PayHOA doesn\'t offer this.',
      },
      {
        icon: 'card',
        title: 'Lower card fees, and the money is the association\'s',
        text: 'Card payments go through your own Stripe account. We never touch that money, and you never have to wait for us to settle funds. The funds hit your account directly, so we\'re never in the middle, and we don\'t take a cut.',
      },
      {
        icon: 'ledger',
        title: 'Pay only for what you use',
        text: 'Prices are per home or lot, rather than brackets. Communities of all sizes pay only for what they use, no more.',
      },
      {
        icon: 'ballot',
        title: 'Elections done by the book',
        text: 'Secret ballots, quorum counted as votes come in, proxies, paper ballots entered by staff and votes weighted by share, then a certified result.',
      },
    ],
    theyFit: [
      'You want bank sync and reconciliation inside the HOA software. We send the books to QuickBooks Online instead and don\'t connect to the bank.',
      'You want a hosted HOA website. PayHOA includes one; we keep the site you already have up to date instead, with a contact form and the announcements, documents, board and events you choose.',
      'You want someone else to keep the books or file taxes. PayHOA sells bookkeeping and 1120-H filing.',
      'Owners mostly pay large amounts by bank: PayHOA\'s flat $2.45 is less than our 0.8% on payments over about $306.',
    ],
    rows: [
      { topic: 'Price', us: null, them: '$49 a month for 1-25 units up to $249 a month for 401-500 units, billed yearly ($54 to $275 billed monthly); $0.55 a unit over 500' },
      { topic: 'Getting started', us: us.trial, them: '30-day free trial, no card needed. Free onboarding and data import' },
      { topic: 'Phone apps', us: us.apps, them: 'No native mobile App Store or Google Play apps' },
      { topic: 'Card payments', us: us.cardFee, them: '3.5% + $0.50. The association absorbs it or charges owners a convenience fee' },
      { topic: 'Bank payments', us: us.bankFee, them: '$2.45 per payment' },
      { topic: 'Dues', us: us.dues, them: 'Invoicing, payments and automated past-due reminders' },
      { topic: 'Accounting', us: us.books, them: 'Built-in GL accounting, bank sync, and reconciliation. Bookkeeping and tax filing sold as services' },
      { topic: 'Violations', us: us.violations, them: 'Automated violation management with custom templates and delivery-confirmed mail' },
      { topic: 'Letters by post', us: us.mail, them: '$1.05 Standard, $1.25 First Class a letter' },
      { topic: 'Voting', us: us.voting, them: 'Surveys and voting, with anonymous polls' },
      { topic: 'Requests', us: us.requests, them: 'Approval workflows for architectural and other requests' },
      { topic: 'Amenities', us: us.reservations, them: 'Online booking for shared spaces' },
      { topic: 'Selling a home', us: us.closing, them: 'Resale documents, with the fee charged at closing' },
      { topic: 'Website', us: us.website, them: 'HOA website with hosting included' },
      { topic: 'Sign-in security', us: us.security, them: 'Two-factor sign-in with an authenticator app or text codes' },
    ],
    sources: [
      { label: 'PayHOA pricing', url: 'https://payhoa.com/pricing' },
      { label: 'PayHOA features', url: 'https://www.payhoa.com/features/product/' },
      { label: 'PayHOA: one HOA app that can do everything', url: 'https://www.payhoa.com/one-hoa-app-that-can-do-everything/' },
    ],
    usFor: 'Boards that want owners and the board in real apps, dues and violations that follow up on their own, lower card fees and per-home pricing, with the books in QuickBooks Online.',
    themFor: 'Boards that want accounting and bank reconciliation in the same product, a hosted website, or bookkeeping or tax filing they can buy alongside it.',
  },
  {
    slug: 'easyhoa',
    name: 'EasyHOA',
    site: 'https://www.easyhoa.com',
    checked: '2026-12-08',
    summary: 'Flat monthly tiers for communities up to 150 units. How the features and prices compare.',
    headline: 'Community Autopilot or EasyHOA?',
    intro:
      'EasyHOA is built for self-managed boards and prices in flat tiers up to 150 units, with accounting, dues, communication, requests, violations and a community website at every size. Here is how we stack up.',
    standOut: [
      {
        icon: 'alert',
        title: 'Violation letters that follow up on their own',
        text: 'A notice goes out by email, text or post, and if the fix-by date passes the reminder and final notice follow automatically. Owners answer from the notice; every communication is on the record.',
      },
      {
        icon: 'calendar',
        title: 'More of the association in one place',
        text: 'Amenity reservations with fees and deposits, a closing-documents page for title companies, elections with quorum and proxies, and a separate app for the board. EasyHOA doesn\'t offer these.',
      },
      {
        icon: 'card',
        title: 'Every price published',
        text: 'Our per-home prices, card and bank fees and letter prices are all on our pricing page. EasyHOA asks you to confirm processing fees and optional services with its team.',
      },
      {
        icon: 'key',
        title: 'Try it yourself',
        text: 'Start for Free, import your spreadsheet and invite the board the same day, or let us do it with free white-glove onboarding. EasyHOA offers a free demo.',
      },
    ],
    theyFit: [
      'You want built-in accounting with a bank connection. EasyHOA connects the bank through Plaid; we send the books to QuickBooks Online instead.',
      'You want a community website included in the price.',
      'You want one flat monthly price: $49 to $99 a month up to 150 units is simple to budget.',
      'You want tax filing or bookkeeping from the same company.',
    ],
    rows: [
      { topic: 'Price', us: null, them: '$49 a month for 1-25 units, $69 for 26-50, $89 for 51-100, $99 for 101-150. Over 150, ask them' },
      { topic: 'Getting started', us: us.trial, them: 'Free demo. No setup fee' },
      { topic: 'Phone apps', us: us.apps, them: 'Owners have a web app for their phones. No native mobile app for owners or board/staff' },
      { topic: 'Payment fees', us: `Cards: ${us.cardFee}. Bank: ${us.bankFee}`, them: 'Not listed on their site' },
      { topic: 'Dues', us: us.dues, them: 'Online dues and recurring billing' },
      { topic: 'Accounting', us: us.books, them: 'Accounting and budgets, bank connection through Plaid, financial reports' },
      { topic: 'Violations', us: us.violations, them: 'Requests and violations tracking, with violation follow-up' },
      { topic: 'Letters by post', us: us.mail, them: 'Not listed on their site' },
      { topic: 'Voting', us: us.voting, them: 'Surveys and electronic voting' },
      { topic: 'Requests', us: us.requests, them: 'Architectural requests' },
      { topic: 'Amenities', us: us.reservations, them: 'Not listed on their site' },
      { topic: 'Selling a home', us: us.closing, them: 'Not listed on their site' },
      { topic: 'Website', us: us.website, them: 'Community website included' },
    ],
    sources: [
      { label: 'EasyHOA pricing', url: 'https://www.easyhoa.com/pricing/' },
      { label: 'EasyHOA features', url: 'https://easyhoa.com/features/' },
      { label: 'EasyHOA FAQ', url: 'https://www.easyhoa.com/faq/' },
    ],
    usFor: 'Boards that want enforcement, elections, bookings and closings handled in one place, with apps for owners and the board and every price published.',
    themFor: 'Boards of up to 150 units that want one flat price with accounting, a bank connection and a website included.',
  },
  {
    slug: 'hoa-start',
    name: 'HOA Start',
    site: 'https://hoastart.com',
    checked: '2026-12-08',
    summary: 'A broad feature list with quote-based pricing and optional hands-on help. How the two compare.',
    headline: 'Community Autopilot or HOA Start?',
    intro:
      'HOA Start covers a lot of ground: a website builder, events, reservations, voting, violations, requests, bookkeeping and gate access. It prices by quote based on community size, with optional paid onboarding and concierge help. Here is how it compares.',
    standOut: [
      {
        icon: 'ledger',
        title: 'Prices you can see before you talk to anyone',
        text: 'Our prices are per unit and published on our pricing page, along with card, bank and letter fees. HOA Start asks you to request a quote.',
      },
      {
        icon: 'phone',
        title: 'Native apps for owners and the board',
        text: 'Two apps in the App Store and Google Play: one for owners, one for the board and staff. HOA Start\'s own app page describes a mobile web app for residents.',
      },
      {
        icon: 'alert',
        title: 'Enforcement that runs itself',
        text: 'Notices by email, text or post, then automatic reminders and final notices, owner replies, hearings and fines. Letters are printed and mailed for you, Certified Mail included.',
      },
      {
        icon: 'bank',
        title: 'Money and books for the treasurer',
        text: 'Payments go into the association\'s own Stripe account. Every property has a ledger, the treasurer gets monthly reports, and everything can go to QuickBooks Online.',
      },
    ],
    theyFit: [
      'You want a full website builder with your community\'s pages.',
      'You need gate access and visitor management.',
      'You want someone to run parts of it for you day to day: HOA Start sells ongoing concierge help.',
      'You want events and newsletters on a website they build for you, rather than shown on the site you already have.',
    ],
    rows: [
      { topic: 'Price', us: null, them: 'By quote, based on the number of homes. Billed yearly' },
      { topic: 'Getting started', us: us.trial, them: 'Free trial, no contract. Guided onboarding and concierge help available' },
      { topic: 'Phone apps', us: us.apps, them: 'An app for residents; their app page calls it a mobile web app' },
      { topic: 'Where payments go', us: us.payouts, them: 'Online payments, one-time and recurring' },
      { topic: 'Dues', us: us.dues, them: 'One-time and recurring payments, automated late fees' },
      { topic: 'Accounting', us: us.books, them: 'Financial bookkeeping' },
      { topic: 'Violations', us: us.violations, them: 'Violation tickets with comments, documents, status and an appeal process' },
      { topic: 'Letters by post', us: us.mail, them: 'Not listed on their site' },
      { topic: 'Voting', us: us.voting, them: 'Online voting' },
      { topic: 'Requests', us: us.requests, them: 'ARC requests and work orders' },
      { topic: 'Amenities', us: us.reservations, them: 'Reservation system' },
      { topic: 'Events', us: us.events, them: 'Event management' },
      { topic: 'Selling a home', us: us.closing, them: 'Not listed on their site' },
      { topic: 'Website', us: us.website, them: 'Website builder with templates' },
      { topic: 'Gate and visitors', us: 'Not offered', them: 'Gated access and visitor management' },
    ],
    sources: [
      { label: 'HOA Start home page', url: 'https://hoastart.com' },
      { label: 'HOA Start pricing', url: 'https://hoastart.com/pricing/' },
      { label: 'HOA Start mobile web app', url: 'https://hoastart.com/mobile-app/' },
      { label: 'HOA Start violation tracking', url: 'https://hoastart.com/violation-tracking/' },
    ],
    usFor: 'Boards that want to see the price up front, get set up free with our help, and have dues and enforcement run on schedule with apps for owners and the board.',
    themFor: 'Communities that want a website builder, gate and visitor management, or a team to run parts of the software for them day to day.',
  },
  {
    slug: 'hoa-express',
    name: 'HOA Express',
    site: 'https://www.hoa-express.com',
    checked: '2026-12-08',
    summary: 'A website builder for small HOAs, with a free plan. When a website is enough, and when it isn\'t.',
    headline: 'Community Autopilot or HOA Express?',
    intro:
      'HOA Express is mainly a website for your community: pages, documents, a calendar, a directory, email and text blasts, and online payments on its Engage plan. It has a free plan for up to 50 households. It\'s a different kind of product from ours, so this comparison is mostly about which one you need.',
    standOut: [
      {
        icon: 'ledger',
        title: 'Dues with a ledger behind them',
        text: 'Dues and assessments post to every property\'s ledger on schedule, with reminders, autopay, late fees, payment plans and statements. HOA Express collects payments but doesn\'t list dues tracking.',
      },
      {
        icon: 'alert',
        title: 'Violations, from notice to hearing',
        text: 'Notices by email, text or post with automatic follow-ups, owner replies, hearings and fines. HOA Express doesn\'t list violations.',
      },
      {
        icon: 'ballot',
        title: 'Binding votes, not just polls',
        text: 'Board elections and resolutions with quorum, proxies, secret ballots and a certified result, beside quick polls.',
      },
      {
        icon: 'phone',
        title: 'Apps for owners and the board',
        text: 'Native iPhone and Android apps to pay, book, vote and message the office.',
      },
    ],
    theyFit: [
      'You mainly need a public website with pages, a calendar and a directory.',
      'Your budget is zero: HOA Express has a free plan for up to 50 households.',
      'You only need to send news and collect the occasional payment, not keep ledgers or enforce rules.',
    ],
    rows: [
      { topic: 'Price', us: null, them: 'Free for up to 50 households. Inform $15 and Engage $21 a month for up to 25 households, billed yearly' },
      { topic: 'Getting started', us: us.trial, them: '30 days risk-free, no card needed' },
      { topic: 'Website', us: us.website, them: 'A full community website with your own domain, pages, calendar, galleries and directories' },
      { topic: 'Dues', us: us.dues, them: 'Online payment collection on Engage; dues tracking not listed' },
      { topic: 'Violations', us: us.violations, them: 'Not listed on their site' },
      { topic: 'Voting', us: us.voting, them: 'Surveys and polls on Engage' },
      { topic: 'Amenities', us: us.reservations, them: 'Reservations not listed' },
      { topic: 'Events', us: us.events, them: 'Calendar events' },
      { topic: 'Documents', us: us.documents, them: 'Document uploads on the website' },
      { topic: 'Phone apps', us: us.apps, them: 'Not listed on their site' },
      { topic: 'Letters by post', us: us.mail, them: 'Mailed letters on Engage' },
    ],
    sources: [
      { label: 'HOA Express pricing', url: 'https://www.hoa-express.com/pricing' },
      { label: 'HOA Express online payments', url: 'https://www.hoa-express.com/pricing-details/online-payments' },
    ],
    usFor: 'Associations that collect dues, enforce rules and hold elections, and want that run for them.',
    themFor: 'Small associations that mostly need a good website and a way to send news, at little or no cost.',
  },
  {
    slug: 'spreadsheets',
    name: 'spreadsheets and email',
    site: '',
    checked: '2026-12-08',
    summary: 'What most volunteer boards use today. What changes when the busywork runs itself.',
    headline: 'Community Autopilot or spreadsheets and email?',
    intro:
      'Most self-managed boards run on a spreadsheet, a shared email account, the bank\'s bill pay and a folder of Word letters. It\'s free and everyone knows how it works, until the treasurer moves away or the dues spreadsheet and the bank stop agreeing.',
    standOut: [
      {
        icon: 'bank',
        title: 'Stop chasing dues',
        text: 'Dues post on schedule, owners get a reminder first, autopay pays on the day and late fees follow your rules. Past-due notices go out on their own.',
      },
      {
        icon: 'alert',
        title: 'Let the system be the bad guy',
        text: 'Violation notices go out and follow up on a schedule, so enforcement isn\'t personal and nothing depends on someone remembering.',
      },
      {
        icon: 'home',
        title: 'Owners help themselves',
        text: 'Balances, statements, documents, bookings and ballots are on each owner\'s own page and in the app, so the board\'s inbox goes quiet.',
      },
      {
        icon: 'shield',
        title: 'Records that survive a board change',
        text: 'Every letter, call, payment and vote is in one place with its history. A new treasurer signs in and picks up where the last one left off.',
      },
    ],
    theyFit: [
      'Your community has a handful of homes, dues once a year, and a treasurer who enjoys it.',
      'You don\'t collect online and don\'t enforce rules.',
    ],
    rows: [
      { topic: 'Price', us: null, them: 'Free' },
      { topic: 'Getting started', us: 'Send us the spreadsheet you have: with free white-glove onboarding we import properties, owners and opening balances and check them with you. Or import it yourself', them: 'Already there' },
      { topic: 'Dues', us: us.dues, them: 'A row per owner, updated by hand when checks arrive' },
      { topic: 'Payments', us: us.payouts, them: 'Checks, the bank\'s bill pay, maybe Venmo' },
      { topic: 'Violations', us: us.violations, them: 'Letters typed and mailed one at a time; follow-ups when someone remembers' },
      { topic: 'Voting', us: us.voting, them: 'Paper ballots and proxies counted at the meeting' },
      { topic: 'Documents', us: us.documents, them: 'A shared drive, if someone shared it' },
      { topic: 'When the board changes', us: 'New board members sign in and see everything, with the history', them: 'Passwords and folders handed over, or not' },
    ],
    sources: [],
    usFor: 'Boards that are tired of chasing dues and writing letters to neighbors.',
    themFor: 'Very small communities with simple dues and a treasurer who likes spreadsheets.',
  },
];

export const competitorBySlug = (slug: string) => competitors.find((c) => c.slug === slug)!;

/** "December 8, 2026". */
export function checkedText(day: string) {
  const d = new Date(`${day}T00:00:00Z`);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
