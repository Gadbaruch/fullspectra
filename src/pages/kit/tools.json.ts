// Compact tool data for "Find my next tool" (src/lib/kit-core.ts), fetched only when someone finishes
// the four questions. Live listings only (fixtures never reach production builds).
import type { APIRoute } from 'astro';
import { getListings, summaryOf, hasFreeVersion, clipText, tagsOf } from '../../lib/listings';
import { priceIn } from '../../lib/currency';
import { kindOf } from '../../lib/kind';
import type { KitTool } from '../../lib/kit-core';

export const GET: APIRoute = async () => {
  const tools: KitTool[] = (await getListings()).filter((e) => e.data.status === 'approved').map((e) => {
    const d = e.data;
    return {
      s: d.slug, n: d.name, d: d.developer, c: d.category, f: d.keywords.map((k) => k.k), t: tagsOf(d), l: d.difficulty, p: [...d.platforms],
      free: hasFreeVersion(d), eur: Math.round(priceIn(d, 'EUR').value * 100) / 100, usd: d.price_usd ?? 0, ...(d.price_model === 'subscription' && { sub: true }),
      ...(d.images[0] && { img: d.images[0].src }),
      sum: clipText(summaryOf(e), 120), k: kindOf(d),
    };
  });
  return new Response(JSON.stringify(tools), { headers: { 'content-type': 'application/json' } });
};
