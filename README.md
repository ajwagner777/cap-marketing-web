# Community Autopilot marketing site

The public website for Community Autopilot: home, features (one page per feature), pricing, mobile apps, about, contact, privacy policy, terms of service and data deletion policy. A static [Astro](https://astro.build) site with no CMS, hosted on Vercel. The app itself lives in the `hoa-autopilot` repo.

## Run it

Requires Node 22+.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
```

## Where things are

| What | Where |
| --- | --- |
| Pages | `src/pages/` (`features/[slug].astro` makes one page per feature) |
| Feature copy, groups and "included in every plan" | `src/data/features.ts` |
| Domain, app URL, contact email, form key | `src/data/site.ts` (each can be set by an environment variable) |
| Colors, type, dark mode | `src/styles/global.css`, matching the app's `apps/web/src/ui/tokens.css` |
| App screenshots | `src/assets/app/<name>-light.webp` and `-dark.webp`, plus `-focus-` crops without the sidebar |
| Phone screenshots | `src/assets/phone/` |
| Knowledge base | `src/pages/knowledge-base/`; the words come from the app (see [Knowledge base](#knowledge-base)) |
| Guide cover photos | `src/assets/guides/`, 2000 px wide; the photographer, source page and license are in each guide's front matter (`cover`) |
| Social preview image | `public/og.png` (1200×630) |
| Privacy policy, terms and data deletion | `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/pages/data-deletion.astro`; company name, address, dates and other facts in `src/data/legal.ts` |

Images are resized and served as WebP at build time. Each screenshot has a light and a dark version, and the page shows the one that matches the site's theme. The theme follows the visitor's system setting until they pick one with the moon/sun button.

### Screenshots

The app screenshots come from the app's demo community (`npm run seed -w @hoa/api` in `hoa-autopilot`), taken at 1440×900 at 2x, signed in as the demo users, once in each theme. To retake them, run the app with the demo seed and take the same pages again; keep the file names so the pages pick them up. Demo-only notices (the QuickBooks stand-in banner, localhost links) were removed before capture.

### Phones on the Mobile apps page

`/mobile/` shows each app in an iPhone and in an Android phone, on a transparent background (`src/components/Device.astro`, pictures in `src/assets/device/`). They're made from the raw store screenshots in `hoa-autopilot/icons/app-icons/<app>/screenshots/raw/` (the uncaptioned frames behind the App Store and Play uploads):

```sh
python3 tool/device_frames.py ~/Development/hoa-autopilot/icons/app-icons/member/screenshots/raw /tmp/framed
```

It writes `<app>-<ios|android>-NN.png` (720 px wide); copy the ones the page uses into `src/assets/device/`.

## Privacy policy, terms and data deletion

`/privacy/`, `/terms/` and `/data-deletion/` are drafts written for this product and still need a lawyer's review. The facts they depend on (company legal name, entity, address, effective dates, governing law, retention periods, minimum age) live in `src/data/legal.ts`. Any value still in `[SQUARE BRACKETS]` shows highlighted on the page. Once they're reviewed and filled in, set `draft: false` there to remove the draft notice at the top of all three pages.

The privacy policy names the service providers the app uses (Stripe, Postmark, Twilio, DocuPost, DigitalOcean, Firebase, the sign-in providers, QuickBooks, Vercel, and Google Analytics/Tag Manager for this site and the app's conversions). Update its table when one is added or replaced.

## Environment variables

All optional. Set them in Vercel under Settings → Environment Variables.

| Variable | Default | What it does |
| --- | --- | --- |
| `CANONICAL_URL` | `https://www.communityautopilot.app` | Canonical URLs, Open Graph URLs, structured data, the sitemap, robots.txt and llms.txt. Leave it unset: the default is the host that answers without a redirect. (The old `SITE_URL` is ignored; Vercel's pointed at the apex, which redirects to www.) |
| `PUBLIC_SITE_ENV` | `production` (`sandbox` in Vercel previews) | `sandbox` makes a copy for testing (see [Previews and the sandbox](#previews-and-the-sandbox)) |
| `PUBLIC_APP_URL` | `https://web.communityautopilot.app` (`https://sandbox.communityautopilot.app` in the sandbox) | Where "Sign in" goes, and the API the contact form posts to |
| `PUBLIC_API_URL` | `PUBLIC_APP_URL` | Where the pricing page reads live prices (`/public/pricing`) |
| `PUBLIC_CONTACT_EMAIL` | `hello@communityautopilot.com` | Shown on the site, and the contact form's fallback |
| `PUBLIC_CONTACT_FORM_KEY` | none | The public key of a Website form in the app (see below) |
| `PUBLIC_GTM_ID` | none | Google Tag Manager container ID (`GTM-XXXXXXX`), which runs Google Analytics (see below). Set it for Production only; a sandbox copy ignores it |

## Previews and the sandbox

A Vercel preview is a full copy of the site, so it's treated as a test copy: its Sign in and Start for Free buttons lead to the app's sandbox (hoa-autopilot, `docs/sandbox.md`), it reads prices and store links from there, never loads Tag Manager, is marked `noindex`, and says "Test copy of this site" at the top of every page. There's nothing to set; Vercel says which build is a preview (`PUBLIC_VERCEL_ENV`). A test copy never uses the live app, even if `PUBLIC_APP_URL` or `PUBLIC_API_URL` is set to it for every environment. Until the sandbox is up, previews show the page without live prices.

Anywhere else, `PUBLIC_SITE_ENV=sandbox` does the same, for example `PUBLIC_SITE_ENV=sandbox npm run dev`. To point a preview at the live app after all, set `PUBLIC_SITE_ENV` = `production` for **Preview** in Vercel.

## The contact form

The form on `/contact/` posts to the app's own website-form endpoint (`/features/contact_form/public/<key>/…`), the same one communities use on their sites. Messages then land in a Website form inbox in the app, with spam filtering and rate limits.

To turn it on, once the app is in production:

1. Create a community for Community Autopilot itself in the app, and turn on **Website contact form** for it.
2. Under **Website form → Setup**, add the site's origins under **Where it can appear** (for example `https://communityautopilot.com` and `https://www.communityautopilot.com`). Add topics if you like, such as "A demo", "Pricing", "Moving from another system" and "Something else"; the form shows whatever topics are set there.
3. Copy the **Public key** (`cap_pk_…`) into `PUBLIC_CONTACT_FORM_KEY` in Vercel, and redeploy.

Until a key is set, or if the endpoint can't be reached or the origin isn't listed, the form opens the visitor's email app with the message filled in, addressed to `PUBLIC_CONTACT_EMAIL`. Vercel preview URLs aren't on the allowed list, so previews use the email fallback.

## Google Analytics (through Tag Manager)

`src/components/Analytics.astro`, included on every page by `src/layouts/Base.astro`, adds the Google Tag Manager snippet when `PUBLIC_GTM_ID` is set at build time, and nothing at all when it isn't (local builds and preview deployments). It also skips loading Tag Manager for visitors whose browser sends Global Privacy Control, as the privacy policy says. Google Analytics itself is configured inside Tag Manager, not in this repo.

The site pushes three events to the data layer:

| Event | When | Parameters |
| --- | --- | --- |
| `sign_up_click` | A click on any "Start for Free" link (`a[data-start-free]`) or any other link to the app's `/signup` | `method` (`start_free`, or `package` for a package's **Sign up** button on the pricing page), `cta_location` (`header`, `hero`, `cta_band`, `footer` or `page`; a link can set its own with `data-cta-location`, e.g. `pricing_package`, `pricing_hero`, `home_pricing`), `trial` (true when the link carries the free-trial promo code), `promo_code` (the code from the visitor's own link, if they came with one; `trial` is then false), `link_url` (without the query string), and for a package: `package` (its key) and `billing_interval` (`month` or `year`) |
| `promo_link_visit` | Someone came to the site through a link with its own promo code (see below); once per code and browser tab | `promo_code` |
| `generate_lead` | The contact form was sent | `form` (`contact`), `topic` (if the form shows topics) |

The click is only interest. The finished steps are sent to the same GA4 property by the app's server (ADR-152 in hoa-autopilot): `sign_up`, `create_community`, `choose_plan`, `add_payment_info` and `purchase` (with the amount). They're joined to the visitor through Google's own `_ga` cookies, which the Google tag sets on the whole `communityautopilot.app` domain, so the web app's requests carry them. Leave the Google tag's cookie domain on its default (`auto`), or the app can't see them. Brevo emails that link to the site are credited through their utm_ tags like any campaign; ones that link into the app are counted by the app itself.

To set it up:

1. In Google Analytics, create a GA4 property and a **Web** data stream for `https://www.communityautopilot.app`. Copy its Measurement ID (`G-…`). Under Admin → Data collection, leave Google signals off (the privacy policy says the site doesn't advertise).
2. In the stream's **Configure tag settings**: under **Configure your domains**, add `communityautopilot.app` (contains), so www and the web app count as one site; under **List unwanted referrals**, add `checkout.stripe.com`, `billing.stripe.com`, `appleid.apple.com`, `accounts.google.com` and `facebook.com`, so coming back from paying or signing in doesn't start a new visit.
3. In Google Tag Manager, create a **Web** container. Add a **Google tag** with that Measurement ID, triggered on **Initialization - All Pages**.
4. For the site's events: under Variables, add **Data Layer Variables** `method`, `cta_location`, `trial`, `link_url`, `promo_code`, `package`, `billing_interval`, `form` and `topic`. Add **Custom Event** triggers named `sign_up_click`, `promo_link_visit` and `generate_lead`. Add a **Google Analytics: GA4 Event** tag for each, Measurement ID as above, event name the same as the trigger, with those parameters, fired by its trigger. If an older tag sends `sign_up` on the click, delete it: `sign_up` now means a finished sign-up, sent by the app. Submit (publish) the container.
5. In the stream, under **Measurement Protocol API secrets**, create a secret. Put the Measurement ID and the secret in the app's App Platform settings as `GA_MEASUREMENT_ID` and `GA_API_SECRET` (both components).
6. In Google Analytics, under Admin → Events (once they've shown up), mark `create_community`, `purchase` and `generate_lead` as key events (and `sign_up` if wanted). Under Custom definitions add `cta_location`, `trial`, `promo_code`, `package`, `billing_interval`, `method`, `topic` and `first_payment` as event-scoped dimensions to report on them. Payments come from Stripe with no visit attached, so session reports show their source as "(not set)": report `purchase` by **First user source / medium / campaign** (Reports → Acquisition → User acquisition, or an Exploration). Apple sign-ups don't send `sign_up`, so judge sign-ups by `create_community`.
7. Copy the container ID (`GTM-…`) into `PUBLIC_GTM_ID` in Vercel (Production environment) and redeploy. Tag Manager's **Preview** mode against the live site shows `sign_up_click` when a "Start for Free" button is clicked; the app's events show in GA's Realtime report.

## Links with a promo code

Add `?promo=CODE` to a link to any page of the site (`https://www.communityautopilot.app/?promo=SPRING25`) and every Start for Free and Sign up button carries that code to the app instead of the free-trial code, for as long as the visitor keeps the tab open. It works together with `utm_` tags. The code is one made in the app under **Platform → Promo codes**; capitals don't matter. The site only checks its shape (3 to 32 letters, digits, dashes and underscores; anything else is ignored), and the app says so at sign-up if the code isn't valid. A community has one code at a time, so the link's code replaces the free trial rather than adding to it. `src/components/PromoLink.astro` reads the link; `signupHref` in `src/lib/signup.ts` uses it.

## Live prices on the pricing page

`/pricing/` shows the app's current packages and feature prices, monthly and yearly, from the API's public price list (`GET {PUBLIC_API_URL}/public/pricing`; no key, any origin). The build reads it and writes the prices into the page, and the page reads it again in the browser, so a price changed in the app shows within a few minutes without a redeploy. If the list can't be reached at build time, or no prices are set yet, the page says "ask us for a price" and the browser fills prices in once it can reach them. Rendering is in `src/lib/pricing.ts`, shared by the build and the browser.

Each package has a **Sign up** button. It links to the app's sign-up page with the free-trial code and that package, billed the way the monthly/yearly switch shows (`/signup?promo=CODE&package=KEY&interval=year`), and the app's sign-up wizard opens its package step with it already picked (ADR-088 in hoa-autopilot). A package the app no longer offers is ignored there. The links are built by `signupHref` in `src/lib/signup.ts`, like every Start for Free link.

## Knowledge base

`/knowledge-base/` is the app's own Help, public. The topics are written in `hoa-autopilot` (`help/topics/`) and served by the API (`GET {PUBLIC_API_URL}/help-content/topics?surface=web|member-app|staff-app`, ADR-072 there). The build reads all three, puts a topic that reads differently on the web and in the apps on one page with tabs, and copies the screenshots into the site. **To change a topic, change it in hoa-autopilot, not here.** The site picks it up at its next deploy after the API has it.

What's public is decided in `src/lib/help-topics.ts`:

- Platform (internal) topics never are.
- `hostedSites` holds back everything about websites we host, including mentions in other topics, until that's open to every community.
- A topic from an area that isn't in `AREAS` is left out, with a warning in the build log. When the app gets help for a new feature, add its area there, with its feature page.

If the API can't be reached during a build (or a test copy's sandbox has no help), the pages use the saved copy in `src/data/help-snapshot.json`. It holds no pictures, so a site built during an outage has no knowledge base screenshots until the next deploy. Refresh it with `npm run help:snapshot` when you're changing the site anyway.

Every page has `HelpNotice.astro` (who the pages are for, and Start for Free) at the top of its text and ends with `HelpCta.astro` ("Get Community Autopilot for your community"). Feature pages list the topics about them.

## App Store and Google Play buttons

The Mobile apps page shows each app's store buttons from the app's public list (`GET {PUBLIC_API_URL}/public/apps`, ADR-090 in hoa-autopilot), set in the app under **Platform → Mobile apps**. Like prices, it's read at build time and again in the browser (`src/lib/apps.ts`), so adding a link needs no redeploy. A store without a link gets no button ("Coming soon to Google Play"); with no links at all the page says "Coming to the App Store and Google Play".

The buttons go to the web app's **Get the app** page (`getAppUrl`, `/get-app/<app>?store=ios|android`), not to the store: someone not signed in there goes straight on to the store, and someone signed in can hand the app their name and how they sign in, so the app asks only for their password.

## Deploying on Vercel

1. In Vercel, **Add New → Project** and import this GitLab repository (`ceruleanspheres/cap-marketing-web`). Vercel needs its GitLab integration connected to see it.
2. Framework preset: **Astro** (detected). Root directory: the repository root. Build command `npm run build`, output directory `dist`, install command `npm install`. These are also set in `vercel.json`.
3. Node.js version 22 or later (Settings → General).
4. Add the environment variables above as needed.
5. Under **Domains**, add the marketing domain (for example `communityautopilot.com` and `www.`) and follow Vercel's DNS instructions. The app stays on its own host (`app.` on DigitalOcean).

Every push to `main` deploys to production; other branches get preview deployments. `vercel.json` adds long-lived caching for hashed assets and fonts, and basic security headers.

## Still to do outside this repo

- If the canonical host ever changes, set `CANONICAL_URL` (and `PUBLIC_APP_URL` if the app moves).
- Set up the inbox for the contact email address.
- Store links on `/mobile/` once the apps are published (it says "Coming to the App Store and Google Play" until then).
- Real prices: enter them in the app under Platform → Prices and packages (monthly and yearly). Until then the pricing page explains the model without numbers.

## Search and AI assistants

- **Titles and descriptions:** each page passes `title` (gets " | Community Autopilot" added) or `fullTitle` to `Base.astro`. Feature pages use `seoTitle` in `src/data/features.ts`, written in the words people search with ("HOA violation letter software"). Keep titles under about 65 characters and descriptions under about 160.
- **Structured data:** `src/lib/seo.ts`. Every page has the Organization and WebSite; pages that pass `crumbs` get a BreadcrumbList; the home and pricing pages add the SoftwareApplication (with the cheapest package as its offer when live prices are available), and pricing adds an FAQPage from `src/data/pricing-faq.ts`. Check changes with Google's Rich Results Test.
- **`/llms.txt`:** `src/pages/llms.txt.ts`, a plain-text summary for AI assistants, built from the same data as the pages plus the live price list. New pages and facts belong in the data files, and they show up there too.
- **robots.txt:** the site's own allows everything. Cloudflare puts its managed block in front of it (blocking AI *training* crawlers such as GPTBot and ClaudeBot); AI *search* crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) and user-triggered fetchers are allowed. Change that in Cloudflare, not here.
- **404** is `noindex` and left out of the sitemap.
