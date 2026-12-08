import type { APIRoute } from 'astro';
import { publicListings } from '../../lib/public-feed';
import { FEED_VERSION } from '../../lib/agent-feed';
import { FEELS } from '../../lib/taxonomy';

// Every live listing as JSON, for AI assistants and other tools. Rebuilt with the site (nightly, with prices).
export const GET: APIRoute = async () => {
  const listings = await publicListings();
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
    count: listings.length,
    listings,
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
