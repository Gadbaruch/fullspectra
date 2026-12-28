// The paid tools whose store price we read every night, with any current sale. Read by the sale-email
// worker (workers/alerts/), so "on sale" and "we watch this" are decided once, here at build time.
import type { APIRoute } from 'astro';
import { getListings } from '../../lib/listings';
import { savedSales, watchOf } from '../../lib/sales';
import type { Currency } from '../../lib/currency';
import type { WatchedFile } from '../../lib/saved-core';

export const GET: APIRoute = async () => {
  const out: WatchedFile = {};
  for (const { data: d } of await getListings()) {
    const w = d.status === 'approved' && d.price_usd !== 0 && watchOf(d.slug);
    if (!w) continue;
    const sale = savedSales(d.slug);
    out[d.slug] = { n: d.name, d: d.developer, w: Object.keys(w) as Currency[], ...(sale && { sale }) };
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
};
