// "Find my next tool": four taps (what you make, your level, what you're after, budget + device) →
// a small kit of real tools. Pure and shared by the browser (KitFlow / kit page) and the tests.
// Plain matching on listing data (Feels, shelf, level, price, platforms): no AI, no cost, instant.
// Never ranked by money: affiliate status or sponsorship plays no part here.

export interface KitTool {
  s: string;        // slug
  n: string;        // name
  d: string;        // developer
  c: string;        // category path, e.g. effects/reverb
  f: string[];      // Feels
  t: string[];      // tags
  l: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  p: string[];      // platforms
  free: boolean;    // has a free version
  eur: number;      // cheapest price in euro (0 when free)
  usd: number;
  sub?: boolean;    // subscription
  img?: string;
  sum: string;      // one-line summary
  k?: string;       // what it is (lib/kind.ts)
}

export interface Answers { g: string[]; l: string; w: string; b: string; on: string[] }

type Opt = { id: string; label: string; hint?: string };
type Weights = { feels?: string[]; shelves?: string[]; tags?: string[] };

export const GENRES: (Opt & Weights & { adj: string })[] = [
  { id: 'beats', label: 'Beats & hip-hop', adj: 'beat-making', feels: ['gritty', 'vintage', 'warm', 'lo-fi', 'loop-based', 'funky'], shelves: ['instruments/sample-based', 'instruments/drums-percussion', 'workstations/grooveboxes', 'effects/lo-fi-degrade', 'effects/saturation-distortion'] },
  { id: 'electronic', label: 'Techno & house', adj: 'techno', feels: ['dark', 'cold', 'aggressive', 'modular', 'hardware-like', 'evolving', 'real-time'], shelves: ['instruments/synths', 'workstations/grooveboxes', 'effects/delay', 'instruments/drums-percussion'] },
  { id: 'ambient', label: 'Ambient & textures', adj: 'ambient', feels: ['lush', 'spacey', 'evolving', 'meditative', 'glassy', 'cinematic'], shelves: ['effects/reverb', 'effects/spectral-granular', 'instruments/synths', 'effects/delay'] },
  { id: 'lofi', label: 'Lo-fi & chill', adj: 'lo-fi', feels: ['lo-fi', 'warm', 'vintage', 'gritty'], shelves: ['effects/lo-fi-degrade', 'effects/saturation-distortion', 'instruments/sample-based'] },
  { id: 'film', label: 'Film & game music', adj: 'cinematic', feels: ['cinematic', 'ensemble', 'realistic', 'lush', 'immersive'], shelves: ['instruments/real-instruments', 'instruments/sample-based', 'effects/reverb'] },
  { id: 'songs', label: 'Songs & pop', adj: 'songwriting', feels: ['bright', 'transparent', 'warm', 'realistic', 'detailed'], shelves: ['effects/pitch-vocal', 'effects/dynamics', 'effects/eq-filter', 'workstations/full-daws', 'instruments/real-instruments'] },
  { id: 'experimental', label: 'Experimental & noise', adj: 'experimental', feels: ['experimental', 'chaotic', 'glitchy', 'generative', 'modular', 'low-level'], shelves: ['effects/spectral-granular', 'instruments/experimental', 'code/live-coding', 'workstations/modular-patching'], tags: ['experimental'] },
  { id: 'chip', label: 'Chiptune & game sounds', adj: 'chiptune', feels: ['chiptune', 'lo-fi', 'playful'], shelves: ['workstations/trackers'] },
];

export const LEVELS: (Opt & { ok: KitTool['l'][]; prefer: KitTool['l']; word: string })[] = [
  { id: 'start', label: 'Just starting', hint: 'Under a year, or curious', ok: ['beginner', 'intermediate'], prefer: 'beginner', word: 'fresh' },
  { id: 'some', label: 'I know my way around', hint: 'A few years in', ok: ['beginner', 'intermediate', 'advanced'], prefer: 'intermediate', word: '' },
  { id: 'pro', label: 'Seasoned', hint: "It's a big part of my life", ok: ['beginner', 'intermediate', 'advanced', 'expert'], prefer: 'advanced', word: 'seasoned' },
];

export const GOALS: (Opt & Weights & { noun: string })[] = [
  { id: 'sound', label: 'A new sound', hint: 'Synths, samplers, wild effects', noun: 'sound hunter', shelves: ['instruments/', 'effects/spectral-granular', 'effects/modulation'] },
  { id: 'mix', label: 'Better mixes', hint: 'EQ, compression, space, loudness', noun: 'mix fixer', shelves: ['effects/dynamics', 'effects/eq-filter', 'effects/channel-strips', 'utilities/metering-analysis', 'utilities/mastering-assistants', 'effects/stereo-imaging', 'effects/reverb'] },
  { id: 'block', label: 'Get unstuck', hint: 'Ideas, happy accidents', noun: 'block breaker', feels: ['generative', 'playful', 'chaotic', 'automatic'], shelves: ['toys/', 'utilities/midi-tools', 'instruments/experimental', 'workstations/new-experimental'], tags: ['generative'] },
  { id: 'live', label: 'Play live & jam', hint: 'Hands on, in the moment', noun: 'live jammer', feels: ['live', 'real-time', 'hands-on', 'loop-based'], shelves: ['workstations/live-looping', 'workstations/grooveboxes'] },
  { id: 'home', label: 'A place to make music', hint: 'A DAW or a groovebox', noun: 'studio builder', shelves: ['workstations/full-daws', 'workstations/browser-daws', 'workstations/grooveboxes', 'workstations/trackers'] },
  { id: 'weird', label: 'Something fun & weird', hint: 'Toys, games, code', noun: 'tinkerer', shelves: ['toys/', 'code/live-coding', 'workstations/new-experimental'], tags: ['experimental', 'funky-design'] },
];

export const BUDGETS: (Opt & { max: number })[] = [
  { id: 'free', label: 'Free only', max: 0 },
  { id: '50', label: 'Up to €50', max: 50 },
  { id: '150', label: 'Up to €150', max: 150 },
  { id: 'any', label: 'No limit', max: Infinity },
];

export const DEVICES: (Opt & { platforms: string[] })[] = [
  { id: 'mac', label: 'Mac', platforms: ['macOS'] },
  { id: 'win', label: 'Windows', platforms: ['Windows'] },
  { id: 'linux', label: 'Linux', platforms: ['Linux'] },
  { id: 'ios', label: 'iPhone / iPad', platforms: ['iOS'] },
  { id: 'android', label: 'Android', platforms: ['Android'] },
];

const byId = <T extends Opt>(list: T[], id: string) => list.find((x) => x.id === id);

/** The answers as a URL query (shareable kit link) and back. Unknown values are dropped. */
export function toQuery(a: Answers): string {
  const q = new URLSearchParams({ g: a.g.join(','), l: a.l, w: a.w, b: a.b, on: a.on.join(',') });
  return q.toString().replace(/%2C/g, ',');
}
export function fromQuery(q: URLSearchParams): Answers | undefined {
  const list = (k: string, ok: Opt[]) => (q.get(k) ?? '').split(',').filter((x) => ok.some((o) => o.id === x));
  const a: Answers = { g: list('g', GENRES).slice(0, 2), l: q.get('l') ?? '', w: q.get('w') ?? '', b: q.get('b') ?? '', on: list('on', DEVICES) };
  if (!a.g.length || !byId(LEVELS, a.l) || !byId(GOALS, a.w) || !byId(BUDGETS, a.b) || !a.on.length) return undefined;
  return a;
}

/** A fun name for the answers, e.g. "Fresh lo-fi sound hunter". */
export function producerType(a: Answers): string {
  const words = [byId(LEVELS, a.l)?.word, byId(GENRES, a.g[0])?.adj, byId(GOALS, a.w)?.noun].filter(Boolean).join(' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const under = (c: string, prefixes: string[] = []) => prefixes.some((p) => (p.endsWith('/') ? c.startsWith(p) : c === p || c.startsWith(`${p}/`)));
const hits = (have: string[], want: string[] = []) => want.filter((x) => have.includes(x));
// Small, stable jitter so equal scores don't come out alphabetically, and the same answers give the same kit.
const jitter = (s: string) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return ((h >>> 0) % 1000) / 1000; };

export function fits(t: KitTool, a: Answers): boolean {
  const plats = a.on.flatMap((id) => byId(DEVICES, id)?.platforms ?? []);
  if (!t.p.includes('Web') && !t.p.some((p) => plats.includes(p))) return false;
  const lvl = byId(LEVELS, a.l);
  if (lvl && !lvl.ok.includes(t.l)) return false;
  const max = byId(BUDGETS, a.b)?.max ?? Infinity;
  if (!t.free && t.eur > max) return false;
  // Code libraries only for people who asked for the weird or experimental side.
  if (t.c.startsWith('code/') && !t.c.startsWith('code/live-coding') && !t.c.startsWith('code/ai-music-models')) return false;
  if (t.c.startsWith('code/') && a.w !== 'weird' && !a.g.includes('experimental')) return false;
  return true;
}

/** Does the tool serve what they're after right now? */
export function servesGoal(t: KitTool, a: Answers): boolean {
  const g = byId(GOALS, a.w);
  if (!g) return false;
  return under(t.c, g.shelves) || hits(t.f, g.feels).length >= 2 || hits(t.t, g.tags).length > 0;
}

export function score(t: KitTool, a: Answers): number {
  let s = 0;
  for (const id of a.g) {
    const g = byId(GENRES, id)!;
    s += 2 * hits(t.f, g.feels).length;
    if (under(t.c, g.shelves)) s += 3;
    s += 2 * hits(t.t, g.tags).length;
  }
  const goal = byId(GOALS, a.w);
  if (goal) {
    if (under(t.c, goal.shelves)) s += 6;
    s += 1.5 * hits(t.f, goal.feels).length + 2 * hits(t.t, goal.tags).length;
  }
  const lvl = byId(LEVELS, a.l);
  if (lvl?.prefer === t.l) s += 2;
  if (a.l === 'start' && t.t.includes('staple')) s += 1;
  if (t.img) s += 1.5;
  return s + jitter(`${t.s}|${toQuery(a)}`);
}

/** A short "why it fits you" line from the data. */
export function why(t: KitTool, a: Answers): string {
  const feels = [...new Set(a.g.flatMap((id) => hits(t.f, byId(GENRES, id)!.feels)).concat(hits(t.f, byId(GOALS, a.w)?.feels)))].slice(0, 2);
  const plats = a.on.flatMap((id) => byId(DEVICES, id)?.platforms ?? []);
  const where = t.p.includes('Web') && !t.p.some((p) => plats.includes(p)) ? 'in your browser' : `on ${byId(DEVICES, a.on.find((id) => byId(DEVICES, id)!.platforms.some((p) => t.p.includes(p))) ?? '')?.label ?? 'your setup'}`;
  const price = t.free ? (t.eur > 0 ? 'free version' : 'free') : t.sub ? (t.eur > 0 ? `from €${t.eur % 1 ? t.eur.toFixed(2) : t.eur}, subscription` : 'subscription') : `€${t.eur % 1 ? t.eur.toFixed(2) : t.eur}`;
  const lvl = t.l === 'beginner' ? 'easy to start' : t.l === 'expert' ? 'deep' : '';
  return [feels.join(', '), lvl, `${price} ${where}`].filter(Boolean).join(' · ');
}

export interface Kit { type: string; free: KitTool[]; paid: KitTool[]; wild?: KitTool; paidLabel: string }

/** Picks: 3 free to get today, 3 worth paying for (or 3 more free), 1 wildcard. Varied by developer and shelf. */
export function buildKit(all: KitTool[], a: Answers): Kit {
  const pool = all.filter((t) => fits(t, a));
  const ranked = (list: KitTool[]) => list.map((t) => [t, score(t, a)] as const).sort((x, y) => y[1] - x[1]).map(([t]) => t);
  const used = new Set<string>(), devs = new Set<string>(), shelves = new Map<string, number>();
  const take = (list: KitTool[], n: number) => {
    const out: KitTool[] = [];
    for (const t of list) {
      if (out.length >= n) break;
      const shelf = t.c.split('/').slice(0, 2).join('/');
      if (used.has(t.s) || devs.has(t.d) || (shelves.get(shelf) ?? 0) >= 2) continue;
      out.push(t); used.add(t.s); devs.add(t.d); shelves.set(shelf, (shelves.get(shelf) ?? 0) + 1);
    }
    return out;
  };
  const goal = ranked(pool.filter((t) => servesGoal(t, a)));
  const free = take(goal.filter((t) => t.free), 3);
  const freeOnly = a.b === 'free';
  const paid = take(goal.filter((t) => (freeOnly ? t.free : !t.free)), 3);
  // Wildcard: something off the goal's path, from the playful/experimental side, that still fits their sound.
  const wildPool = ranked(pool.filter((t) => !servesGoal(t, a) && (t.c.startsWith('toys/') || t.c.startsWith('workstations/new-experimental') || t.t.includes('experimental') || t.t.includes('generative'))));
  const wild = take(wildPool, 1)[0];
  return { type: producerType(a), free, paid, wild, paidLabel: freeOnly ? 'More free picks' : 'Worth paying for' };
}
