import type { APIRoute } from 'astro';
import { getListings, summaryOf } from '../../lib/listings';
import { resolvePath } from '../../lib/taxonomy';

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);

export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const items = [...(await getListings())].sort((a, b) => b.data.added.getTime() - a.data.added.getTime()).slice(0, 50);
  const body = items.map((e) => {
    const r = resolvePath(e.data.category)!;
    const url = `${base}/tools/${e.data.slug}/`;
    const where = [r.category.name, r.shelf?.name, r.sub?.name].filter(Boolean).join(' › ');
    return `    <item>
      <title>${esc(`${e.data.name} — ${e.data.developer}`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${e.data.added.toUTCString()}</pubDate>
      <category>${esc(where)}</category>
      <description>${esc(`${summaryOf(e)} Feels: ${e.data.keywords.map((k) => k.k).join(', ')}.`)}</description>
    </item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Fullspectra · New &amp; weird</title>
    <link>${base}/new/</link>
    <atom:link href="${base}/new/rss.xml" rel="self" type="application/rss+xml" />
    <description>New music software added to Fullspectra: free releases, browser tools, toys, code and odd experiments.</description>
    <language>en</language>
${body}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
