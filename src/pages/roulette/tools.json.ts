// Every tool's name, kind, price and picture for the home page roulette, fetched only when a filter is set.
import type { APIRoute } from 'astro';
import { getListings } from '../../lib/listings';
import { libraryCards } from '../../lib/roulette';

export const GET: APIRoute = async () => new Response(JSON.stringify(libraryCards(await getListings())), { headers: { 'content-type': 'application/json' } });
