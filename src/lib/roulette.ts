// The home page roulette: lesser-known tools that make good on "one you've never heard of".
// Every day a new mix (the site is rebuilt many times a day): one tool per shelf in turn, so a spin runs
// from synths to VR games. Never the famous ones: no big makers, no rank, no notable use, no "used by" on record.
import { getListings, leadOf, priceLabel, type Listing } from './listings';
import { kindOf, kindColor } from './kind';

const SIZE = 60;
const MAX_LINE = 105; // whole sentences only, two lines on the card
const BIG_MAKER = 10; // a maker with more listings than this is a big house, not a discovery
// Shelves with surprises on them; not DAWs, notation, EQs, compressors, meters or installers.
const SHELVES = /^(instruments|toys)\/|^workstations\/(new-experimental|trackers|browser-daws|grooveboxes|live-looping|modular-patching)|^effects\/(reverb|delay|saturation-distortion|modulation|pitch-vocal|spectral-granular|multi-fx|lo-fi-degrade)|^code\/live-coding/;
// Well known, though our listings have no sourced use to show for it.
const KNOWN_MAKERS = /^(apple|ableton|ppy|osu|native instruments|steinberg|roland|korg|yamaha|moog|akai|image-line|bandlab|google|splice|avid|reason studios|bitwig|propellerhead|teenage engineering|xfer|serato|pioneer|harmonix|beat games|novation|focusrite|cycling)/i;

// Hand-written lines for tools worth one; the others use their listing's first sentence.
const LINES: Record<string, string> = {
  'pssst-instruments-destruktor': 'A cello, sawn, drilled and hammered into 88 keys of percussion.',
  maestro: 'Conduct a symphony orchestra with your own hands, in VR.',
  'sampleson-alienize': 'Hold a note, move the mouse, and score a science-fiction scene.',
  'goodhertz-lossy': 'Makes anything sound like a bad mp3 or a dropped phone call.',
  'dawjunkie-dss-130se': 'A 1987 home keyboard, sampled into a small synth.',
  'klevgrand-daw-lp': 'Plays your track off a record, from worn needle to cheap cable.',
  'mix-universe': 'Walk a 3D world as an astronaut and paint the music onto the ground.',
  'lunacy-haze': 'A few knobs that blur any sound into a wide shimmer.',
  'baby-audio-hyperwarp': 'Draw a line, and time stutters, stops and runs backwards along it.',
  'dowfi-audio-loam': 'Feed it melodies and noise. It grows new phrases out of both.',
  'neold-wunderlich': 'Modelled on one-off hardware built around rare blue vacuum tubes.',
  'imaginando-frms': 'Drop in a voice or a field recording and play it as a cloud.',
  'unfiltered-audio-tails': 'A long reverb that listens, and drops whatever clashes with the chord.',
};

/** The same order all day, another one tomorrow. */
function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
}

let cache: Listing[] | undefined;
export async function rouletteTools(day = new Date().toISOString().slice(0, 10)): Promise<Listing[]> {
  if (cache) return cache;
  const by = (k: (e: Listing) => string) => (a: Listing, b: Listing) => hash(day + k(a)) - hash(day + k(b));
  const all = await getListings();
  const made = new Map<string, number>();
  for (const e of all) made.set(e.data.developer, (made.get(e.data.developer) ?? 0) + 1);
  const pool = all.filter((e) => LINES[e.data.slug] || (made.get(e.data.developer)! <= BIG_MAKER && !KNOWN_MAKERS.test(e.data.developer) && leadOf(e).length <= MAX_LINE)).filter(({ data: d }) => !d.fixture && d.status === 'approved' && SHELVES.test(d.category)
    && d.images[0]?.src.startsWith('/images/') && d.demos.length > 0 && d.rank === undefined && !d.used_by.length && !/staple|notable/i.test(d.industry_use)).sort(by((e) => e.data.slug));
  // The hand-written ones are always in; then one per shelf, round and round; one tool per developer.
  const out = pool.filter((e) => LINES[e.data.slug]);
  const devs = new Set(out.map((e) => e.data.developer));
  const shelves = Map.groupBy(pool.filter((e) => !LINES[e.data.slug]), (e) => e.data.category.split('/').slice(0, 2).join('/'));
  for (let more = true; more && out.length < SIZE;) {
    more = false;
    for (const list of shelves.values()) {
      let e = list.shift();
      while (e && devs.has(e.data.developer)) e = list.shift();
      if (!e || out.length >= SIZE) continue;
      out.push(e); devs.add(e.data.developer); more = true;
    }
  }
  return (cache = out.sort(by((e) => `mix${e.data.slug}`)));
}

export const rouletteImg = (slug: string) => `/roulette/${slug}.webp`;
export const rouletteCard = (e: Listing) => ({
  s: e.data.slug, n: e.data.name, k: kindOf(e.data), c: kindColor(e.data.category),
  l: LINES[e.data.slug] ?? leadOf(e), u: priceLabel(e.data, 'USD'), e: priceLabel(e.data, 'EUR'),
});
export type RouletteCard = Omit<ReturnType<typeof rouletteCard>, 'l'> & { l?: string };
/** Any tool with a picture, for a spin through filtered tools: the reel shows its listing's own image. */
export const libraryCards = (all: Listing[]) => all.flatMap(({ data: d }) => (d.images[0] ? [{
  s: d.slug, n: d.name, k: kindOf(d), c: kindColor(d.category), u: priceLabel(d, 'USD'), e: priceLabel(d, 'EUR'), i: d.images[0].src,
}] : []));
