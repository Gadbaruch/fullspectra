// Discovery crawl: `npm run discover`. Finds tools we don't list yet. Never edits listings.
//
// 1. Plugin Boutique catalogue: walks the category pages (48 products a page) and reads each
//    product tile (name, developer, category, price).
// 2. Magazine coverage: reads each outlet's article sitemaps (URLs and dates only, no articles).
// 3. Matches the catalogue against data/listings, drops non-tools (presets, expansions, bundles,
//    upgrades, courses), scores what is left by how often the outlets' article URLs name it,
//    and writes reports/discovery/candidates.json + missing-tools.md.
//
// Manners: robots.txt checked for our agent AND for ClaudeBot / anthropic-ai (a site that opts
// out of Anthropic crawlers is skipped); crawl-delay honoured, minimum 3 s per host; one request
// at a time; responses cached for 7 days in .cache/discover so reruns are cheap.
// Skipped on purpose: rekkerd.org and musictech.com (block Anthropic crawlers),
// kvraudio.com (bot challenge, not bypassed).
// Flags: --only=pb|mags|report   --fresh (ignore cache)
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { robotsAllows } from '../../src/lib/prices.ts';

const ROOT = new URL('../../', import.meta.url);
const CACHE = new URL('.cache/discover/', ROOT);
const OUT = new URL('reports/discovery/', ROOT);
const AGENT = 'FullspectraDiscover';
const UA = `${AGENT}/0.1 (+https://fullspectra.org; music software directory, sitemap and catalogue read)`;
const CACHE_DAYS = 7;
const MIN_DELAY = 3000;
const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith('--only='))?.split('=')[1];
const fresh = args.includes('--fresh');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);

// ---------- polite fetch ----------
const robots = new Map<string, { txt: string; delay: number }>();
const lastHit = new Map<string, number>();
let requests = 0;

async function cached(url: string): Promise<string | undefined> {
  const f = new URL(createHash('sha1').update(url).digest('hex') + '.txt', CACHE);
  try {
    if (!fresh && Date.now() - (await stat(f)).mtimeMs < CACHE_DAYS * 864e5) return await readFile(f, 'utf8');
  } catch {}
  return undefined;
}

async function rawGet(url: string): Promise<{ status: number; body: string }> {
  const host = new URL(url).host;
  const wait = (lastHit.get(host) ?? 0) + (robots.get(host)?.delay ?? MIN_DELAY) - Date.now();
  if (wait > 0) await sleep(wait);
  lastHit.set(host, Date.now());
  requests++;
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xml;q=0.9,*/*;q=0.5' }, signal: AbortSignal.timeout(60_000) });
    return { status: r.status, body: r.status === 200 ? await r.text() : '' };
  } catch (e) {
    return { status: 0, body: String(e) };
  }
}

async function siteAllows(url: string): Promise<boolean> {
  const u = new URL(url);
  if (!robots.has(u.host)) {
    const { status, body } = await rawGet(`${u.protocol}//${u.host}/robots.txt`);
    const txt = status === 200 ? body : '';
    const cd = /crawl-delay\s*:\s*([\d.]+)/i.exec(txt);
    robots.set(u.host, { txt, delay: Math.max(MIN_DELAY, cd ? Number(cd[1]) * 1000 : 0) });
  }
  const { txt } = robots.get(u.host)!;
  const path = u.pathname + u.search;
  return robotsAllows(txt, path, AGENT) && robotsAllows(txt, path, 'ClaudeBot') && robotsAllows(txt, path, 'anthropic-ai');
}

async function get(url: string): Promise<string | undefined> {
  const hit = await cached(url);
  if (hit !== undefined) return hit;
  if (!(await siteAllows(url))) { log('robots says no:', url); return undefined; }
  const { status, body } = await rawGet(url);
  if (status !== 200) { log(`HTTP ${status}:`, url); return undefined; }
  await writeFile(new URL(createHash('sha1').update(url).digest('hex') + '.txt', CACHE), body);
  return body;
}

const locs = (xml: string) =>
  [...xml.matchAll(/<(?:url|sitemap)>([\s\S]*?)<\/(?:url|sitemap)>/g)].map(([, b]) => ({
    loc: (/<loc>\s*([^<\s]+)/.exec(b)?.[1] ?? '').replace(/&amp;/g, '&'),
    lastmod: /<lastmod>\s*([^<\s]+)/.exec(b)?.[1]?.slice(0, 10),
  }));
const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

// ---------- 1. Plugin Boutique ----------
interface PbProduct { id: string; name: string; developer: string; category: string; parent: string; price?: number; currency?: string; url: string }

// Leaf categories only (parents repeat their children). Presets, expansions, courses, books,
// templates, racks and impulse responses are content, not tools.
const PB_SKIP = /presets|expansion|course|ebook|template|racks|impulse|bundles|complete-collection|various/i;

async function crawlPb(): Promise<PbProduct[]> {
  const sm = await get('https://www.pluginboutique.com/sitemap.xml');
  if (!sm) throw new Error('Plugin Boutique sitemap unavailable');
  const cats = locs(sm).map((l) => l.loc).filter((u) => /\/categories\/\d+-/.test(u));
  const parents = new Set(['1-Instruments', '2-Effects', '3-Studio-Tools']);
  const leafs = cats.filter((u) => !parents.has(u.split('/').pop()!) && !PB_SKIP.test(u));
  log(`Plugin Boutique: ${leafs.length} of ${cats.length} categories`);
  const byId = new Map<string, PbProduct>();
  for (const cat of leafs) {
    for (let page = 1; page <= 60; page++) {
      const html = await get(`${cat}?page=${page}&shortcut=all&sort=published`);
      if (!html) break;
      const tiles = html.split(/(?=<div[^>]*id="product-tile-\d+")/).slice(1);
      if (!tiles.length) break;
      for (const t of tiles) {
        const attr = (k: string) => new RegExp(`${k}="([^"]*)"`).exec(t)?.[1];
        const id = attr('data-product-id');
        if (!id || byId.has(id)) continue;
        byId.set(id, {
          id,
          name: decode(attr('title') ?? ''),
          developer: decode(/title="([^"]*)" data-product-tile-target="manufacturerLink"/.exec(t)?.[1] ?? ''),
          category: decode(attr('data-category') ?? ''),
          parent: decode(attr('data-parent-category') ?? ''),
          price: attr('data-price') ? Number(attr('data-price')) : undefined,
          currency: attr('data-currency'),
          url: 'https://www.pluginboutique.com' + (/href="(\/product\/[^"]+)"/.exec(t)?.[1] ?? ''),
        });
      }
      if (tiles.length < 48) break;
    }
    log(`  ${cat.split('/').pop()}: ${byId.size} products so far (${requests} requests)`);
  }
  return [...byId.values()];
}

// ---------- 2. Magazine sitemaps ----------
interface Outlet { name: string; index: string; pick: (u: string) => boolean }
const OUTLETS: Outlet[] = [
  { name: 'CDM', index: 'https://cdm.link/sitemap_index.xml', pick: (u) => /post-sitemap/.test(u) },
  { name: 'Synthtopia', index: 'https://www.synthtopia.com/sitemap.xml', pick: (u) => /posts-post-/.test(u) },
  { name: 'Bedroom Producers Blog', index: 'https://bedroomproducersblog.com/sitemap_index.xml', pick: (u) => /post-sitemap/.test(u) },
  { name: 'Gearnews', index: 'https://www.gearnews.com/sitemap_index.xml', pick: (u) => /post-sitemap/.test(u) },
  { name: 'Attack Magazine', index: 'https://www.attackmagazine.com/sitemap_index.xml', pick: (u) => /post-sitemap/.test(u) },
  { name: 'MusicRadar', index: 'https://www.musicradar.com/sitemap.xml', pick: (u) => { const y = /sitemap-(\d{4})-\d\d\.xml/.exec(u)?.[1]; return !!y && Number(y) >= 2016; } },
  { name: 'Sound on Sound', index: 'https://www.soundonsound.com/sitemap.xml', pick: (u) => /sitemap\.xml\?page=/.test(u) },
];
interface Article { outlet: string; url: string; slug: string; date?: string }

async function crawlMags(): Promise<Article[]> {
  const out: Article[] = [];
  for (const o of OUTLETS) {
    const idx = await get(o.index);
    if (!idx) { log(`${o.name}: index unavailable, skipped`); continue; }
    const maps = locs(idx).map((l) => l.loc).filter(o.pick);
    let n = 0;
    for (const m of maps) {
      const xml = await get(m);
      if (!xml) continue;
      for (const { loc, lastmod } of locs(xml)) {
        const p = new URL(loc).pathname.replace(/\/$/, '');
        const slug = p.split('/').pop() ?? '';
        if (slug.length < 4) continue;
        if (o.name === 'Sound on Sound' && !/^\/(reviews|news|techniques|people)\//.test(p)) continue;
        out.push({ outlet: o.name, url: loc, slug: slug.toLowerCase(), date: lastmod });
        n++;
      }
    }
    log(`${o.name}: ${n} articles from ${maps.length} sitemaps (${requests} requests)`);
  }
  return out;
}

// ---------- 3. Match and report ----------
const fold = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const norm = (s: string) => fold(s).replace(/[^a-z0-9]/g, '');
const slugify = (s: string) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const stripVersion = (s: string) => s.replace(/\s+(v|mk|mark\s*)?\d+(\.\d+)*\s*$/i, '').replace(/\s+(mk\s*)?(ii|iii|iv|x)$/i, '').trim();
const NOT_A_TOOL = /\b(upgrade|crossgrade|update from|bundle|expansion|preset|presets|sound ?bank|soundset|sound set|sample pack|loops?|subscription|membership|rent[- ]to[- ]own|course|masterclass|ebook|template|collection|suite upgrade|add-?on pack|soundpack|kit)\b|\bfor (serum|vital|massive|sylenth|spire|omnisphere|kontakt|pigments|diva|phase plant|avenger|hive|zebra|the sub)\b/i;

interface Listing { slug: string; name: string; developer: string; keys: Set<string> }

async function loadListings(): Promise<Listing[]> {
  const dir = new URL('data/listings/', ROOT);
  const out: Listing[] = [];
  for (const f of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
    const fm = (await readFile(new URL(f, dir), 'utf8')).split(/^---\s*$/m)[1] ?? '';
    const top = (k: string) => new RegExp(`^${k}:\\s*(.+)$`, 'm').exec(fm)?.[1].trim().replace(/^["']|["']$/g, '');
    if (top('fixture') === 'true') continue;
    const name = top('name') ?? f;
    const developer = top('developer') ?? '';
    const keys = new Set<string>();
    for (const n of [name, stripVersion(name)]) {
      keys.add(norm(n));
      keys.add(norm(n.replace(new RegExp('^' + developer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+', 'i'), '')));
    }
    out.push({ slug: top('slug') ?? f.replace(/\.md$/, ''), name, developer, keys });
  }
  return out;
}

function devKey(d: string) {
  return norm(d.replace(/\b(audio|music|software|plugins?|technologies|technology|instruments|sounds|labs?|dsp|digital|inc|ltd|gmbh|llc)\b/gi, '')) || norm(d);
}

function report(pb: PbProduct[], arts: Article[], listings: Listing[]) {
  const ourDevs = new Set(listings.map((l) => devKey(l.developer)));
  const keyIndex = new Map<string, Listing>();
  for (const l of listings) for (const k of l.keys) if (k.length >= 3) keyIndex.set(`${devKey(l.developer)}|${k}`, l);

  const cutoff = new Date(Date.now() - 2 * 365 * 864e5).toISOString().slice(0, 10);
  const bySlugWord = new Map<string, Article[]>(); // first word of the product slug → articles containing it
  const artWords = arts.map((a) => ({ a, words: new Set(a.slug.split('-')) }));

  const rows = [];
  let listed = 0, skipped = 0;
  for (const p of pb) {
    // Tiles without a /product/ link are bundle pages ("meta products"), not tools.
    if (!p.name || !p.url.includes('/product/') || NOT_A_TOOL.test(p.name)) { skipped++; continue; }
    const dk = devKey(p.developer);
    const bare = p.name.replace(new RegExp('^' + p.developer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+', 'i'), '');
    const keys = [p.name, bare, stripVersion(p.name), stripVersion(bare)].map(norm);
    const hit = keys.map((k) => keyIndex.get(`${dk}|${k}`)).find(Boolean)
      ?? listings.find((l) => devKey(l.developer) === dk && [...l.keys].some((k) => k.length >= 5 && keys.some((pk) => pk.length >= 5 && (pk.startsWith(k) || k.startsWith(pk)))));
    if (hit) { listed++; continue; }

    // Coverage: article URL slugs that contain the product slug AND the developer's name as a
    // word, so generic names ("Lo-Fi", "De-Esser", "One") only count articles about this maker's
    // tool. Names of three or more words are distinctive enough on their own.
    const ps = slugify(stripVersion(bare)) || slugify(bare);
    const devWords = slugify(p.developer).split('-').filter((w) => w.length >= 3 && !/^(audio|music|software|plugins?|sounds?|digital|labs?|the)$/.test(w));
    const needDev = ps.split('-').length < 3;
    if (!bySlugWord.has(ps)) {
      const first = ps.split('-')[0];
      bySlugWord.set(ps, artWords.filter(({ a, words }) => words.has(first) && `-${a.slug}-`.includes(`-${ps}-`)).map(({ a }) => a));
    }
    const mentions = bySlugWord.get(ps)!.filter((a) => !needDev || (devWords.length > 0 && devWords.some((w) => `-${a.slug}-`.includes(`-${w}-`))));
    rows.push({
      name: p.name, developer: p.developer, developer_listed: ourDevs.has(dk),
      pb_category: `${p.parent} / ${p.category}`, price: p.price, currency: p.currency, pb_url: p.url,
      mentions: mentions.length, recent_mentions: mentions.filter((a) => (a.date ?? '') >= cutoff).length,
      outlets: [...new Set(mentions.map((a) => a.outlet))],
      sample: mentions.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).slice(0, 3).map((a) => a.url),
    });
  }
  rows.sort((a, b) => b.outlets.length - a.outlets.length || b.recent_mentions - a.recent_mentions || b.mentions - a.mentions);
  return { rows, listed, skipped };
}

// ---------- main ----------
await mkdir(CACHE, { recursive: true });
await mkdir(OUT, { recursive: true });
const pbFile = new URL('pb-catalogue.json', CACHE);
const magFile = new URL('articles.json', CACHE);
if (!only || only === 'pb') await writeFile(pbFile, JSON.stringify(await crawlPb()));
if (!only || only === 'mags') await writeFile(magFile, JSON.stringify(await crawlMags()));
if (!only || only === 'report') {
  const pb: PbProduct[] = JSON.parse(await readFile(pbFile, 'utf8'));
  const arts: Article[] = JSON.parse(await readFile(magFile, 'utf8'));
  const listings = await loadListings();
  const { rows, listed, skipped } = report(pb, arts, listings);
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(new URL('candidates.json', OUT), JSON.stringify({ generated: today, pb_products: pb.length, articles: arts.length, listings: listings.length, already_listed: listed, not_tools: skipped, candidates: rows }, null, 1));

  const perOutlet = Object.entries(arts.reduce<Record<string, number>>((m, a) => ((m[a.outlet] = (m[a.outlet] ?? 0) + 1), m), {}));
  const covered = rows.filter((r) => r.mentions > 0);
  const newDevs = Object.entries(covered.filter((r) => !r.developer_listed).reduce<Record<string, number>>((m, r) => ((m[r.developer] = (m[r.developer] ?? 0) + r.outlets.length), m), {}))
    .sort((a, b) => b[1] - a[1]).slice(0, 40);
  const md = [
    `# Missing tools — discovery report (${today})`,
    '',
    `Generated by \`npm run discover\`. Candidates only: each still needs the listing skill's research before it goes live.`,
    '',
    `- Plugin Boutique catalogue read: **${pb.length}** products; **${skipped}** dropped as not tools (presets, expansions, bundles, upgrades, courses); **${listed}** already listed.`,
    `- Magazine article URLs read: **${arts.length}** (${perOutlet.map(([o, n]) => `${o} ${n}`).join(', ')}).`,
    `- Not read: Rekkerd and MusicTech (their robots.txt blocks Anthropic crawlers), KVR (bot challenge).`,
    `- **${rows.length}** Plugin Boutique tools we don't list; **${covered.length}** of them are named in at least one magazine URL.`,
    '',
    'Coverage = article URLs whose slug names the product (and the developer, for short names). It is a rough signal from URLs only: no article text was read.',
    '',
    '## Top 150 by coverage',
    '',
    '| # | Tool | Developer | PB category | Outlets | Mentions (2y) | Example |',
    '|---|---|---|---|---|---|---|',
    ...covered.slice(0, 150).map((r, i) => `| ${i + 1} | [${r.name}](${r.pb_url}) | ${r.developer}${r.developer_listed ? '' : ' ★'} | ${r.pb_category} | ${r.outlets.join(', ')} | ${r.mentions} (${r.recent_mentions}) | ${r.sample[0] ? `[link](${r.sample[0]})` : ''} |`),
    '',
    '★ = developer has no listing yet.',
    '',
    '## Developers we don\'t list, by coverage',
    '',
    ...newDevs.map(([d, n]) => `- ${d} (${n})`),
    '',
    `The full list (${rows.length} rows, including tools with no coverage) is in \`candidates.json\`.`,
    '',
  ].join('\n');
  await writeFile(new URL('missing-tools.md', OUT), md);
  log(`report: ${rows.length} candidates, ${covered.length} with coverage → reports/discovery/`);
}
log(`done, ${requests} network requests`);
