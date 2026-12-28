// Listings on sale now, fetched only by visitors who saved something (header hint, src/scripts/saved.ts).
import type { APIRoute } from 'astro';
import { getListings } from '../../lib/listings';
import { savedSales } from '../../lib/sales';
import type { SalesFile } from '../../lib/saved-core';

export const GET: APIRoute = async () => {
  const out: SalesFile = {};
  for (const e of await getListings()) {
    const s = e.data.status === 'approved' && savedSales(e.data.slug);
    if (s) out[e.data.slug] = s;
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
};
