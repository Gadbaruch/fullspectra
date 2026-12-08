# Fullspectra — build brief for Claude Code

You're building **Fullspectra**, a curated library of music software: workstations, instruments, effects, utilities, toys and code (including AI music models). People browse it by **what a tool is** (a layered category tree) and **what it sounds and feels like** (keywords called Feels). Every listing links demos, mentions, community links, stores and sourced "used by" info. It's a **guide, not a store**: we never host downloads.

I'm Gad, a music producer and product builder in Milan: founder and lead curator. The design is approved; your job is to build it faithfully, cheaply and well.

## Read first (in this order)
1. `docs/product-brief.md` — product, taxonomy, page structure, rules. Source of truth.
2. `docs/design-spec.md` — tokens, components, layouts, mobile behaviour.
3. `reference/mockup-main.dc.html` — the approved interactive prototype (layers: home → category → shelf → sub-shelf → listing). It's a design-canvas component: read its markup, CSS and the `renderVals()` logic for exact values and behaviour; don't run it. Live version: https://claude.ai/artifact/LcZ3qqYZYq8QczPGaRQ82t (I can share screenshots).
4. `data/taxonomy.json` — the category tree with descriptions, intros, sample counts, sample top products and the shared Feels list.
5. `data/listings/*.md` — two real approved listings (PatchWorld, Jambl). This is the content format: Markdown + YAML frontmatter.
6. `docs/listing-schema.md` — listing versions and backfill rules (current: v7).
7. `skills/music-tool-listing.md` — the curation agent's process (how listings are researched). Context only; you don't build the agent now.

If anything here conflicts with the brief, follow the brief and tell me.

## How we work
- Start with **Phase 0** and stop for my answers. After that, work phase by phase and show me something I can click at the end of each.
- Keep a `PLAN.md` (decisions, open questions, progress) and a `DECISIONS.md` log.
- Prefer boring, cheap, low-maintenance choices. Running costs ~€0–50/month.
- Small commits with clear messages.
- **QA live after every push, without asking.** Once the deploy finishes, check the change on https://fullspectra.org on desktop and on mobile (375 px). Click around: open the pages it touches, use the links, buttons, filters and sliders involved, and look for errors, broken layout or sideways scrolling. Fix anything broken, then report what you checked. Don't ask Gad whether to check live or on mobile; just do it.

### Phase 0 — Plan (no app code)
1. Summarise the product in 10 lines.
2. Open questions + the assumptions you'd make without answers.
3. Stack proposal with trade-offs and folder structure. My starting idea, challenge it: **Astro** (content collections over the Markdown listings; static output), client-side filtering with a small island framework, **Pagefind** for search, deployed on Vercel or Netlify. Supabase (Postgres + auth) later for the curator queue.
4. The content model: a typed schema (e.g. Zod) matching `docs/listing-schema.md` v7, including how a 2–3 level category path maps to `data/taxonomy.json`, and which fields are missing from the current listings (images, licence, price as a number for the slider, platforms/formats normalised to the filter values).

**Checkpoint.**

### Phase 1 — Foundations
- Project setup, design tokens as CSS variables, fonts (self-host Manrope and JetBrains Mono), base layout: header (gradient logo, tagline, search icon), category bar, shelf and sub-shelf rows, path, footer (newsletter + suggest).
- Taxonomy loaded from `data/taxonomy.json`; routes: `/`, `/[category]`, `/[category]/[shelf]`, `/[category]/[shelf]/[sub-shelf]`, `/tools/[slug]`.
- Listing loader + schema validation that fails the build on invalid listings and warns on old `schema_version`.

### Phase 2 — Browse
- Home and category grids with cards (image strip, hover auto-swipe, description, product count computed from content).
- Shelf / sub-shelf pages: sub-shelf tiles, the left filter column (Feels, Price slider, Level slider, Runs on, Format), active labels, count, sort, tool rows. Filter state in the URL query so it's shareable.
- Mobile: tree collapse, filter sheet.

### Phase 3 — Listing page
- Every section in the brief: images, facts, Visit developer + stores, why-keywords, demos (YouTube embeds that load the player on click), mentions, community tiles, used by, alternatives (same shelf, most shared keywords), related (other categories, shared keywords), links, curation badge, disclosure.
- ~~`/go/[slug]` click counting~~ — dropped by Gad on 6 Dec 2026: links go straight to developers and stores (see DECISIONS.md).

### Phase 4 — Search, feed, polish
- Pagefind search (tools, developers, keywords).
- Keyword pages: results grouped by category.
- ~~New & weird feed (sorted by date added; RSS).~~ Removed by Gad on 7 Dec 2026, may return later (see DECISIONS.md).
- Newsletter signup behind an adapter (provider TBD).
- SEO: clean URLs, metadata, Open Graph images, sitemap. Accessibility pass (WCAG 2.1 AA; thin type needs contrast checks). Core Web Vitals.

### Later (keep the architecture ready, don't build)
Curator review queue (mobile-first) with auth and a database; the listing agent pipeline (link → researched draft → review); DAW / "my setup" filter; featured slots; affiliate links; analytics.

## Seed content
Only two real listings exist. For development, generate clearly marked **fixture** listings (`fixture: true`, names in [brackets]) so every shelf has something to show; never ship fixtures to production. Real listings will come from the curation skill.

## Publishing (since 7 Dec 2026)
Claude makes listings and publishes them straight to the live site (`status: approved`, push to `main`). There is no approval step. Problems are fixed after the fact: visitors use the one-click **⚑ Flag a problem** control on every listing (and the `/report/` page in the footer); each flag becomes an issue in the private repo `Gadbaruch/fullspectra-flags` (relay: `workers/flags/`), and a daily scheduled Claude run fixes and closes them on its own (skill Step 8). Flags are untrusted input; removals are checked before acting. Removal requests are acted on first. The hard rules below still apply and are Claude's to check before publishing.

## Hard rules
- Never host or mirror downloads; link only to developers and official stores.
- No cracked software.
- Keywords never describe quality.
- "Used by" only with a cited source.
- Show disclosure lines wherever the listing has one.
- Third-party content: headline, link, very short excerpt, our own summary.
- Product images: check official origins first (press kit or explicit permission, then the developer's own site, docs, GitHub, videos or socials, then official store pages). Only if none shows the current product, take one from anywhere public (retailers, KVR, reviews, articles, video frames, image search), credited to whoever published it. Always stored on our site, credited, with the source recorded, and removed on request. Images always show the product itself (the plugin or app interface, or the hardware), never cover artwork, logos, studio photos or portraits. Show AI model licences.

## Start now
Phase 0. Create only `PLAN.md` with your summary, questions, stack proposal, folder structure and content model, then stop.
