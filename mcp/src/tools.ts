// The Fullspectra MCP tools: pure functions over the public feed (https://fullspectra.org/api/listings.json).
// No network, no Astro: the server entry points load the feed and pass it in.
import type { PublicListing } from '../../src/lib/agent-feed.ts';

export interface FeedNode { name: string; path: string; page: string; description: string; count: number }
export interface FeedCategory extends FeedNode { shelves: (FeedNode & { sub_shelves: FeedNode[] })[] }
export interface Feed { generated: string; count: number; feels: string[]; categories?: FeedCategory[]; listings: PublicListing[] }

type Cur = 'USD' | 'EUR';
type Args = Record<string, unknown>;

export class ToolError extends Error {}

// ---------- helpers ----------

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1);
const STOP = new Set(['a', 'an', 'the', 'for', 'and', 'or', 'with', 'that', 'to', 'of', 'in', 'on', 'my', 'me', 'like', 'plugin', 'plugins', 'tool', 'tools', 'app', 'apps', 'something', 'music', 'software', 'best', 'good']);

function str(a: Args, k: string): string | undefined {
  const v = a[k];
  if (v === undefined || v === null || v === '') return undefined;
  if (typeof v !== 'string') throw new ToolError(`"${k}" must be a string`);
  return v;
}
function num(a: Args, k: string): number | undefined {
  const v = a[k];
  if (v === undefined || v === null || v === '') return undefined;
  const n = typeof v === 'string' ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isFinite(n)) throw new ToolError(`"${k}" must be a number`);
  return n;
}
function bool(a: Args, k: string): boolean {
  return a[k] === true || a[k] === 'true';
}
function list(a: Args, k: string): string[] {
  const v = a[k];
  if (v === undefined || v === null || v === '') return [];
  if (typeof v === 'string') return v.split(',').map((s) => s.trim()).filter(Boolean);
  if (Array.isArray(v) && v.every((x) => typeof x === 'string')) return v as string[];
  throw new ToolError(`"${k}" must be a list of strings`);
}
function currency(a: Args): Cur {
  const c = (str(a, 'currency') ?? 'USD').toUpperCase();
  if (c !== 'USD' && c !== 'EUR') throw new ToolError('"currency" must be USD or EUR');
  return c;
}
const clampLimit = (n: number | undefined, def: number, max: number) => Math.max(1, Math.min(max, Math.round(n ?? def)));

/** Free to use: free, open source, pay-what-you-want, or a freemium tool whose free version costs nothing. */
export const isFree = (l: PublicListing) => ['free', 'open-source', 'donation'].includes(l.price.model) || (l.price.model === 'freemium' && l.price.usd === 0);

/** What it costs today in a currency: the official sale price when there is one, else the list price. */
export function priceNow(l: PublicListing, cur: Cur): number {
  const sale = l.sale.find((s) => s.currency === cur);
  if (sale) return sale.current;
  return cur === 'USD' ? l.price.usd : l.price.eur;
}

const shelfOf = (path: string) => path.split('/').slice(0, 2).join('/');
const catOf = (path: string) => path.split('/')[0];

/** Resolve a category given as a path ("effects/reverb") or a name ("Reverb", "Effects › Reverb"). */
function resolveCategory(feed: Feed, q: string): string {
  const n = norm(q).replace(/\s*(›|>|\/)\s*/g, '/').trim();
  const paths = new Set(feed.listings.map((l) => l.category_path).flatMap((p) => p.split('/').map((_, i, a) => a.slice(0, i + 1).join('/'))));
  if (paths.has(n)) return n;
  const named = new Map<string, string>();
  for (const l of feed.listings) {
    const names = l.category.split(' › ');
    const segs = l.category_path.split('/');
    names.forEach((_, i) => {
      named.set(norm(names.slice(0, i + 1).join('/')), segs.slice(0, i + 1).join('/'));
      if (!named.has(norm(names[i]))) named.set(norm(names[i]), segs.slice(0, i + 1).join('/'));
    });
  }
  const hit = named.get(n) ?? [...named.entries()].find(([k]) => k.endsWith('/' + n) || k.includes(n))?.[1];
  if (!hit) throw new ToolError(`Unknown category "${q}". Call list_categories to see the paths.`);
  return hit;
}

/** Find one listing by slug or name (exact first, then closest). */
export function findTool(feed: Feed, q: string): PublicListing {
  const n = norm(q).trim();
  const slug = n.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const exact = feed.listings.find((l) => l.slug === slug || norm(l.name) === n || norm(`${l.developer} ${l.name}`) === n);
  if (exact) return exact;
  const scored = feed.listings
    .map((l) => ({ l, s: textScore(l, words(q)) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  if (scored.length && scored[0].s >= 5) return scored[0].l;
  const close = scored.slice(0, 5).map((x) => `${x.l.name} (${x.l.slug})`);
  throw new ToolError(`No tool named "${q}" in Fullspectra.${close.length ? ` Closest: ${close.join(', ')}.` : ' Try search_tools.'}`);
}

function textScore(l: PublicListing, ws: string[]): number {
  const terms = ws.filter((w) => !STOP.has(w));
  if (!terms.length) return 0;
  const name = words(l.name), dev = words(l.developer), cat = words(l.category);
  const body = new Set(words(`${l.summary} ${l.sets_it_apart.join(' ')} ${l.tags.join(' ')}`));
  let score = 0, matched = 0;
  for (const t of terms) {
    let s = 0;
    if (name.includes(t)) s += 6; else if (name.some((w) => w.startsWith(t))) s += 3;
    if (dev.includes(t)) s += 3;
    if (l.feels.includes(t)) s += 3;
    if (cat.includes(t) || cat.some((w) => w.startsWith(t) && t.length > 3)) s += 2;
    if (body.has(t)) s += 1; else if (t.length > 4 && [...body].some((w) => w.startsWith(t))) s += 0.5;
    if (s) matched++;
    score += s;
  }
  // Prefer tools that match more of the query.
  return matched ? score * (matched / terms.length) : 0;
}

/** Compact card for result lists. */
export function card(l: PublicListing, extra: Record<string, unknown> = {}) {
  return {
    name: l.name,
    slug: l.slug,
    page: l.page,
    developer: l.developer,
    category: l.category,
    price: l.price.label,
    price_usd: l.price.usd,
    price_eur: l.price.eur,
    ...(l.sale.length && { on_sale: l.sale.map((s) => `${s.percent_off}% off: ${s.currency === 'USD' ? '$' : '€'}${s.current} (was ${s.regular}) at ${s.store}`).join('; ') }),
    feels: l.feels,
    runs_on: l.runs_on,
    formats: l.formats,
    level: l.level,
    summary: l.summary.length > 280 ? l.summary.slice(0, 277).replace(/\s+\S*$/, '') + '…' : l.summary,
    sets_it_apart: l.sets_it_apart,
    ...extra,
  };
}

interface Filters { category?: string; feels: string[]; extraWords: string[]; free: boolean; max?: number; cur: Cur; runsOn: string[]; formats: string[]; levels: string[]; onSale: boolean }

function readFilters(feed: Feed, a: Args): Filters {
  // Feels outside the vocabulary aren't an error (assistants guess): they become search words instead.
  const asked = list(a, 'feels').map((f) => norm(f).trim().replace(/\s+/g, '-'));
  const feels = asked.filter((f) => feed.feels.includes(f));
  const extraWords = asked.filter((f) => !feed.feels.includes(f));
  const cat = str(a, 'category');
  return {
    category: cat ? resolveCategory(feed, cat) : undefined,
    feels,
    extraWords,
    free: bool(a, 'free_only'),
    max: num(a, 'max_price'),
    cur: currency(a),
    runsOn: list(a, 'runs_on').map(norm),
    formats: list(a, 'formats').map(norm),
    levels: list(a, 'level').map(norm),
    onSale: bool(a, 'on_sale_only'),
  };
}

function passes(l: PublicListing, f: Filters): boolean {
  if (f.category && l.category_path !== f.category && !l.category_path.startsWith(f.category + '/')) return false;
  if (f.feels.length && !f.feels.every((k) => l.feels.includes(k))) return false;
  if (f.free && !isFree(l)) return false;
  if (f.max !== undefined && priceNow(l, f.cur) > f.max) return false;
  if (f.runsOn.length && !f.runsOn.some((p) => l.runs_on.some((r) => norm(r) === p || (p === 'mac' && r === 'macOS') || (p === 'browser' && r === 'Web') || (p === 'ipad' && r === 'iOS') || (p === 'iphone' && r === 'iOS')))) return false;
  if (f.formats.length && !f.formats.some((p) => l.formats.some((r) => norm(r) === p))) return false;
  if (f.levels.length && !f.levels.includes(l.level)) return false;
  if (f.onSale && !l.sale.some((s) => s.currency === f.cur)) return false;
  return true;
}

// ---------- tools ----------

export function searchTools(feed: Feed, a: Args) {
  const q = str(a, 'query') ?? '';
  const f = readFilters(feed, a);
  const limit = clampLimit(num(a, 'limit'), 10, 25);
  const sort = str(a, 'sort') ?? 'relevance';
  if (!['relevance', 'price', 'newest', 'discount'].includes(sort)) throw new ToolError('"sort" must be relevance, price, newest or discount');
  const ws = words(`${q} ${f.extraWords.join(' ')}`);
  const hasTerms = ws.some((w) => !STOP.has(w));
  let rows = feed.listings
    .filter((l) => passes(l, f))
    .map((l, i) => ({ l, s: hasTerms ? textScore(l, ws) : 0, i }))
    .filter((x) => !hasTerms || x.s > 0);
  const disc = (l: PublicListing) => Math.max(0, ...l.sale.map((s) => s.percent_off));
  rows.sort((x, y) =>
    sort === 'price' ? priceNow(x.l, f.cur) - priceNow(y.l, f.cur) || x.i - y.i
    : sort === 'newest' ? y.l.added.localeCompare(x.l.added) || x.i - y.i
    : sort === 'discount' ? disc(y.l) - disc(x.l) || x.i - y.i
    : y.s - x.s || x.i - y.i); // feed order = most known first
  const total = rows.length;
  rows = rows.slice(0, limit);
  return {
    total_matches: total,
    showing: rows.length,
    results: rows.map((x) => card(x.l)),
    ...(f.extraWords.length && { note: `Not in the Feels vocabulary, searched as words instead: ${f.extraWords.join(', ')}. See list_feels.` }),
    ...(total === 0 && { hint: 'Nothing matched. Try fewer filters, a broader category, or Feels from list_feels.' }),
  };
}

export function getTool(feed: Feed, a: Args) {
  const q = str(a, 'tool');
  if (!q) throw new ToolError('"tool" (a slug or name) is required');
  const l = findTool(feed, q);
  const names = new Map(feed.listings.map((x) => [x.slug, x.name]));
  return { ...l, alternatives: l.alternatives.map((s) => ({ slug: s, name: names.get(s) ?? s })) };
}

export function findAlternatives(feed: Feed, a: Args) {
  const q = str(a, 'tool');
  if (!q) throw new ToolError('"tool" (a slug or name) is required');
  const me = findTool(feed, q);
  const f = readFilters(feed, { ...a, category: undefined });
  const limit = clampLimit(num(a, 'limit'), 8, 25);
  const anyCategory = bool(a, 'any_category');
  const cheaper = bool(a, 'cheaper_only');
  const mine = priceNow(me, f.cur);
  const rows = feed.listings
    .filter((l) => l.slug !== me.slug && passes(l, f))
    .filter((l) => !cheaper || priceNow(l, f.cur) < mine)
    .map((l, i) => {
      const shared = me.feels.filter((k) => l.feels.includes(k));
      const sameShelf = shelfOf(l.category_path) === shelfOf(me.category_path);
      const sameCat = catOf(l.category_path) === catOf(me.category_path);
      const sameSub = l.category_path === me.category_path;
      // Same shelf always qualifies; elsewhere in the category (or anywhere, with any_category) needs a shared Feel.
      const ok = sameShelf || (shared.length > 0 && (sameCat || anyCategory));
      return { l, shared, ok, score: shared.length * 2 + (sameSub ? 1.5 : 0) + (sameShelf ? 3 : 0) + (sameCat ? 1 : 0), i };
    })
    .filter((x) => x.ok)
    .sort((x, y) => y.score - x.score || x.i - y.i)
    .slice(0, limit);
  return {
    tool: { name: me.name, page: me.page, category: me.category, price: me.price.label, feels: me.feels },
    scope: anyCategory ? 'same shelf first, then any category with a shared Feel' : `same shelf first (${me.category.split(' › ').slice(0, 2).join(' › ')}), then the rest of ${me.category.split(' › ')[0]} with a shared Feel`,
    results: rows.map((x) => card(x.l, { shared_feels: x.shared, price_difference: Math.round((priceNow(x.l, f.cur) - mine) * 100) / 100 })),
  };
}

export function compareTools(feed: Feed, a: Args) {
  const names = list(a, 'tools');
  if (names.length < 2 || names.length > 5) throw new ToolError('"tools" needs 2 to 5 slugs or names');
  const ls = names.map((n) => findTool(feed, n));
  const all = new Set(ls.flatMap((l) => l.feels));
  return {
    note: 'Facts side by side. Fullspectra does not pick a winner; the choice depends on the sound and workflow wanted.',
    shared_feels: [...all].filter((k) => ls.every((l) => l.feels.includes(k))),
    tools: ls.map((l) => ({
      name: l.name, page: l.page, developer: l.developer, category: l.category,
      price: l.price.label, price_usd: l.price.usd, price_eur: l.price.eur, ...(l.price.note && { price_note: l.price.note }),
      ...(l.sale.length && { on_sale: l.sale }),
      runs_on: l.runs_on, formats: l.formats, level: l.level, level_reason: l.level_reason,
      feels: l.feels, only_this_one: l.feels.filter((k) => !ls.every((x) => x.feels.includes(k))),
      sets_it_apart: l.sets_it_apart, first_release: l.first_release, last_update: l.last_update,
      ...(l.licence && { licence: l.licence }),
      used_by: l.used_by,
    })),
  };
}

export function currentSales(feed: Feed, a: Args) {
  return searchTools(feed, { ...a, on_sale_only: true, sort: str(a, 'sort') ?? 'discount', limit: num(a, 'limit') ?? 15 });
}

export function listCategories(feed: Feed) {
  if (feed.categories) return { categories: feed.categories };
  // Older feeds: derive the tree from the listings.
  const m = new Map<string, { name: string; count: number }>();
  for (const l of feed.listings) {
    const names = l.category.split(' › '), segs = l.category_path.split('/');
    segs.forEach((_, i) => {
      const p = segs.slice(0, i + 1).join('/');
      const e = m.get(p) ?? { name: names[i] ?? p, count: 0 };
      e.count++;
      m.set(p, e);
    });
  }
  return { categories: [...m.entries()].map(([path, v]) => ({ path, ...v })) };
}

export function listFeels(feed: Feed) {
  const counts = new Map(feed.feels.map((k) => [k, 0]));
  for (const l of feed.listings) for (const k of l.feels) counts.set(k, (counts.get(k) ?? 0) + 1);
  return {
    note: 'Feels describe sound and character, never quality. Pages: https://fullspectra.org/feels/<feel>/',
    feels: [...counts.entries()].filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([feel, tools]) => ({ feel, tools })),
  };
}

// ---------- definitions ----------

const filterProps = {
  category: { type: 'string', description: 'Limit to a category, shelf or sub-shelf: a path like "effects/reverb" or a name like "Reverb". See list_categories.' },
  feels: { type: 'array', items: { type: 'string' }, description: 'Feels the tool must all have (sound and character words, e.g. "warm", "glitchy", "lo-fi"). See list_feels.' },
  free_only: { type: 'boolean', description: 'Only tools you can use for free: free, open source, pay-what-you-want, or with a free version.' },
  max_price: { type: 'number', description: 'Highest price today (sale price counts) in the chosen currency.' },
  currency: { type: 'string', enum: ['USD', 'EUR'], description: 'Currency for max_price and sorting. Default USD.' },
  runs_on: { type: 'array', items: { type: 'string', enum: ['macOS', 'Windows', 'Linux', 'iOS', 'Android', 'Web', 'VR'] }, description: 'At least one of these platforms.' },
  formats: { type: 'array', items: { type: 'string', enum: ['VST3', 'AU', 'AAX', 'CLAP', 'AUv3', 'LV2', 'Standalone', 'Library'] }, description: 'At least one of these formats.' },
  level: { type: 'array', items: { type: 'string', enum: ['beginner', 'intermediate', 'advanced', 'expert'] }, description: 'Skill levels to include.' },
} as const;

const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const TOOLS = [
  {
    name: 'search_tools',
    title: 'Search music software',
    description: 'Search Fullspectra\'s curated library of music software (DAWs, synths, effects, utilities, toys, browser tools, live coding, plugin frameworks, AI music models) by words, sound (Feels), category, budget, platform, format and skill level. Returns compact cards with a link to each listing page; cite those links.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free text, e.g. "tape saturation", "granular", "Serum", "live coding in the browser".' },
        ...filterProps,
        on_sale_only: { type: 'boolean', description: 'Only tools an official store has on sale right now.' },
        sort: { type: 'string', enum: ['relevance', 'price', 'newest', 'discount'], description: 'Default relevance (then best known).' },
        limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Default 10.' },
      },
    },
    annotations: RO,
    run: searchTools,
  },
  {
    name: 'get_tool',
    title: 'Get one tool',
    description: 'Everything Fullspectra knows about one tool: summary, what sets it apart, Feels, price and current official sale, platforms, formats, level, dates, licence, stores, demos, sourced "used by" and alternatives.',
    inputSchema: { type: 'object', properties: { tool: { type: 'string', description: 'Slug or name, e.g. "valhalla-supermassive" or "Strudel".' } }, required: ['tool'] },
    annotations: RO,
    run: getTool,
  },
  {
    name: 'find_alternatives',
    title: 'Find alternatives',
    description: 'Tools similar to a given one: its own shelf first, then the rest of its category that shares a Feel, ranked by shared Feels. Use cheaper_only, free_only or max_price for budget alternatives, any_category to look across categories.',
    inputSchema: {
      type: 'object',
      properties: {
        tool: { type: 'string', description: 'Slug or name of the tool to replace.' },
        cheaper_only: { type: 'boolean', description: 'Only tools that cost less today.' },
        any_category: { type: 'boolean', description: 'Also look in other categories (needs at least one shared Feel).' },
        ...filterProps,
        limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Default 8.' },
      },
      required: ['tool'],
    },
    annotations: RO,
    run: findAlternatives,
  },
  {
    name: 'compare_tools',
    title: 'Compare tools',
    description: 'Facts for 2 to 5 tools side by side (price, platforms, formats, level, Feels, what sets each apart, dates). No winner is picked.',
    inputSchema: { type: 'object', properties: { tools: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 5, description: 'Slugs or names.' } }, required: ['tools'] },
    annotations: RO,
    run: compareTools,
  },
  {
    name: 'current_sales',
    title: 'Current sales',
    description: 'Tools an official store has priced at least 5% under its own regular price in the last 3 days, biggest discount first. Accepts the same filters as search_tools.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string' }, ...filterProps, sort: { type: 'string', enum: ['discount', 'price', 'relevance'] }, limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Default 15.' } },
    },
    annotations: RO,
    run: currentSales,
  },
  {
    name: 'list_categories',
    title: 'List categories',
    description: 'The category tree (categories, shelves, sub-shelves) with descriptions, page links and tool counts.',
    inputSchema: { type: 'object', properties: {} },
    annotations: RO,
    run: (feed: Feed) => listCategories(feed),
  },
  {
    name: 'list_feels',
    title: 'List Feels',
    description: 'The Feels vocabulary (words for sound and character, never quality) with how many tools carry each.',
    inputSchema: { type: 'object', properties: {} },
    annotations: RO,
    run: (feed: Feed) => listFeels(feed),
  },
] as const;

export const INSTRUCTIONS =
  'Fullspectra is a curated guide to music software (fullspectra.org). It never hosts downloads; every tool links to its developer and official stores. ' +
  'Use search_tools to find tools by words, sound (Feels), budget and platform; find_alternatives for "like X but cheaper/free"; compare_tools for "X vs Y"; current_sales for deals. ' +
  'Always give the user the listing page link (the "page" field) so they can see demos, prices and store links. Feels describe sound, never quality; prices are official list prices, and sales are only real, recent official ones.';

export function runTool(feed: Feed, name: string, args: Args) {
  const t = TOOLS.find((x) => x.name === name);
  if (!t) throw new ToolError(`Unknown tool "${name}"`);
  return (t.run as (f: Feed, a: Args) => unknown)(feed, args ?? {});
}
