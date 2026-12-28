/**
 * Structured data (schema.org JSON-LD) for search engines and AI assistants.
 * Base.astro puts the Organization and WebSite on every page, plus whatever a page passes
 * in `schema` and a BreadcrumbList built from `crumbs`. Keep every fact here true to the
 * pages themselves: structured data that disagrees with the page is ignored, or worse.
 */
import { site } from '../data/site';
import { sortPackages, type PublicPricing } from './pricing';

type Json = Record<string, unknown>;

export interface Crumb { name: string; path: string }

const abs = (path: string, base: URL | string) => new URL(path, base).href;

export function orgId(base: URL | string) { return abs('/#organization', base); }

export function siteGraph(base: URL | string): Json[] {
  return [
    {
      '@type': 'Organization',
      '@id': orgId(base),
      name: site.name,
      url: abs('/', base),
      logo: { '@type': 'ImageObject', url: abs('/apple-touch-icon.png', base), width: 180, height: 180 },
      description: site.description,
      parentOrganization: { '@type': 'Organization', name: 'Cerulean Spheres LLC' },
      founder: { '@type': 'Person', name: 'Aaron Wagner' },
      areaServed: 'US',
    },
    {
      '@type': 'WebSite',
      '@id': abs('/#website', base),
      name: site.name,
      url: abs('/', base),
      inLanguage: 'en-US',
      publisher: { '@id': orgId(base) },
    },
  ];
}

export function breadcrumbs(crumbs: Crumb[], base: URL | string): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path, base),
    })),
  };
}

/**
 * The product itself. With live prices, an offer for the cheapest package, priced per home
 * per month, as the pricing page shows it. Without them, no offer rather than a made-up one.
 */
export function softwareApp(base: URL | string, pricing: PublicPricing | null): Json {
  const cheapest = pricing ? sortPackages(pricing.packages.filter((p) => p.monthly != null))[0] : undefined;
  return {
    '@type': 'SoftwareApplication',
    '@id': abs('/#software', base),
    name: site.name,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'HOA management software',
    operatingSystem: 'Web, iOS, Android',
    description: site.description,
    url: abs('/', base),
    publisher: { '@id': orgId(base) },
    audience: { '@type': 'BusinessAudience', audienceType: 'Self-managed homeowners associations and condominium associations' },
    featureList: [
      'Dues, special assessments and late fees with a ledger for every property',
      'Online payments by card or bank, paid straight to the association through its own Stripe account',
      'Violation letters by email, text or post, with automatic follow-ups, hearings and fines',
      'Board elections and resolutions with secret ballots, quorum and proxies',
      'Amenity reservations, documents, announcements, email newsletters and messages',
      'QuickBooks Online sync',
      'Native iPhone and Android apps for owners and for the board',
    ],
    ...(cheapest?.monthly
      ? {
          offers: {
            '@type': 'Offer',
            name: `${cheapest.name} package`,
            price: (cheapest.monthly / 100).toFixed(2),
            priceCurrency: (pricing!.currency || 'usd').toUpperCase(),
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: (cheapest.monthly / 100).toFixed(2),
              priceCurrency: (pricing!.currency || 'usd').toUpperCase(),
              unitText: 'home per month',
              referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'home' },
            },
            url: abs('/pricing/', base),
          },
        }
      : {}),
  };
}

export function faqPage(faqs: { q: string; a: string }[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** One script tag's worth: everything on the page in a single @graph. */
export function graph(nodes: Json[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

/** A guide. The organization is its author and publisher. */
export function article(base: URL | string, a: { title: string; description: string; path: string; image: string; published: Date; updated?: Date }): Json {
  return {
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: abs(a.path, base),
    image: abs(a.image, base),
    datePublished: a.published.toISOString().slice(0, 10),
    dateModified: (a.updated ?? a.published).toISOString().slice(0, 10),
    author: { '@id': orgId(base) },
    publisher: { '@id': orgId(base) },
    inLanguage: 'en-US',
  };
}

/** A knowledge base topic: how to do something in the app. No dates, because the app doesn't publish one per topic. */
export function helpArticle(base: URL | string, a: { title: string; description: string; path: string; image: string; section: string; audience: string; keywords: string[] }): Json {
  return {
    '@type': 'TechArticle',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: abs(a.path, base),
    image: abs(a.image, base),
    articleSection: a.section,
    ...(a.keywords.length ? { keywords: a.keywords.join(', ') } : {}),
    audience: { '@type': 'Audience', audienceType: a.audience },
    author: { '@id': orgId(base) },
    publisher: { '@id': orgId(base) },
    inLanguage: 'en-US',
  };
}
