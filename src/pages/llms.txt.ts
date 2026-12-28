/**
 * /llms.txt (https://llmstxt.org): a plain summary of the site for AI assistants and agents,
 * built from the same data as the pages, so it can't drift from them. Prices come from the
 * app's public price list at build time; without it, it points to the pricing page instead.
 */
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { features, groups, included } from '../data/features';
import { competitors, us } from '../data/compare';
import { pricingFaqs } from '../data/pricing-faq';
import { fetchPricing, sortPackages, money, rateText } from '../lib/pricing';
import { buildTrial, trialText, signupHref } from '../lib/signup';
import { publishedGuides } from '../lib/guides';
import { helpTopics, topicPath, SECTIONS } from '../lib/help';
import { onboarding } from '../data/onboarding';

export const GET: APIRoute = async ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const pricing = await fetchPricing(site.apiUrl);
  const trial = await buildTrial();
  const [guides, topics] = await Promise.all([publishedGuides(), helpTopics()]);
  const offer = trialText(trial);
  const packages = pricing ? sortPackages(pricing.packages.filter((p) => p.monthly != null || p.yearly != null)) : [];

  const priceLines = packages.length
    ? packages.map((p) => {
        const parts = [p.monthly != null ? `${money(p.monthly)} per home per month` : null, p.yearly != null ? `${money(p.yearly)} per home per year` : null].filter(Boolean);
        return `- ${p.name}: ${parts.join(', or ')}. ${p.description}`.trim();
      })
    : ['- Every price is published on the pricing page.'];
  const usage = (pricing?.usage ?? [])
    .map((u) => (u.rate != null ? `- ${u.name}: ${rateText(u.rate)} per ${u.unit}` : u.from != null ? `- ${u.name}: ${money(u.from)} for a one-page First Class letter (see the pricing page for Standard, Priority and other options)` : null))
    .filter(Boolean);

  const body = `# ${site.name}

> ${site.name} is HOA management software for self-managed homeowners associations and condominium associations, run by volunteer boards and small offices. It handles dues and assessments, online payments straight to the association's own bank, violation letters, voting, amenity reservations, documents, messages and email, with native iPhone and Android apps for owners and for the board. It's priced per home, and a community can sign up and set itself up without a sales call.

Made by Cerulean Spheres LLC (Arizona, USA). The web app is at ${site.appUrl}. Facts below are generated from this website's own pages and the app's public price list${pricing ? ` (prices as of ${pricing.asOf.slice(0, 10)})` : ''}.

## Key facts

- Who it's for: self-managed HOAs and condo associations, from a few dozen homes to several hundred, run by a volunteer board or a small office.
- Pricing: per home (lot or unit), by package or feature by feature, billed monthly or yearly. There's no charge per person: every owner, board member and staff member can use the web and mobile apps.${offer ? `\n- Free trial: ${offer}, no card needed to begin.` : ''}
- Onboarding: ${onboarding.line}. No charge, on every plan.
- Owner payments: ${us.payouts}.
- Card fees: ${us.cardFee}. Bank (ACH) fees: ${us.bankFee}.
- Mobile apps: ${us.apps}.
- Accounting: ${us.books}.
- Violations: ${us.violations}.
- Voting: ${us.voting}.
- Letters by post: ${us.mail}.
- Security: ${us.security}. Hosting, encryption, access, independent testing and the subprocessor list: ${url('/trust/')}
- Websites: ${us.website}.

## Prices

${priceLines.join('\n')}
${usage.length ? `\nMessages and letters the community sends are billed by use:\n${usage.join('\n')}\n` : ''}
Full price list and calculator: ${url('/pricing/')}

## Features

${(Object.keys(groups) as (keyof typeof groups)[])
  .map((g) => `### ${groups[g].name}\n\n${features.filter((f) => f.group === g).map((f) => `- [${f.name}](${url(`/features/${f.slug}/`)}): ${f.summary}`).join('\n')}`)
  .join('\n\n')}

### Included in every plan

${included.map((x) => `- ${x.name}: ${x.text}`).join('\n')}

## Comparisons

Honest side-by-side pages with the software self-managed boards look at most. Other products' details come from their own websites, with the date they were read, and each page says when the other product may suit a community better.

${competitors.map((c) => `- [${c.slug === 'spreadsheets' ? 'Community Autopilot vs spreadsheets and email' : `Community Autopilot vs ${c.name}`}](${url(`/compare/${c.slug}/`)}): ${c.summary}`).join('\n')}

${guides.length ? `## Guides

Plain answers for volunteer boards, each starting with a short answer.

${guides.map((g) => `- [${g.data.title}](${url(`/guides/${g.id}/`)}): ${g.data.answer}`).join('\n')}

` : ''}## Knowledge base

Help for people already using ${site.name}: owners, boards and staff. It describes exactly what each feature does.

${SECTIONS.map((s) => `### ${s.title}\n\n${topics.filter((t) => t.section === s.key).map((t) => `- [${t.title}](${url(topicPath(t))}): ${t.summary}`).join('\n')}`).join('\n\n')}

## Pricing questions

${pricingFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Pages

- [Home](${url('/')})
- [All features](${url('/features/')})
- [Pricing](${url('/pricing/')})
- [Mobile apps](${url('/mobile/')}): the member app and the staff app for iPhone and Android
- [Guides](${url('/guides/')}): how-tos and buying guides for self-managed HOA boards
- [Knowledge base](${url('/knowledge-base/')}): help for communities using Community Autopilot
- [About](${url('/about/')})
- [Contact](${url('/contact/')})
- [Start for Free](${signupHref(site.appUrl, trial)})

## Optional

- [Privacy policy](${url('/privacy/')})
- [Terms of service](${url('/terms/')})
- [Data deletion policy](${url('/data-deletion/')})
`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
