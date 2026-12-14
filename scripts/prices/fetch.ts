// Nightly sale-price reader: `npm run prices`. Reads official stores only and writes
// data/prices/current.json (+ App Store history). Never edits listings. Each source fails on its own:
// a failed source keeps its last reading, which stops counting after FRESH_DAYS.
// Flags: --only=appstore|fastspring|shopify|woocommerce|steam   --dry (print, don't write)
import { readFile, readdir, writeFile } from 'node:fs/promises';
import {
  APPSTORE_COUNTRY, appStoreIds, parseAppStore, parseFastSpring, parseShopify, parseSteam, parseWoo, recordPrice, robotsAllows, steamIds,
  type Cur, type History, type PricesFile, type Reading,
} from '../../src/lib/prices.ts';

const ROOT = new URL('../../', import.meta.url);
const OUT = new URL('data/prices/current.json', ROOT);
const HIST = new URL('data/prices/appstore-history.json', ROOT);
const UA = 'FullspectraPrices/1.0 (+https://fullspectra.org; nightly price check, one request per store)';
const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith('--only='))?.split('=')[1];
const dry = args.includes('--dry');
const now = new Date();
const today = now.toISOString().slice(0, 10);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const readJson = async <T,>(u: URL, fallback: T): Promise<T> => {
  try { return JSON.parse(await readFile(u, 'utf8')) as T; } catch { return fallback; }
};

interface ListingInfo { slug: string; url: string; price_usd?: number; price_eur?: number; appIds: string[]; steamIds: string[] }

async function listings(): Promise<ListingInfo[]> {
  const dir = new URL('data/listings/', ROOT);
  const out: ListingInfo[] = [];
  for (const f of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
    const fm = (await readFile(new URL(f, dir), 'utf8')).split(/^---\s*$/m)[1] ?? '';
    const top = (k: string) => new RegExp(`^${k}:\\s*(.+)$`, 'm').exec(fm)?.[1].trim().replace(/^["']|["']$/g, '');
    const num = (k: string) => (top(k) !== undefined ? Number(top(k)) : undefined);
    if (top('fixture') === 'true') continue;
    out.push({ slug: top('slug') ?? f.replace(/\.md$/, ''), url: top('url') ?? '', price_usd: num('price_usd'), price_eur: num('price_eur'), appIds: appStoreIds(fm.match(/https:\/\/apps\.apple\.com\/\S+/g) ?? []), steamIds: steamIds(fm.match(/https:\/\/store\.steampowered\.com\/app\/\S+/g) ?? []) });
  }
  return out;
}

async function robotsOk(pageUrl: string): Promise<boolean> {
  const u = new URL(pageUrl);
  const res = await fetch(new URL('/robots.txt', u), { headers: { 'user-agent': UA } });
  if (res.status >= 500) return false; // can't tell: don't fetch
  return res.ok ? robotsAllows(await res.text(), u.pathname) : true; // 4xx = no robots.txt
}

// ---------- App Store ----------
async function appStore(list: ListingInfo[], history: History): Promise<Record<string, Reading[]>> {
  const out: Record<string, Reading[]> = {};
  for (const l of list) for (const id of l.appIds) {
    const r: Reading = { source: 'appstore', store: 'App Store', url: `https://apps.apple.com/app/id${id}`, platform: 'iOS', checked: today, prices: {} };
    for (const cur of Object.keys(APPSTORE_COUNTRY) as Cur[]) {
      const res = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=${APPSTORE_COUNTRY[cur]}`, { headers: { 'user-agent': UA } });
      if (!res.ok) throw new Error(`App Store ${id}/${cur}: HTTP ${res.status}`);
      const p = parseAppStore(await res.json());
      if (p && p.currency === cur) {
        r.prices[cur] = { regular: recordPrice(history, `${id}:${APPSTORE_COUNTRY[cur]}`, p.price, now), current: p.price };
      }
      await sleep(400); // well under Apple's ~20 calls/minute guidance
    }
    if (Object.keys(r.prices).length) (out[l.slug] ??= []).push(r);
  }
  return out;
}

// ---------- FastSpring (rendered in the developer's own public page) ----------
interface FsSource { store: string; page: string; countries: Partial<Record<Cur, string>>; products: Record<string, string> }
const BLOCK = /google|doubleclick|facebook|reddit|openai|brevo|sibautomation|cookiebot|profitwell|sgtm\.|embedly|youtube|vimeo|hotjar|tiktok/;

async function fastSpring(src: FsSource, list: ListingInfo[]): Promise<Record<string, Reading[]>> {
  if (!(await robotsOk(src.page))) throw new Error(`${src.page} is disallowed by robots.txt`);
  const { chromium } = await import('playwright');
  // Locally you can use an installed Chrome instead of Playwright's: PRICES_BROWSER=chrome npm run prices
  const browser = await chromium.launch(process.env.PRICES_BROWSER ? { channel: process.env.PRICES_BROWSER } : {});
  try {
    // The browser's own user-agent (it says HeadlessChrome) plus who we are.
    const probe = await browser.newPage();
    const baseUa = await probe.evaluate(() => navigator.userAgent);
    await probe.close();
    const ctx = await browser.newContext({ userAgent: `${baseUa} ${UA}`, locale: 'en-US' });
    await ctx.route('**/*', (route) => {
      const req = route.request();
      if (['image', 'media', 'font'].includes(req.resourceType()) || BLOCK.test(new URL(req.url()).hostname)) return route.abort();
      return route.continue();
    });
    const page = await ctx.newPage();
    await page.goto(src.page, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.waitForFunction(() => (window as any).fastspring?.builder?.country, null, { timeout: 60_000 });
    const byCur: Partial<Record<Cur, ReturnType<typeof parseFastSpring>>> = {};
    for (const [cur, country] of Object.entries(src.countries) as Array<[Cur, string]>) {
      const data = await page.evaluate((c) => new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error('Store Builder timeout')), 30_000);
        (window as any).fastspring.builder.country(c, (d: unknown) => { clearTimeout(t); resolve(JSON.parse(JSON.stringify(d))); });
      }), country);
      const parsed = parseFastSpring(data as Parameters<typeof parseFastSpring>[0]);
      if (parsed.currency !== cur) throw new Error(`${src.store}: asked ${country} for ${cur}, got ${parsed.currency}`);
      byCur[cur] = parsed;
    }
    const out: Record<string, Reading[]> = {};
    for (const [slug, path] of Object.entries(src.products)) {
      const l = list.find((x) => x.slug === slug);
      const r: Reading = { source: 'fastspring', store: src.store, url: l?.url || src.page, checked: today, prices: {} };
      for (const cur of Object.keys(byCur) as Cur[]) {
        const a = byCur[cur]!.items[path];
        if (a) r.prices[cur] = a;
      }
      if (!Object.keys(r.prices).length) { console.warn(`  ! ${src.store}: no product "${path}" for ${slug}`); continue; }
      out[slug] = [r];
      // List-price drift: the store's regular price no longer matches ours. Report only.
      const drift = (['USD', 'EUR'] as Cur[]).filter((c) => r.prices[c] && (c === 'USD' ? l?.price_usd : l?.price_eur) !== undefined && r.prices[c]!.regular !== (c === 'USD' ? l!.price_usd : l!.price_eur));
      for (const c of drift) console.warn(`  ~ list price drift ${slug} ${c}: listing ${c === 'USD' ? l!.price_usd : l!.price_eur}, ${src.store} regular ${r.prices[c]!.regular}`);
    }
    return out;
  } finally {
    await browser.close();
  }
}

// ---------- Shopify, WooCommerce (JSON the developer's own store publishes; one request per product) ----------
interface JsonSource { store: string; site: string; currency: Cur; products: Record<string, string> }

function warnDrift(slug: string, l: ListingInfo | undefined, store: string, cur: Cur, a: { regular: number }) {
  const ours = cur === 'USD' ? l?.price_usd : l?.price_eur;
  if (ours !== undefined && ours !== a.regular) console.warn(`  ~ list price drift ${slug} ${cur}: listing ${ours}, ${store} regular ${a.regular}`);
}

async function jsonStore(kind: 'shopify' | 'woocommerce', src: JsonSource, list: ListingInfo[]): Promise<Record<string, Reading[]>> {
  const probe = kind === 'shopify' ? '/products/x.js' : '/wp-json/wc/store/v1/products';
  if (!(await robotsOk(new URL(probe, src.site).href))) throw new Error(`${src.site} is disallowed by robots.txt`);
  const out: Record<string, Reading[]> = {};
  for (const [slug, key] of Object.entries(src.products)) {
    const [handle, variant] = key.split('#');
    const url = kind === 'shopify' ? new URL(`/products/${handle}.js`, src.site) : new URL(`/wp-json/wc/store/v1/products?slug=${encodeURIComponent(handle)}`, src.site);
    try {
      let res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } });
      if (res.status === 429) { await sleep(60_000); res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } }); } // Shopify throttles bursts
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      let a;
      if (kind === 'shopify') a = parseShopify(json, variant ? Number(variant) : undefined);
      else {
        const w = parseWoo(json, handle);
        if (w && w.currency !== src.currency) throw new Error(`expected ${src.currency}, got ${w.currency}`);
        a = w?.amounts;
      }
      if (!a) throw new Error('no price');
      const l = list.find((x) => x.slug === slug);
      out[slug] = [{ source: kind, store: src.store, url: l?.url || src.site, checked: today, prices: { [src.currency]: a } }];
      warnDrift(slug, l, src.store, src.currency, a);
    } catch (e) { console.warn(`  ! ${src.store}: ${handle} for ${slug}: ${(e as Error).message}`); }
    await sleep(kind === 'shopify' ? 2500 : 1500);
  }
  return out;
}

// ---------- Steam (official store API; ids from each listing's store links) ----------
async function steam(list: ListingInfo[]): Promise<Record<string, Reading[]>> {
  const ids = [...new Set(list.flatMap((l) => l.steamIds))];
  const byCur: Partial<Record<Cur, ReturnType<typeof parseSteam>>> = {};
  for (const [cur, cc] of [['USD', 'us'], ['EUR', 'it']] as Array<[Cur, string]>) {
    const got: ReturnType<typeof parseSteam> = {};
    for (let i = 0; i < ids.length; i += 50) {
      const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${ids.slice(i, i + 50).join(',')}&cc=${cc}&filters=price_overview`, { headers: { 'user-agent': UA } });
      if (!res.ok) throw new Error(`Steam ${cc}: HTTP ${res.status}`);
      for (const [id, p] of Object.entries(parseSteam(await res.json()))) if (p.currency === cur) got[id] = p;
      await sleep(1500);
    }
    byCur[cur] = got;
  }
  const out: Record<string, Reading[]> = {};
  for (const l of list) for (const id of l.steamIds) {
    const r: Reading = { source: 'steam', store: 'Steam', url: `https://store.steampowered.com/app/${id}/`, checked: today, prices: {} };
    for (const cur of ['USD', 'EUR'] as Cur[]) { const p = byCur[cur]?.[id]; if (p) r.prices[cur] = p.amounts; }
    if (Object.keys(r.prices).length) (out[l.slug] ??= []).push(r);
  }
  return out;
}

// ---------- main ----------
const prev = await readJson<PricesFile>(OUT, { updated: '', listings: {} });
const history = await readJson<History>(HIST, {});
const sources = await readJson<{ fastspring: FsSource[]; shopify?: JsonSource[]; woocommerce?: JsonSource[] }>(new URL('data/prices/sources.json', ROOT), { fastspring: [] });
const list = await listings();
const next: Record<string, Reading[]> = {};
// Start from the previous readings; each source that succeeds replaces its own.
for (const [slug, rs] of Object.entries(prev.listings)) next[slug] = [...rs];
const replace = (fresh: Record<string, Reading[]>, keep: (r: Reading) => boolean) => {
  for (const slug of Object.keys(next)) next[slug] = next[slug].filter(keep);
  for (const [slug, rs] of Object.entries(fresh)) (next[slug] ??= []).push(...rs);
};
let failures = 0;

if (!only || only === 'appstore') {
  try {
    const r = await appStore(list, history);
    replace(r, (x) => x.source !== 'appstore');
    console.log(`App Store: ${Object.keys(r).length} listings`);
  } catch (e) { failures++; console.error(`App Store failed, keeping old readings: ${(e as Error).message}`); }
}
if (!only || only === 'fastspring') {
  for (const src of sources.fastspring) {
    try {
      const r = await fastSpring(src, list);
      replace(r, (x) => !(x.source === 'fastspring' && x.store === src.store));
      console.log(`${src.store}: ${Object.keys(r).length} listings`);
    } catch (e) { failures++; console.error(`${src.store} failed, keeping old readings: ${(e as Error).message}`); }
  }
}
if (!only || only === 'steam') {
  try {
    const r = await steam(list);
    replace(r, (x) => x.source !== 'steam');
    console.log(`Steam: ${Object.keys(r).length} listings`);
  } catch (e) { failures++; console.error(`Steam failed, keeping old readings: ${(e as Error).message}`); }
}
for (const kind of ['shopify', 'woocommerce'] as const) {
  if (only && only !== kind) continue;
  for (const src of sources[kind] ?? []) {
    try {
      const r = await jsonStore(kind, src, list);
      // A product that failed tonight keeps its last reading (it stops counting after FRESH_DAYS).
      for (const slug of Object.keys(r)) if (next[slug]) next[slug] = next[slug].filter((x) => !(x.source === kind && x.store === src.store));
      for (const [slug, rs] of Object.entries(r)) (next[slug] ??= []).push(...rs);
      console.log(`${src.store}: ${Object.keys(r).length} listings`);
    } catch (e) { failures++; console.error(`${src.store} failed, keeping old readings: ${(e as Error).message}`); }
  }
}

for (const slug of Object.keys(next)) if (!next[slug].length) delete next[slug];
const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
const file: PricesFile = { updated: now.toISOString(), listings: sorted };
const onSale = Object.entries(sorted).filter(([, rs]) => rs.some((r) => Object.values(r.prices).some((p) => p && p.current < p.regular)));
console.log(`On sale now: ${onSale.map(([s]) => s).join(', ') || 'none'}`);
if (dry) console.log(JSON.stringify(file, null, 2));
else {
  await writeFile(OUT, JSON.stringify(file, null, 2) + '\n');
  await writeFile(HIST, JSON.stringify(Object.fromEntries(Object.entries(history).sort()), null, 2) + '\n');
}
// Exit 0 even when a source failed: the job must still commit what it got. Failures are in the log.
if (failures) console.log(`${failures} source(s) failed`);
