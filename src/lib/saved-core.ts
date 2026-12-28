// The wish list: pure logic, no DOM (tests/saved.test.ts). The list lives only in the visitor's
// browser, localStorage `fs-saved`: [{ s: slug, d: 'YYYY-MM-DD' }], newest last.
// What counts as a sale is decided at build time by saleFor() (src/lib/prices.ts); here we only drop
// a sale once its `until` day has passed, as Base.astro does for sales printed in the page.
import type { Currency } from './currency';

export const SAVED_KEY = 'fs-saved';
/** Sales the visitor has already looked at on /saved/, so the header hint doesn't nag. */
export const SEEN_KEY = 'fs-saved-seen';
export const MAX_SAVED = 500;
export const SAVED_PATH = '/saved/';

export interface SavedItem { s: string; d: string }
/** One currency's current sale, ready to show. */
export interface SavedSale { now: number; was: number; pct: number; store: string; url: string; on?: string; checked: string; until: string }
export type Sales = Partial<Record<Currency, SavedSale>>;
/** /saved/sales.json: listings with a current sale. */
export type SalesFile = Record<string, Sales>;
/** Which store price we read, and until which day that reading counts as recent. */
export interface Watch { store: string; checked: string; until: string }
/** /saved/watched.json: the paid tools whose store price we read, for the sale emails (workers/alerts/). `w`: in which currencies. */
export type WatchedFile = Record<string, { n: string; d: string; w: Currency[]; sale?: Sales }>;
/** /saved/tools.json: every live listing, short keys because there are thousands. */
export interface SavedTool {
  s: string; n: string; d: string; k: string; img?: string; usd: string; eur: string; free?: true;
  w?: Partial<Record<Currency, Watch>>; sale?: Sales;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
export const isSlug = (x: unknown): x is string => typeof x === 'string' && x.length <= 120 && SLUG.test(x);

/** Reads the stored list. Anything broken or edited by hand is dropped, never thrown. */
export function parseSaved(raw: string | null | undefined): SavedItem[] {
  let json: unknown;
  try { json = JSON.parse(raw ?? '[]'); } catch { return []; }
  if (!Array.isArray(json)) return [];
  const out = new Map<string, SavedItem>();
  for (const x of json as Array<Partial<SavedItem> | null>) {
    if (!x || !isSlug(x.s) || out.has(x.s)) continue;
    out.set(x.s, { s: x.s, d: typeof x.d === 'string' && DAY.test(x.d) ? x.d : '' });
  }
  return [...out.values()].slice(0, MAX_SAVED);
}

export const hasSaved = (list: SavedItem[], slug: string) => list.some((x) => x.s === slug);
export const withoutSaved = (list: SavedItem[], slug: string) => list.filter((x) => x.s !== slug);

/** Adds tools that aren't there yet; what is already saved keeps its date. Stops at MAX_SAVED. */
export function withSaved(list: SavedItem[], slugs: string[], today: string): SavedItem[] {
  const have = new Set(list.map((x) => x.s));
  const add = [...new Set(slugs)].filter((s) => isSlug(s) && !have.has(s)).map((s) => ({ s, d: today }));
  return [...list, ...add].slice(0, Math.max(MAX_SAVED, list.length));
}

/** The link that carries a list. The slugs sit after `#`, which browsers never send to a server. */
export const listHash = (slugs: string[]) => `#list=${slugs.join(',')}`;

/** Slugs from such a link, or undefined when the address carries no list. Not checked against listings yet. */
export function parseListHash(hash: string): { slugs: string[]; bad: number } | undefined {
  const m = /^#?list=(.*)$/s.exec(hash);
  if (!m) return undefined;
  let text = m[1];
  try { text = decodeURIComponent(text); } catch { /* a broken escape: the slug check drops it */ }
  const parts = [...new Set(text.split(',').map((x) => x.trim()).filter(Boolean))];
  const good = parts.filter(isSlug);
  return { slugs: good.slice(0, MAX_SAVED), bad: parts.length - good.length };
}

/** Splits slugs into real listings and unknown ones. */
export function splitKnown(slugs: string[], known: { has(s: string): boolean }) {
  return { known: slugs.filter((s) => known.has(s)), unknown: slugs.filter((s) => !known.has(s)) };
}

/** The sale to show today in this currency, if any. */
export function liveSale(sales: Sales | undefined, cur: Currency, today: string): SavedSale | undefined {
  const s = sales?.[cur];
  return s && s.until >= today ? s : undefined;
}

/** The store reading behind "we check this price", while it is recent. */
export function liveWatch(t: SavedTool, cur: Currency, today: string): Watch | undefined {
  const w = t.w?.[cur];
  return w && w.until >= today ? w : undefined;
}

/** Sales first, biggest discount first; then the most recently saved. */
export function orderSaved(list: SavedItem[], tools: Map<string, SavedTool>, cur: Currency, today: string): SavedTool[] {
  return list
    .map((x, i) => ({ t: tools.get(x.s), i }))
    .filter((x): x is { t: SavedTool; i: number } => !!x.t)
    .map((x) => ({ ...x, pct: liveSale(x.t.sale, cur, today)?.pct ?? 0 }))
    .sort((a, b) => b.pct - a.pct || b.i - a.i)
    .map((x) => x.t);
}

const saleKey = (slug: string, s: SavedSale) => `${slug}@${s.now}`;

/** Saved tools on sale right now, in this currency. */
export const savedOnSale = (list: SavedItem[], sales: SalesFile, cur: Currency, today: string) =>
  list.filter((x) => liveSale(sales[x.s], cur, today));

/** For the header hint: on sale, saved on an earlier day, and not yet looked at on /saved/. */
export const newOnSale = (list: SavedItem[], sales: SalesFile, seen: string[], cur: Currency, today: string) =>
  savedOnSale(list, sales, cur, today).filter((x) => x.d !== today && !seen.includes(saleKey(x.s, sales[x.s][cur]!)));

/** Marks the sales just shown as seen, forgetting ones that are over (in the currency shown). */
export const markSeen = (list: SavedItem[], sales: SalesFile, cur: Currency, today: string) =>
  savedOnSale(list, sales, cur, today).map((x) => saleKey(x.s, sales[x.s][cur]!));

export function parseSeen(raw: string | null | undefined): string[] {
  try { const j = JSON.parse(raw ?? '[]'); return Array.isArray(j) ? j.filter((x) => typeof x === 'string') : []; } catch { return []; }
}

/** Set in this browser once sale emails are confirmed: which tools and currency they cover. Never the address. */
export const ALERTS_KEY = 'fs-alerts';
export interface AlertsOn { cur: Currency; slugs: string[] }
export function parseAlerts(raw: string | null | undefined): AlertsOn | undefined {
  try {
    const j = JSON.parse(raw ?? 'null');
    return j && (j.cur === 'USD' || j.cur === 'EUR') && Array.isArray(j.slugs) ? { cur: j.cur, slugs: j.slugs.filter(isSlug) } : undefined;
  } catch { return undefined; }
}
/** Do the emails still match what could be watched now? */
export const alertsMatch = (on: AlertsOn, cur: Currency, watched: string[]) =>
  on.cur === cur && on.slugs.length === watched.length && watched.every((s) => on.slugs.includes(s));
