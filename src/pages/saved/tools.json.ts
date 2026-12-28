// Every live listing, just enough to draw the wish list (/saved/), fetched only there. Also the check
// that slugs in a shared link are real.
import type { APIRoute } from 'astro';
import { getListings, priceLabel } from '../../lib/listings';
import { savedSales, watchOf } from '../../lib/sales';
import { kindOf } from '../../lib/kind';
import type { SavedTool } from '../../lib/saved-core';

export const GET: APIRoute = async () => {
  const tools: SavedTool[] = (await getListings()).filter((e) => e.data.status === 'approved').map(({ data: d }) => {
    const w = watchOf(d.slug), sale = savedSales(d.slug);
    return {
      s: d.slug, n: d.name, d: d.developer, k: kindOf(d), usd: priceLabel(d, 'USD'), eur: priceLabel(d, 'EUR'),
      ...(d.images[0] && { img: d.images[0].src }), ...(d.price_usd === 0 && { free: true as const }), ...(w && { w }), ...(sale && { sale }),
    };
  });
  return new Response(JSON.stringify(tools), { headers: { 'content-type': 'application/json' } });
};
