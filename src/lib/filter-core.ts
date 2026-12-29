// Pure filter logic shared by the shelf page script and unit tests. No DOM here.

export const PRICE_STOPS = [0, 25, 50, 100, 250, 500] as const;
export const PRICE_LABELS = ['Free', '$25', '$50', '$100', '$250', '$500+'];
export const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'] as const;
export const LEVEL_LABELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
export const RUNS = ['macOS', 'Windows', 'Linux', 'iOS', 'Android', 'Web', 'VR'] as const;
export const RUNS_LABEL: Record<string, string> = { Web: 'Web browser' };
export const FORMATS = ['VST3', 'AU', 'AAX', 'CLAP', 'AUv3', 'LV2', 'Standalone', 'Max for Live', 'Library'] as const;
/** Cross-category tags: filter any level of the library (home, categories, shelves). */
export const TAGS = ['ai', 'emulation', 'experimental', 'open-source', 'staple', 'realistic', 'funky-design', 'minimal', 'generative'] as const;
export const TAG_LABEL: Record<string, string> = {
  ai: 'AI', emulation: 'Emulation', experimental: 'Experimental', 'open-source': 'Open source', staple: 'Industry standards',
  realistic: 'Acoustic realism', 'funky-design': 'Funky design', minimal: 'Hyper minimal', generative: 'Generative',
};
export const TAG_COLOR: Record<string, string> = {
  ai: '#6FD3FF', emulation: '#FFB98F', experimental: '#8EEBCB', 'open-source': '#B79CFF', staple: '#D7DDE8',
  realistic: '#E3C9A3', 'funky-design': '#FF8FC0', minimal: '#9FB6FF', generative: '#7EE08A',
};
/** Tags that a listing also gets from a Feel keyword. On shelves where that Feel exists, the tag is shown as the Feel. */
export const TAG_FEEL: Record<string, string> = { experimental: 'experimental', realistic: 'realistic', minimal: 'minimal', generative: 'generative' };
/** Instrument families (listing field `instrument`): the real instrument a tool is or reproduces, not the sounds in its presets.
 *  Grouped by the Real instruments sub-shelf they usually sit on; a 4th tree level can later split a type by these values. */
export const INSTRUMENTS = ['piano', 'electric-piano', 'organ', 'other-keys', 'bowed-strings', 'plucked-strings', 'guitar', 'bass', 'woodwind', 'brass', 'mallets', 'percussion', 'voice', 'choir'] as const;
export const INSTRUMENT_LABEL: Record<string, string> = {
  piano: 'Piano', 'electric-piano': 'Electric piano', organ: 'Organ', 'other-keys': 'Other keyboards',
  'bowed-strings': 'Bowed strings', 'plucked-strings': 'Harp & plucked strings', guitar: 'Guitar', bass: 'Bass',
  woodwind: 'Woodwind', brass: 'Brass', mallets: 'Mallets', percussion: 'Percussion', voice: 'Solo voice', choir: 'Choir',
};
/** URL-safe developer id: "Valhalla DSP" → "valhalla-dsp". */
export const devSlug = (name: string) =>
  name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** A tool's slug as six characters, so a page listing every tool stays light. */
export function tinyId(slug: string): string {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) h = Math.imul(h ^ slug.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0).toString(36).padStart(7, '0').slice(-6);
}
export const SORTS = { known: 'best known', newest: 'newest', price: 'price, low to high', name: 'name, A–Z' } as const;
export type SortKey = keyof typeof SORTS;

/** Release year (from first_release). Stop 0 = no lower bound ("Older"); the last stop = this year,
 *  and as an upper bound means no limit ("Now"). */
export const THIS_YEAR = new Date().getFullYear();
export const RELEASE_STOPS = [0, 2005, 2010, 2015, 2020, 2023, THIS_YEAR] as const;
export const RELEASE_LABELS = ['Older', '2005', '2010', '2015', '2020', '2023', 'Now'];
/** Fringe ↔ mainstream: who makes a tool and how widely it's used (see sceneOf in lib/listings.ts). */
export const SCENES = ['fringe', 'indie', 'established', 'big', 'mainstream'] as const;
export const SCENE_LABELS = ['Fringe', 'Indie', 'Established', 'Big company', 'Mainstream'];
export const SCENE_DESC = [
  'One person, a research lab, a young project or a volunteer open-source one, not yet widely used',
  'A small team or an open-source community',
  'A mid-size company',
  'A big company (100+ people)',
  'An industry standard, or a big company’s tool used by notable artists',
];
export const GRAD = { price: ['#4FD8C8', '#B79CFF'], level: ['#7EE08A', '#F2E28A', '#FF7F7F'], released: ['#9FB6FF', '#8EEBCB'], scene: ['#FF8FC0', '#B79CFF', '#9FB6FF', '#BFD0EC', '#E6EAF2'] } as const;
export type SliderKey = 'price' | 'level' | 'released' | 'scene';

export interface FilterState {
  feels: string[];
  tags: string[];
  dev: string[];
  inst: string[];
  runs: string[];
  fmt: string[];
  price: [number, number]; // stop indices
  level: [number, number];
  released: [number, number];
  scene: [number, number];
  sort: SortKey;
}

export interface RowData {
  tags?: string[];
  dev?: string;
  inst?: string[];
  price: number;
  level: string;
  year?: number; // first release year
  scene?: number; // index into SCENES
  runs: string[];
  fmt: string[];
  feels: string[];
  /** Per-edition or per-platform prices (current currency); `price` is the cheapest. */
  opts?: { r: string[]; price: number }[];
}

/** The price that counts for this filter state: with Runs on set, the cheapest option on those platforms. */
export function priceFor(r: RowData, s: Pick<FilterState, 'runs'>): number {
  if (!r.opts?.length || !s.runs.length) return r.price;
  const ok = r.opts.filter((o) => o.r.some((x) => s.runs.includes(x)));
  return ok.length ? Math.min(...ok.map((o) => o.price)) : r.price;
}

export const FULL = { price: [0, PRICE_STOPS.length - 1] as [number, number], level: [0, LEVELS.length - 1] as [number, number], released: [0, RELEASE_STOPS.length - 1] as [number, number], scene: [0, SCENES.length - 1] as [number, number] };

export function emptyState(): FilterState {
  return { feels: [], tags: [], dev: [], inst: [], runs: [], fmt: [], price: [...FULL.price], level: [...FULL.level], released: [...FULL.released], scene: [...FULL.scene], sort: 'known' };
}

const list = (v: string | null, allowed?: readonly string[]) =>
  (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : []).filter((x, i, a) => a.indexOf(x) === i && (!allowed || allowed.includes(x)));

function range(v: string | null, full: [number, number]): [number, number] {
  const m = v?.match(/^(\d+)-(\d+)$/);
  if (!m) return [...full];
  const a = Math.max(full[0], Math.min(full[1], Number(m[1])));
  const b = Math.max(full[0], Math.min(full[1], Number(m[2])));
  return a <= b ? [a, b] : [b, a];
}

export function parseState(q: URLSearchParams, feelsAllowed?: readonly string[]): FilterState {
  const sort = q.get('sort');
  return {
    feels: list(q.get('feel'), feelsAllowed),
    tags: list(q.get('tag'), TAGS),
    dev: list(q.get('dev')).filter((d) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(d)),
    inst: list(q.get('inst'), INSTRUMENTS),
    runs: list(q.get('runs'), RUNS),
    fmt: list(q.get('fmt'), FORMATS),
    price: range(q.get('price'), FULL.price),
    level: range(q.get('level'), FULL.level),
    released: range(q.get('released'), FULL.released),
    scene: range(q.get('scene'), FULL.scene),
    sort: sort && sort in SORTS ? (sort as SortKey) : 'known',
  };
}

const isFull = (r: [number, number], f: [number, number]) => r[0] === f[0] && r[1] === f[1];

/** Only non-default values go into the URL, so a clean shelf has a clean URL. */
export function serializeState(s: FilterState): string {
  const q = new URLSearchParams();
  if (s.feels.length) q.set('feel', s.feels.join(','));
  if (s.tags.length) q.set('tag', s.tags.join(','));
  if (s.inst.length) q.set('inst', s.inst.join(','));
  if (s.runs.length) q.set('runs', s.runs.join(','));
  if (s.fmt.length) q.set('fmt', s.fmt.join(','));
  if (s.dev.length) q.set('dev', s.dev.join(','));
  if (!isFull(s.price, FULL.price)) q.set('price', s.price.join('-'));
  if (!isFull(s.level, FULL.level)) q.set('level', s.level.join('-'));
  if (!isFull(s.released, FULL.released)) q.set('released', s.released.join('-'));
  if (!isFull(s.scene, FULL.scene)) q.set('scene', s.scene.join('-'));
  if (s.sort !== 'known') q.set('sort', s.sort);
  return q.toString().replace(/%2C/g, ',');
}

/**
 * Feels and tags: a tool must have every selected one (they narrow).
 * Instrument / Runs on / Format / Developer: any selected option matches (OR within a group).
 * Groups combine with AND.
 */
export function matches(r: RowData, s: FilterState): boolean {
  if (s.feels.some((f) => !r.feels.includes(f))) return false;
  if (s.tags.some((t) => !(r.tags ?? []).includes(t))) return false;
  if (s.inst.length && !s.inst.some((x) => (r.inst ?? []).includes(x))) return false;
  if (s.runs.length && !s.runs.some((x) => r.runs.includes(x))) return false;
  if (s.fmt.length && !s.fmt.some((x) => r.fmt.includes(x))) return false;
  if (s.dev.length && !s.dev.includes(r.dev ?? '')) return false;
  const lo = PRICE_STOPS[s.price[0]];
  const hiIdx = s.price[1];
  const hi = hiIdx === PRICE_STOPS.length - 1 ? Infinity : PRICE_STOPS[hiIdx];
  const price = priceFor(r, s);
  if (price < lo || price > hi) return false;
  const lv = LEVELS.indexOf(r.level as (typeof LEVELS)[number]);
  if (lv < s.level[0] || lv > s.level[1]) return false;
  if (r.year !== undefined && !isFull(s.released, FULL.released)) {
    const [a, b] = s.released;
    const last = RELEASE_STOPS.length - 1;
    const lo = a === 0 ? -Infinity : RELEASE_STOPS[a];
    const hi = b === last ? Infinity : b === 0 ? RELEASE_STOPS[1] - 1 : RELEASE_STOPS[b];
    if (r.year < lo || r.year > hi) return false;
  }
  if (r.scene !== undefined && (r.scene < s.scene[0] || r.scene > s.scene[1])) return false;
  return true;
}

export function anyActive(s: FilterState) {
  return s.feels.length + s.tags.length + s.dev.length + s.inst.length + s.runs.length + s.fmt.length > 0 || !isFull(s.price, FULL.price) || !isFull(s.level, FULL.level) || !isFull(s.released, FULL.released) || !isFull(s.scene, FULL.scene);
}

/** Query keys that hold filter state (and sort). */
export const STATE_KEYS = ['feel', 'tag', 'inst', 'runs', 'fmt', 'dev', 'price', 'level', 'released', 'scene', 'sort'] as const;

/**
 * Filters persist while browsing: the remembered query, with any filter key the page's own URL
 * sets taking its place (a link to `?feel=warm` changes the feel, and keeps "Free only").
 */
export function mergeQuery(stored: string, url: URLSearchParams): URLSearchParams {
  const q = new URLSearchParams(stored);
  for (const k of STATE_KEYS) if (url.has(k)) q.set(k, url.get(k)!);
  return q;
}

/**
 * What to remember: the page's state, plus remembered feels, developers and instruments that
 * this page can't show (so they're still there on the next page that can). Clearing drops them.
 */
export function rememberState(s: FilterState, carried: FilterState, here: { feels: (v: string) => boolean; dev: (v: string) => boolean; inst: (v: string) => boolean }): FilterState {
  const keep = (mine: string[], old: string[], ok: (v: string) => boolean) => [...mine, ...old.filter((v) => !ok(v) && !mine.includes(v))];
  return { ...s, feels: keep(s.feels, carried.feels, here.feels), dev: keep(s.dev, carried.dev, here.dev), inst: keep(s.inst, carried.inst, here.inst) };
}

/** Text for a slider's current range, or null when it covers everything (mockup `rangeText`). */
export function rangeText(k: SliderKey, r: [number, number], sym = '$'): string | null {
  if (k === 'released') {
    const L = RELEASE_LABELS, last = L.length - 1, [a, b] = r;
    if (a === 0 && b === last) return null;
    if (a === b) return a === 0 ? `Before ${L[1]}` : a === last ? 'This year' : `Released in ${L[a]}`;
    if (a === 0) return `Up to ${L[b]}`;
    if (b === last) return `Since ${L[a]}`;
    return `${L[a]}–${L[b]}`;
  }
  const labels = k === 'price' ? PRICE_LABELS.map((l) => l.replace('$', sym)) : k === 'scene' ? SCENE_LABELS : LEVEL_LABELS;
  const n = labels.length;
  const [a, b] = r;
  if (a === 0 && b === n - 1) return null;
  if (a === b) return k === 'price' && a === 0 ? 'Free only' : labels[a];
  if (k === 'price') {
    if (a === 0) return 'Up to ' + labels[b];
    if (b === n - 1) return labels[a] + ' and up';
  }
  return labels[a] + '–' + labels[b];
}

/** Clicking a stop: outside the range extends it; inside, the nearer thumb moves (mockup behaviour). */
export function clickStop(r: [number, number], i: number): [number, number] {
  const [a, b] = r;
  if (i < a) return [i, b];
  if (i > b) return [a, i];
  return i - a <= b - i ? [i, b] : [a, i];
}

const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Colour at position t (0–1) along a multi-stop gradient. */
export function colorAt(cols: readonly string[], t: number): string {
  const seg = (cols.length - 1) * Math.max(0, Math.min(1, t));
  const i = Math.min(Math.floor(seg), cols.length - 2);
  const f = seg - i;
  const a = hx(cols[i]);
  const b = hx(cols[i + 1]);
  return '#' + a.map((v, j) => Math.round(v + (b[j] - v) * f).toString(16).padStart(2, '0')).join('');
}
