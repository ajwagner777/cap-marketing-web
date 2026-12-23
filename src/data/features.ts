/**
 * Every feature a community can turn on, as the app's own catalog describes it
 * (packages/shared/src/features.ts in hoa-autopilot), written for people deciding.
 * `shot` names a pair of screenshots in src/assets/app (<shot>-light.webp and <shot>-dark.webp)
 * taken from the app's demo community.
 */
export type GroupKey = 'money' | 'rules' | 'community';

export interface Feature {
  slug: string;
  name: string;
  /** The search-facing tab title, in the words people search with ("HOA … software"). */
  seoTitle: string;
  icon: string;
  group: GroupKey;
  /** One line, under the name on cards. */
  summary: string;
  /** The page's headline. */
  headline: string;
  /** A short paragraph under the headline. */
  intro: string;
  /** What staff can do. */
  staff: string[];
  /** What members (owners) see and do. Empty when it's a staff tool. */
  members: string[];
  /** Screenshots, when there are some; a page without one leads with its lists. */
  shot?: string;
  shotAlt?: string;
  /** A second screenshot, usually the member's side. */
  shot2?: string;
  shot2Alt?: string;
  /** Part of another feature (its slug): priced and turned on with it. */
  partOf?: string;
  /** A free integration (free add-ons in the app, ADR-156): never priced, comes with every plan. */
  free?: boolean;
  /** The owners' side isn't in the member app (or not in the released one), so the page says "On the web". */
  ownersOnWeb?: boolean;
  /** A line under the lists, for limits a board should know before relying on the feature. */
  note?: string;
  /** A guide that goes with it: its slug in src/content/guides and the link's words. */
  guide?: { slug: string; text: string };
  /** For a staff tool, what replaces the default "Behind the scenes" line. */
  behindTheScenes?: string;
  related: string[];
}

export const groups: Record<GroupKey, { name: string; blurb: string }> = {
  money: {
    name: 'Money',
    blurb: 'Dues, assessments and payments that land in the association\'s own bank account, kept in step with QuickBooks.',
  },
  rules: {
    name: 'Homes and rules',
    blurb: 'Every lot and unit, who owns it, what was said to them, and the letters sent when a rule is broken.',
  },
  community: {
    name: 'Community',
    blurb: 'How the office and owners talk, vote, book the clubhouse, turn up to events, and find the documents they need.',
  },
};

export const features: Feature[] = [
  {
    slug: 'dues',
    name: 'Dues & assessments',
    seoTitle: 'HOA dues and assessment software',
    icon: 'ledger',
    group: 'money',
    summary: 'Regular dues, special assessments and late fees, with a ledger and balance for every property.',
    headline: 'Dues that post themselves, and a ledger you can trust.',
    intro:
      'Set the dues once, by unit and lot type. Each due date the charges post to every property\'s ledger, reminders go out, and late fees follow your rules. Condos can split the total by each unit\'s ownership interest from the declaration. Enter a special assessment as the whole cost of the project, paid at once or in installments.',
    staff: [
      'Monthly, quarterly or yearly dues, with different amounts for units and lots',
      'A total split by each unit\'s ownership interest, to the cent, with a warning when the interests don\'t add up to 100%',
      'Special assessments entered as the whole cost, in up to 60 monthly installments, for everyone or one building',
      'Late fees after a grace period, waived with a note when it\'s fair',
      'Enter a stack of checks quickly, each applied to the right property',
    'Void a bounced check and add the returned check fee in one step',
    'See who owes what, how late it is, and who\'s in credit',
    ],
  members: [
    'What they owe for their home, what\'s coming due, and the full history',
      'Reminders before each due date, by email or text, as they choose',
    'Pay online, or set up autopay and stop thinking about it',
  ],
  shot: 'dues',
  shotAlt: 'The Dues page: totals owed and past due, how late balances are, and each property\'s balance.',
related: ['payments', 'reserves', 'quickbooks'],
  },
{
  slug: 'payments',
    name: 'Member payments',
      seoTitle: 'Online HOA dues payments by card or bank',
        icon: 'card',
          group: 'money',
            summary: 'Owners pay dues, fees, deposits and fines online by card or bank, straight to the association.',
              headline: 'Online payments that go straight to the association\'s bank.',
  intro:
  'Each community connects its own Stripe account. Owners pay by card or bank account on a secure Stripe page, and the money is paid out to the association, never through us. We take no cut of member payments.',
    staff: [
      'Connect the association\'s own Stripe account in a few minutes',
      'Charge a member for anything: a key, a repair, a copy fee',
      'Record checks and cash next to online payments',
      'Refund in full or in part, and see when it reaches the owner',
      'Autopay for dues by card or bank, with failed payments flagged on the home',
      'Every payment and refund in one ledger, ready for the bank deposit',
    ],
      members: [
        'Pay everything due at once, or pick what to pay',
        'Autopay on the due date, with a reminder a few days before',
        'Receipts and a full payment history',
      ],
        shot: 'payments-member',
          shotAlt: 'A member\'s Payments page: four charges due, a Pay button, and autopay turned on.',
  shot2: 'payments-staff',
    shot2Alt: 'The staff view of every charge to members, with filters for due, paid and refunded.',
      related: ['dues', 'reservations', 'quickbooks'],
  },
{
  slug: 'quickbooks',
    name: 'QuickBooks Online',
      seoTitle: 'HOA software with two-way QuickBooks Online sync',
        icon: 'sync',
          group: 'money',
            summary: 'Property ledgers and the association\'s own QuickBooks Online company kept in step, both ways.',
  headline: 'Your treasurer\'s books and every property\'s ledger, in step both ways.',
  intro:
  'Connect the association\'s QuickBooks Online company and every charge and payment is sent across as it happens: dues, assessments, late fees, booking fees, fines and refunds. It works the other way too: an invoice, payment or credit memo your bookkeeper enters in QuickBooks lands on that property\'s ledger, so nobody types anything twice. Stripe payouts arrive as transfers, with the fees as one expense.',
  staff: [
    'Each owner is a customer, with each property as a sub-customer under them',
    'Existing customers matched by email or name, and you choose when it\'s unclear',
      'Pick the QuickBooks items and accounts each kind of charge is counted in',
    'Checks grouped into bank deposits, online payments through a clearing account',
    'Invoices, payments and credit memos entered in QuickBooks come onto the property\'s ledger',
    'A void on either side voids the other, and an entry changed on both sides waits for you to choose',
    'Anything QuickBooks refuses is listed with what to do about it',
  ],
    members: [],
      shot: 'quickbooks',
        shotAlt: 'The QuickBooks page: connected, 62 records sent, and which items each charge is invoiced as.',
          related: ['dues', 'payments'],
  },
{
  slug: 'closing-documents',
    name: 'Closing documents',
      seoTitle: 'HOA resale certificates and closing requests',
        icon: 'folder-key',
          group: 'money',
            summary: 'Title companies request resale certificates and balance statements on a public page.',
              headline: 'Resale requests from title companies, handled in a queue.',
                intro:
  'When a home sells, the title company asks on your public closing page after confirming their email. Each request lands in a queue with its due date. Balance statements and resale certificates are generated from what\'s on file, and the rest come from the document library.',
  staff: [
    'A public page for title companies, no account needed',
    'Requests assigned to the treasurer or staff, with due dates, flagged when the closing comes first',
    'Balance statements and resale certificates generated from the ledger',
    'Florida estoppel certificates, with the 10-business-day date and the state\'s fee limits',
    'Lender questionnaires uploaded by the title company and filled in by you',
    'Your fees listed on the statement and collected at closing',
    'Every request logged for the owner in Encounters',
  ],
    members: [],
      shot: 'closing',
        shotAlt: 'Closing documents: open requests from title companies, their due dates and who has each one.',
          related: ['estoppel-certificates', 'documents', 'properties'],
  },
{
  slug: 'violations',
    name: 'Violation letters',
      seoTitle: 'HOA violation letter software',
        icon: 'alert',
          group: 'rules',
            summary: 'Letters by email, text or post, automatic follow-ups, hearings and fines.',
              headline: 'Violation letters that follow up on their own.',
                intro:
  'Open a violation with photos and the rule it breaks, and the first notice goes out by email, text or post. If the fix-by date passes, reminders and final notices follow automatically. Owners answer from the notice itself, and every step is on the record.',
    staff: [
      'Your rules and your own letter wording, with a template for each notice',
      'Letters by email, text, or mailed for you, with Certified Mail and tracking',
      'Automatic reminders and final notices when the fix-by date passes',
      'Owners say it\'s fixed, with photos, or ask for more time or an exception',
  'Hearings scheduled, decisions recorded, fines charged or waived',
    'Copies to authorized tenants and managers',
    ],
  members: [
    'Every notice about their home, what it means and what to do',
    'Reply from the notice: it\'s fixed, more time, an exception, or a question',
      'Pay a fine online if a hearing ends in one',
  ],
    shot: 'violations',
      shotAlt: 'The Violations list: open violations by property, the latest letter, and where each stands.',
        shot2: 'violation-notice',
          shot2Alt: 'An owner\'s view of a notice, with buttons to say it\'s fixed or ask for more time.',
            related: ['properties', 'encounters', 'messages'],
  },
{
  slug: 'properties',
    name: 'Properties',
      seoTitle: 'HOA lot and condo unit records, with owner history',
        icon: 'building',
          group: 'rules',
            summary: 'Every lot and unit, who owns it now, and who owned it before.',
              headline: 'Every home, every owner, and the whole history.',
                intro:
  'Bring the community in from a spreadsheet, checked before anything changes. Each property keeps its owners over time, their mailing addresses, photos, shared documents, voting share and ownership interest. Condo units have a building, floor, stack and number. Record a sale and the new owners take over while the old ones keep read-only access to their time. Parking, keys, leases and insurance are kept here too.',
    staff: [
      'Import lots, units and owners from Excel or CSV, with problems flagged first',
      'Condo units by building, floor, stack and unit number, and a list you can view one building at a time',
      'Ownership interest for splitting dues, kept apart from the voting share, as many declarations set them separately',
      'Record a sale in one step; past owners keep a read-only view of their years',
      'Mailing addresses for owners who live elsewhere, set by the owner themselves',
      'Photos of each property, with owners\' photos waiting for your approval',
      'Floor plans, agreements and letters shared with whoever owns the home',
      'An owner directory, and a nudge for owners who haven\'t joined yet',
    ],
  members: [
    'Their home\'s details, photos and the documents shared with them',
  'Change their own mailing address, and letters follow it',
    'Send a photo of their home for the office to approve',
    ],
  shot: 'property',
    shotAlt: 'A property page: its photo gallery, owners, and history.',
      related: ['spaces-keys', 'leasing', 'insurance'],
  },
{
  slug: 'encounters',
    name: 'Encounters',
      seoTitle: 'HOA owner contact log and follow-ups',
        icon: 'clipboard',
          group: 'rules',
            summary: 'Calls, emails and visits with owners and the people who act for them, with follow-ups.',
              headline: 'Remember every call, and what you promised.',
                intro:
  'Log the calls, emails and visits with owners, tenants, relatives and realtors, and assign the follow-ups. Messages, website form messages, violation letters and closing requests are logged here too, so an owner\'s whole history is on one page.',
  staff: [
    'A log of every contact, searchable by person, property or subject',
    'Follow-ups assigned to staff, with due dates and an overdue list',
    'Delegates: tenants, relatives and managers authorized to speak for an owner',
    'Send the person a note about what was decided, by email or text',
    'Staff-only notes kept apart from what the owner can see',
  ],
    members: ['Their own contact history with the office, and what\'s still to do'],
    shot: 'encounters',
    shotAlt: 'The Encounters log: recent calls, messages and letters, with open follow-ups.',
      related: ['messages', 'violations', 'website-form'],
  },
{
  slug: 'documents',
    name: 'Document library',
      seoTitle: 'HOA document library for CC&Rs and minutes',
        icon: 'file',
          group: 'rules',
            summary: 'Governing documents, minutes, financials and forms, searchable and versioned.',
              headline: 'The CC&Rs, found in seconds.',
                intro:
  'Keep the governing documents, minutes, financials and forms in folders members can browse. Search reads the text inside PDFs, so “satellite dish” finds the right section of the CC&Rs. Uploading a new version keeps the old ones, and board files stay staff-only.',
    staff: [
      'Folders for everyone, for the board only, or for staff only',
      'Board-only documents open to whoever holds a board seat today, and to one committee if you choose',
      'Florida records folders for HOAs and condos, and for condos with 25 or more units a list of what\'s posted, missing or late',
      'Every version kept when you upload a new one',
      'New and Updated labels so members notice what changed',
      'Previews for PDFs, images and spreadsheets',
      'Put the rules, forms and newsletters on the community\'s own website, where anyone can open them',
    ],
      members: ['Search inside every document, preview it in the page, and download it'],
        shot: 'documents',
          shotAlt: 'The document library: folders on the left, documents with their versions and dates.',
            related: ['florida-records', 'closing-documents', 'announcements'],
  },
{
  slug: 'messages',
    name: 'Messages',
      seoTitle: 'HOA messaging between owners and the board',
        icon: 'chat',
          group: 'community',
            summary: 'Owners and the office chat in real time, with email or text for whoever is away.',
              headline: 'One inbox for the office, and answers owners can find again.',
                intro:
  'Owners write to the office from the app instead of a personal inbox. Conversations arrive live, can be assigned and closed, and whoever is away gets an email or a text, as they prefer. Each conversation is logged in Encounters.',
    staff: [
      'A shared inbox with unread, mine and unassigned views',
      'Assign a conversation to whoever should answer it',
      'Start a conversation with any member',
      'Photos from owners, like a fixed violation, right in the thread',
    ],
      members: ['Message the office from the web or the app, and see every answer in one place'],
        shot: 'messages',
          shotAlt: 'The office\'s Messages inbox with a conversation open.',
  related: ['encounters', 'announcements', 'email'],
  },
{
  slug: 'chat-integrations',
  name: 'Chat integrations',
  seoTitle: 'HOA notifications in Slack, Microsoft Teams and Google Chat',
  icon: 'bell',
  group: 'community',
  summary: 'Slack, Microsoft Teams and Google Chat: each staff member gets the community events they care about where they already work. Free with every plan.',
  headline: 'Community news for the office, in Slack, Teams or Google Chat.',
  intro:
    'Three free integrations, one for each chat app. Turn on the ones your board uses, and each staff member connects their own channel or chat and picks what they want to hear about: a new message from an owner, an owner request, an online payment or a failed autopay, a booking. They come with every plan and are never billed.',
  staff: [
    'Slack, Microsoft Teams and Google Chat, each turned on with one click by a staff owner',
    'Connect Slack with Add to Slack or a webhook link, and Teams or Google Chat with a webhook link',
    'Google Chat webhooks need a Google Workspace account; personal Gmail can\'t add them',
    'Each person picks their own events: the treasurer hears about payments, the manager about requests',
    'Only events for features you use and that your role can see, checked again before every message',
    'Each message says who and which home, with a button that opens it; never the text of a message',
    'A channel that stops working is turned off and its owner emailed, so nothing piles up unseen',
  ],
  members: [],
  free: true,
  behindTheScenes: 'This one is just for staff and the board, in their own chat apps. Owners don\'t see it.',
  related: ['messages', 'requests', 'payments'],
},
{
  slug: 'announcements',
    name: 'Announcements',
      seoTitle: 'HOA announcements in an app',
        icon: 'megaphone',
          group: 'community',
            summary: 'News for everyone in the community, with what matters pinned to the top.',
              headline: 'News everyone sees when they open the app.',
                intro:
  'Post a notice and it\'s on every member\'s home, with the important ones pinned to the top. Pair it with Community email when it also needs to land in inboxes.',
    staff: ['Post, edit and pin notices', 'Show the newest on every member\'s home', 'Choose which ones also appear on the community\'s own website'],
    members: ['The community\'s news, on the web and in the app'],
    shot: 'announcements',
        shotAlt: 'Announcements: a pinned notice about the pool opening, with older news below.',
        related: ['email', 'messages', 'website-form'],
  },
{
  slug: 'email',
    name: 'Community email',
      seoTitle: 'HOA email newsletters and official notices',
        icon: 'mail',
          group: 'community',
            summary: 'Newsletters and official notices by email and text, with delivery for each one.',
              headline: 'Newsletters and official notices, delivered and on record.',
                intro:
  'Write the newsletter or the official notice once and send it to everyone, to owners only, or to staff. Members choose which kinds of news they get and how, and you see who each one reached.',
    staff: [
      'News and official notices, sent by email and text',
      'Choose who gets it: every member, owners, or staff',
      'See delivery for every message, and why any weren\'t sent',
    ],
      members: ['Choose which news they get, by email, text or phone notification'],
        shot: 'email',
          shotAlt: 'Community email: past emails, who they went to, and how many were delivered.',
            related: ['announcements', 'voting'],
  },
{
  slug: 'voting',
    name: 'Voting',
      seoTitle: 'HOA online voting and board elections',
        icon: 'ballot',
          group: 'community',
            summary: 'Board elections, resolutions and polls, with secret ballots, quorum and proxies.',
              headline: 'Elections and resolutions, with quorum counted for you.',
                intro:
  'Run the board election, adopt the budget, or ask a quick question. Votes can be secret, weighted by voting share or one per property, with a quorum and the share needed to pass. Paper ballots and proxies count alongside online ones, and results are certified and published when you\'re ready.',
  staff: [
    'Elections, resolutions and questions, opened and closed on a schedule',
    'Secret ballots, quorum, two-thirds majorities and weighted votes',
    'Proxies, paper ballots entered by staff, and write-in candidates',
    'Candidates add their own photo and a short bio, shown on the ballot',
    'See turnout as it happens, and remind those who haven\'t voted',
      'Certify the result and publish it to the community',
  ],
    members: [
      'Vote online, change their vote until it closes, or give a proxy',
      'See each candidate\'s photo and bio before they vote',
      'See results once the vote closes',
    ],
      shot: 'voting-turnout',
        shotAlt: 'A board election in progress: running totals, turnout against quorum, and who has voted.',
          shot2: 'voting-ballot',
            shot2Alt: 'An owner\'s ballot for adopting the 2027 budget.',
  related: ['board', 'email', 'documents'],
  },
{
  slug: 'reservations',
    name: 'Amenity reservations',
      seoTitle: 'HOA amenity and clubhouse reservations',
        icon: 'calendar',
          group: 'community',
            summary: 'The clubhouse, courts and guest suite booked online, and parking assigned.',
              headline: 'The clubhouse calendar, without the clipboard.',
                intro:
  'Members book the clubhouse, courts and guest suite by the hour or the night, with your rules on length, notice and approval. Fees and deposits are paid online. Parking spaces, mailboxes and storage are assigned for the long term, with a waitlist. In a building with an elevator, move-ins and move-outs are booked the same way.',
    staff: [
      'Rules per amenity: hours, booking length, how far ahead, and who approves',
      'Fees and deposits charged with the booking, and deposits returned or kept',
      'Closures for maintenance and repeating bookings like a weekly class',
      'Events on the calendar can hold the clubhouse, with time to set up and clear up',
      'Parking, mailboxes and storage assigned, with a waitlist',
      'A ready-made move setup for the elevator: a deposit, your approval, a reminder and a checklist',
      'A checklist on any booking, such as the movers\' insurance and a look at the hallway before and after',
      'Book by name for someone with no account yet, like a buyer moving in',
    ],
      members: ['Book a time, pay online, and see their bookings and assigned spaces'],
        shot: 'reservations',
          shotAlt: 'Booking the clubhouse: a day\'s open times, the rules, fees and deposit.',
  related: ['payments', 'calendar', 'announcements'],
  },
{
    slug: 'calendar',
    name: 'Events calendar',
    seoTitle: 'HOA event calendar with RSVPs and tickets',
    icon: 'ticket',
    group: 'community',
    summary: 'Community events, free or ticketed, with RSVPs, a guest limit and a waitlist.',
    headline: 'The holiday party, with a head count you can trust.',
    intro:
      'Put the pool opening, the annual meeting and the holiday party on one calendar every owner can see. Owners RSVP with how many are coming, the limit you set is never passed, and a waitlist fills places that open up. Charge for tickets if you like, and hold the clubhouse so nobody books it for the same evening.',
    staff: [
      'Events with a time, or all day, a place, and a description',
      'A cap on how many people come, the most one RSVP can bring, and an RSVP deadline',
      'A waitlist that moves up in order, with an email to each person who gets a place',
      'Tickets per person or per household, paid through the association\'s own Stripe account',
      'Hold the clubhouse or another amenity, with time to set up and clear up; you\'re told first if an owner has already booked it',
      'See who\'s coming, party sizes, notes and who has paid; add an RSVP for someone who phoned',
      'Change the time or cancel, and everyone coming is emailed; tickets paid online are refunded when you cancel',
    ],
    members: [
      'What\'s on this month, what each event costs, and how many places are left',
      'RSVP for themselves and their guests, change the number, or cancel',
      'Join the waitlist when it\'s full, and hear by email when they\'re in',
      'Pay for tickets online, with a refund if they cancel before RSVPs close',
      'A reminder by email and on their phone 24 hours before',
    ],
    related: ['reservations', 'payments', 'website-form'],
  },
{
  slug: 'board',
    name: 'Board & committees',
      seoTitle: 'HOA board and committee records, with photos and bios',
        icon: 'people',
          group: 'community',
            summary: 'Who holds each board seat and committee role, now and before, with their photos and bios.',
              headline: 'Who\'s on the board, and who was.',
  intro:
  'List the board\'s positions and who holds each one, with terms and history, and the committees and their members. Board and committee members add a photo and a few lines about themselves, so owners know who they\'re talking to. Vacant seats show up on the staff home, and an election can seat the winner.',
  staff: [
    'Positions, terms and vacancies',
    'Committees, chairs and members',
    'Past terms kept as history',
    'A photo and bio for each board and committee member, which staff can add for someone who emails theirs in',
  ],
    members: [
      'The current board and committees, with photos and bios, and who to talk to',
      'Board and committee members write their own bio and choose their own photo',
      'Each person decides whether their photo and bio also appear on the community\'s public website',
    ],
      shot: 'board',
        shotAlt: 'The board page: positions, who holds each one, and vacant seats.',
          related: ['voting', 'website-form', 'documents'],
  },
{
  slug: 'website-form',
    name: 'Website blocks & form',
      seoTitle: 'HOA website plugin: news, documents, events and a contact form',
        icon: 'globe',
          group: 'community',
            summary: 'News, documents, the board, amenities and events on the association\'s own website, plus a contact form.',
    headline: 'Keep the community\'s website current without a webmaster.',
      intro:
  'Keep the website you already have, and let it update itself. Paste a snippet into any site, or install the WordPress plugin, and it shows the announcements, documents, board, amenities and upcoming events you choose, changing within minutes when they change here. The contact form sends messages to an inbox for staff, matched to the owner\'s home.',
    staff: [
      'Blocks for announcements, documents, the current board, amenities, upcoming events and links for owners',
      'Nothing appears until you choose it: each announcement, document and amenity, and the board and links with one switch each. Board-only and staff-only documents never can',
      'People appear by name and title, with a photo and bio only if that person turns it on; never emails, phone numbers or who owns which home',
      'Works on any website, or with the WordPress plugin and shortcodes like [community_documents] and [community_events]',
      'Your accent color, light or dark, framed or plain so it sits in your page',
      'A contact form with your wording and topics; owners are matched to their home and history, and spam is filtered',
      'Only your own websites can show the blocks and the form',
    ],
      members: [],
        shot: 'website-form',
          shotAlt: 'The website form inbox: messages from the association\'s website, matched to homes.',
  related: ['announcements', 'documents', 'calendar'],
  },
  {
    slug: 'statements',
    name: 'Statements & payment plans',
    seoTitle: 'HOA past-due notices, owner statements and payment plans',
    icon: 'mail',
    group: 'money',
    partOf: 'dues',
    summary: 'Owner statements, automatic past-due notices at 30, 60 or 90 days, and payment plans for owners who fall behind.',
    headline: 'Past-due balances followed up, without the awkward calls.',
    intro:
      'Send any owner a statement of their account, by email or by post. Turn on past-due notices and they go out on their own when a balance reaches the stages you choose. When an owner needs time, set up a payment plan: the past-due amount splits into monthly payments that get reminders, autopay and late fees like any other charge.',
    staff: [
      'Statements for one property or every owner, as a PDF, by email or by post',
      'Past-due notices at 30, 60 or 90 days, sent once per stage, by email, text or post',
      'Payment plans of 2 to 24 monthly payments, one per property',
      'Charges on a plan are marked as such, so notices and late fees leave them alone',
      'A missed plan ends after a grace period, and what’s left falls due',
      'Every statement and notice listed on the property',
    ],
    members: [
      'Download a statement of their account any time, on the web or in the app',
      'See their payment plan, and pay each payment online or by autopay',
    ],
    related: ['dues', 'payments', 'finances'],
  },
  {
    slug: 'finances',
    name: 'Finances & treasurer reports',
    seoTitle: 'HOA accounting and treasurer reports',
    icon: 'bank',
    group: 'money',
    partOf: 'dues',
    summary: 'The association’s books, kept for you: balance sheet, income against budget, general ledger and receivables aging.',
    headline: 'Treasurer’s reports without the spreadsheet.',
    intro:
      'Community Autopilot keeps double-entry books from what already happens in it: dues, payments, payment plans, charges and Stripe payouts. The treasurer adds the budget and any entries for things that happen elsewhere, and the monthly report is ready. If the association uses QuickBooks Online, the same reports read from QuickBooks instead.',
    staff: [
      'Balance sheet, income against budget for the month and year to date, cash activity and receivables aging',
      'A monthly financial report PDF for the board',
      'Reserves for each big replacement, with a 30-year plan',
      'The general ledger, with a CSV download, and each property’s own entries',
      'A yearly budget, from the month your fiscal year starts',
      'Entries for what happens outside the app, voided rather than deleted',
      'Reads from QuickBooks Online instead when it’s connected',
    ],
    members: [],
    related: ['reserves', 'board-report', 'quickbooks'],
  },
  {
    slug: 'reserves',
    name: 'Reserves & special assessments',
    seoTitle: 'HOA and condo reserve fund and special assessment software',
    icon: 'bank',
    group: 'money',
    partOf: 'dues',
    summary: 'What\'s set aside for the roof and the paving, what isn\'t, and a special assessment split fairly when it falls short.',
    headline: 'Know whether the roof money will be there.',
    intro:
      'List the big things the community will have to replace, with what each costs and how long it lasts. You see what\'s set aside, what should be by now, and a 30-year plan with the first year it runs short. When the board has to raise the money, enter the whole cost of the project and each property\'s part is worked out to the cent.',
    staff: [
      'A balance, useful life, replacement cost and yearly contribution for each component',
      'How well funded each one is, and what it needs a year from now on',
      'A 30-year plan with inflation and interest, and the first year the money runs short',
      'Reserve studies on file, with structural reserves kept apart from the rest',
      'A special assessment entered as the whole cost, split by ownership interest or evenly, or as a set amount for units and for lots',
      'Paid at once or in up to 60 monthly installments, by everyone or by one building alone',
      'A Reserves section in the treasurer\'s report and the board report',
    ],
    members: [
      'Their whole part of a special assessment: what\'s paid, what\'s owed now and what\'s still to come',
      'Installments still to come on their statement, but not in their balance until they\'re charged',
    ],
    ownersOnWeb: true,
    note: 'The plan is only as good as the figures you put in, and it doesn\'t replace a reserve study. Your documents and state law decide what the association has to reserve and how it can be spent.',
    related: ['dues', 'finances', 'board-report'],
  },
  {
    slug: 'board-report',
    name: 'Board report & exports',
    seoTitle: 'HOA monthly board report and CSV exports',
    icon: 'file',
    group: 'money',
    partOf: 'dues',
    summary: 'A monthly board report PDF across dues, violations, votes and reservations, and CSV downloads of every main list.',
    headline: 'The board packet, ready on the first of the month.',
    intro:
      'Each month’s board report gathers what the board asks about: balances and how late they are, money in, violations, votes, reservations, new owners and the finances. Download any past month, or have it emailed to the board on the 1st. Balances, payments, properties, violations and members download as CSV for anything else.',
    staff: [
      'A board report PDF for any month, as things stood at that month’s end',
      'A section from each feature the community uses',
      'Emailed to the board on the 1st, if you turn it on',
      'CSV downloads of balances with aging, money in, properties, violations and members',
      'Open to staff who handle dues and to anyone holding a board seat',
    ],
    members: ['Board members open the report from their own dues page, on the web or in the app'],
    related: ['finances', 'dues', 'violations'],
  },
  {
    slug: 'requests',
    name: 'Owner requests',
    seoTitle: 'HOA architectural review and maintenance requests',
    icon: 'home',
    group: 'rules',
    summary: 'Architectural and maintenance requests from owners, reviewed by the board or a committee, with the decision on record.',
    headline: 'Architectural requests, decided and on the record.',
    intro:
      'Owners send an architectural change or a maintenance request from the web or the app, with photos and documents. Staff or the architectural committee review it, and each step, from under review to approved with conditions, reaches the owner in their messages and is logged in Encounters.',
    staff: [
      'Kinds of request for architectural changes, maintenance and anything else, each with its own review time',
      'Architectural requests go to the architectural committee, who can review from the web or the member app',
      'Approve, approve with conditions, or decline, with the reason kept',
      'Maintenance requests move from open to in progress to done',
      'A follow-up for whoever is assigned, logged in Encounters',
      'Vendors\' certificates of insurance on file, with a reminder before one ends',
      'Nobody reviews their own request',
    ],
    members: [
      'Send a request with photos and documents, from the web or the app',
      'Follow each step, and answer questions in the same conversation',
      'Their past requests and decisions, any time',
    ],
    related: ['violations', 'properties', 'board'],
  },
  {
    slug: 'spaces-keys',
    name: 'Spaces & keys',
    seoTitle: 'Condo parking, storage, key and fob records',
    icon: 'parking',
    group: 'rules',
    partOf: 'properties',
    summary: 'Parking, storage, balconies, keys and fobs, kept with the unit when it\'s sold.',
    headline: 'Whose space is that, and who still has a fob?',
    intro:
      'Every parking space, storage locker, balcony, key and fob is on record with its unit, and stays with the unit when it\'s sold. After a sale, keys and fobs handed out before it are marked until you\'ve checked who has them.',
    staff: [
      'Paste the whole list from a spreadsheet, or bring in the spaces you already assign in Reservations',
      'Whether the owner or the association maintains each space or balcony',
      'Who has each key and fob, and when it was given out',
      'Mark one lost, turned off or returned to the office, and keep its history',
      'Keys and fobs from before a sale marked for you to check',
      'Spare spaces and fobs on the same list',
    ],
    members: [
      'Their own parking, storage, balcony, keys and fobs, and who maintains each space',
      'Say which space a maintenance request is about',
    ],
    ownersOnWeb: true,
    note: 'This is a record. It doesn\'t control any doors, so turn a lost fob off in your door system too.',
    related: ['properties', 'requests', 'reservations'],
  },
  {
    slug: 'leasing',
    name: 'Leases & rental caps',
    seoTitle: 'HOA and condo lease approval and rental cap tracking',
    icon: 'key',
    group: 'rules',
    partOf: 'properties',
    summary: 'Leases sent in and approved, a record of who rents each home, and a rental cap that keeps count.',
    headline: 'Know who rents each home, and how many more can.',
    intro:
      'Owners send in a lease from their home\'s page with who\'ll live there, the dates and the file. The board approves or declines it, and the owners get the answer by email. If your documents limit rentals, the count is kept for you, including which owners the limit doesn\'t bind.',
    staff: [
      'Every lease waiting for an answer, with anything that breaks your rules pointed out first',
      'A rental cap as a number of homes or a percentage, and a waiting list when it\'s full',
      'If your cap binds only later buyers, earlier owners can still lease, and their homes count towards it',
      'Warnings for a lease that\'s too short, or one too many in a year',
      'Leases you already have put on record, and ended early when tenants move out',
      'Lease files only for staff and the owners who sent them, never in the document library',
    ],
    members: [
      'Send a lease, add files, and withdraw it until it\'s answered',
      'See the answer and any note that comes with it',
    ],
    ownersOnWeb: true,
    note: 'Tenants don\'t get an account and are never emailed. There are no background or credit checks: use a screening company for those. Which owners a rental limit binds depends on your documents and state law, so check your rules with the association\'s attorney.',
    related: ['properties', 'spaces-keys', 'documents'],
  },
  {
    slug: 'insurance',
    name: 'Insurance records',
    seoTitle: 'HOA and condo insurance and vendor certificate tracking',
    icon: 'umbrella',
    group: 'rules',
    partOf: 'properties',
    summary: 'The association\'s policies, vendors\' certificates and who insures what, with a reminder before anything ends.',
    headline: 'Hear about it before the policy lapses.',
    intro:
      'Keep each policy\'s dates, company, agent and deductible in one place. Staff get an email 30 days before one ends, and again if it does. Owners can see which parts of their home the association insures and which parts they insure themselves.',
    staff: [
      'Every policy with its term, deductible and agent, and past terms kept on record',
      'An email 30 days before a policy ends, and again if it ends',
      'Vendors\' certificates of insurance, with the same reminders',
      'A list of who insures what, with Florida\'s usual split for condos to start from',
      'The last replacement cost appraisal, with a reminder for Florida condos before 36 months are up',
      'Policies in force named on Florida estoppel certificates',
    ],
    members: [
      'What the association insures and what they need to insure themselves',
      'The agent to ask for a certificate of insurance, and the deductible',
    ],
    ownersOnWeb: true,
    note: 'This is a summary to help owners and the board, not the policy or advice on cover. The policy, your documents and state law decide what\'s insured.',
    related: ['properties', 'requests', 'estoppel-certificates'],
  },
  {
    slug: 'estoppel-certificates',
    name: 'Florida estoppel certificates',
    seoTitle: 'Florida estoppel certificate software for condos and HOAs',
    icon: 'certificate',
    group: 'money',
    partOf: 'closing-documents',
    summary: 'Estoppel certificates drafted from the ledger, due in 10 business days, with fees inside the state\'s limits.',
    headline: 'Estoppel certificates, out the door in time to charge for them.',
    intro:
      'In Florida an association has 10 business days to send an estoppel certificate, and a late one is free. Title companies ask on your public closing page, and the draft fills in from the ledger: what\'s owed, what\'s coming due and the fee. You check the answers, make the PDF and send it. It works for condominiums (section 718.116) and homeowners\' associations (section 720.30851).',
    staff: [
      'A request queue with the 10-business-day date on each one, and the rush date when it\'s asked for',
      'What\'s owed today, late fees still to come and installments due later, listed from the ledger',
      'Your standing answers filled in, such as board approval of sales, and the insurance policies in force',
      'Who takes requests, named on the title company page and in your website\'s links block. Florida asks each association to name them on its website',
      'Standard, rush and delinquent fees held to the state\'s limits, and no fee when it\'s late or nothing in writing allows one',
      'Sent on the day it\'s dated, and prepared again if a payment changes the ledger first',
      'Amended certificates free of charge, with a new 30 days',
    ],
    members: [],
    behindTheScenes: 'Staff prepare certificates on the web. The title company gets the certificate by email, and needs no account.',
    note: 'The association is held to what a certificate says, so someone who knows the account should read each one before it goes. Fee limits are the ones the state set in 2022; it adjusts them every five years.',
    guide: { slug: 'florida-condo-website-requirements', text: 'What a Florida condo board has to do, and by when' },
    related: ['closing-documents', 'dues', 'florida-records'],
  },
  {
    slug: 'florida-records',
    name: 'Florida condo records',
    seoTitle: 'Florida condo website and official records software',
    icon: 'archive',
    group: 'rules',
    partOf: 'documents',
    summary: 'The 18 kinds of records a Florida condo with 25 or more units has to post, with what\'s missing and what\'s late.',
    headline: 'Know what\'s posted, what\'s missing and what\'s late.',
    intro:
      'Since January 1, 2026, Florida condominiums with 25 or more units have to post 18 kinds of records where owners can sign in and read them (section 718.111(12)(g)). This list tracks each one, works out when it\'s due, and has a person check every file for private details before any owner can open it.',
    staff: [
      'All 18 kinds on one page: posted, missing, due soon or late',
      'Dates worked out for meeting notices, minutes, recordings and director certifications',
      'Meeting notices you share shown under Notices on everyone\'s home page until the meeting is over',
      'One email when a record is due within a week, and one if it\'s late',
      'Every file held for staff only until someone has checked it, new versions too',
      'Card, account, phone and Social Security numbers pointed out for you, along with hidden text and comments',
      'Cover words up and save a copy with nothing left underneath',
      'A list of contracts and bids that owners can read, with bids held back until bidding closes',
      'A record of when each version was posted and who checked it',
    ],
    members: [
      'Coming meetings on the home page, with each notice and agenda',
      'One page with every record that\'s posted, by kind',
      'Read it in the page or download it',
      'The list of contracts in force and recent bids',
    ],
    ownersOnWeb: true,
    note: 'This is a working list to help a board keep up, not legal advice, and it can\'t promise that an association meets the law. Pointing out private details is a help, not a guarantee: go through every page yourself, and check what matters with the association\'s attorney.',
    guide: { slug: 'florida-condo-website-requirements', text: 'Read the guide to Florida\'s condo website law' },
    related: ['documents', 'estoppel-certificates', 'board'],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug)!;

/** What every community gets, whatever it turns on. */
export const included = [
  { icon: 'check', name: 'Free white-glove onboarding', text: 'We import your homes, owners and balances, and set up dues and payments with you, at no charge.' },
  { icon: 'people', name: 'Members and roles', text: 'Invite owners and staff, and choose what each person can see and do.' },
  { icon: 'key', name: 'Easy sign-in', text: 'Email and password, or Google, Apple or Facebook. Sign out other devices at once.' },
  { icon: 'phone', name: 'Native apps', text: 'iPhone and Android apps for members and for staff, with push notifications.' },
  { icon: 'moon', name: 'Light and dark', text: 'Every screen works in both, on every device.' },
  { icon: 'help', name: 'Help on every page', text: 'A question mark on each screen opens the answer, with pictures.' },
  { icon: 'key', name: 'Two-step sign-in', text: 'An authenticator app, passkey, text or email code, with recovery codes for a lost phone.' },
  { icon: 'shield', name: 'Audit trail', text: 'Every change, sign-in and denied attempt is recorded, with who and when.' },
  { icon: 'switch', name: 'Several communities', text: 'Managers switch between communities; owners in two see both.' },
  { icon: 'bell', name: 'Their choice of channel', text: 'Members choose email, text or phone notification for each kind of news.' },
];
