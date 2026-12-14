// Sale prices, read nightly from official stores by `npm run prices` (scripts/prices/fetch.ts) and
// kept in data/prices/current.json. Listings keep list prices; nothing here ever changes them.
// No imports on purpose: the fetch script runs this file directly with Node's type stripping.

export type Cur = 'USD' | 'EUR';
export interface Amounts { regular: number; current: number }
export interface Reading {
  source: 'appstore' | 'fastspring' | 'shopify' | 'woocommerce' | 'steam';
  /** Shown to visitors: "babyaud.io", "App Store". */
  store: string;
  url: string;
  /** What this price buys, when it differs from the listing's main product (e.g. "iOS"). */
  platform?: string;
  /** ISO date of the last successful reading. */
  checked: string;
  prices: Partial<Record<Cur, Amounts>>;
}
export interface PricesFile { updated: string; listings: Record<string, Reading[]> }
export interface Sale { store: string; url: string; platform?: string; checked: string; current: number; regular: number; pct: number }

/** A reading older than this no longer counts (the job stopped seeing it, or stopped running). */
export const FRESH_DAYS = 3;
/** Smaller differences are rounding or tax, not a sale. */
export const MIN_DISCOUNT = 0.05;
/** App Store gives only today's price; the regular price is the highest seen in this window. */
export const HISTORY_DAYS = 90;
/** The App Store storefront we read for each currency. */
export const APPSTORE_COUNTRY: Record<Cur, string> = { USD: 'us', EUR: 'it' };

const DAY = 86_400_000;
const day = (d: Date) => d.toISOString().slice(0, 10);
const round2 = (n: number) => Math.round(n * 100) / 100;

export function isFresh(checked: string, now: Date): boolean {
  // Whole days, so the time of day the job ran doesn't matter.
  return new Date(day(now)).getTime() - new Date(checked.slice(0, 10)).getTime() <= FRESH_DAYS * DAY;
}

/** The best current sale for a listing in one currency, or undefined. */
export function saleFor(readings: Reading[] | undefined, cur: Cur, now: Date): Sale | undefined {
  let best: Sale | undefined;
  for (const r of readings ?? []) {
    const p = r.prices[cur];
    if (!p || !isFresh(r.checked, now) || !(p.regular > 0)) continue;
    const pct = 1 - p.current / p.regular;
    if (pct < MIN_DISCOUNT) continue;
    if (!best || pct > best.pct) best = { store: r.store, url: r.url, platform: r.platform, checked: r.checked, current: p.current, regular: p.regular, pct };
  }
  return best;
}

// ---------- App Store (official iTunes lookup API) ----------

/** App ids from store links like https://apps.apple.com/us/app/name/id6569241930. */
export function appStoreIds(urls: string[]): string[] {
  return [...new Set(urls.flatMap((u) => /apps\.apple\.com\/.*?\bid(\d+)/.exec(u)?.[1] ?? []))];
}

/** Price from an iTunes lookup response; undefined when the app isn't in that storefront. */
export function parseAppStore(json: unknown): { price: number; currency: string; url: string } | undefined {
  const r = (json as { results?: Array<{ price?: number; currency?: string; trackViewUrl?: string; kind?: string }> })?.results?.[0];
  if (!r || typeof r.price !== 'number' || !r.currency) return undefined;
  return { price: r.price, currency: r.currency, url: r.trackViewUrl?.split('?')[0] ?? '' };
}

/** Distinct prices seen for one app in one storefront, with the last day each was seen. */
export type History = Record<string, Array<{ price: number; last: string }>>;

/** Records today's price and returns the regular price (highest seen in the window). */
export function recordPrice(history: History, key: string, price: number, now: Date): number {
  const cutoff = now.getTime() - HISTORY_DAYS * DAY;
  const seen = (history[key] ?? []).filter((h) => h.price !== price && new Date(h.last).getTime() >= cutoff);
  seen.push({ price, last: day(now) });
  seen.sort((a, b) => b.price - a.price);
  history[key] = seen;
  return seen[0].price;
}

// ---------- FastSpring Store Builder (data the developer's own page loads) ----------

interface FsItem { path: string; priceValue?: number; unitPriceValue?: number }
interface FsData { currency?: string; groups?: Array<{ items?: FsItem[] }> }

/** Regular and current price per product path, from the Store Builder data object. */
export function parseFastSpring(data: FsData): { currency: string; items: Record<string, Amounts> } {
  const items: Record<string, Amounts> = {};
  for (const g of data.groups ?? []) for (const i of g.items ?? []) {
    if (typeof i.priceValue === 'number' && typeof i.unitPriceValue === 'number') {
      items[i.path] = { regular: round2(i.priceValue), current: round2(i.unitPriceValue) };
    }
  }
  return { currency: data.currency ?? '', items };
}

// ---------- Shopify (the developer's own store: /products/<handle>.js) ----------

interface ShopifyVariant { id: number; price: number; compare_at_price?: number | null }

/** Regular and current price of one variant (by id; the first when none is given). Prices are in cents. */
export function parseShopify(json: { variants?: ShopifyVariant[] }, variantId?: number): Amounts | undefined {
  const v = variantId ? json.variants?.find((x) => x.id === variantId) : json.variants?.[0];
  if (!v || typeof v.price !== 'number' || !(v.price > 0)) return undefined;
  return { regular: round2(Math.max(v.price, v.compare_at_price ?? 0) / 100), current: round2(v.price / 100) };
}

// ---------- WooCommerce (Store API: /wp-json/wc/store/v1/products?slug=<slug>) ----------

interface WooProduct { slug: string; type?: string; prices?: { price: string; regular_price: string; currency_code: string; currency_minor_unit: number; price_range?: unknown } }

/** Price of a simple product from a Store API response; undefined for variable products or $0. */
export function parseWoo(json: WooProduct[], slug: string): { currency: string; amounts: Amounts } | undefined {
  const p = json.find((x) => x.slug === slug);
  const pr = p?.prices;
  if (!p || !pr || p.type !== 'simple' || pr.price_range) return undefined;
  const m = 10 ** pr.currency_minor_unit;
  const current = Number(pr.price) / m;
  const regular = Math.max(Number(pr.regular_price) / m, current);
  if (!(current > 0)) return undefined;
  return { currency: pr.currency_code, amounts: { regular: round2(regular), current: round2(current) } };
}

// ---------- Steam (official store API: appdetails?filters=price_overview) ----------

/** App ids from store links like https://store.steampowered.com/app/1035180/Name/. */
export function steamIds(urls: string[]): string[] {
  return [...new Set(urls.flatMap((u) => /store\.steampowered\.com\/app\/(\d+)/.exec(u)?.[1] ?? []))];
}

/** Regular (initial) and current (final) price per app id, in one currency. Free or missing apps are left out. */
export function parseSteam(json: Record<string, { success?: boolean; data?: { price_overview?: { currency: string; initial: number; final: number } } | unknown[] }>): Record<string, { currency: string; amounts: Amounts }> {
  const out: Record<string, { currency: string; amounts: Amounts }> = {};
  for (const [id, r] of Object.entries(json ?? {})) {
    const po = r?.success && r.data && !Array.isArray(r.data) ? r.data.price_overview : undefined;
    if (po && po.initial > 0) out[id] = { currency: po.currency, amounts: { regular: round2(po.initial / 100), current: round2(po.final / 100) } };
  }
  return out;
}

// ---------- robots.txt ----------

/** True when robots.txt lets `agent` (or `*`) fetch `path`. Longest matching rule wins; `*` and `$` supported. */
export function robotsAllows(txt: string, path: string, agent = 'FullspectraPrices'): boolean {
  const groups: Array<{ agents: string[]; rules: Array<{ allow: boolean; pat: string }> }> = [];
  let cur: (typeof groups)[number] | undefined;
  let lastWasAgent = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim();
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line);
    if (!m) continue;
    const [, k, v] = m;
    const key = k.toLowerCase();
    if (key === 'user-agent') {
      if (!lastWasAgent) groups.push((cur = { agents: [], rules: [] }));
      cur!.agents.push(v.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (cur && (key === 'allow' || key === 'disallow') && v) cur.rules.push({ allow: key === 'allow', pat: v });
    }
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== '*' && agent.toLowerCase().includes(a)));
  const rules = (mine.length ? mine : groups.filter((g) => g.agents.includes('*'))).flatMap((g) => g.rules);
  let best: { allow: boolean; len: number } | undefined;
  for (const r of rules) {
    const re = new RegExp('^' + r.pat.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')); // a trailing `$` stays an anchor
    if (re.test(path) && (!best || r.pat.length > best.len || (r.pat.length === best.len && r.allow))) best = { allow: r.allow, len: r.pat.length };
  }
  return best?.allow ?? true;
}
