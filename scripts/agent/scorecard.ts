// How useful and how healthy the library is, measured from the content itself: `npm run scorecard`.
// Writes reports/scorecard/latest.json and appends one row to reports/scorecard/history.csv, so the
// Retro task can see whether its rule changes moved anything. Reads only the repo (no network).
// Each number is a "more is better" share (0–100) or a count whose direction is noted.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { parse } from 'yaml';
import { devSlug } from '../../src/lib/filter-core.ts';

const ROOT = new URL('../../', import.meta.url);
const today = new Date().toISOString().slice(0, 10);
const read = async (p: string) => { try { return await readFile(new URL(p, ROOT), 'utf8'); } catch { return undefined; } };
const json = async <T>(p: string, d: T): Promise<T> => { const s = await read(p); try { return s ? JSON.parse(s) : d; } catch { return d; } };

type L = Record<string, any> & { _body: string };
const listings: L[] = [];
const devs = (parse((await read('data/developers.yaml')) ?? '') ?? {}) as Record<string, any>;
const dir = new URL('data/listings/', ROOT);
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
  const src = await readFile(new URL(f, dir), 'utf8');
  const [, fm = '', ...rest] = src.split(/^---\s*$/m);
  const d = parse(fm) ?? {};
  if (d.fixture || d.status !== 'approved') continue;
  // v14: curator notes live in data/notes/<slug>.md; community links may come from the developer.
  const notes = (await read(`data/notes/${d.slug}.md`)) ?? '';
  const dev = devs[devSlug(String(d.developer ?? ''))]?.community ?? {};
  const community = { ...d.community, places: d.community?.places ?? dev.places ?? [], channels: d.community?.channels ?? dev.channels ?? [] };
  listings.push({ ...d, community, _body: rest.join('---') + '\n' + notes });
}
const N = listings.length || 1;
const pct = (k: number) => Math.round((k / N) * 1000) / 10;
const has = (v: unknown) => Array.isArray(v) ? v.length > 0 : !!v && v !== 'none found';

// Shelf coverage from the tree: every leaf (shelf, or sub-shelf where a shelf has them).
const tax = JSON.parse((await read('data/taxonomy.json'))!);
const leaves: string[] = [];
for (const c of tax.categories) for (const s of c.shelves ?? []) {
  const subs = s.sub_shelves ?? [];
  if (subs.length) for (const ss of subs) leaves.push(`${c.slug}/${s.slug}/${ss.slug}`);
  else leaves.push(`${c.slug}/${s.slug}`);
}
const perLeaf = new Map(leaves.map((l) => [l, 0]));
for (const l of listings) for (const leaf of leaves) if (l.category === leaf || String(l.category).startsWith(leaf + '/')) perLeaf.set(leaf, perLeaf.get(leaf)! + 1);
const counts = [...perLeaf.values()];
const named = (pred: (n: number) => boolean) => [...perLeaf].filter(([, n]) => pred(n)).map(([l]) => l);
/** Bullets in "## Missing / to check" not marked done: what research couldn't settle. */
function openItems(body: string) {
  const sec = /^## Missing \/ to check[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(body)?.[1] ?? '';
  return sec.split('\n').filter((r) => /^\s*[-*] /.test(r) && !/\b(done|resolved|fixed)\b/i.test(r)).length;
}

const verified = await json<Record<string, string>>('agent/state/verified.json', {});
const daysAgo = (d?: string) => d ? (Date.parse(today) - Date.parse(d)) / 864e5 : Infinity;
const stale = listings.filter((l) => daysAgo(verified[l.slug] ?? String(l.approved_on ?? l.added)) > 90).length;
const queue = await json<{ items?: { status: string }[] }>('agent/queue.json', {});
const broken = await json<unknown[]>('reports/loop/broken-links.json', []);
// Critic (nightly fresh-eye review in the audit): errors found per listing reviewed, last 7 days.
const critic = ((await read('agent/state/critic.jsonl')) ?? '').split('\n').filter(Boolean)
  .map((r) => { try { return JSON.parse(r); } catch { return undefined; } })
  .filter((r) => r && daysAgo(r.date) <= 7);
const criticErrors = critic.reduce((n: number, r: any) => n + (r.errors?.length ?? 0), 0);
const schema = Number(/CURRENT_SCHEMA = (\d+)/.exec((await read('src/content.config.ts')) ?? '')?.[1] ?? 0);

const card = {
  date: today,
  listings: listings.length,
  // Coverage: can a visitor find something on every shelf?
  leaves: leaves.length,
  empty_leaves: counts.filter((c) => c === 0).length,          // lower is better
  thin_leaves: counts.filter((c) => c > 0 && c < 3).length,     // lower is better
  crowded_leaves: counts.filter((c) => c > 40).length,          // lower is better
  // Depth: does each listing answer what a visitor came for?
  with_image_pct: pct(listings.filter((l) => has(l.images)).length),
  with_demo_pct: pct(listings.filter((l) => has(l.demos)).length),
  with_mention_pct: pct(listings.filter((l) => has(l.mentions)).length),
  with_community_pct: pct(listings.filter((l) => has(l.community)).length),
  with_store_pct: pct(listings.filter((l) => has(l.stores)).length),
  with_used_by_pct: pct(listings.filter((l) => has(l.used_by)).length),
  with_eur_price_pct: pct(listings.filter((l) => l.price_eur !== undefined || has(l.prices)).length),
  // Trust: is it still right?
  open_questions_avg: Math.round(listings.reduce((n, l) => n + openItems(l._body), 0) / N * 10) / 10, // lower is better
  stale_90d_pct: pct(stale),                                     // lower is better
  old_schema: listings.filter((l) => Number(l.schema_version) < schema).length, // lower is better
  low_confidence: listings.filter((l) => l.reality_confidence === 'low').length, // lower is better
  critic_reviewed_7d: critic.length,
  critic_errors_per_listing_7d: critic.length ? Math.round((criticErrors / critic.length) * 100) / 100 : '', // lower is better
  broken_links: Array.isArray(broken) ? broken.length : 0,       // lower is better
  // Growth
  queued: (queue.items ?? []).filter((i) => i.status === 'queued').length,
  added_7d: listings.filter((l) => daysAgo(String(l.added)) <= 7).length,
};

await mkdir(new URL('reports/scorecard/', ROOT), { recursive: true });
// latest.json also names the shelves behind the counts, so a run can act on them directly.
const detail = { empty: named((n) => n === 0), thin: named((n) => n > 0 && n < 3), crowded: named((n) => n > 40) };
await writeFile(new URL('reports/scorecard/latest.json', ROOT), JSON.stringify({ ...card, leaves_detail: detail }, null, 1) + '\n');
const hist = new URL('reports/scorecard/history.csv', ROOT);
const keys = Object.keys(card);
let csv = (await read('reports/scorecard/history.csv')) ?? keys.join(',') + '\n';
csv = csv.split('\n').filter((r) => r && !r.startsWith(today + ',')).join('\n') + '\n'; // one row per day
csv += keys.map((k) => (card as any)[k]).join(',') + '\n';
await writeFile(hist, csv);
console.log(JSON.stringify(card));
