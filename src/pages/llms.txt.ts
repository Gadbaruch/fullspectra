import type { APIRoute } from 'astro';
import { categories, href, FEELS } from '../lib/taxonomy';
import { publicListings } from '../lib/public-feed';
import { MCP_URL } from '../config';

const SITE = 'https://fullspectra.org';
const abs = (p: string) => new URL(p, SITE).toString();

// The index for AI assistants (https://llmstxt.org): what the site is, how it's organised, where the data is.
export const GET: APIRoute = async () => {
  const listings = await publicListings();
  const count = (prefix: string) => listings.filter((l) => l.category_path === prefix || l.category_path.startsWith(prefix + '/')).length;
  const tree = categories
    .map((c) => {
      const shelves = c.shelves
        .map((s) => `  - [${s.name}](${abs(href.shelf(c, s))}) (${count(`${c.slug}/${s.slug}`)}): ${s.description}`)
        .join('\n');
      return `- [${c.name}](${abs(href.category(c))}) (${count(c.slug)})\n${shelves}`;
    })
    .join('\n');
  const text = `# Fullspectra

> A curated guide to music software: workstations, instruments, effects, utilities, toys and code, including browser tools, live-coding languages, plugin frameworks and AI music models. Browse by what a tool is (a category tree) and by what it sounds and feels like (Feels). ${listings.length} tools. A guide, not a store: we never host downloads and link only to developers and official stores.

Each listing gives: a summary, what sets it apart from the other tools on its shelf, Feels with reasons, price (USD and EUR) and current official sales, platforms and plugin formats, skill level with a reason, release and update dates, demos, community links, alternatives on the same shelf, and "used by" credits that always cite a source.

Rules worth knowing when you quote us:
- Feels describe sound and character, never quality.
- A sale is shown only when an official store priced the tool at least 5% under its own regular price in the last 3 days.
- "Used by" appears only with a cited source.
- AI model listings state their licence.

## Data
- [All listings as JSON](${SITE}/api/listings.json): every field above, one object per tool, rebuilt nightly.
- [All listings as Markdown](${SITE}/llms-full.txt): the same, readable.
- [Sitemap](${SITE}/sitemap.xml)
${MCP_URL ? `- [MCP server](${MCP_URL}): Streamable HTTP, read-only, no sign-in. Tools: search_tools, get_tool, find_alternatives, compare_tools, current_sales, list_categories, list_feels.\n` : ''}
## Ways in
- [Free music software](${SITE}/free/): free, or with a free version
- [In your browser](${SITE}/browser/): tools that run in a web browser
- [Feels](${SITE}/feels/): ${FEELS.join(', ')}. Each has a page, e.g. ${SITE}/feels/${FEELS[0]}/
- [Developers](${SITE}/developers/)
- Listing pages: ${SITE}/tools/<slug>/

## Categories
${tree}

## Optional
- [Send us something (suggest a listing)](${SITE}/suggest/)
- [Report a problem](${SITE}/report/)
- [Use Fullspectra with AI](${SITE}/ai/): how to connect the MCP server
- [Privacy policy](${SITE}/privacy/)
- [User agreement](${SITE}/terms/): quote us freely with a link to the page; ask before republishing the catalogue
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
