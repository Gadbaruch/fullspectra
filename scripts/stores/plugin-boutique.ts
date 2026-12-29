// Finds our paid tools on Plugin Boutique, an authorised shop for many makers: `npm run stores`.
// Runs nightly after `npm run prices`, so new listings get their link by themselves. Writes only
// data/stores/plugin-boutique.json; listings are never edited. Rules: docs/affiliates.md.
// One sitemap request, then one page per product, at most two a second. A page is linked only when its maker and
// name match ours and it's for sale. Flags: --max=N pages this run (default 100)   --dry (don't write)
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { robotsAllows } from '../../src/lib/prices.ts';
import { maker, nameKeys, pageProblem, parseStorePage, sitemapProducts, type StoreFile } from '../../src/lib/stores.ts';

const ROOT = new URL('../../', import.meta.url);
const OUT = new URL('data/stores/plugin-boutique.json', ROOT);
const SITE = 'https://www.pluginboutique.com';
const AGENT = 'FullspectraStores';
const UA = `${AGENT}/1.0 (+https://fullspectra.org; nightly store link check)`;
const RECHECK_DAYS = 14, RETRY_DAYS = 60, GAP = 500, WORKERS = 3; // at most two pages a second in total
const args = process.argv.slice(2);
const max = Number(args.find((a) => a.startsWith('--max='))?.split('=')[1] ?? 100);
const dry = args.includes('--dry');
const today = new Date().toISOString().slice(0, 10);
const age = (d: string) => (Date.parse(today) - Date.parse(d)) / 86_400_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let nextSlot = 0;
/** One shared queue for all workers, so the shop never sees more than one request per GAP. */
async function slot() { const at = Math.max(Date.now(), nextSlot); nextSlot = at + GAP; await sleep(at - Date.now()); }
const get = (u: string) => fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(45_000) });

const file: StoreFile = await readFile(OUT, 'utf8').then(JSON.parse, () => ({ updated: '', hold: {}, products: {}, rejected: {} }));
const held = new Set(Object.keys(file.hold).map(maker));

interface Tool { slug: string; name: string; developer: string }
const tools: Tool[] = [];
const dir = new URL('data/listings/', ROOT);
for (const f of (await readdir(dir)).filter((x) => x.endsWith('.md'))) {
  const d = parse((await readFile(new URL(f, dir), 'utf8')).split(/^---\s*$/m)[1] ?? '') ?? {};
  if (d.fixture || d.status !== 'approved' || !['paid', 'freemium'].includes(d.price_model)) continue;
  if (held.has(maker(String(d.developer)))) continue;
  if ([d.url, ...(d.stores ?? []).map((s: { url: string }) => s.url)].some((u) => /pluginboutique\.com/.test(String(u)))) continue; // already linked by hand
  tools.push({ slug: d.slug ?? f.slice(0, -3), name: String(d.name), developer: String(d.developer) });
}

const robots = await get(`${SITE}/robots.txt`);
if (!robots.ok || !robotsAllows(await robots.text(), '/products/1', AGENT)) throw new Error('robots.txt missing or disallows product pages');
const byKey = new Map<string, string[]>();
for (const p of sitemapProducts(await (await get(`${SITE}/sitemap.xml`)).text())) byKey.set(p.key, [...(byKey.get(p.key) ?? []), p.url]);
if (byKey.size < 4000) throw new Error(`sitemap has only ${byKey.size} products; something changed, nothing written`);

// Forget tools that left the site or are now linked by hand or held.
const wanted = new Set(tools.map((t) => t.slug));
for (const m of [file.products, file.rejected]) for (const s of Object.keys(m)) if (!wanted.has(s)) delete m[s];

const candidates = (t: Tool) => [...new Set(nameKeys(t.name, t.developer).flatMap((k) => byKey.get(k) ?? []))];
const todo = tools
  .map((t) => ({ t, urls: candidates(t), seen: file.products[t.slug]?.checked, no: file.rejected[t.slug]?.checked }))
  .filter((x) => (x.seen ? age(x.seen) >= RECHECK_DAYS : x.urls.length > 0 && (!x.no || age(x.no) >= RETRY_DAYS)))
  .sort((a, b) => (a.seen ?? '').localeCompare(b.seen ?? '')) // new tools first, then the oldest checks
  .slice(0, max);

const before = Object.keys(file.products).length;
let added = 0, dropped = 0, errors = 0;
let next = 0;
async function worker() {
 while (next < todo.length && errors <= 10) {
  const { t, urls, seen } = todo[next++];
  let why = 'no longer in the shop';
  let hit = false, failed = false;
  for (const url of [...new Set([...(seen ? [file.products[t.slug].url] : []), ...urls])].slice(0, 4)) {
    await slot();
    try {
      const r = await get(url);
      if (r.status === 429 || r.status >= 500) throw new Error(`HTTP ${r.status}`);
      const p = r.ok ? parseStorePage(await r.text()) : undefined;
      const bad = r.ok ? pageProblem(p, t) : `HTTP ${r.status}`;
      if (bad) { why = bad; continue; }
      if (!seen) added++;
      file.products[t.slug] = { url, checked: today, price: p!.price!, currency: p!.currency! };
      delete file.rejected[t.slug];
      hit = true;
      break;
    } catch (e) { failed = true; errors++; console.warn(`  ! ${t.slug}: ${(e as Error).message}`); break; } // keep what we had, try next time
  }
  if (hit || failed) continue;
  if (seen) { dropped++; delete file.products[t.slug]; }
  file.rejected[t.slug] = { url: urls[0] ?? '', why, checked: today };
  console.log(`  - ${t.slug}: ${why}`);
 }
}
await Promise.all(Array.from({ length: WORKERS }, worker));
if (errors > 10) throw new Error('too many errors; nothing written');
// A redesign of their pages would look like everything vanished at once: keep yesterday's links then.
if (dropped > 10 && dropped > todo.length / 2) throw new Error(`${dropped} of ${todo.length} pages failed; nothing written`);

file.updated = today;
const sorted = <T,>(o: Record<string, T>) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
file.products = sorted(file.products); file.rejected = sorted(file.rejected);
if (!dry) { await mkdir(new URL('.', OUT), { recursive: true }); await writeFile(OUT, `${JSON.stringify(file, null, 1)}\n`); }
console.log(`Plugin Boutique: ${Object.keys(file.products).length} tools linked (was ${before}), +${added}, -${dropped}, ${todo.length} pages checked, ${errors} errors${dry ? ' (dry run)' : ''}`);
