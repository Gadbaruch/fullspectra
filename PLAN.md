# Fullspectra — build plan

_Phase 0 · 6 Dec 2026 · status: **assumptions accepted** — Gad asked me to decide; all §2 defaults apply (logged in DECISIONS.md)._

## Progress
| Phase | Status |
|---|---|
| 0 — Plan | ✅ done |
| 1 — Foundations | ✅ done — clickable locally (`npm run dev`) |
| 2 — Browse | ✅ done — filters, sort, URL state, mobile Browse + filter sheet |
| 3 — Listing page | ✅ done — all sections (/go click counting later removed, see DECISIONS) |
| 4 — Search, feed, polish | ✅ done — MVP feature-complete, not deployed |

---

## 1. The product in 10 lines
1. Fullspectra is a curated library of music software: DAWs, instruments, effects, utilities, toys and code (incl. AI models).
2. You browse it two ways: **what a tool is** (Category › Shelf › Sub-shelf, max 3 levels) and **what it feels like** (one shared keyword list, "Feels").
3. Each layer is its own grid (Thomann-style); only the bottom layer is a filterable list of tools.
4. Filters answer "will it work for me?" (Runs on, Format, Price, Level); Feels answer "is it my kind of thing?".
5. Every listing gathers demos, press mentions, community links, stores and *sourced* "used by" in one page.
6. It's a guide, not a store: no downloads, every outbound link goes through `/go/<slug>` so clicks are counted.
7. A "new & weird" feed (and weekly newsletter) surfaces vibe-coded, free, browser and odd tools.
8. Listings are hand-curated Markdown files produced by the `music-tool-listing` skill and approved by Gad; rules are versioned (schema v7).
9. The look is a premium synth plugin: dark slate, hairlines, thin Manrope, one accent per category, rainbow primary buttons, no illustrations.
10. MVP goal: a fast, static, cheap (€0–50/mo) site with good SEO; curator queue, agent pipeline and monetisation come later.

---

## 2. Open questions (and what I'll assume if you don't answer)

**Content & schema**
1. **Structured listing data (biggest one).** Today demos, mentions, community, links, stores, "used by" and keyword reasons live as free-text bullets in the Markdown body, and frontmatter values are prose (`platforms: [VR (Meta Quest, Pico…), Desktop mode via Steam (OS to confirm)]`). The site needs them as data. Options: (a) parse the Markdown sections at build time (fragile, breaks whenever the skill words something differently); (b) **schema v8**: move all of it into typed frontmatter, keep only Summary (and optionally long notes) in the body.
   → *Assume (b).* I'd write the v8 entry in `listing-schema.md`, convert PatchWorld and Jambl by hand (mechanical), and you update the skill so new drafts come out in v8.
2. **Disclosure text.** Both listings only have the conflict note in "Missing / to check". The mockup has public lines ("Jambl was founded by Fullspectra's founder, Gad Baruch Hinkis."). → *Assume the mockup wording, in a `disclosure` field.*
3. **Price for the slider.** Freemium/subscription tools (Jambl) have no single price. → *Assume `price_usd` = entry price to start using it (Jambl 0, PatchWorld 29.99), plus `price_model` (free / paid / freemium / subscription / donation / open-source) shown in the facts table, not filtered yet.*
4. **Format for things that aren't plugins or apps** (Code: libraries, languages, models; Web toys). → *Assume adding `Library` and `Web` to the format list only when needed; Code shelves hide the Format filter if no tool has one.*
5. **"Most known" sort and card images.** No score exists. → *Assume a manual `rank` (1 = most known) in frontmatter, plus `featured: true` for the top-3 picks on category/shelf cards; ties fall back to name.*
6. **Category path wording drift.** PatchWorld says "Modular & patching environments", Jambl "Live & looping (mobile beat maker)", neither matches `taxonomy.json` exactly. → *Assume v8 stores `category` as slugs (`workstations/live-looping`) validated against the taxonomy, build fails otherwise.*
7. **Shelf intros.** `taxonomy.json` has intros only per category; the mockup builds shelf intros as "shelf description + category hint", and `hint` isn't in the JSON. → *Assume I add `hint` per category and an optional `intro` per shelf/sub-shelf to `taxonomy.json`.*
8. **Stable URL slugs for categories/shelves.** Not in the JSON. → *Assume I add explicit `slug` fields (`effects/saturation-distortion`) so renames never break URLs.*

**Product**
9. **Suggest-a-tool form:** where should submissions land? → *Assume a tiny function that stores them (same store as click counts) and emails you; no account needed.*
10. **Newsletter provider.** → *Kit (free to 10k subscribers), plain form post. Suggestions emailed via Web3Forms.*
11. **Domain.** Needed for Phase 4 (canonical URLs, OG images), not before. → **fullspectra.org** (Namecheap), bought Dec 2026.
12. **Languages.** → *Assume English only; no i18n plumbing.*
13. **Analytics/cookies (you're in the EU).** → *Assume cookieless only (Cloudflare Web Analytics), self-hosted fonts, YouTube via `youtube-nocookie.com` loaded on click — so no cookie banner.*

**Workflow**
14. **Repo.** This folder isn't a Git repo yet. → *Assume Phase 1 turns `FullSpectra/` into the repo (handover docs move to `docs/`, `data/`, `reference/`), `git init`, and a private GitHub repo if you want one — I'll ask before pushing anything.*
15. **Name casing.** Brief writes "Fullspectra"; the logo is all caps anyway. → *Assume "Fullspectra" in copy.*

---

## 3. Stack proposal

### Recommendation
| Concern | Pick | Why |
|---|---|---|
| Site | **Astro 5**, static output | Content collections + Zod over Markdown is exactly our model; ships zero JS by default; great SEO. Your starting idea holds. |
| Interactivity | **No UI framework.** Plain TypeScript in Astro `<script>`s | The only real interactivity is filters (show/hide server-rendered rows), sliders, search toggle, mobile sheets, card image swipe. That's ~5 KB of vanilla TS. Rows stay in the HTML, so they're crawlable and filtering is instant. Preact is the fallback if the filter UI grows. |
| Styling | Plain CSS + CSS custom properties (tokens), scoped Astro styles | Tokens map 1:1 from the spec; no Tailwind build-time mental overhead for a bespoke look. |
| Search | **Pagefind** | Static index, no server, costs nothing. |
| Hosting | **Any free static host** (Cloudflare Pages, Netlify, GitHub Pages) | Plain static files; forms use Kit + Web3Forms, so no server or database. |
| Outbound links | Direct links to developer/store | Click counting dropped (Gad, 6 Dec 2026). |
| Later DB/auth | Supabase **or** stay on D1 + Cloudflare Access | Decide when we build the curator queue; nothing in the MVP depends on it. |
| Tests / checks | `astro check` (types), Vitest for schema + filter logic, Playwright smoke test per layer, Pa11y/axe in CI | Cheap insurance; build fails on invalid listings. |

Expected running cost: **€0/month** until traffic is real (+ domain ~€15–40/yr, newsletter €0–9/mo).

### Trade-offs considered
- **Next.js / SvelteKit:** more power than needed; heavier, server-oriented. Astro's static output fits a catalogue that changes when a curator approves a listing.
- **Client-side filtering vs per-filter static pages:** client-side with state in the URL query (`?feel=cold,spacey&runs=macOS&price=0-3`) is shareable and simple; SEO comes from clean shelf/sub-shelf/keyword pages, not filter combos.
- **Scale:** client-side filtering over a shelf is fine up to a few hundred rows per page; the taxonomy rule (split shelves over ~40) keeps us far below that.
- **Vercel/Netlify:** both fine technically; Netlify's free tier is the closest second (Netlify Blobs for clicks). Switching later is cheap because `/go` and storage sit behind adapters.

### Folder structure
```
fullspectra/
├─ CLAUDE.md  PLAN.md  DECISIONS.md  README.md
├─ docs/                     product-brief, design-spec, listing-schema
├─ reference/                mockup-main.dc.html (read-only)
├─ data/
│  ├─ taxonomy.json          + slug, hint, optional intro
│  ├─ listings/              approved real listings (*.md)
│  └─ fixtures/              dev-only fixture listings (fixture: true)
├─ public/
│  ├─ fonts/                 self-hosted Manrope, JetBrains Mono (woff2)
│  └─ images/tools/<slug>/   press-kit images
│  ├─ go/[slug].ts           redirect + count
│  └─ api/suggest.ts
├─ src/
│  ├─ content.config.ts      collections + Zod schema (v8)
│  ├─ lib/                   taxonomy.ts, filters.ts, related.ts, colors.ts, slug.ts
│  ├─ adapters/              clicks/, newsletter/ (interfaces + impls)
│  ├─ styles/                tokens.css, base.css
│  ├─ icons/                 one stroke SVG per category + UI icons
│  ├─ components/            Header, CategoryBar, ShelfRow, SubShelfRow, Path,
│  │                         CategoryCard, SubShelfTile, FilterColumn, RangeSlider,
│  │                         Label, KeywordTag, ToolRow, CommunityTile, Button, Footer…
│  ├─ layouts/Base.astro
│  └─ pages/
│     ├─ index.astro
│     ├─ [category]/index.astro
│     ├─ [category]/[shelf]/index.astro
│     ├─ [category]/[shelf]/[sub]/index.astro
│     ├─ tools/[slug].astro
│     ├─ feels/[keyword].astro        (Phase 4)
│     ├─ new/index.astro  new/rss.xml.ts   (Phase 4)
│     └─ search.astro                 (Phase 4)
└─ tests/
```
Top-level routes `tools`, `go`, `api`, `feels`, `new`, `search` are reserved; the build fails if a category slug collides.

---

## 4. Content model

### Taxonomy (`data/taxonomy.json`, extended)
```ts
type Category = { key: 'ws'|'in'|'fx'|'ut'|'ty'|'co'; slug: string; name: string; accent: string;
  card_description: string; intro: string; hint: string; icon: string; feels: string[];
  shelves: Shelf[] };
type Shelf    = { slug: string; name: string; description: string; intro?: string; sub_shelves: SubShelf[] };
type SubShelf = { slug: string; name: string; description: string; intro?: string };
```
`sample_count` and `sample_top_products` are dropped from the build: counts are computed from listings, card images come from `featured` listings (placeholder frames until images exist). In dev, fixtures fill every shelf.

**Path mapping:** a listing's `category` is `cat/shelf` or `cat/shelf/sub`. Validation: the path must exist in the taxonomy, and if the shelf has sub-shelves the listing must be filed at a sub-shelf (rule: "filed at the deepest level that exists"). A tool appears on its sub-shelf, its shelf ("All") and in its category's counts. One path per listing. `also_in` (secondary shelves) was considered again for v12 and not adopted: cross-cuts go through filters (`instrument`, tags) instead.

### Listing schema v8 (Zod, sketch)
```ts
const Platform = z.enum(['macOS','Windows','Linux','iOS','Android','Web','VR']);
const Format   = z.enum(['VST3','AU','AAX','CLAP','AUv3','LV2','Standalone']); // + 'Library' if Q4 = yes
const Level    = z.enum(['beginner','intermediate','advanced','expert']);
const Status   = z.enum(['official','unofficial','none-found']);
const Link     = z.object({ label: z.string(), url: z.string().url() });

listing = z.object({
  schema_version: z.number().int(),           // warn if < current, fail if > current
  fixture: z.boolean().default(false),        // excluded from production builds
  name: z.string(), slug: z.string(), developer: z.string(), developer_note: z.string().optional(),
  category: z.string(),                       // 'workstations/live-looping' → validated vs taxonomy
  platforms: z.array(Platform).min(1),        // normalised for "Runs on"
  platforms_note: z.string().optional(),      // 'Meta Quest, Pico, Steam PC VR; desktop OS to confirm'
  formats: z.array(Format).min(1),
  price_usd: z.number().min(0),               // slider value (entry price)
  price_model: z.enum(['free','paid','freemium','subscription','donation','open-source']),
  price_note: z.string().optional(),          // 'Free demo · in-app purchases'
  difficulty: Level, difficulty_reason: z.string(),
  first_release: z.string().regex(/^\d{4}(-\d{2})?$/), first_release_confidence: z.enum(['high','medium','low']).optional(),
  last_update:   z.string().regex(/^\d{4}(-\d{2})?$/), last_update_note: z.string().optional(),
  added: z.coerce.date(),                     // for the New & weird feed
  keywords: z.array(z.object({ k: z.string(), why: z.string() })).min(3).max(6), // k ∈ category feels
  industry_use: z.string(), risk_label: z.string(), reality_confidence: z.enum(['high','medium','low']),
  status: z.enum(['draft','approved','rejected']), backfill_review: z.enum(['none','pending']).default('none'),
  curator: z.string(), approved_by: z.array(z.string()), approved_on: z.coerce.date().optional(),
  url: z.string().url(),                      // developer link → /go/<slug>
  stores: z.array(Link).default([]),
  links: z.array(Link).default([]),
  images: z.array(z.object({ src: z.string(), alt: z.string(), source: z.string(), permission: z.string() })).default([]),
  licence: z.string().optional(),             // required for Code › AI music models (refine)
  demos: z.array(z.object({ title: z.string(), youtube_id: z.string(), source: z.string(), official: z.boolean() })).default([]),
  mentions: z.array(z.object({ outlet: z.string(), title: z.string(), url: z.string().url(), date: z.string().optional(), lang: z.string().optional(), note: z.string() })).max(5).default([]),
  community: z.object({
    places: z.array(z.object({ type: z.string(), status: Status, url: z.string().url().optional(), note: z.string().optional() })),
    channels: z.array(Link), sentiment: z.string().optional() }),
  used_by: z.array(z.object({ who: z.string(), what: z.string(), source_url: z.string().url() })).default([]), // empty = "none found"
  disclosure: z.string().optional(),
  rank: z.number().int().optional(), featured: z.boolean().default(false),
});
```
Body: `## Summary` (rendered), plus curator-only sections (Pending keywords, Missing / to check, History) which stay in the file but are **never rendered**.

Build rules: invalid listing → build fails with file + field; `schema_version` < current → warning; `status !== 'approved'` → not published; `fixture: true` → excluded when `FS_ENV=production`; keyword not in its category's Feels → warning (fail later, once the master list exists); quality words (pro, pristine, premium, best…) → fail.

### Derived at build time
Counts per category/shelf/sub-shelf · **Alternatives** = same shelf, most shared keywords (top 3) · **Related** = other categories, shared keywords (top 2–3) · keyword colours (mockup `KC` map, spectrum fallback) · "Since Jul 2022 · updated 2026" age strings.

### What's missing from the current listings
| Field | PatchWorld | Jambl |
|---|---|---|
| `schema_version` | missing (=1) | missing (=1) |
| `images` | none | none |
| `price_usd` / `price_model` | 29.99 / paid (derivable) | 0 / subscription (derivable) |
| `platforms` normalised | `VR` (+ desktop OS unknown) | `iOS, Android` |
| `formats` normalised | `Standalone` | `Standalone` |
| `category` as taxonomy slug | needs mapping | needs mapping (drop "(mobile beat maker)") |
| `demos` | none (placeholders) | none |
| `disclosure` (public line) | missing | missing |
| `added`, `rank`, `featured` | missing | missing |
| `licence` | n/a | n/a |
| Google Play link | — | to confirm |
| Reddit sentiment | not run (v2 step 4) | not run |

---

## 5. Phase plan (after your answers)
- **Phase 1 — Foundations:** repo + Astro + Cloudflare preview deploy; tokens, fonts, base layout (header, category bar, shelf/sub-shelf rows, path, footer); taxonomy routes; Zod loader; v8 conversion of the 2 listings; ~30 fixtures. *Clickable: every route, real nav, empty-ish pages.*
- **Phase 2 — Browse:** cards with image strips, sub-shelf tiles, filter column, sliders, active labels, sort, URL state, mobile tree + filter sheet.
- **Phase 3 — Listing page:** all sections, click-to-load YouTube, `/go/<slug>` + D1 counter.
- **Phase 4 — Search, feeds, polish:** Pagefind, keyword pages, New & weird + RSS, newsletter adapter, SEO/OG/sitemap, WCAG AA + Web Vitals pass.

## Phase 1 notes
- Built: tokens, self-hosted fonts, header/search toggle, category bar, shelf + sub-shelf rows, path, footer; all taxonomy routes; Zod schema v8 that fails the build on bad listings; 148 fixtures (`node scripts/make-fixtures.mjs`); basic cards, sub-shelf tiles, tool rows and a first listing page.
- Pulled forward from Phase 2/3: cards, tiles, rows, listing top + facts + disclosure (cheap with the markup at hand).
- Not yet: filters, mobile Browse tree and filter sheet (Phase 2); full listing page, `/go` (Phase 3). The Visit/store buttons link straight to the developer until `/go` exists.
- Open content warnings: PatchWorld and Jambl use keywords outside Workstations Feels (audiovisual, beginner-friendly, scale-locked) — add them to the Feels set or the master list.

## Phase 2 notes
- Filter column: Feels chips, Price and Level sliders (click a stop: outside the range extends it, inside moves the nearer thumb), Runs on, Format, Clear all. Active labels above the list with ×, count, sort (most known · newest · price · name).
- Logic: Feels narrow (a tool needs every selected feel); options inside Runs on / Format widen (any match); groups combine with AND. Pure logic in `src/lib/filter-core.ts`, tested in `tests/filter-core.test.ts`.
- State in the URL (`?feel=warm&runs=macOS&price=0-3&level=1-3&sort=newest`); only non-default values are written.
- Format group hides on shelves where every tool is a Library (Code); the Library option only appears where libraries exist.
- Mobile (≤860px): shelf rows collapse into a Browse button + dialog with the category tree and counts; filters open as a full-height sheet with "Show N tools".
- Card image strips already auto-swipe on hover (CSS from the mockup, Phase 1).

## Phase 3 notes
- Listing page: gallery (thumbnails swap the main image), facts, Visit developer + stores via `/go`, why-keywords, demos (nothing loads from YouTube until clicked; then youtube-nocookie), mentions, community tiles (official = mint outline, none found = 50%), official channels, sentiment, used by (sourced only), alternatives (same shelf, most shared keywords), related (other categories, ≥1 shared keyword), links, curation badges, disclosure.
- Real listings never link to fixtures in alternatives/related.
- `/go/<slug>[?to=<store-id>]`: Cloudflare Pages Function (`functions/go/[[path]].ts`) reads the build-time map `/go/targets.json`, counts the click in D1 through `ClickStore` (`functions/_lib/clicks.ts`), 302s. Unknown store → developer; unknown slug → 404; bots aren't counted; no IPs/cookies stored. A static fallback page redirects (without counting) when the function isn't running, e.g. in `astro dev`. *(Superseded 6 Dec 2026: static only, no /go, no D1 — see DECISIONS.md.)*
- Tested with `wrangler pages dev` + local D1: redirects and counts correct. *(Superseded 6 Dec 2026: static only, no /go, no D1 — see DECISIONS.md.)*
- Known dev quirk: the dev server doesn't notice edits under `data/`; restart `npm run dev` after editing listings.

## Phase 4 notes
- Search: Pagefind indexes tool pages after each build (name, developer, summary, feels); `/search/` groups results by category and adds shortcuts to matching shelves and feels. Works on the built site only (`npm run build`, then `npm run preview`).
- Feels: `/feels/` (all keywords by category) and `/feels/<keyword>/` (results grouped by category). Keyword tags on listing pages link there.
- New & weird: `/new/` by date added, grouped by month; RSS at `/new/rss.xml` (50 newest); header link + RSS autodiscovery.
- Newsletter: `/api/subscribe` → `NewsletterProvider` (Buttondown when `BUTTONDOWN_API_KEY` is set; otherwise a friendly "opens soon"). Honeypot field against bots. *(Superseded 6 Dec 2026: static only, no /go, no D1 — see DECISIONS.md.)*
- Suggest: `/suggest/` form → `/api/suggest` → D1 `suggestions` table (status new/drafted/added/rejected), ready for the curator queue. No email notification yet.
- SEO: canonical, OG/Twitter tags with a default `/og.png` (per-tool image when one exists), JSON-LD (WebSite + SearchAction, SoftwareApplication per tool), `/sitemap.xml` without fixtures, robots.txt (no /go, /search). Fixture pages are noindex.
- Accessibility: axe (WCAG 2 A/AA + best practice) clean on home, category, shelf, listing, feels, new, suggest. Contrast checked by hand for every text colour (axe can't on gradients): two greys lifted to pass AA (see DECISIONS).
- Performance: no framework JS; HTML 4–9 KB gzipped; CSS 69 → 20 KB by loading Latin-only fonts; body font preloaded.

## Before launch (needs Gad)
- Domain: fullspectra.org is set in `astro.config.mjs` and `public/robots.txt` ✅
- A static host (Cloudflare Pages / Netlify / GitHub Pages) connected to the GitHub repo.
- Kit account + form id; Web3Forms access key (see `src/config.ts`).
- Real listings (fixtures are excluded automatically), press-kit images, the master keyword list.
- Optional later: email alert for new suggestions; per-tool OG images.

**Checkpoint passed:** Gad said "make your own best decisions" → all §2 assumptions apply.

---

## Sale prices (automated) — proposal · 7 Dec 2026

**Problem.** Developers price by region and run frequent sales (Baby Audio Tekno: list €115, Black Friday €49). Listings keep **list prices only** (`price_usd`, `price_eur`); keeping sales current by hand is impossible.

**Recommendation.** A nightly job reads prices from the developer's own storefront or the official App Store, writes them to `data/prices/current.json` (never to listings), and rebuilds the site. A listing shows a sale line only when the store's current price is below its own regular price and the reading is fresh (≤ 3 days). No reading → no badge, so stale sales disappear on their own. Cost €0 (GitHub Actions minutes on a public repo; one page load per developer per night).

### What we found, per source (probed 7 Dec 2026)

| Source | Machine-readable? | Regular + sale? | Regions | Terms / politeness | Verdict |
|---|---|---|---|---|---|
| **App Store** — `itunes.apple.com/lookup?id=…&country=us\|it` | Yes, official free JSON API, no key | **Current only** (no "was" price) | Any storefront (`country=`) | Public Apple search API; ~20 calls/min soft limit | ✅ **Built.** "Regular" = highest price seen in the last 90 days (kept in `data/prices/appstore-history.json`). First drop after we start watching shows as "price drop". |
| **Baby Audio** (babyaud.io) — FastSpring Store Builder embedded in a Webflow page | Yes, but only inside their page: the FastSpring endpoint refuses other origins (`403 invalid-origin`), and we won't fake an Origin header | **Yes**: `priceValue` (regular) and `unitPriceValue` (current) for all 55 products in one load | Any country via the page's own `fastspring.builder.country('US'/'IT')` | robots.txt allows everything; we load one public page per night in a headless browser, block ads/trackers, honest user-agent | ✅ **Built** (headless Chromium via Playwright). Paddle on the same page only prices the "Plugin Collection Plan" subscription, not single products. |
| **Paddle** (`api.paddle.com/pricing-preview`) | Yes, with the merchant's public client-side token + price IDs | Only if the merchant passes a discount; most Paddle sellers bake sales into the page | Yes (`address.countryCode`) | Client tokens are meant for the merchant's own checkout; using them from our server is grey | ⚠️ Only with the developer's OK. Prefer the page-render approach. |
| **Shopify** stores (`/products/<handle>.json`) | Yes, public | **Yes**: `price` + `compare_at_price` | Store's base currency only (Markets need geo) | Public endpoint, robots usually allows `/products` | ✅ Easy next adapter when a listed developer uses Shopify. |
| **schema.org `Offer` JSON-LD** in product pages | Sometimes | Current price; sale only if `priceSpecification`/`strikethroughPrice` is used (rare) | Usually one | Public HTML, robots check | ⚠️ Generic fallback, low value. Valhalla DSP returned 403 to a plain fetch (bot protection) — don't push past it; Valhalla rarely discounts anyway. |
| **Plugin Boutique / KVR Marketplace** feeds | Plugin Boutique: product feeds only for approved affiliates; KVR: no public feed | Yes (they're retailers) | Mostly USD/GBP | Requires joining their affiliate programmes and accepting their terms; feeds are licensed for promoting *their* store | ⏸️ Later, together with the affiliate-links decision. They're official resellers, not the developer: label clearly ("at Plugin Boutique"). Needs Gad to sign up and read the terms. |

### How it works (built)
- `src/lib/prices.ts` — pure logic: types, App Store / FastSpring parsing, 90-day regular-price history, robots.txt check, `saleFor()` (fresh + at least 5% below regular).
- `scripts/prices/fetch.ts` (`npm run prices`) — App Store ids come from each listing's `stores` (`apps.apple.com/…/id123`); FastSpring products are mapped in `data/prices/sources.json` (listing slug → store product path). Each source fails on its own: a failure keeps the old reading, which then ages out. Prints **list-price drift** (store's regular ≠ our list price, e.g. I Heart NY $39 vs our $35) for Gad to review; it never edits listings.
- Output: `data/prices/current.json` (+ App Store history). Committed by the bot, so every deploy has the last known readings.
- `.github/workflows/deploy.yml` — adds a nightly schedule (03:17 UTC). On schedule/manual runs it fetches prices, commits `data/prices/` if changed, then builds and deploys as usual. Pushes from the bot don't retrigger the workflow (GitHub rule), so no loops.
- Site: listing page shows "On sale at babyaud.io: $59 (was $129)" under the price, in the chosen currency, with "checked 7 Dec". Tool rows get a small SALE tag. A tiny script hides sale lines older than 3 days, so a page that isn't rebuilt can't show a dead sale for long.

### Rules kept
List prices are untouched · only the developer's own site, the App Store, or (later) permitted retailer feeds · robots.txt checked before every page fetch · no logins, no faked headers · one request per developer per night · sale lines name the store and link to it.

### Open for Gad
1. OK to run the headless-browser read of babyaud.io nightly? (Polite and public, but worth a courtesy email to Baby Audio; they might even give us a feed.)
2. Show sales on cards/rows too, or only on listing pages? (Built: listing line + small row tag.)
3. Plugin Boutique affiliate feed: decide with affiliate links (needs sign-up).
