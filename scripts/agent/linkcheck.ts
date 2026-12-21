// Link health for the agent loop: `npm run linkcheck [-- --limit=150]`. Checks each listing's
// developer `url` and official store links, oldest-checked first, and records the result in
// agent/state/links.json. Writes the broken ones to reports/loop/broken-links.json for the agent.
// Never edits listings. Polite: robots.txt honoured, ≥2 s between requests to one host, real UA.
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { robotsAllows } from '../../src/lib/prices.ts';

const ROOT = new URL('../../', import.meta.url);
const AGENT = 'FullspectraLinks';
const UA = `${AGENT}/0.1 (+https://fullspectra.org; checks that listed links still work)`;
const STATE = new URL('agent/state/links.json', ROOT);
const limit = Number(process.argv.find((a) => a.startsWith('--limit='))?.split('=')[1] ?? 150);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);

interface Check { checked: string; status: number; final?: string; slugs: string[]; fails: number }
let state: Record<string, Check> = {};
try { state = JSON.parse(await readFile(STATE, 'utf8')); } catch {}

// Collect links: top-level url + any url under stores:.
const links = new Map<string, Set<string>>();
const dir = new URL('data/listings/', ROOT);
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
  const fm = (await readFile(new URL(f, dir), 'utf8')).split(/^---\s*$/m)[1] ?? '';
  if (/^fixture:\s*true/m.test(fm) || /^status:\s*rejected/m.test(fm)) continue;
  const slug = /^slug:\s*(\S+)/m.exec(fm)?.[1] ?? f.replace(/\.md$/, '');
  const urls = [/^url:\s*(\S+)/m.exec(fm)?.[1]];
  const stores = /^stores:\n((?:[ \t-].*\n)*)/m.exec(fm)?.[1] ?? '';
  urls.push(...[...stores.matchAll(/url:\s*(\S+)/g)].map((m) => m[1]));
  for (const u of urls) if (u?.startsWith('http')) (links.get(u) ?? links.set(u, new Set()).get(u)!).add(slug);
}
const queue = [...links.keys()].sort((a, b) => (state[a]?.checked ?? '').localeCompare(state[b]?.checked ?? '')).slice(0, limit);

const robots = new Map<string, string>();
const last = new Map<string, number>();
async function hit(url: string, method: string) {
  const host = new URL(url).host;
  const wait = (last.get(host) ?? 0) + 2000 - Date.now();
  if (wait > 0) await sleep(wait);
  last.set(host, Date.now());
  return fetch(url, { method, redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30_000) });
}
async function ok(url: string) {
  const u = new URL(url);
  if (!robots.has(u.host)) {
    try { const r = await hit(`${u.protocol}//${u.host}/robots.txt`, 'GET'); robots.set(u.host, r.ok ? await r.text() : ''); } catch { robots.set(u.host, ''); }
  }
  return robotsAllows(robots.get(u.host)!, u.pathname + u.search, AGENT);
}

let broken = 0;
async function check(url: string) {
  const slugs = [...links.get(url)!];
  if (!(await ok(url))) { state[url] = { checked: today, status: -1, slugs, fails: 0 }; return; }
  let status = 0, final: string | undefined;
  try {
    let r = await hit(url, 'HEAD');
    if (r.status === 405 || r.status === 403 || r.status === 404) r = await hit(url, 'GET'); // some sites refuse HEAD
    status = r.status; final = r.url !== url ? r.url : undefined;
  } catch { status = 0; }
  const bad = status === 0 || status === 404 || status === 410 || status >= 500;
  const fails = bad ? (state[url]?.fails ?? 0) + 1 : 0;
  if (bad) broken++;
  state[url] = { checked: today, status, final, slugs, fails };
}
// Different hosts side by side (12 at a time); one host's links one after another, to keep the 2 s gap.
const byHost = new Map<string, string[]>();
for (const url of queue) {
  const { host } = new URL(url);
  (byHost.get(host) ?? byHost.set(host, []).get(host)!).push(url);
}
const hosts = [...byHost.values()].sort((a, b) => b.length - a.length); // longest first
await Promise.all(Array.from({ length: 12 }, async () => {
  for (let urls = hosts.shift(); urls; urls = hosts.shift()) for (const url of urls) await check(url);
}));
for (const u of Object.keys(state)) if (!links.has(u)) delete state[u];

await mkdir(new URL('agent/state/', ROOT), { recursive: true });
await mkdir(new URL('reports/loop/', ROOT), { recursive: true });
await writeFile(STATE, JSON.stringify(state, null, 0));
// Report only links that failed on two checks in a row (one-off outages are common) and redirects to another site.
const report = Object.entries(state)
  .filter(([u, c]) => c.fails >= 2 || (c.final && new URL(c.final).host.replace(/^www\./, '') !== new URL(u).host.replace(/^www\./, '')))
  .map(([url, c]) => ({ url, ...c }));
await writeFile(new URL('reports/loop/broken-links.json', ROOT), JSON.stringify({ generated: today, checked: queue.length, total: links.size, items: report }, null, 1));
console.log(`checked ${queue.length} of ${links.size} links; ${broken} failed now; ${report.length} to look at → reports/loop/broken-links.json`);
