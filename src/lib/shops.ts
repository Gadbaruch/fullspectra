// Store links added at build time from data/stores/ (written nightly by `npm run stores`).
// Affiliate status plays no part here: the rules are the same whether or not a shop pays us.
import file from '../../data/stores/plugin-boutique.json';
import { EUR_PER_USD } from './currency';
import type { Listing } from './listings';
import { salesOf } from './sales';
import { dearer, isCurrent, type StoreFile } from './stores';

const boutique = file as StoreFile;
const now = new Date();

/** Shops that sell this tool, unless they charge clearly more than the best price we know. */
export function shopLinks(d: Listing['data']): { label: string; url: string }[] {
  const hit = boutique.products[d.slug];
  if (!hit || !isCurrent(hit.checked, now)) return [];
  if (d.stores.some((s) => s.url.includes('pluginboutique.com'))) return [];
  // A tool with several editions: the shop may sell any of them, so compare with the dearest.
  const list = d.prices ? Math.max(...d.prices.map((p) => p.usd ?? (p.eur ?? 0) / EUR_PER_USD)) : d.price_usd;
  const sales = salesOf(d.slug);
  const sale = sales.USD?.current ?? (sales.EUR && sales.EUR.current / EUR_PER_USD);
  return dearer(hit, sale ?? list, 1 / EUR_PER_USD) ? [] : [{ label: 'Plugin Boutique', url: hit.url }];
}
