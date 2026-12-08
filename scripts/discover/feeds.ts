// Feed reader for the agent loop: `npm run feeds`. Reads the RSS/Atom feeds in agent/feeds.json
// (headline, link, date, categories only; no article text) and writes the items not seen before to
// reports/loop/feed-new.json. Seen links live in agent/state/feeds-seen.json (kept 120 days).
// Never edits listings; the agent decides what each item means.
// Manners: robots.txt checked for our agent and for ClaudeBot / anthropic-ai; one request per feed.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { robotsAllows } from '../../src/lib/prices.ts';

const ROOT = new URL('../../', import.meta.url);
const AGENT = 'FullspectraFeeds';
const UA = `${AGENT}/0.1 (+https://fullspectra.org; music software directory, feed read)`;
const SEEN = new URL('agent/state/feeds-seen.json', ROOT);
const OUT = new URL('reports/loop/feed-new.json', ROOT);
const KEEP_DAYS = 120;
const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);

interface Feed { name: string; url: string; kind: string }
interface Item { feed: string; kind: string; title: string; link: string; date?: string; categories: string[] }

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&#0?39;|&apos;|&#8217;/g, "'").replace(/&quot;|&#8220;|&#8221;/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\s+/g, ' ').trim();
const tag = (b: string, t: string) => new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(b)?.[1];

function parse(xml: string, f: Feed): Item[] {
  const blocks = [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)].map((m) => m[0]);
  return blocks.map((b) => {
    const atomLink = /<link[^>]*rel="alternate"[^>]*href="([^"]+)"/.exec(b)?.[1] ?? /<link[^>]*href="([^"]+)"/.exec(b)?.[1];
    const link = decode(tag(b, 'link') ?? atomLink ?? tag(b, 'guid') ?? '');
    const d = tag(b, 'pubDate') ?? tag(b, 'published') ?? tag(b, 'updated') ?? tag(b, 'dc:date');
    const date = d && !isNaN(Date.parse(decode(d))) ? new Date(decode(d)).toISOString().slice(0, 10) : undefined;
    const categories = [...b.matchAll(/<category(?:[^>]*term="([^"]+)")?[^>]*>(?:([\s\S]*?)<\/category>)?/g)].map((m) => decode(m[1] ?? m[2] ?? '')).filter(Boolean);
    return { feed: f.name, kind: f.kind, title: decode(tag(b, 'title') ?? ''), link, date, categories };
  }).filter((i) => i.link && i.title);
}

async function allowed(url: string): Promise<boolean> {
  const u = new URL(url);
  try {
    const r = await fetch(`${u.protocol}//${u.host}/robots.txt`, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20_000) });
    if (r.status >= 500) return false;
    if (!r.ok) return true;
    const txt = await r.text();
    const p = u.pathname + u.search;
    return robotsAllows(txt, p, AGENT) && robotsAllows(txt, p, 'ClaudeBot') && robotsAllows(txt, p, 'anthropic-ai');
  } catch { return false; }
}

const { feeds } = JSON.parse(await readFile(new URL('agent/feeds.json', ROOT), 'utf8')) as { feeds: Feed[] };
let seen: Record<string, string> = {};
try { seen = JSON.parse(await readFile(SEEN, 'utf8')); } catch {}
const today = new Date().toISOString().slice(0, 10);
const fresh: Item[] = [];
const status: Record<string, string> = {};

for (const f of feeds) {
  if (!(await allowed(f.url))) { status[f.name] = 'skipped: robots.txt'; log(f.name, 'robots says no'); continue; }
  try {
    const r = await fetch(f.url, { headers: { 'user-agent': UA, accept: 'application/rss+xml,application/atom+xml,application/xml;q=0.9,*/*;q=0.5' }, signal: AbortSignal.timeout(45_000) });
    if (!r.ok) { status[f.name] = `HTTP ${r.status}`; log(f.name, r.status); continue; }
    const items = parse(await r.text(), f);
    const nu = items.filter((i) => !seen[i.link]);
    for (const i of nu) seen[i.link] = today;
    fresh.push(...nu);
    status[f.name] = `${items.length} items, ${nu.length} new`;
    log(f.name, status[f.name]);
  } catch (e) { status[f.name] = `error: ${(e as Error).message}`; log(f.name, status[f.name]); }
}

const cutoff = new Date(Date.now() - KEEP_DAYS * 864e5).toISOString().slice(0, 10);
seen = Object.fromEntries(Object.entries(seen).filter(([, d]) => d >= cutoff));
await mkdir(new URL('agent/state/', ROOT), { recursive: true });
await mkdir(new URL('reports/loop/', ROOT), { recursive: true });
await writeFile(SEEN, JSON.stringify(seen, null, 0));
await writeFile(OUT, JSON.stringify({ generated: new Date().toISOString(), status, items: fresh }, null, 1));
log(`${fresh.length} new items → reports/loop/feed-new.json`);
