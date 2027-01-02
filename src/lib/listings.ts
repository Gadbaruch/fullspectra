import { getCollection, type CollectionEntry } from 'astro:content';
import { priceIn, bothCurrencies, SYMBOL, type Currency } from './currency';
import { CURRENT_SCHEMA, type Place, type Link } from '../content.config';
import { devSlug, tinyId, TAG_FEEL, THIS_YEAR } from './filter-core';
import { lintListing } from './listing-lint';
import { categories, resolvePath, FEELS, type Category, type Shelf, type SubShelf } from './taxonomy';

type Raw = CollectionEntry<'listings'>;
/** A listing with its developer's defaults filled in (developer note, platforms note, community links). */
export type Listing = Omit<Raw, 'data'> & {
  data: Omit<Raw['data'], 'community'> & { community: { places: Place[]; channels: Link[]; sentiment?: string } };
};

let cache: Listing[] | null = null;
let devCache = new Map<string, Developer>();
let devFirst = new Map<string, number>();
let warned = false;

/** Approved listings (plus drafts in `astro dev`, for curator review; never in builds), sorted by "most known" (rank, then use on record, then name). Logs build warnings once. */
export async function getListings(): Promise<Listing[]> {
  // Cache only for builds; in dev, edited listings must show up on reload.
  if (cache && import.meta.env.PROD) return cache;
  const devs = new Map((await getCollection('developers')).map((e) => [e.id, e.data]));
  // v14: fields a listing leaves out come from its developer's entry in developers.yaml.
  const all: Listing[] = (await getCollection('listings')).map((e) => {
    const dev = devs.get(devSlug(e.data.developer));
    const c = e.data.community;
    return {
      ...e,
      data: {
        ...e.data,
        developer_note: e.data.developer_note ?? dev?.note,
        platforms_note: e.data.platforms_note || (e.data.platforms_note === '' ? undefined : dev?.platforms_note),
        community: { places: c.places ?? dev?.community?.places ?? [], channels: c.channels ?? dev?.community?.channels ?? [], sentiment: c.sentiment },
      },
    };
  });
  const warnings: string[] = [];
  const seen = new Map<string, string>();
  for (const e of all) {
    const d = e.data;
    if (seen.has(d.slug)) throw new Error(`listings: duplicate slug "${d.slug}" in ${e.id} and ${seen.get(d.slug)}`);
    seen.set(d.slug, e.id);
    // Rejected listings never show on the site, so they don't need backfilling.
    if (!d.fixture && d.status !== 'rejected' && d.schema_version < CURRENT_SCHEMA) warnings.push(`${e.id}: schema_version ${d.schema_version} < ${CURRENT_SCHEMA} (needs backfill)`);
    const off = d.keywords.map((k) => k.k).filter((k) => !FEELS.includes(k));
    if (!d.fixture && off.length) warnings.push(`${e.id}: keywords not in the Feels list: ${off.join(', ')}`);
    if (!d.fixture && d.status === 'approved') for (const w of lintListing(d)) warnings.push(`${e.id}: ${w}`);
  }
  // Differentiators go stale when a shelf gains a tool: warn when a peer went live after the last check.
  const live = all.filter((e) => e.data.status === 'approved' && !e.data.fixture);
  for (const e of live) {
    if (!e.data.differentiators.length) continue;
    const checked = (e.data.peers_checked ?? e.data.added).getTime();
    const newer = live.filter((x) => x !== e && x.data.category === e.data.category && x.data.added.getTime() > checked).map((x) => x.data.slug);
    if (newer.length) warnings.push(`${e.id}: differentiators not checked against new shelf peers: ${newer.join(', ')} (re-check, then set peers_checked)`);
  }
  const untidy = all.filter((e) => e.data.differentiators.some((x) => x.vs) || e.body?.includes('for curators')).map((e) => e.id);
  if (untidy.length) warnings.push(`${untidy.length} listing(s) in the old layout (vs lists or notes in the file): run npm run tidy (${untidy.slice(0, 5).join(', ')}…)`);
  if (warnings.length && !warned) console.warn(`\n[fullspectra] ${warnings.length} listing warning(s):\n  - ${warnings.join('\n  - ')}\n`);
  warned = true;
  devFirst = new Map();
  for (const e of all) {
    const k = devSlug(e.data.developer), y = Number(e.data.first_release.slice(0, 4));
    if (y && !(devFirst.get(k)! <= y)) devFirst.set(k, y);
  }
  devCache = new Map([...devs].map(([id, data]) => [id, { ...data, slug: id }]));
  cache = all.filter((e) => e.data.status === 'approved' || (import.meta.env.DEV && e.data.status === 'draft')).sort(byKnown);
  return cache;
}

export function byKnown(a: Listing, b: Listing) {
  // Real listings always outrank dev fixtures.
  if (a.data.fixture !== b.data.fixture) return a.data.fixture ? 1 : -1;
  const ra = a.data.rank ?? Infinity;
  const rb = b.data.rank ?? Infinity;
  if (ra !== rb) return ra - rb;
  return useScore(b) - useScore(a) || a.data.name.localeCompare(b.data.name);
}
/** How widely used a tool is on record: industry staples, then notable use, then how many sourced users. Never opinion or price. */
function useScore({ data: d }: Listing) {
  const use = d.industry_use.toLowerCase();
  return (use === 'staple' ? 200 : use === 'used by notable artists' ? 100 : 0) + Math.min(99, d.used_by.length);
}

/** Listings filed at or below a taxonomy node, including ones that are `also_in` it. */
export function under(list: Listing[], c: Category, s?: Shelf, x?: SubShelf) {
  const prefix = [c.slug, s?.slug, x?.slug].filter(Boolean).join('/');
  const at = (p: string) => p === prefix || p.startsWith(prefix + '/');
  return list.filter((e) => at(e.data.category) || e.data.also_in.some(at));
}

/** Top 3 for card image strips: ones with a product image first (a placeholder never leads), then featured, then most known. */
export function topThree(list: Listing[], n = 3) {
  return [...list]
    .sort((a, b) => Number(a.data.fixture) - Number(b.data.fixture) || Number(b.data.images.length > 0) - Number(a.data.images.length > 0) || Number(b.data.featured) - Number(a.data.featured) || byKnown(a, b))
    .slice(0, n);
}

/** Cross-category tags: the listing's own `tags`, plus ones that follow from other fields. */
export function tagsOf(d: Listing['data']): string[] {
  const t = new Set<string>(d.tags);
  for (const [tag, feel] of Object.entries(TAG_FEEL)) if (d.keywords.some((k) => k.k === feel)) t.add(tag);
  if (d.industry_use === 'staple') t.add('staple');
  if (d.price_model === 'open-source') t.add('open-source');
  if (d.category.startsWith('code/ai-music-models')) t.add('ai');
  return [...t];
}

/** Years a developer can be "young": started this recently or later, it counts as a new project. */
export const YOUNG_YEARS = 6;

/** When a developer started: `founded`, else the earliest first release among its listings. */
function devSince(slug: string): number | undefined {
  return devCache.get(slug)?.founded ?? devFirst.get(slug);
}

/**
 * Fringe ↔ mainstream (index into SCENES), from who makes the tool and how widely it's used:
 * the developer's size (one person → fringe, small team → indie, mid-size → established, 100+ → big company),
 * or, with no size on record, its kind (research → fringe; indie, startup, open-source → indie; company → established).
 * With no notable use, a small team or one person that started in the last YOUNG_YEARS, or a small
 * open-source project, is fringe.
 * Mainstream: an industry standard whoever makes it, or a big company's tool used by notable artists.
 * Otherwise a tool used by notable artists is at least indie.
 * Needs getListings() to have run (it loads the developers).
 */
export function sceneOf(d: Listing['data']): number {
  const slug = devSlug(d.developer);
  const use = d.industry_use.toLowerCase();
  const n = makerScene(slug);
  if (use === 'staple') return 4;
  if (use.startsWith('used by')) return n === 3 ? 4 : Math.max(sizeScene(slug), 1);
  return n;
}

/** Where a developer sits on the scale by who they are, before any one tool's use: size or kind,
 *  and a young or volunteer-run open-source small team counts as fringe. */
export function makerScene(slug: string): number {
  const n = sizeScene(slug);
  return n <= 1 && (isYoung(slug) || devCache.get(slug)?.kind === 'open-source') ? 0 : n;
}
function sizeScene(slug: string): number {
  const dev = devCache.get(slug);
  const bySize = { solo: 0, small: 1, medium: 2, large: 3 } as const;
  const byKind = { research: 0, indie: 1, startup: 1, 'open-source': 1, company: 2 } as const;
  return dev?.size ? bySize[dev.size] : dev ? byKind[dev.kind] : 1;
}
const isYoung = (slug: string) => (devSince(slug) ?? 0) >= THIS_YEAR - YOUNG_YEARS;

/** One line on why a tool sits where it does on the fringe ↔ mainstream scale. */
export function sceneWhy(d: Listing['data']): string {
  const slug = devSlug(d.developer);
  const dev = devCache.get(slug);
  let who = dev?.size ? `${d.developer}: ${DEV_SIZE_WHO[dev.size]}` : dev ? `${d.developer}: ${DEV_KIND_LABEL[dev.kind].toLowerCase()}` : d.developer;
  const since = devSince(slug);
  if (since && isYoung(slug)) who += `, started in ${since}`;
  if (dev?.kind === 'open-source' && (!dev.size || dev.size === 'small')) who += ' (volunteer-run)';
  const use = d.industry_use.toLowerCase();
  return use === 'staple' ? `${who}; an industry standard.` : use.startsWith('used by') ? `${who}; used by notable artists.` : `${who}.`;
}
const DEV_SIZE_WHO = { solo: 'one person', small: 'a small team', medium: 'a mid-size company', large: 'a large company' } as const;

/** Price options with the platforms each applies to, in both currencies (euros estimated when not official). */
export function priceOptions(d: Listing['data']) {
  return (d.prices ?? []).map((o) => ({
    label: o.label,
    note: o.note,
    runs: o.platforms ?? [...d.platforms],
    ...bothCurrencies(o.usd, o.eur),
  }));
}

/** Compact option data for the filters: [platforms, usd, eur] per option (empty when one price). */
export const filterOpts = (d: Listing['data']) => priceOptions(d).map((o) => ({ l: o.label, r: o.runs, u: o.usd.value, e: o.eur.value }));

/** The cheapest option's label (shown under a "From" price), or undefined for a single price. */
export const cheapestOption = (d: Listing['data']) => {
  const o = priceOptions(d);
  return o.length ? o.reduce((a, b) => (b.usd.value < a.usd.value ? b : a)) : undefined;
};

/** Compact per-tool filter data for card grids (see scripts/shelf.ts). */
/** `dup`: this card isn't the tool's home and the page shows it there too, so totals skip it here. */
export const cardData = (items: Listing[], dup: (e: Listing) => boolean) => JSON.stringify(items.map((e) => (dup(e) ? { ...filterData(e), dup: 1 } : filterData(e))));
export function filterData(e: Listing) {
  const d = e.data;
  const eur = priceIn(d, 'EUR').value;
  const tags = tagsOf(d);
  // A tag with a matching Feel (Experimental, Generative…) counts as that Feel, so both filters find the same tools.
  const feels = [...new Set([...d.keywords.map((k) => k.k), ...tags.flatMap((t) => TAG_FEEL[t] ?? [])])];
  return { id: tinyId(d.slug), tags, inst: d.instrument, dev: devSlug(d.developer), price: d.price_usd, usd: d.price_usd, eur, opts: filterOpts(d), level: d.difficulty, year: Number(d.first_release.slice(0, 4)), runs: d.platforms, fmt: d.formats, scene: sceneOf(d), feels };
}


export function totalCount(list: Listing[]) {
  return new Set(categories.flatMap((c) => under(list, c))).size; // a tool also_in another category counts once
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtYearMonth(s: string) {
  const [y, m] = s.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

export const LEVEL_LABEL = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', expert: 'Expert' } as const;
export const LEVEL_COLOR = { beginner: '#7EE08A', intermediate: '#F2E28A', advanced: '#FFB98F', expert: '#FF7F7F' } as const;

/** Price text in USD or EUR. EUR uses the official euro price, else an estimate marked "≈". */
export function priceLabel(d: Listing['data'], cur: Currency = 'USD') {
  if (d.price_model === 'free' || d.price_model === 'open-source') return 'Free';
  if (d.price_model === 'donation') return 'Pay what you want';
  const { value, estimated } = priceIn(d, cur);
  const n = `${estimated ? '≈' : ''}${SYMBOL[cur]}${value % 1 ? value.toFixed(2) : value}`;
  if (d.price_model === 'freemium' || d.price_model === 'subscription') return d.price_usd === 0 ? (d.price_model === 'freemium' ? 'Freemium' : 'Free + subscription') : `From ${n}`;
  return d.price_from ? `From ${n}` : n;
}

/** Costs nothing: free, open source or pay what you want. */
export const isFree = (d: Listing['data']) => d.price_usd === 0 && ['free', 'open-source', 'donation'].includes(d.price_model);
/** Free, or with a free version to keep using. A subscription at $0 has a free tier (schema rule since 13 Dec 2026: trial-only subscriptions carry their cheapest plan's price). */
export const hasFreeVersion = (d: Listing['data']) => isFree(d) || (d.price_usd === 0 && (d.price_model === 'freemium' || d.price_model === 'subscription'));

/** The summary's first sentence: what the tool is, whole rather than cut off. `rest` is what follows it. */
export function splitSummary(e: Listing): { lead: string; rest: string } {
  const s = summaryOf(e).replace(/\s+/g, ' ').trim();
  // Very short openers ("A spectral phaser plugin.") keep the next sentence too. A sentence ends at . ! or ? before a space and a capital; not after "e.g.", "vs." or an initial ("J. Chowning").
  for (const m of s.matchAll(/[.!?]["”’)]?(?= ["“‘(]?[A-Z0-9])/g)) {
    const end = m.index + m[0].length;
    if (end < 60 || /(?:\b(?:e\.g|i\.e|vs|feat|approx|no|dr|mr|ms|st|inc|ltd)|\b[A-Z])\.$/i.test(s.slice(0, end))) continue;
    return { lead: s.slice(0, end), rest: s.slice(end + 1) };
  }
  return { lead: s, rest: '' };
}
export const leadOf = (e: Listing) => splitSummary(e).lead;

/** The public summary: the text under `## Summary`, up to the next heading or the curator marker. */
export function summaryOf(e: Listing): string {
  return e.body?.match(/##\s*Summary\s+([\s\S]*?)(?=\n##\s|\n<!--|$)/)?.[1].trim() ?? '';
}

const LONG_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (d: Date) => `${d.getUTCDate()} ${LONG_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

/** Every keyword in use, with the listings that carry it. */
export function keywordIndex(list: Listing[]) {
  const m = new Map<string, Listing[]>();
  for (const e of list) for (const { k } of e.data.keywords) m.set(k, [...(m.get(k) ?? []), e]);
  return m;
}

export type Developer = CollectionEntry<'developers'>['data'] & { slug: string };
let onlySites: Promise<Map<string, string>> | undefined;
/** Sites of makers with just one tool listed, by developer slug. Worked out once per build. */
export function onlyToolSites(): Promise<Map<string, string>> {
  return (onlySites ??= (async () => {
    const all = await getListings();
    const n = new Map<string, number>();
    for (const e of all) { const id = devSlug(e.data.developer); n.set(id, (n.get(id) ?? 0) + 1); }
    return new Map([...(await getDevelopers(all))].flatMap(([id, d]) => (n.get(id) === 1 && d.site ? [[id, d.site] as const] : [])));
  })());
}
export const DEV_KIND_LABEL = { indie: 'Indie', company: 'Company', startup: 'Startup', 'open-source': 'Open source', research: 'Research' } as const;
export const DEV_KIND_COLOR = { indie: '#8EEBCB', company: '#9FB6FF', startup: '#FFB98F', 'open-source': '#B79CFF', research: '#F2E28A' } as const;
export const DEV_SIZE_LABEL = { solo: 'One person', small: 'Small team', medium: 'Mid-size', large: 'Large' } as const;

/** Developer facts from data/developers.yaml, by slug. Warns (once) about listing developers with no entry. */
export async function getDevelopers(listings: Listing[]): Promise<Map<string, Developer>> {
  const m = new Map<string, Developer>();
  for (const e of await getCollection('developers')) {
    if (e.id !== devSlug(e.data.name)) throw new Error(`developers.yaml: key "${e.id}" should be "${devSlug(e.data.name)}" for "${e.data.name}"`);
    m.set(e.id, { ...e.data, slug: e.id });
  }
  const missing = [...new Set(listings.filter((e) => !e.data.fixture).map((e) => e.data.developer))].filter((n) => !m.has(devSlug(n)));
  if (missing.length && !devWarned) console.warn(`\n[fullspectra] developers with no entry in data/developers.yaml: ${missing.join(', ')}\n`);
  devWarned = true;
  return m;
}
let devWarned = false;

/** Meta-description length: cut at the last sentence end, else the last word, within `max` characters. */
export function clipText(s: string, max = 158): string {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]$/, '') + '…';
}

/** Search title for a tool: "Arcade by Output · Samplers", shortened to fit about 60 characters with the site name. */
export function toolTitle(name: string, developer: string, node?: string): string {
  const dev = developer.trim();
  const byDev = !dev || name.toLowerCase().startsWith(dev.toLowerCase()) || dev.toLowerCase() === name.toLowerCase() ? name : `${name} by ${dev}`;
  const room = 60 - ' · Fullspectra'.length;
  for (const t of [node && `${byDev} · ${node}`, byDev, name]) if (t && t.length <= room) return t;
  return name;
}
