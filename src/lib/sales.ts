// Build-time access to the nightly price readings (data/prices/current.json, written by `npm run prices`).
import file from '../../data/prices/current.json';
import { FRESH_DAYS, saleFor, type Cur, type PricesFile, type Sale } from './prices';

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
