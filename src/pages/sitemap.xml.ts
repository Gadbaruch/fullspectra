import type { APIRoute } from 'astro';
import { categories, href } from '../lib/taxonomy';
import { getListings, keywordIndex } from '../lib/listings';
import { getLists, listHref } from '../lib/lists';
import { getGuides, learnHref } from '../lib/guides';

export const GET: APIRoute = async ({ site }) => {
  const all = (await getListings()).filter((e) => !e.data.fixture);
  const lists = await getLists();
  const guides = [...(await getGuides()).keys()].map(learnHref);
  const paths = [
    '/', '/free/', '/browser/', '/feels/', '/lists/', ...lists.map((l) => listHref(l.slug)), '/developers/', '/suggest/', '/report/', '/ai/', '/privacy/', '/terms/', '/kit/',
    ...categories.flatMap((c) => [href.category(c), ...c.shelves.flatMap((s) => [href.shelf(c, s), ...s.sub_shelves.map((x) => href.sub(c, s, x))])]),
    ...guides,
    ...all.map((e) => href.tool(e.data.slug)),
    ...[...keywordIndex(all).keys()].map((k) => `/feels/${k}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
