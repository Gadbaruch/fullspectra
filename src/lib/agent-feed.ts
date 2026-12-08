// The public, machine-readable shape of a listing, for AI assistants and other tools
// (/api/listings.json, /llms-full.txt). Pure: no Astro imports, so it can be unit-tested.

export const FEED_VERSION = 1;

export interface PublicSale { currency: 'USD' | 'EUR'; current: number; regular: number; percent_off: number; store: string; url: string; checked: string }

export interface PublicListing {
  slug: string;
  name: string;
  page: string; // our listing page
  developer: string;
  website: string; // the developer's page for the tool
  category: string; // "Effects › Reverb › Shimmer"
  category_path: string; // "effects/reverb/shimmer"
  summary: string;
  sets_it_apart: string[];
  feels: string[];
  tags: string[];
  runs_on: string[];
  formats: string[];
  price: {
    model: string; usd: number; usd_estimated?: boolean; eur: number; eur_estimated: boolean; label: string; note?: string;
    /** Editions or platform builds, each with its own price (when there's more than one). */
    options?: { label: string; platforms: string[]; usd: number; usd_estimated: boolean; eur: number; eur_estimated: boolean; note?: string }[];
  };
  sale: PublicSale[];
  level: string;
  level_reason: string;
  first_release: string;
  last_update: string;
  licence?: string;
  stores: { label: string; url: string }[];
  alternatives: string[]; // slugs, same shelf
  used_by: { who: string; what: string; source: string }[];
  demos: string[]; // YouTube URLs
  image?: string;
  added: string;
}

const line = (label: string, value: string | undefined) => (value ? `- ${label}: ${value}\n` : '');

/** One listing as compact Markdown, for /llms-full.txt. */
export function listingMarkdown(p: PublicListing, nameOf: (slug: string) => string = (s) => s): string {
  const sale = p.sale.map((s) => `${s.percent_off}% off at ${s.store} (${s.currency} ${s.current}, regular ${s.regular}, checked ${s.checked.slice(0, 10)})`).join('; ');
  return (
    `## ${p.name}\n\n` +
    `${p.summary}\n\n` +
    line('Page', p.page) +
    line('Developer', `${p.developer} (${p.website})`) +
    line('Category', p.category) +
    line('Price', `${p.price.label}${p.price.options ? ` (${p.price.options.map((o) => `${o.label} $${o.usd}`).join(', ')})` : ''}${p.price.note ? `. ${p.price.note}` : ''}`) +
    line('On sale', sale) +
    line('Runs on', p.runs_on.join(', ')) +
    line('Formats', p.formats.join(', ')) +
    line('Level', `${p.level}. ${p.level_reason}`) +
    line('Feels', p.feels.join(', ')) +
    line('Licence', p.licence) +
    line('Released', p.first_release) +
    line('Last update', p.last_update) +
    line('Alternatives', p.alternatives.map(nameOf).join(', ')) +
    line('Used by (sourced)', p.used_by.map((u) => `${u.who} (${u.what}; ${u.source})`).join('; ')) +
    (p.sets_it_apart.length ? `- What sets it apart:\n${p.sets_it_apart.map((t) => `  - ${t}\n`).join('')}` : '') +
    '\n'
  );
}
