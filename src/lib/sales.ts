// Build-time access to the nightly price readings (data/prices/current.json, written by `npm run prices`).
import file from '../../data/prices/current.json';
import { FRESH_DAYS, isFresh, saleFor, type Cur, type PricesFile, type Sale } from './prices';
import type { SavedTool, Sales } from './saved-core';

const prices = file as PricesFile;
const now = new Date();

/** Current sales for a listing, per currency (either may be missing). */
export function salesOf(slug: string): Partial<Record<Cur, Sale>> {
  const out: Partial<Record<Cur, Sale>> = {};
  for (const cur of ['USD', 'EUR'] as Cur[]) {
    const s = saleFor(prices.listings[slug], cur, now);
    if (s) out[cur] = s;
  }
  return out;
}

/** Last day a reading still counts; the page hides the sale after it even without a rebuild. */
export function saleUntil(checked: string): string {
  const d = new Date(checked.slice(0, 10));
  d.setUTCDate(d.getUTCDate() + FRESH_DAYS);
  return d.toISOString().slice(0, 10);
}

/** The same sales in the shape the wish list reads in the browser (src/lib/saved-core.ts). */
export function savedSales(slug: string): Sales | undefined {
  const out: Sales = {};
  for (const [cur, s] of Object.entries(salesOf(slug)) as [Cur, Sale][]) {
    out[cur] = { now: s.current, was: s.regular, pct: s.pct, store: s.store, url: s.url, ...(s.platform && { on: s.platform }), checked: s.checked.slice(0, 10), until: saleUntil(s.checked) };
  }
  return Object.keys(out).length ? out : undefined;
}

/** The stores whose price we read automatically for this tool, per currency; undefined for most tools. */
export function watchOf(slug: string): SavedTool['w'] {
  const out: NonNullable<SavedTool['w']> = {};
  for (const cur of ['USD', 'EUR'] as Cur[]) {
    const rs = (prices.listings[slug] ?? []).filter((r) => (r.prices[cur]?.regular ?? 0) > 0 && isFresh(r.checked, now));
    if (!rs.length) continue;
    const checked = rs.map((r) => r.checked.slice(0, 10)).sort().at(-1)!;
    out[cur] = { store: [...new Set(rs.map((r) => (r.platform ? `${r.store} (${r.platform})` : r.store)))].join(', '), checked, until: saleUntil(checked) };
  }
  return Object.keys(out).length ? out : undefined;
}
