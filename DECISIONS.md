# Decisions log

Newest first. Each entry: what, why, how to undo.

## 2026-12-06 — No server: static site + two free form services
Gad: click counting isn't needed; suggestions can go to a mailbox; find a free newsletter service.
- **Removed `/go/<slug>` click counting**, the Cloudflare Pages Functions, the D1 database and wrangler. Visit/store buttons link straight to the developer/store (`rel="nofollow noopener"`). *Undo:* `git revert` this commit; the old code is in history (Phase 3/4 commits).
- **Newsletter → Kit** (free up to 10,000 subscribers per Kit's help centre; Buttondown free is 100, MailerLite 250–500, Beehiiv 2,500). The footer form posts plain HTML to Kit; Kit redirects back to `/subscribed/`. Needs `PUBLIC_KIT_FORM_ID`.
- **Suggest a tool → Web3Forms** (free, 250 submissions/month), which emails each suggestion to the inbox tied to the access key. Needs `PUBLIC_WEB3FORMS_KEY`.
- Without those values the forms show "opens soon" rather than erroring.
- **Hosting:** the site is now plain static files, so any free static host works (Cloudflare Pages, Netlify, or GitHub Pages with a public repo).
- Product brief updated: the `/go` rule now says links go straight out.

## 2026-12-06 — Phase 4 choices
- **Contrast fixes:** `#6B7487` → `#858EA0` (3.6:1 → 5.0:1) for small mono labels; input placeholder `#5A6376` → `#7C8597`. Both are WCAG AA requirements from the brief. Decorative text (PRODUCT IMAGE frames, `/` separators) keeps the dim greys.
- **Feels/keyword pages live at `/feels/<keyword>/`.** "feels" was already a reserved route.
- **"New & weird" link in the header** next to search: the feed needs an entry point and the mockup had none.
- **Search page is noindex**; tool, shelf and feel pages carry the SEO weight.
- **Fonts: Latin subset only.** Add `latin-ext` imports if non-Latin product names need it.

## 2026-12-06 — Phase 1 build choices
- **Astro 6.4, not 7.** Astro 7 needs Node ≥ 22.23; this Mac has 22.22. Astro 6 has the same content-collection API. Upgrade when Node is updated (one-line bump). `.nvmrc` pins Node 22 for the host.
- **Fonts via @fontsource** (bundled woff2 served from our own domain): self-hosted, no Google requests.
- **Category order follows the brief** (… Toys, Code). The mockup's nav showed Code before Toys.
- **Footer fine print uses #6B7487** instead of the mockup's #4A5468, which fails WCAG AA contrast at 10px.
- **Real listings always sort above fixtures**, then by `rank`, then name.
- **Keywords outside a category's Feels warn, not fail**, until the master keyword list exists.

## 2026-12-06 — Phase 0 assumptions accepted
Gad asked Claude to make the calls on all open questions in PLAN.md §2. Decided:

1. **Listing schema v8:** structured site data (demos, mentions, community, links, stores, used by, keyword reasons, disclosure, images) moves into typed frontmatter. Body keeps `## Summary` (rendered) and curator-only sections (not rendered). *Why:* parsing free-text bullets is fragile. *Undo:* write a body parser instead.
2. **Disclosure:** public `disclosure` field, wording from the approved mockup.
3. **Price:** `price_usd` = price to start using the tool (freemium/subscription = 0), plus `price_model` and `price_note` for display.
4. **Formats:** enum = VST3, AU, AAX, CLAP, AUv3, LV2, Standalone, plus `Library` for Code items. The Format filter hides when no tool on the page has a format other than Library.
5. **"Most known":** manual `rank` (lower = more known), `featured: true` for card images. Ties sort by name.
6. **Category path:** stored as taxonomy slugs (`workstations/live-looping`); build fails on unknown paths or when a shelf with sub-shelves is used without a sub-shelf.
7. **Intros:** `hint` per category and optional `intro` per shelf/sub-shelf added to `taxonomy.json`. Default shelf intro = description + category hint (as in the mockup).
8. **URL slugs:** explicit `slug` fields in `taxonomy.json`.
9. **Suggest-a-tool:** a small serverless function storing to the same store as clicks (Phase 3/4).
10. **Newsletter:** Buttondown behind an adapter (Phase 4).
11. **Domain:** preview URL until one is bought.
12. **Language:** English only.
13. **Privacy:** cookieless analytics only (later), self-hosted fonts, YouTube via youtube-nocookie loaded on click. No cookie banner needed.
14. **Repo:** the project root is `FullSpectra/` (handover contents moved up). Local Git; no GitHub repo created yet (ask before pushing).
15. **Name:** "Fullspectra" in copy; logo all caps.

**Stack:** Astro (static) + plain TypeScript islands + plain CSS tokens + Pagefind; hosting on Cloudflare Pages with Pages Functions + D1 for `/go` clicks and suggestions. Supabase or D1 + Access decided when the curator queue is built.

## 2026-12-07
- **Granular moves to Instruments › Sample-based** (Gad): granular instruments are built on recorded audio. Was Synths › Granular.
- **Category cards:** no inner frame around the card image; the card is the frame (Gad).
- **Currencies:** USD/EUR switch in the header, remembered in localStorage, default EUR for eurozone browser locales. Listings keep `price_usd` and may add official `price_eur`; missing euro prices show as a "≈€" estimate (fixed rate in `src/lib/currency.ts`). Filters and sorting use the chosen currency.
- **List prices only.** Sale prices change too often to curate by hand; automating them is a later, separate piece of work.
- **New & weird removed for now** (Gad): `/new/` page, its RSS feed, header link and sitemap entry are gone; the newsletter copy no longer uses the name. `new` stays a reserved slug so the page can come back (restore from git: `src/pages/new/`).
- **New shelf: Effects › Stereo & imaging** (Gad): wideners, imagers and stereo placement, after Modulation. Proposed by the Soundtoys batch (MicroShift had no fitting shelf). Soundtoys MicroShift and Xfer Dimension Expander move there from Modulation. No schema bump: a new shelf with mechanical moves, like the Granular move.

## 2026-12-07 — UI trials (Gad)
- **Tagline:** "All the music software, organised for humans." (header, page titles, footer, brief).
- **New icons:** Utilities is a wrench, Toys a spinning top.
- **Light mode (trial):** sun/moon toggle in the header, remembered in localStorage (`fs-theme`); dark stays the default. Neutrals are tokens in `tokens.css`, redefined under `html[data-theme='light']`. Accent colours are set inline as a hue only (`--a` for text, `--c` for tinted labels) and drawn by `base.css`, which darkens them in light mode for contrast. The video player stays dark in both themes.
- **Hard-edged cards and tiles (trial):** `--r-card` / `--r-tile` = 0 in `tokens.css`. Set to 16px / 12px to go back.
- **Logo:** weight steps down letter by letter, 800 on the left to 200 on the right (Manrope 600–800 added, logo only). Deeper gradient in light mode.
- **Demo previews:** YouTube thumbnails, downloaded once by `npm run thumbs` into `public/thumbs/yt/` and served from our domain, so visitors still make no request to YouTube until they press play (privacy decision 13 holds). Credited under the strip ("Preview images from YouTube").
- **Listing page:** two independent columns (images, demos, mentions, community, used by | facts, keywords, alternatives, related, links, curation), so mentions sit straight under the demos. Mobile order is unchanged.
- **Tags:** cross-category filter values `ai`, `emulation`, `experimental`, `open-source`, shown on every level (home, category, shelf). Listings may set `tags`; `experimental` (keyword), `open-source` (price model) and `ai` (Code › AI music models) are also derived. Home and category pages now have the filter column (Tags, Price, Level, Runs on, Format; no Feels): cards show "N of M products", hide at zero, and pass the filters on when clicked. First `emulation` tags were added by Claude from the listings' own summaries (15 listings, plus `ai` on TAIP): **Gad to review.**
- **Developers filter** (Gad): last group in the filter column on every level. Developers on the page, most tools first; six show, "Show all" opens the rest, and a search box finds any by name. Several can be ticked (OR). In the URL as `dev=<slug>` (e.g. `valhalla-dsp`) and carried from home and category cards into shelves. On the home page it doubles as the running list of every manufacturer we cover, with tool counts.
- **Released filter** (Gad): a range slider after Level, by first release year: Older · 2005 · 2010 · 2015 · 2020 · 2023 · Now (`released=<a>-<b>` in the URL). "Since 2015" hides anything first released before 2015. Uses `first_release`, not `last_update`, so an old product that's still updated is filtered by its age.
- **`/developers/` page** (Gad): every developer (fixtures left out) with tool count, first and last date added, and a fold-out list of their tools (where filed, release year, date added). Search by name; sort by name, most tools, latest added or longest since added (for periodic checks). Linked from the footer and the Developers filter group. `developers` is now a reserved slug.
- **MIDI tools move to Utilities** (Gad): was Effects › MIDI tools, now the last Utilities shelf (`utilities/midi-tools`). Cthulhu and Stochas refiled; Effects and Utilities copy updated; fixtures regenerated. Utilities Feels gain `playful`, `generative`, `evolving` and `experimental` (Gad) so MIDI tools can be told apart; they show on every Utilities shelf, since Feels are set per category.
- **Card images as a triptych** (Gad): the middle image large, the neighbours smaller and dimmed at the sides; images fill their frames (cover, slightly zoomed) instead of showing whole. On hover they rotate right to left, 1.6s per image (was 2.5s). Applies to every card (home and category).
- **Shelf icons** (Gad): each first-level shelf has its own line icon in the category's accent, shown on the shelf cards (`ShelfIcon.astro`; unknown slugs fall back to the category icon).
- **`vintage` is an Effects Feel** (Gad, 7 Dec 2026): added after lo-fi, for emulations of classic studio gear and their sound (58 Waves drafts use it). It was already an Instruments Feel.
- **One shared Feels list** (Gad): Feels are no longer set per category. `data/taxonomy.json` has one `feels` list (the 39 words the category sets had between them); any listing may use any of them, because a feel like playful fits instruments, toys, DAWs and effects alike. Each shelf's filter column shows only the Feels its tools use, most used first, so Metering no longer offers "playful". `/feels/` is one list with counts; a keyword's own page still groups results by category. The build warns on keywords outside the list. Fixtures keep the old per-category sets inside `scripts/make-fixtures.mjs`.
- **New Feels:** `cinematic` and `audiovisual` join the shared list (Gad), used by Augmented Persia, Augmented Yangtze and PatchWorld.
- **funky** joins the Feels list (Gad), for Clavinet V. **Jambl** drops `beginner-friendly` (Gad): ease is what the Level filter covers.
- **scale-locked** joins the Feels list (Gad), for Jambl.
