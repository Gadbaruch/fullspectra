// Generates dev-only fixture listings so every shelf has something to show.
// Usage: node scripts/make-fixtures.mjs   (rewrites data/fixtures/*.md; deterministic)
// Fixtures carry `fixture: true` and bracketed names; production builds exclude them.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';

const tax = JSON.parse(readFileSync('data/taxonomy.json', 'utf8'));
const OUT = 'data/fixtures';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

let seed = 42;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const some = (a, min, max) => {
  const n = min + Math.floor(rnd() * (max - min + 1));
  return [...a].sort(() => rnd() - 0.5).slice(0, Math.min(n, a.length));
};

const DESKTOP = ['macOS', 'Windows', 'Linux'];
const PLUGIN_FMT = ['VST3', 'AU', 'AAX', 'CLAP', 'LV2'];
const PRICES = [0, 0, 9, 19, 29, 39, 49, 69, 99, 149, 199, 299, 499, 599];
// Fixture keywords per category (the old per-category Feels sets), so fixture shelves look plausible.
// Real listings may use any word from the shared list in data/taxonomy.json.
const FIXTURE_FEELS = {
  ws: ['playful', 'minimal', 'modular', 'experimental', 'loop-based', 'collaborative', 'immersive', 'linear', 'generative', 'hardware-like'],
  in: ['warm', 'cold', 'gritty', 'lush', 'glassy', 'aggressive', 'vintage', 'realistic', 'ensemble', 'evolving', 'lo-fi', 'experimental', 'playful'],
  fx: ['cold', 'spacey', 'transparent', 'lush', 'dark', 'bright', 'warm', 'gritty', 'glitchy', 'lo-fi', 'vintage', 'experimental', 'cheap-but-special'],
  ut: ['minimal', 'visual', 'automatic', 'hands-on', 'lightweight', 'detailed'],
  ty: ['playful', 'generative', 'social', 'meditative', 'chaotic', 'immersive', 'educational'],
  co: ['experimental', 'generative', 'minimal', 'live', 'real-time', 'low-level', 'high-level', 'playful'],
};
const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];

function profile(cat, shelf) {
  switch (cat.key) {
    case 'ws': return { platforms: shelf === 'browser-daws' ? ['Web'] : some([...DESKTOP, 'iOS', 'Android'], 1, 3), formats: shelf === 'plugin-hosts' ? ['Standalone', 'VST3'] : ['Standalone'] };
    case 'in': case 'fx': return { platforms: rnd() < 0.15 ? ['iOS'] : some(DESKTOP, 1, 3), formats: rnd() < 0.15 ? ['AUv3', 'Standalone'] : some(PLUGIN_FMT, 1, 4) };
    case 'ut': return { platforms: some(DESKTOP, 1, 3), formats: rnd() < 0.5 ? ['Standalone'] : some(PLUGIN_FMT, 1, 3) };
    case 'ty': return { platforms: shelf === 'vr-xr-worlds' ? ['VR'] : some(['Web', 'iOS', 'Android', 'macOS'], 1, 2), formats: ['Standalone'] };
    case 'co': return { platforms: shelf === 'web-audio-libraries' ? ['Web'] : some([...DESKTOP, 'Web'], 1, 4), formats: ['Library'] };
  }
}

const yaml = (v) => JSON.stringify(v);
// Real instruments need an `instrument` value; cycle through the family's values so each shelf shows the filter.
const INST = {
  keys: ['piano', 'electric-piano', 'organ', 'other-keys'],
  strings: ['bowed-strings', 'guitar', 'bass', 'plucked-strings'],
  winds: ['woodwind', 'brass'],
  percussion: ['mallets', 'percussion'],
  voices: ['choir', 'voice'],
};
let n = 0;
const dev = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

for (const cat of tax.categories) {
  for (const shelf of cat.shelves) {
    const leaves = shelf.sub_shelves.length ? shelf.sub_shelves.map((x) => [x, `${cat.slug}/${shelf.slug}/${x.slug}`]) : [[shelf, `${cat.slug}/${shelf.slug}`]];
    for (const [leaf, path] of leaves) {
      const count = 2 + Math.floor(rnd() * 3); // 2–4 per leaf
      for (let i = 1; i <= count; i++) {
        n++;
        const slug = `fixture-${path.replaceAll('/', '-')}-${i}`;
        const free = cat.key === 'co' || rnd() < 0.2;
        const price = free ? 0 : pick(PRICES.filter(Boolean));
        const model = cat.key === 'co' ? 'open-source' : free ? 'free' : pick(['paid', 'paid', 'paid', 'subscription']);
        const kws = some(FIXTURE_FEELS[cat.key], 3, 5);
        const { platforms, formats } = profile(cat, shelf.slug);
        const y = 2005 + Math.floor(rnd() * 21);
        const m = String(1 + Math.floor(rnd() * 12)).padStart(2, '0');
        const lines = [
          '---',
          'schema_version: 8',
          'fixture: true',
          `name: ${yaml(`[${leaf.name} ${i}]`)}`,
          `slug: ${slug}`,
          `developer: ${yaml(`[Developer ${pick([...dev])}]`)}`,
          `category: ${path}`,
          ...(path.startsWith('instruments/real-instruments/') ? [`instrument: ${yaml([INST[leaf.slug][(i - 1) % INST[leaf.slug].length]])}`] : []),
          `platforms: ${yaml(platforms)}`,
          `formats: ${yaml(formats)}`,
          `price_usd: ${price}`,
          `price_model: ${model}`,
          `difficulty: ${pick(LEVELS)}`,
          `difficulty_reason: "[One-line reason.]"`,
          `first_release: "${y}-${m}"`,
          `last_update: "${Math.min(2026, y + Math.floor(rnd() * 8))}"`,
          `added: 2026-${String(1 + Math.floor(rnd() * 12)).padStart(2, '0')}-${String(1 + Math.floor(rnd() * 28)).padStart(2, '0')}`,
          'keywords:',
          ...kws.map((k) => `  - { k: ${k}, why: "[Why this keyword fits.]" }`),
          'industry_use: "[status]"',
          'risk_label: none',
          'reality_confidence: high',
          'status: approved',
          'curator: fixture',
          'url: https://example.com/',
          ...(path.startsWith('code/ai-music-models') ? ['licence: "[Licence name]"'] : []),
          `rank: ${i}`,
          `featured: ${i === 1}`,
          '---',
          '',
          '## Summary',
          `[Fixture. One or two sentences in our words about a ${leaf.name.toLowerCase()} tool: what it is, what makes it different and who it's for.]`,
          '',
        ];
        writeFileSync(`${OUT}/${slug}.md`, lines.join('\n'));
      }
    }
  }
}
console.log(`wrote ${n} fixtures to ${OUT}/`);
