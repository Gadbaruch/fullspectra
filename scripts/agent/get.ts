// Reads web pages for research, robots.txt first. Use it instead of curl (rule R20270102-1).
//
//   npm run get -- <url> [<url> …]
//
// For each address: reads the site's robots.txt (kept for a day), and only if it lets us and
// Claude's crawlers in, fetches the page and saves it under .cache/get/. Prints one line each:
//   200 <saved file> <final url>   or   BLOCKED <url>   or   <status> <url>
// Waits between requests to one host: 3 s, or the site's own Crawl-delay when longer.
// BLOCKED means stop: don't open that page any other way, and don't cite it.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { robotsAllows } from '../../src/lib/prices.ts';

const AGENT = 'FullspectraResearch';
const UA = `${AGENT}/0.1 (+https://fullspectra.org; music software directory)`;
const DIR = new URL('../../.cache/get/', import.meta.url).pathname;
const MIN_DELAY = 3000;
const DAY = 864e5;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const sha = (s: string) => createHash('sha1').update(s).digest('hex').slice(0, 16);

/** May we read this path? Only if neither our agent nor Claude's crawlers are kept out. */
export const mayRead = (robots: string, path: string) =>
  [AGENT, 'ClaudeBot', 'anthropic-ai', 'Claude-User'].every((a) => robotsAllows(robots, path, a));

/** Milliseconds between requests: the longest Crawl-delay in the file, never under 3 s. */
export const delayFor = (robots: string) =>
  Math.max(MIN_DELAY, ...[...robots.matchAll(/^\s*crawl-delay\s*:\s*([\d.]+)/gim)].map((m) => Number(m[1]) * 1000 || 0));

const read = (f: string) => { try { return readFileSync(f, 'utf8'); } catch { return undefined; } };

/** Books this host's next free slot (shared between runs of the script), then waits for it. */
async function turn(host: string, delay: number) {
  const f = `${DIR}${sha(host)}.next`;
  const at = Math.max(Date.now(), Number(read(f)) || 0);
  writeFileSync(f, String(at + delay));
  if (at > Date.now()) await sleep(at - Date.now());
}
const hit = (url: string) => fetch(url, { redirect: 'manual', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(45_000) });

async function robotsOf(u: URL): Promise<string> {
  const f = `${DIR}${sha(u.origin)}.robots`;
  try { if (Date.now() - statSync(f).mtimeMs < DAY) return readFileSync(f, 'utf8'); } catch {}
  let at = new URL('/robots.txt', u).href;
  for (let i = 0; i < 5; i++) {
    await turn(new URL(at).host, MIN_DELAY);
    const r = await hit(at);
    const to = r.status >= 300 && r.status < 400 && r.headers.get('location');
    if (to) { at = new URL(to, at).href; continue; }
    if (r.status === 429 || r.status >= 500) throw new Error(`robots.txt answered ${r.status}; try later`);
    const txt = r.ok ? await r.text() : ''; // other 4xx = no robots.txt
    writeFileSync(f, txt);
    return txt;
  }
  throw new Error('robots.txt redirects too often');
}

async function get(url: string): Promise<string> {
  let at = url;
  for (let i = 0; i < 6; i++) {
    const u = new URL(at);
    const robots = await robotsOf(u); // checked again for every redirect, before it is followed
    if (!mayRead(robots, u.pathname + u.search)) return `BLOCKED ${at} (robots.txt)`;
    await turn(u.host, delayFor(robots));
    const r = await hit(at);
    const to = r.status >= 300 && r.status < 400 && r.headers.get('location');
    if (to) { at = new URL(to, at).href; continue; }
    if (!r.ok) return `${r.status} ${at}`;
    const f = `${DIR}${sha(at)}${/html/.test(r.headers.get('content-type') ?? 'html') ? '.html' : '.bin'}`;
    writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    return `${r.status} ${f} ${at}`;
  }
  return `too many redirects ${url}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const urls = process.argv.slice(2).filter((a) => /^https?:\/\//.test(a));
  if (!urls.length) { console.error('Usage: npm run get -- <url> [<url> …]'); process.exit(2); }
  mkdirSync(DIR, { recursive: true });
  // Hosts in parallel, pages of one host in turn.
  const byHost = Map.groupBy(urls, (u) => new URL(u).host);
  await Promise.all([...byHost.values()].map(async (list) => {
    for (const u of list) console.log(await get(u).catch((e) => `ERROR ${u} (${(e as Error).message})`));
  }));
}
