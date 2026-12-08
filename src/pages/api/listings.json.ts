import type { APIRoute } from 'astro';
import { publicListings } from '../../lib/public-feed';
import { FEED_VERSION } from '../../lib/agent-feed';
import { FEELS, categories, href } from '../../lib/taxonomy';

const SITE = 'https://fullspectra.org';
const page = (p: string) => new URL(p, SITE).toString();

// Every live listing as JSON, for AI assistants and other tools. Rebuilt with the site (nightly, with prices).
export const GET: APIRoute = async () => {
  const listings = await publicListings();
  const count = (path: string) => listings.filter((l) => l.category_path === path || l.category_path.startsWith(path + '/')).length;
  const tree = categories.map((c) => ({
    name: c.name, path: c.slug, page: page(href.category(c)), description: c.card_description, count: count(c.slug),
    shelves: c.shelves.map((s) => ({
      name: s.name, path: `${c.slug}/${s.slug}`, page: page(href.shelf(c, s)), description: s.description, count: count(`${c.slug}/${s.slug}`),
      sub_shelves: s.sub_shelves.map((x) => ({ name: x.name, path: `${c.slug}/${s.slug}/${x.slug}`, page: page(href.sub(c, s, x)), description: x.description, count: count(`${c.slug}/${s.slug}/${x.slug}`) })),
    })),
  }));
  const body = {
    name: 'Fullspectra',
    description: 'A curated guide to music software: workstations, instruments, effects, utilities, toys and code. We never host downloads; links go to developers and official stores.',
    version: FEED_VERSION,
    generated: new Date().toISOString(),
    docs: 'https://fullspectra.org/llms.txt',
    notes: [
      'Feels describe sound and character, never quality.',
      'Prices are list prices from the developer; eur_estimated means converted from USD.',
      'sale is only present when an official store priced it at least 5% under its own regular price within the last 3 days.',
      'used_by entries always carry a source.',
    ],
    feels: FEELS,
    categories: tree,
    count: listings.length,
    listings,
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
