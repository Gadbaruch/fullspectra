// Keeps listing files in the v14 layout, so changes across many listings stay small.
// Safe to run any time; it only edits what is out of place. publish.sh runs it before every commit.
//
//   node scripts/listings/tidy.ts               tidy every listing (and fixture)
//   node scripts/listings/tidy.ts --developers  first, move values shared by a developer's listings into developers.yaml
//   node scripts/listings/tidy.ts --check       change nothing; exit 1 if anything would change
//
// What it does to each listing:
// 1. Curator notes (everything after the "for curators" marker) move to data/notes/<slug>.md.
// 2. Differentiator `vs` lists are dropped; `peers_checked` (date) records the check instead.
// 3. `developer_note`, `platforms_note` and `community.places` / `community.channels` equal to the
//    developer's defaults in data/developers.yaml are dropped (the site fills them in).
// 4. schema_version 13 → 14 (v14 is this layout change only).
//
// Text is cut by exact YAML ranges, never re-serialised, so untouched lines stay byte-for-byte.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { devSlug } from '../../src/lib/filter-core.ts';
import { parseDocument, isMap, isSeq, isPair, isScalar, stringify, type Document, type Pair, type YAMLMap } from 'yaml';

const ROOT = new URL('../../', import.meta.url);
const p = (rel: string) => new URL(rel, ROOT).pathname;
const MARKER = '<!-- Everything below is for curators and is never shown on the site. -->';
const args = new Set(process.argv.slice(2));
const CHECK = args.has('--check');
const DEVS = args.has('--developers');
const QUIET = args.has('--quiet');

type File = { path: string; dir: string; text: string; fm: string; body: string; data: any; doc: Document };
function load(dir: string): File[] {
  if (!existsSync(p(`data/${dir}/`))) return [];
  return readdirSync(p(`data/${dir}/`))
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const path = p(`data/${dir}/${f}`);
      const text = readFileSync(path, 'utf8');
      const m = text.match(/^---\n([\s\S]*?\n)---\n?([\s\S]*)$/);
      if (!m) throw new Error(`${path}: no frontmatter`);
      const doc = parseDocument(m[1]);
      return { path, dir, text, fm: m[1], body: m[2], data: doc.toJS(), doc };
    });
}
const files = [...load('listings'), ...load('fixtures')];
const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const day = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10));

// ---------- developers.yaml ----------
const devPath = p('data/developers.yaml');
let devText = readFileSync(devPath, 'utf8');
const DEV_KEYS = ['note', 'platforms_note', 'community'] as const;

if (DEVS) {
  // For each developer with 2+ listings: the most common non-empty value (shared by 2+) becomes the default.
  const devDoc = parseDocument(devText);
  const devs = devDoc.toJS() as Record<string, any>;
  const groups = new Map<string, File[]>();
  for (const f of files) if (f.dir === 'listings') groups.set(devSlug(f.data.developer), [...(groups.get(devSlug(f.data.developer)) ?? []), f]);
  const mode = (g: File[], get: (d: any) => unknown) => {
    const c = new Map<string, { v: unknown; n: number }>();
    for (const f of g) {
      const v = get(f.data);
      if (v == null || v === '' || (Array.isArray(v) && !v.length)) continue;
      const k = JSON.stringify(v);
      c.set(k, { v, n: (c.get(k)?.n ?? 0) + 1 });
    }
    const top = [...c.values()].sort((a, b) => b.n - a.n)[0];
    return top && top.n >= 2 ? top.v : undefined;
  };
  const inserts: { at: number; text: string }[] = [];
  for (const item of (devDoc.contents as YAMLMap).items as Pair<any, any>[]) {
    const slug = String(item.key.value);
    const g = groups.get(slug);
    if (!g || g.length < 2) continue;
    const cur = devs[slug];
    const add: Record<string, unknown> = {};
    if (cur.note === undefined) { const v = mode(g, (d) => d.developer_note); if (v !== undefined) add.note = v; }
    if (cur.platforms_note === undefined) { const v = mode(g, (d) => d.platforms_note); if (v !== undefined) add.platforms_note = v; }
    if (cur.community === undefined) {
      const places = mode(g, (d) => d.community?.places), channels = mode(g, (d) => d.community?.channels);
      if (places || channels) add.community = { ...(places ? { places } : {}), ...(channels ? { channels } : {}) };
    }
    if (!Object.keys(add).length) continue;
    // Listings with no platforms_note keep showing none: give them an explicit empty one.
    if (add.platforms_note) for (const f of g) if (f.data.platforms_note === undefined) f.data.__emptyPlatformsNote = true;
    const block = stringify(add, { lineWidth: 0 }).replace(/^(?=.)/gm, '  ');
    // Insert after the entry's last line.
    const end = (item.value as YAMLMap).range![2];
    inserts.push({ at: devText[end - 1] === '\n' ? end : devText.indexOf('\n', end) + 1, text: block });
  }
  for (const { at, text } of inserts.sort((a, b) => b.at - a.at)) devText = devText.slice(0, at) + text + devText.slice(at);
  if (!CHECK) writeFileSync(devPath, devText);
  if (!QUIET) console.log(`developers.yaml: defaults added for ${inserts.length} developers`);
}
const devDefaults = parseDocument(devText).toJS() as Record<string, any>;

// ---------- peers ----------
const live = files.filter((f) => f.dir === 'listings' && f.data.status === 'approved' && !f.data.fixture);
const shelf = new Map<string, File[]>();
for (const f of live) shelf.set(f.data.category, [...(shelf.get(f.data.category) ?? []), f]);
const prevDay = (d: string) => new Date(Date.parse(d) - 864e5).toISOString().slice(0, 10);

/** The date the differentiators were last checked against the whole shelf, worked out from old `vs` lists. */
function peersCheckedFromVs(f: File): string | undefined {
  const vs = new Set<string>((f.data.differentiators ?? []).flatMap((x: any) => x.vs ?? []));
  if (!vs.size) return undefined;
  const peers = (shelf.get(f.data.category) ?? []).filter((x) => x !== f);
  const unchecked = peers.filter((x) => !vs.has(x.data.slug)).map((x) => day(x.data.added)).sort();
  if (unchecked.length) return prevDay(unchecked[0]);
  return [day(f.data.added), ...peers.map((x) => day(x.data.added))].sort().at(-1);
}

// ---------- per listing ----------
type Cut = { from: number; to: number; text: string };
const lineStart = (s: string, i: number) => s.lastIndexOf('\n', i - 1) + 1;
/** Range of a pair: from its key's line start to the next pair's key line start (or the map's end). */
function pairRange(fm: string, map: YAMLMap, i: number): [number, number] {
  const items = map.items as Pair<any, any>[];
  const from = lineStart(fm, items[i].key.range[0]);
  const to = i + 1 < items.length ? lineStart(fm, items[i + 1].key.range[0]) : (() => { const e = map.range![2]; return fm[e - 1] === '\n' ? e : fm.indexOf('\n', e) + 1 || fm.length; })();
  return [from, to];
}
const keyIndex = (map: YAMLMap, k: string) => (map.items as Pair<any, any>[]).findIndex((x) => isScalar(x.key) && x.key.value === k);

let changed = 0;
const report: string[] = [];
for (const f of files) {
  const top = f.doc.contents as YAMLMap;
  const cuts: Cut[] = [];
  const what: string[] = [];
  const d = f.data;
  const dev = devDefaults[devSlug(String(d.developer ?? ''))] ?? {};

  // 2. vs → peers_checked
  const di = keyIndex(top, 'differentiators');
  if (di >= 0 && isSeq(top.items[di].value)) {
    let any = false;
    for (const it of (top.items[di].value as any).items) {
      if (!isMap(it)) continue;
      const vi = keyIndex(it, 'vs');
      if (vi < 0) continue;
      const [from, to] = pairRange(f.fm, it, vi);
      cuts.push({ from, to, text: '' });
      any = true;
    }
    if (any) {
      const checked = d.peers_checked === undefined ? peersCheckedFromVs(f) : undefined;
      if (checked && checked !== day(d.added)) {
        const [, to] = pairRange(f.fm, top, di);
        cuts.push({ from: to, to, text: `peers_checked: ${checked}\n` });
      }
      what.push('vs → peers_checked');
    }
  }

  // 3. developer defaults
  if (dev.note !== undefined && d.developer_note !== undefined && same(d.developer_note, dev.note)) {
    const [from, to] = pairRange(f.fm, top, keyIndex(top, 'developer_note'));
    cuts.push({ from, to, text: '' });
    what.push('developer_note');
  }
  const pi = keyIndex(top, 'platforms_note');
  if (dev.platforms_note !== undefined && pi >= 0 && same(d.platforms_note, dev.platforms_note)) {
    cuts.push({ from: pairRange(f.fm, top, pi)[0], to: pairRange(f.fm, top, pi)[1], text: '' });
    what.push('platforms_note');
  } else if (d.__emptyPlatformsNote && pi < 0) {
    const ai = keyIndex(top, 'platforms');
    const [, to] = pairRange(f.fm, top, ai);
    cuts.push({ from: to, to, text: 'platforms_note: ""\n' });
  }
  const ci = keyIndex(top, 'community');
  if (dev.community && ci >= 0 && isMap(top.items[ci].value)) {
    const cm = top.items[ci].value as YAMLMap;
    const drop = (['places', 'channels'] as const).filter((k) => dev.community[k] !== undefined && keyIndex(cm, k) >= 0 && same(d.community?.[k], dev.community[k]));
    const left = (cm.items as Pair<any, any>[]).filter((x) => !drop.includes(x.key.value));
    if (drop.length && !left.length) {
      const [from, to] = pairRange(f.fm, top, ci);
      cuts.push({ from, to, text: '' });
    } else for (const k of drop) {
      const [from, to] = pairRange(f.fm, cm, keyIndex(cm, k));
      cuts.push({ from, to, text: '' });
    }
    if (drop.length) what.push(`community ${drop.join('+')}`);
  }

  // 4. schema version
  const si = keyIndex(top, 'schema_version');
  if (si >= 0 && d.schema_version === 13) {
    const v = top.items[si].value as any;
    cuts.push({ from: v.range[0], to: v.range[1], text: '14' });
    what.push('v14');
  }

  let fm = f.fm;
  for (const c of cuts.sort((a, b) => b.from - a.from || b.to - a.to)) fm = fm.slice(0, c.from) + c.text + fm.slice(c.to);

  // 1. curator notes → data/notes/<slug>.md
  let body = f.body;
  const at = body.indexOf(MARKER);
  if (at >= 0) {
    const notes = body.slice(at + MARKER.length).replace(/^\s*\n/, '').trimEnd();
    body = body.slice(0, at).trimEnd() + '\n';
    const np = p(`data/notes/${d.slug}.md`);
    const head = `# ${d.name}: curator notes\n\nFor data/${f.dir}/${d.slug}.md. Never shown on the site.\n\n`;
    const prev = existsSync(np) ? readFileSync(np, 'utf8').trimEnd() + '\n\n' : head;
    if (notes && !CHECK) {
      mkdirSync(p('data/notes/'), { recursive: true });
      writeFileSync(np, prev + notes + '\n');
    }
    what.push('notes');
  }

  const out = `---\n${fm}---\n${body}`;
  if (out !== f.text) {
    changed++;
    report.push(`${f.dir}/${d.slug}: ${what.join(', ')}`);
    if (!CHECK) writeFileSync(f.path, out);
  }
}
if (!QUIET) console.log(`${changed} listing file(s) ${CHECK ? 'need tidying' : 'tidied'}${changed && changed <= 20 ? ':\n  ' + report.join('\n  ') : ''}`);
if (CHECK && changed) process.exit(1);
