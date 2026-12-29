// Extra store links found by `npm run stores` (docs/affiliates.md). Pure, and no imports on purpose:
// scripts/stores/plugin-boutique.ts runs this file directly with Node's type stripping.
// Listings are never edited: data/stores/plugin-boutique.json is written by the script only.

export interface StoreHit {
  url: string;
  /** Last day the page was seen live, with the right maker and name, and for sale. */
  checked: string;
  price: number;
  currency: string;
}
export interface StoreFile {
  updated: string;
  /** Makers left out, with the reason. */
  hold: Record<string, string>;
  products: Record<string, StoreHit>;
  /** Pages that failed a check, so they aren't fetched again every night. */
  rejected: Record<string, { url: string; why: string; checked: string }>;
}

/** Links not seen live for this long are hidden, in case the nightly job stops. */
export const STORE_DAYS = 45;
/** How much dearer than the developer a shop may be before we stop showing it (rounding, odd cents). */
export const TOLERANCE = 0.05;
/** Shops show euro prices with VAT (22% in Italy); our list prices are without tax. */
const VAT = 1.22;

export const norm = (s: string) =>
  s.toLowerCase().replace(/&(amp;)?/g, 'and').replace(/\+/g, 'plus').normalize('NFD').replace(/[^a-z0-9]+/g, '');
/** Maker names compared without the words shops add or drop ("Baby Audio" / "BABY Audio Software"). */
export const maker = (s: string) => norm(s.replace(/\b(audio|software|plugins?|instruments|music technology|music|gmbh|inc|ltd|llc|group|sounds?)\b\.?/gi, '')) || norm(s);

export interface SitemapProduct { url: string; key: string }
/** Product pages from the shop's sitemap: …/products/12477-Bus-EXCITER-104 → key "busexciter104". */
export function sitemapProducts(xml: string): SitemapProduct[] {
  return [...xml.matchAll(/<loc>(https:\/\/www\.pluginboutique\.com\/(?:meta_)?products\/\d+-([^<\/?]+))<\/loc>/g)]
    .map((m) => ({ url: m[1], key: norm(decodeURIComponent(m[2])) }));
}

/** The names a shop may use for a listing: its name, or its name with the maker in front or left out. Never without its version number. */
export function nameKeys(name: string, developer: string): string[] {
  const n = norm(name.replace(/\(.*?\)/g, '')), dev = norm(developer), short = maker(developer);
  const out = [n, dev + n, short + n];
  for (const p of [dev, short]) if (n.startsWith(p) && n.length > p.length + 2) out.push(n.slice(p.length));
  return [...new Set(out)].filter((k) => k.length > 1);
}

export interface StorePage { name: string; maker: string; forSale: boolean; price?: number; currency?: string }
const text = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
/** What a product page says it is. The maker's link sits just above the title. */
export function parseStorePage(html: string): StorePage | undefined {
  const at = html.search(/<h1\b/);
  if (at < 0) return undefined;
  const h1 = /<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html.slice(at));
  const by = [...html.slice(Math.max(0, at - 1500), at).matchAll(/<a\b[^>]*href="\/manufacturers\/\d+[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].at(-1);
  if (!h1 || !by) return undefined;
  const item = /&quot;event&quot;:&quot;view_item&quot;[\s\S]{0,1500}/.exec(html)?.[0] ?? '';
  const price = Number(/&quot;price&quot;:&?(?:quot;)?([\d.]+)/.exec(item)?.[1]);
  return {
    name: text(h1[1]), maker: text(by[1]), forSale: /data-testid="add-to-cart"/.test(html),
    price: price > 0 ? price : undefined, currency: /&quot;currency&quot;:&quot;([A-Z]{3})/.exec(item)?.[1],
  };
}

/** Why a page can't be linked for this listing, or undefined when it can. */
export function pageProblem(p: StorePage | undefined, l: { name: string; developer: string }): string | undefined {
  if (!p) return 'page not understood';
  if (maker(p.maker) !== maker(l.developer)) return `different maker (${p.maker})`;
  if (!nameKeys(l.name, l.developer).includes(norm(p.name))) return `different product (${p.name})`;
  if (!p.forSale) return 'not for sale';
  if (!p.price || !p.currency) return 'no price';
  return undefined;
}

/**
 * True when the shop asks clearly more than `best`, the lowest dollar price we know elsewhere, or when
 * we can't tell. Most makers charge the same number in euros (before tax) as in dollars, so euro
 * readings are compared that way. The nightly job runs in the US and reads dollars.
 */
export function dearer(hit: { price: number; currency: string }, best: number | undefined): boolean {
  if (best === undefined || !(best > 0)) return true;
  const beforeTax = hit.currency === 'USD' ? hit.price : hit.currency === 'EUR' ? hit.price / VAT : Infinity;
  return beforeTax > best * (1 + TOLERANCE);
}

export function isCurrent(checked: string, now: Date): boolean {
  return now.getTime() - new Date(checked).getTime() <= STORE_DAYS * 86_400_000;
}
