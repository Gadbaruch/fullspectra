import type { APIRoute } from 'astro';
import { publicListings } from '../lib/public-feed';
import { listingMarkdown } from '../lib/agent-feed';

// All live listings as Markdown, one section each (the llms.txt "full" convention).
export const GET: APIRoute = async () => {
  const listings = await publicListings();
  const names = new Map(listings.map((l) => [l.slug, l.name]));
  const head = `# Fullspectra: every listing\n\n> A curated guide to music software. ${listings.length} tools. Generated ${new Date().toISOString().slice(0, 10)}. Structured version: https://fullspectra.org/api/listings.json\n\n`;
  const text = head + listings.map((l) => listingMarkdown(l, (s) => names.get(s) ?? s)).join('');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
