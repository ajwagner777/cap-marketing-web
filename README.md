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
| Social preview image | `public/og.png` (1200×630) |
| Privacy policy, terms and data deletion | `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/pages/data-deletion.astro`; company name, address, dates and other facts in `src/data/legal.ts` |

Images are resized and served as WebP at build time. Each screenshot has a light and a dark version, and the page shows the one that matches the site's theme. The theme follows the visitor's system setting until they pick one with the moon/sun button.

### Screenshots

The app screenshots come from the app's demo community (`npm run seed -w @hoa/api` in `hoa-autopilot`), taken at 1440×900 at 2x, signed in as the demo users, once in each theme. To retake them, run the app with the demo seed and take the same pages again; keep the file names so the pages pick them up. Demo-only notices (the QuickBooks stand-in banner, localhost links) were removed before capture.

## Privacy policy, terms and data deletion

`/privacy/`, `/terms/` and `/data-deletion/` are drafts written for this product and still need a lawyer's review. The facts they depend on (company legal name, entity, address, effective dates, governing law, retention periods, minimum age) live in `src/data/legal.ts`. Any value still in `[SQUARE BRACKETS]` shows highlighted on the page. Once they're reviewed and filled in, set `draft: false` there to remove the draft notice at the top of all three pages.

The privacy policy names the service providers the app uses (Stripe, Postmark, Twilio, DocuPost, DigitalOcean, Firebase, the sign-in providers, QuickBooks, Vercel). Update its table when one is added or replaced.

## Environment variables

All optional. Set them in Vercel under Settings → Environment Variables.

| Variable | Default | What it does |
| --- | --- | --- |
| `SITE_URL` | `https://communityautopilot.com` | Canonical URLs, Open Graph URLs, the sitemap and robots.txt |
| `PUBLIC_APP_URL` | `https://web.communityautopilot.app` | Where "Sign in" goes, and the API the contact form posts to |
| `PUBLIC_API_URL` | `PUBLIC_APP_URL` | Where the pricing page reads live prices (`/public/pricing`) |
| `PUBLIC_CONTACT_EMAIL` | `hello@communityautopilot.com` | Shown on the site, and the contact form's fallback |
| `PUBLIC_CONTACT_FORM_KEY` | none | The public key of a Website form in the app (see below) |

## The contact form

The form on `/contact/` posts to the app's own website-form endpoint (`/features/contact_form/public/<key>/…`), the same one communities use on their sites. Messages then land in a Website form inbox in the app, with spam filtering and rate limits.

To turn it on, once the app is in production:

1. Create a community for Community Autopilot itself in the app, and turn on **Website contact form** for it.
2. Under **Website form → Setup**, add the site's origins under **Where it can appear** (for example `https://communityautopilot.com` and `https://www.communityautopilot.com`). Add topics if you like, such as "A demo", "Pricing", "Moving from another system" and "Something else"; the form shows whatever topics are set there.
3. Copy the **Public key** (`cap_pk_…`) into `PUBLIC_CONTACT_FORM_KEY` in Vercel, and redeploy.

Until a key is set, or if the endpoint can't be reached or the origin isn't listed, the form opens the visitor's email app with the message filled in, addressed to `PUBLIC_CONTACT_EMAIL`. Vercel preview URLs aren't on the allowed list, so previews use the email fallback.

## Live prices on the pricing page

`/pricing/` shows the app's current packages and feature prices, monthly and yearly, from the API's public price list (`GET {PUBLIC_API_URL}/public/pricing`; no key, any origin). The build reads it and writes the prices into the page, and the page reads it again in the browser, so a price changed in the app shows within a few minutes without a redeploy. If the list can't be reached at build time, or no prices are set yet, the page says "ask us for a price" and the browser fills prices in once it can reach them. Rendering is in `src/lib/pricing.ts`, shared by the build and the browser.

## Deploying on Vercel

1. In Vercel, **Add New → Project** and import this GitLab repository (`ceruleanspheres/cap-marketing-web`). Vercel needs its GitLab integration connected to see it.
2. Framework preset: **Astro** (detected). Root directory: the repository root. Build command `npm run build`, output directory `dist`, install command `npm install`. These are also set in `vercel.json`.
3. Node.js version 22 or later (Settings → General).
4. Add the environment variables above, at least `SITE_URL` once the domain is settled.
5. Under **Domains**, add the marketing domain (for example `communityautopilot.com` and `www.`) and follow Vercel's DNS instructions. The app stays on its own host (`app.` on DigitalOcean).

Every push to `main` deploys to production; other branches get preview deployments. `vercel.json` adds long-lived caching for hashed assets and fonts, and basic security headers.

## Still to do outside this repo

- Settle the domain, and set `SITE_URL` and `PUBLIC_APP_URL` to match.
- Set up the inbox for the contact email address.
- Store links on `/mobile/` once the apps are published (it says "Coming to the App Store and Google Play" until then).
- Real prices: enter them in the app under Platform → Prices and packages (monthly and yearly). Until then the pricing page explains the model without numbers.
