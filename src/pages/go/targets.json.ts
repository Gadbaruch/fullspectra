import type { APIRoute } from 'astro';
import { getListings, goTargets } from '../../lib/listings';

// Static map of every outbound link, read by the /go Pages Function.
export const GET: APIRoute = async () => {
  const map: Record<string, Record<string, string>> = {};
  for (const e of await getListings()) map[e.data.slug] = goTargets(e.data);
  return new Response(JSON.stringify(map), { headers: { 'Content-Type': 'application/json' } });
};
