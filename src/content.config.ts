import { defineCollection } from 'astro:content';
import { bothCurrencies } from './lib/currency';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { validateListingPath, resolvePath } from './lib/taxonomy';
import { INSTRUMENTS } from './lib/filter-core';

/** Bump together with docs/listing-schema.md. */
export const CURRENT_SCHEMA = 14;

/** Fixtures are dev-only. `npm run build:prod` (FS_ENV=production) leaves them out entirely. */
const PROD = process.env.FS_ENV === 'production';

export const PLATFORMS = ['macOS', 'Windows', 'Linux', 'iOS', 'Android', 'Web', 'VR'] as const;
export const FORMATS = ['VST3', 'AU', 'AAX', 'CLAP', 'AUv3', 'LV2', 'Standalone', 'Max for Live', 'Library'] as const;
export const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'] as const;
/** Cross-category tags (filter values). Some are also derived: see tagsOf() in lib/listings.ts. */
export { TAGS } from './lib/filter-core';
import { TAGS } from './lib/filter-core';
export const PRICE_MODELS = ['free', 'paid', 'freemium', 'subscription', 'donation', 'open-source'] as const;

/** Keywords must be things a user could legitimately not want. */
const QUALITY_WORDS = ['pro', 'professional', 'pristine', 'premium', 'best', 'great', 'excellent', 'high-quality', 'top', 'amazing', 'industry-standard', 'world-class', 'perfect'];

/** Differentiators compare; they never praise. Matched as whole words in the text. */
const PRAISE = /\b(best|greatest|most powerful|high-quality|world-class|industry-standard|amazing|perfect|excellent|stunning|incredible|ultimate)\b/i;

const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'use "YYYY" or "YYYY-MM"');
const link = z.object({ label: z.string().min(1), url: z.url() });
const place = z.object({ type: z.string(), status: z.enum(['official', 'unofficial', 'none-found']), url: z.url().optional(), note: z.string().optional() });
export type Place = z.infer<typeof place>;
export type Link = z.infer<typeof link>;
// One way to buy the product: an edition (Intro, Suite…) or a platform build (Desktop, iPad…).
// List prices only. `platforms` limits the row to those platforms (omit = every platform it runs on).
const priceOption = z.object({
  label: z.string().min(1),
  platforms: z.array(z.enum(PLATFORMS)).optional(),
  usd: z.number().min(0).optional(), // give usd, eur or both; a missing one is estimated ("≈")
  eur: z.number().min(0).optional(),
  note: z.string().optional(),
}).refine((o) => o.usd !== undefined || o.eur !== undefined, { message: 'a price row needs usd, eur or both' });
export type PriceOption = z.infer<typeof priceOption>;

const listings = defineCollection({
  loader: glob({ base: './data', pattern: PROD ? 'listings/*.md' : '{listings,fixtures}/*.md' }),
  schema: z
    .object({
      schema_version: z.number().int().min(1).max(CURRENT_SCHEMA).default(1),
      fixture: z.boolean().default(false),
      name: z.string().min(1),
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      developer: z.string().min(1),
      developer_note: z.string().optional(), // v14: leave out when it's the developer's `note` in developers.yaml
      category: z.string(),
      also_in: z.array(z.string()).default([]), // other shelves it also shows on (Gad's call); its home stays `category`
      platforms: z.array(z.enum(PLATFORMS)).min(1),
      platforms_note: z.string().optional(), // v14: leave out when it's the developer's; "" = none
      formats: z.array(z.enum(FORMATS)).min(1),
      price_usd: z.number().min(0).optional(), // set from `prices` when that is given
      price_eur: z.number().min(0).optional(), // official euro price, when the developer publishes one
      price_model: z.enum(PRICE_MODELS),
      price_note: z.string().optional(),
      price_from: z.boolean().optional(), // paid with several editions: show "From $X" (X = cheapest edition)
      prices: z.array(priceOption).min(2).optional(), // several editions or platform prices; price_usd/eur/from are derived
      difficulty: z.enum(LEVELS),
      difficulty_reason: z.string().min(1),
      first_release: yearMonth,
      first_release_confidence: z.enum(['high', 'medium', 'low']).optional(),
      last_update: yearMonth,
      last_update_note: z.string().optional(),
      added: z.coerce.date(),
      keywords: z
        .array(z.object({ k: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'keywords are lowercase-hyphenated'), why: z.string().min(1) }))
        .min(3)
        .max(6),
      // v13: what sets it apart from the other tools on its shelf.
      // `vs` (old peer lists) is still accepted but ignored: v14 records the check date in `peers_checked`.
      differentiators: z
        .array(z.object({ text: z.string().min(1).max(200), vs: z.array(z.string()).optional() }))
        .max(4)
        .default([]),
      // v14: the day the differentiators were last checked against every tool on the shelf (default: `added`).
      peers_checked: z.coerce.date().optional(),
      tags: z.array(z.enum(TAGS)).default([]), // explicit; some are also derived, see tagsOf()
      instrument: z.array(z.enum(INSTRUMENTS)).default([]), // v12: the real instrument(s) a tool is or reproduces; Instruments only
      industry_use: z.string(),
      risk_label: z.string(),
      reality_confidence: z.enum(['high', 'medium', 'low']),
      status: z.enum(['draft', 'approved', 'rejected']),
      backfill_review: z.enum(['none', 'pending']).default('none'),
      curator: z.string(),
      approved_by: z.array(z.string()).default([]),
      approved_on: z.coerce.date().optional(),
      url: z.url(),
      stores: z.array(link).default([]),
      links: z.array(link).default([]),
      images: z.array(z.object({ src: z.string(), alt: z.string(), source: z.string(), permission: z.string() })).default([]),
      licence: z.string().optional(),
      demos: z
        .array(z.object({ title: z.string(), youtube_id: z.string().regex(/^[\w-]{11}$/), source: z.string(), official: z.boolean().default(false), kind: z.enum(['video', 'short']).default('video') }))
        .default([]),
      mentions: z
        .array(z.object({ outlet: z.string(), title: z.string(), url: z.url(), date: z.string().optional(), lang: z.string().optional(), note: z.string() }))
        .max(5)
        .default([]),
      // v14: `places` / `channels` left out = the developer's (developers.yaml); give them only where the product differs.
      community: z
        .object({ places: z.array(place).optional(), channels: z.array(link).optional(), sentiment: z.string().optional() })
        .default({}),
      used_by: z.array(z.object({ who: z.string(), what: z.string(), source_url: z.url() })).default([]),
      used_by_note: z.string().optional(),
      disclosure: z.string().optional(),
      rank: z.number().int().min(1).optional(),
      featured: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      if (d.prices) {
        if (d.price_usd !== undefined || d.price_eur !== undefined || d.price_from !== undefined) {
          ctx.addIssue({ code: 'custom', path: ['prices'], message: 'with `prices`, leave out price_usd, price_eur and price_from (they are worked out from it)' });
        }
        for (const [i, o] of d.prices.entries()) {
          const off = (o.platforms ?? []).filter((p) => !d.platforms.includes(p));
          if (off.length) ctx.addIssue({ code: 'custom', path: ['prices', i, 'platforms'], message: `${off.join(', ')} not in the listing's platforms` });
        }
      } else if (d.price_usd === undefined && d.price_eur === undefined) {
        ctx.addIssue({ code: 'custom', path: ['price_usd'], message: 'price_usd (or price_eur, for €-only developers) is required (or give `prices`)' });
      }
      const pathErr = validateListingPath(d.category);
      if (pathErr) ctx.addIssue({ code: 'custom', path: ['category'], message: pathErr });
      for (const [i, p] of d.also_in.entries()) {
        const err = validateListingPath(p);
        if (err) ctx.addIssue({ code: 'custom', path: ['also_in', i], message: err });
        if (p === d.category) ctx.addIssue({ code: 'custom', path: ['also_in', i], message: 'also_in repeats the home category' });
      }
      if (d.instrument.length && !d.category.startsWith('instruments/')) {
        ctx.addIssue({ code: 'custom', path: ['instrument'], message: '`instrument` is only for listings under Instruments' });
      }
      if (d.category.startsWith('instruments/real-instruments/') && !d.instrument.length) {
        ctx.addIssue({ code: 'custom', path: ['instrument'], message: 'Real instruments listings need at least one `instrument` value' });
      }
      if (d.schema_version >= 13 && !d.fixture && d.differentiators.length < 2) {
        ctx.addIssue({ code: 'custom', path: ['differentiators'], message: 'v13 listings need 2–4 differentiators' });
      }
      for (const [i, { text }] of d.differentiators.entries()) {
        const m = text.match(PRAISE);
        if (m) ctx.addIssue({ code: 'custom', path: ['differentiators', i, 'text'], message: `"${m[0]}" praises; differentiators compare, they never describe quality` });
      }
      for (const [i, { k }] of d.keywords.entries()) {
        if (QUALITY_WORDS.includes(k)) ctx.addIssue({ code: 'custom', path: ['keywords', i, 'k'], message: `"${k}" describes quality; keywords never do` });
      }
      if (d.category.startsWith('code/ai-music-models') && !d.licence) {
        ctx.addIssue({ code: 'custom', path: ['licence'], message: 'AI music models must show their licence' });
      }
      if (d.fixture && !/^\[.*\]$/.test(d.name)) {
        ctx.addIssue({ code: 'custom', path: ['name'], message: 'fixture names must be in [brackets]' });
      }
      if (PROD && d.fixture) ctx.addIssue({ code: 'custom', path: ['fixture'], message: 'fixtures must never ship to production' });
    })
    .transform((d) => {
      if (!d.prices) {
        // €-only developers may give just price_eur; the dollar figure is then estimated (shown with ≈).
        if (d.price_usd === undefined && d.price_eur !== undefined) {
          const c = bothCurrencies(undefined, d.price_eur);
          return { ...d, price_usd: c.usd.value, price_usd_est: c.usd.estimated, price_eur_est: false };
        }
        return { ...d, price_usd: d.price_usd ?? 0, price_usd_est: false, price_eur_est: false };
      }
      // The headline price is the cheapest option in each currency; estimated figures stay marked.
      const rows = d.prices.map((o) => bothCurrencies(o.usd, o.eur));
      const cheapest = (k: 'usd' | 'eur') => rows.reduce((a, b) => (b[k].value < a[k].value ? b : a))[k];
      const usd = cheapest('usd');
      const eur = cheapest('eur');
      return {
        ...d,
        price_usd: usd.value, price_usd_est: usd.estimated,
        price_eur: eur.value, price_eur_est: eur.estimated,
        price_from: new Set(rows.map((r) => r.usd.value)).size > 1,
      };
    }),
});

/** Who makes the tools: data/developers.yaml, keyed by devSlug(name). Shown on /developers. */
export const DEV_KINDS = ['indie', 'company', 'startup', 'open-source', 'research'] as const;
export const DEV_SIZES = ['solo', 'small', 'medium', 'large'] as const;
const developers = defineCollection({
  loader: file('./data/developers.yaml'),
  schema: z.object({
    name: z.string().min(1),
    site: z.url(),
    kind: z.enum(DEV_KINDS),
    founded: z.number().int().min(1800).max(2100).optional(),
    based: z.string().optional(),
    size: z.enum(DEV_SIZES).optional(),
    about: z.string().optional(),
    checked: z.boolean().default(false),
    source: z.url().optional(),
    // v14 defaults for this developer's listings; a listing's own value wins.
    note: z.string().optional(), // shown as the listing's developer note
    platforms_note: z.string().optional(),
    community: z.object({ places: z.array(place).optional(), channels: z.array(link).optional() }).optional(),
  }),
});

/** Curated lists ("Weird effects to break your sound"): data/lists/*.md, frontmatter only. Each pick's
 *  `tool` is a listing slug; /lists/[slug] fails the build if one doesn't exist. Prices come from the listing. */
/** Themes on /lists/, in page order. Labels live in lib/lists.ts. */
export const LIST_GROUPS = ['start', 'fix', 'ideas', 'sound-design', 'genres', 'tech', 'character'] as const;
const lists = defineCollection({
  loader: glob({ base: './data/lists', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    status: z.enum(['draft', 'approved']),
    group: z.enum(LIST_GROUPS),
    premise: z.string().min(1),
    how_picked: z.string().min(1),
    updated: z.coerce.date(),
    sections: z
      .array(z.object({
        heading: z.string().min(1),
        picks: z.array(z.object({ tool: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/), why: z.string().min(1).max(260) })).min(1),
      }))
      .min(1),
  }),
});

/** Beginner's guides ("Learn" pages), one per shelf and sub-shelf: data/guides/<cat>--<shelf>[--<sub>].md.
 *  Format and rules: docs/guide-format.md. Demo ids must exist in src/scripts/sound/registry.ts. */
export const DEMO_IDS = ['synth', 'wavetable', 'analog', 'fm', 'additive', 'pluck', 'modular', 'velocity', 'vowel', 'sampler', 'granular', 'drum-machine', 'kick-synth', 'layers', 'chaos', 'reverb', 'delay', 'distortion', 'amp', 'compressor', 'eq', 'modulation', 'stereo', 'autotune', 'freeze', 'fx-chain', 'lofi', 'channel-strip', 'analyzer', 'send', 'stems', 'loudness', 'editor', 'arp', 'chords', 'tracker', 'tiny-daw', 'looper', 'tone-grid', 'generative', 'live-code', 'web-audio-code', 'ai-pipeline'] as const;
const guides = defineCollection({
  loader: glob({ base: './data/guides', pattern: '*.md' }),
  schema: z
    .object({
      path: z.string(),
      title: z.string().min(1),
      summary: z.string().min(1).max(260),
      read_min: z.number().int().min(1).max(40),
      demos: z.array(z.object({ id: z.enum(DEMO_IDS), caption: z.string().min(1), params: z.record(z.string(), z.string()).optional() })).max(3).default([]),
      key_terms: z.array(z.object({ term: z.string().min(1), plain: z.string().min(1) })).default([]),
      benefits: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).default([]),
      famous: z.array(z.object({ artist: z.string().min(1), song: z.string().min(1), year: z.coerce.string().optional(), what: z.string().min(1), source: z.url(), search: z.string().optional() })).default([]),
      genres: z.array(z.object({ name: z.string().min(1), how: z.string().min(1) })).default([]),
      try_this: z.array(z.string().min(1)).default([]),
      choosing: z.array(z.string().min(1)).default([]),
      further: z.array(z.object({ label: z.string().min(1), url: z.url(), kind: z.enum(['article', 'video', 'course', 'docs', 'tool', 'book']).default('article'), note: z.string().optional() })).default([]),
    })
    .superRefine((d, ctx) => {
      const r = resolvePath(d.path);
      if (!r || !r.shelf) ctx.addIssue({ code: 'custom', path: ['path'], message: `guide path "${d.path}" is not a shelf or sub-shelf in data/taxonomy.json` });
    }),
});

export const collections = { listings, developers, lists, guides };
