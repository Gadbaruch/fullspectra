# Decisions log

Newest first. Each entry: what, why, how to undo.

## 2026-12-07 — Empty-shelves batch approved
Gad approved 12 listings that fill empty or thin shelves (Stem separation, Winds, Music games, Physical modelling, Granular, Drum synths, MIDI tools, Routing), keeping Claude's defaults:
- **Ultimate Vocal Remover** keeps `risk_label: none` although its Mac build isn't notarized (a known open-source project, not an unknown developer).
- **LALAL.AI** stays `freemium` though its free tier only gives previews; **Quanta 2** stays at $129 (the store price) though its product text shows $99.
- Company-linked artist quotes (Moises) don't count as "used by"; Borderlands' awards aren't mentioned.
- Research ran in a personal cloud environment (`fullspectra`) that allows only the developer sites, YouTube and App Store hosts these listings needed. *Undo:* set the listings back to `status: draft`.

## 2026-12-07 — New Code shelf: Audio & analysis libraries
Gad: add an "Audio & analysis libraries" shelf and move Pedalboard, librosa and Essentia there (they had been filed under Plugin & app frameworks as the closest fit).
- **Taxonomy:** `code/audio-analysis-libraries` ("Code libraries for processing and analysing audio files and signals."), between Web audio libraries and AI music models; new shelf icon; brief and `docs/listing-schema.md` (addendum, no version bump) updated; fixtures regenerated.
- **Rule of thumb:** a library you call from code to process or analyse audio (Python, C++…) goes here; browser-first libraries stay in Web audio libraries; toolkits for building plugins or apps stay in Plugin & app frameworks.
- *Undo:* revert this commit; the three listings go back to `code/plugin-app-frameworks`.
- **Follow-up (same day):** Gad: move Tonal here too. Music-theory libraries that make no sound belong on this shelf in any language, browser ones included; shelf description widened to "…audio and music, from signals and files to notes, chords and scales." *Undo:* set Tonal back to `code/web-audio-libraries`.

## 2026-12-07 — No single-host add-ons
Gad: don't list packs, Max for Live devices or factory plugins that only work in one product (Max patches, Reaktor, Kontakt…); link the platform from the host's listing instead.
- **Rule** in the brief (Taxonomy placement rules + Hard rules), the skill and `docs/listing-schema.md` (scope addendum, no version bump). Test: usable without one particular product? If not, it's an add-on.
- **Applied to Ableton:** 12 drafts dropped (Operator, Wavetable, Drift, Meld, Roar, Hybrid Reverb, Echo, Sampler, Granulator III, Inspired by Nature, Max for Live, Extensions SDK). `ableton-live` now links to Max for Live, Packs, Extensions SDK and the built-in devices by edition.
- **Kontakt libraries count too** (Gad, 7 Dec 2026: "Yes, drop them"): the Spitfire branch dropped 51 Kontakt-only drafts (the first 18 plus 33 from its second batch, commit 605e050); the 36 on Spitfire's own plug-in or Splice INSTRUMENT stay. `native-instruments-kontakt` links to Spitfire's libraries.
- **Output Kontakt libraries rejected** (Gad, 7 Dec 2026: "Reject them"): the 7 approved Output listings that run in Kontakt / Kontakt Player now have `status: rejected` (files kept, so they aren't re-added) and are linked from `native-instruments-kontakt`.
- *Undo:* revert this commit; the dropped drafts are in git history (commits e0a9737, 9a3aef9).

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
- **One shared Feels list** (Gad): Feels are no longer set per category. `data/taxonomy.json` has one `feels` list (the 39 words the category sets had between them); any listing may use any of them, because a feel like playful fits instruments, toys, DAWs and effects alike. Each shelf's filter column shows only the Feels its tools use, most used first, so Metering no longer offers "playful". `/feels/` is one list with counts; a keyword's own page still groups results by category. The build warns on keywords outside the list. Fixtures keep the old per-category sets inside `scripts/make-fixtures.mjs`.
- **New Feels:** `cinematic` and `audiovisual` join the shared list (Gad), used by Augmented Persia, Augmented Yangtze and PatchWorld.
- **funky** joins the Feels list (Gad), for Clavinet V. **Jambl** drops `beginner-friendly` (Gad): ease is what the Level filter covers.
- **scale-locked** joins the Feels list (Gad), for Jambl.

## 2026-12-07 — UX review fixes (branch `ux-review-fixes`)
From Claude's critical UX/UI review of the live site; Gad asked for all of it.
- **Empty sections don't show as empty cards.** Categories (home) and shelves (category pages) with no tools are listed in one "Coming soon" line under the grid; empty categories are dimmed in the category bar. An empty category page says so.
- **Card image strips put tools with a product image first**, ahead of `featured`, so a placeholder never leads a card. Card dots are hidden on touch screens (the strip only swipes on hover).
- **Listing page:** price sits beside "Visit developer"; on phones the order is image → name, price, Visit → summary → demos → facts → press/community → related. The path line is gone (back link + shelf bars are enough). Buttons are kept out of the search index.
- **Developer names link inside the site** (`/developers/#<slug>`, which opens that developer). Going to the developer's website is the Visit button's job.
- **Home and category filters fold behind a "Filters" button on desktop**; they open by themselves when a link already carries a filter.
- **Feels is in the category bar** (right end), so the site's signature way of browsing has an entry point.
- **Experimental shows once:** on shelves where it is a Feel, the Experimental tag is hidden and a carried-over `tag=experimental` becomes `feel=experimental`.
- **Search results show the product image.**
- **Mobile:** one-row header (smaller logo, 32px currency buttons), a fade at the right of the category bar to show it scrolls, compact tool rows (small image beside the name).
- **Polish:** shelf bar fits at 1280px, row summaries get two lines, light-mode accent text a little darker, sort label "best known".

## 2026-12-07 — Developer facts and a new Feels page (branch `ux-review-fixes`)
Gad's notes after testing the branch.
- **Developer facts live in `data/developers.yaml`** (a content collection keyed by the developer's URL slug): website, kind (indie · company · startup · open source), year founded, where based, size (one person · 2–20 · 21–100 · 100+), a one-line about, plus `checked` and `source`. The build warns about listing developers with no entry, and the key must match the name's slug. **All 12 entries are `checked: false`**: drawn from the listings' `developer_note` lines and Claude's research notes, so Gad should check founded years, sizes and locations (especially Baby Audio 2019, u-he 2001, Vital Audio 2020, Soundtoys 1997 and the "large" sizes for Arturia and Waves). In `astro dev` unchecked entries show "TO CHECK"; the public site doesn't.
- **`/developers/`** shows the kind as a label with a filter row (All · Indie · Company · Startup · Open source), a Founded column and an "oldest first" sort. An opened developer shows the about line, founded · based · size · first added, and a link to the developer's own site next to "Show all in the library". (The tool list's `.meta` class clashed with a global style and overflowed; renamed.)
- **Feels page redesigned from broad to narrow.** 1) *Across the library*: high-level tiles that filter the whole library — the four tags (AI, Emulation, Experimental, Open source) plus three filter presets (Free, For beginners, New since 2023), each with three product images and a count. 2) *Most common feels*: the top 14 as a ranked list with bars; the rest fold under "All N feels". 3) *By shelf*: each shelf with tools and its four most common Feels, linking to the shelf already filtered (`?feel=`). Feels with no tools and empty shelves no longer appear.
- **Five more high-level tags** (Gad), on the Feels page and in every Tags filter: **Industry standards** (`staple`, from `industry_use: staple` — the skill's rule of 3+ cited uses by notable producers or engineers, so it's a sourced fact, not a quality claim; 27 tools), **Acoustic realism** (`realistic`, from the realistic Feel; 13), **Funky design** (`funky-design`, set by hand; 11), **Hyper minimal** (`minimal`, by hand or from the minimal Feel; 4) and **Generative** (`generative`, from the generative Feel; 1). Tags that come from a Feel (experimental, realistic, minimal, generative) show as that Feel on shelves where it exists, as Experimental already did (`TAG_FEEL` in filter-core). **To review (Gad):** Claude picked the first Funky design set from the product images — PatchWorld, Jambl, IHNY-2, Beat Slammer, Magic Dice, Super VHS, Atoms, Triple Cheese, Protoverb, Coldfire, SpaceBlender — and Hyper minimal: Magic Switch, DJM Filter, Simplon, EFX Ambient.
- **Naming stays "Feels" for now** (Gad, 7 Dec 2026). Considered: "Explore" for the page, "Themes" (or Lenses / Traits) for the top tiles, keeping "Feels" for per-shelf keywords. Revisit later.
- **Developer entries for every developer in the listings, drafts included** (Gad, 7 Dec 2026): 98 new entries, 111 in all. New kind **research** (university or company research labs: IRCAM's ACIDS, GRAME, Magenta, Meta FAIR, Spotify's lab, Stanford CCRMA, M-A-P). Facts come from each listing's `developer_note` plus well-known basics; anything not known is left blank rather than guessed. Brands sold only through Plugin Alliance use their Plugin Alliance page as `site` where Claude wasn't sure of their own domain (Black Box, Kiive, Lindell, NEOLD, Shadow Hills, Vertigo, Brainworx). All `checked: false`. `founded` now accepts years from 1800 (Ampeg, Fender: 1946).
- **Own websites for the Plugin Alliance brands** (Gad): Brainworx → brainworx.audio, Black Box → blackboxanalog.com, Lindell → lindellaudio.com, NEOLD → neold.com, Shadow Hills → shadowhillsindustries.com (http only; the site doesn't serve https), Vertigo → vertigosound.com, each checked by loading the page. **Kiive Audio** keeps its Plugin Alliance page: kiiveaudio.com exists but sits behind a bot check, and no source confirmed it's theirs.

## 2026-12-07 — Real instruments (schema v12)
- **New shelf Instruments › Real instruments** (Gad): Keys · Strings · Winds · Percussion · Voices. Filed by goal, not technique: realism as the developer describes it, sampled or modelled. Replaces Sample-based › Pianos & keys / Orchestral / Guitars & bass / Vocals & choirs; Sample-based keeps Samplers and Granular. Synth emulations stay in Synths, blends in Hybrid, all drum kits in Drums & percussion.
- **Chosen over** a technique-only tree with an Instrument filter (a modelled piano would have sat in Synths) and over `also_in` secondary shelves (double counting, two placements per listing). Review and alternatives: `side-session-notes/…/review-instrument-filter.md`.
- **`instrument` field + Instrument filter**: closed list of 14 values; required on Real instruments, optional elsewhere in Instruments. OR within the group, `inst=` in the URL, shown on shelf pages only when the tools there are more than one instrument. Alternatives rank the same instrument first.
- **Depth:** 3 levels for now; a 4th (e.g. Keys › Pianos / Organs) only when a type passes ~40 tools, cut along `instrument`.
- **`ensemble`** added to the Instruments Feels (Gad), for the sound of a section rather than a solo player; full-orchestra libraries are filed by their main section.
- **Schema v12**, not an addendum: it moves approved listings. 10 Arturia keys re-filed (9 to Keys, Solina V to Analog-style) and the 8 Augmented titles kept in Hybrid with `instrument` values, all `backfill_review: pending` for Gad.
- **Main's build was failing** after the Real instruments (v12) and Spitfire merges crossed: 23 Spitfire drafts still pointed at the removed Sample-based shelves (orchestral, pianos-keys, vocals-choirs). Re-filed each to the target its own History line records ("re-file → …"), and set `instrument` from its "pending" note where Real instruments requires it. All drafts; the Spitfire realism sentences are still for Gad to confirm. Added Spitfire Audio to developers.yaml.
- **`vintage` is an Effects Feel** (Gad, 7 Dec 2026): added after lo-fi, for emulations of classic studio gear and their sound (58 Waves listings use it). It was already an Instruments Feel.
- **Shared Feels list meets v12** (merge, 7 Dec 2026): `ensemble` joins the shared list (44 words). The Feels page keeps its broad-to-narrow design; its *By shelf* section now counts each shelf's keywords from the shared list instead of per-category sets.
- **Developer facts checked against sources** (Gad, 7 Dec 2026). 41 of 112 entries are now `checked: true` with a `source` (Wikipedia, the developer's own about/contact page, or a press piece). Corrections: Spitfire Audio founded 2007 (not 2008; the Spitfire listings' developer_note still says 2008); Csound 1986 (first release); Baby Audio is in Malibu, California; Harrison Audio in Nashville (~50 people → mid-size); Apogee in Santa Monica (~35 → mid-size); Manley founded 1993 in Chino, California; Mäag Audio founded 2009 in Utah; PatchXR in Volketswil, Switzerland; Unfiltered Audio in Southern California; Xfer started 2007 as a label (Los Angeles removed, unsourced); Soundtoys' founding year removed (sources only say mid-1990s). Added: Bitwig 2009, BandLab 2015, Stability AI 2019, Universal Audio 1958; ownership notes for Reason Studios (LANDR since 2025), Soundtrap (sold back to its founders in 2023), Ampeg (Yamaha), Apogee and Manley (Rockforce Tech Holding). **Sizes without a source were removed** (u-he, FabFilter, Soundtoys, Cockos, Steinberg, Xfer, Vital, BandLab, Ampeg, Unfiltered); sizes kept are sourced headcounts. The other 71 entries keep facts from the listings' developer notes and stay `checked: false`.
- **Sale prices, automated** (approved by Gad 7 Dec 2026, merged then; nightly runs start from the next scheduled run). A nightly step in the deploy workflow reads official stores (App Store lookup API; Baby Audio's own page, which embeds FastSpring) into `data/prices/current.json`. Listings keep list prices; a sale shows only when the store's current price is ≥5% under its own regular price and the reading is ≤3 days old, so stale sales vanish on their own. No faked headers, robots.txt checked, one page per store per night. Retailer feeds (Plugin Boutique, KVR) wait for the affiliate decision. Details: PLAN.md "Sale prices".
- **Product images show the product itself** (Gad, 7 Dec 2026): the plugin or app interface (or the hardware), never cover artwork, logos, studio photos or portraits. Written into the brief, CLAUDE.md, the listing skill and an image addendum in listing-schema.md. Applied to 34 Spitfire listings (cover art → official interface screenshots from their product pages, incl. the three Abbey Road libraries). Learning Synths and ChucK then moved to official interface images too. Left: Heirloom (no interface image on its page); Cmajor and Glicol keep logos (code tools with no official screenshot).
- **Every demo shows a preview image** (Gad, 7 Dec 2026): previews for all 2,915 demo videos are committed under `public/thumbs/yt/`, and the deploy workflow runs `npm run thumbs` before each build, so listings added later get theirs automatically.

## 2026-12-07 — Claude publishes directly; complaints instead of approval (Gad)
- **No approval step.** Claude makes every listing and publishes it straight to the live site (`status: approved`, `approved_by: [claude]`, push to `main` deploys). Same for backfill judgement calls: applied directly, noted in History, `backfill_review` stays `none`. The skill's review card and approve/reject loop are replaced by a publish step and a complaints step.
- **Hard rules unchanged** and now Claude's to check before publishing (official links only, no cracks, no single-host add-ons, sourced "used by", official images with source, disclosure lines, AI licences). The build still fails on invalid listings.
- **All 202 drafts published** (179, plus 23 modular & code drafts that landed on main meanwhile; Spleeter goes live showing "no licence stated" for its weights) with `approved_by: [claude]`, `approved_on`/`added` 2026-12-07. Their open notes ("Gad to confirm", e.g. JUCE as a staple, WebPD in scope, Spitfire realism wording) were decided as written. The 25 listings with `backfill_review: pending` are closed (`none`); their `## Backfill to review` notes became `## Backfill notes`. The 7 rejected listings stay rejected. Earlier "To review (Gad)" items in this log (emulation tags, Funky design / Hyper minimal picks, developer facts) stand as published.
- **Report a problem** (`/report/`): a Web3Forms form (same free key as Suggest) that emails each report with the listing, the kind of problem (wrong info, broken link, image or rights, remove this listing, other) and an optional email. Linked under every listing's curation box and in the footer. Removal requests are acted on first, then checked.
- **New shelf Workstations › Trackers** (Gad, 7 Dec 2026): pattern editors where notes and effects are typed in vertical columns. Trackers were split between New & experimental ("young or unusual takes", which a 1990s workflow isn't) and Browser DAWs. Moved: Renoise, OpenMPT, MilkyTracker, Furnace, Radium, SunVox and BassoonTracker. SunVox is borderline (equally a modular synth); its Missing note names the alternatives.
- **`chiptune` joins the shared Feels list; `tracker` doesn't** (Gad, 7 Dec 2026). `chiptune` is a sound (BeepBox and its mods, Furnace, the MOD/XM trackers, LMMS); `tracker` is what the shelf already says, as `experimental` is hidden where it's a shelf Feel. The tracker listings that would have dropped to two keywords got a replacement from their own text: Renoise glitchy, OpenMPT and MilkyTracker vintage, Furnace detailed, Radium visual, SunVox lightweight. The Feels list has 45 words.
- **No conflict-of-interest check** (Gad, 7 Dec 2026): it's Gad's site, and his own or friends' products are listed like any other. The check is gone from the skill, the brief and the schema doc (addendum), and the "Conflict of interest: none found" notes are removed from 644 listings. `disclosure` stays an optional field, shown when a listing has one; added only when Gad asks. Jambl's and PatchWorld's disclosure lines were then removed too (Gad), so no listing shows one.
- **Differentiators, schema v13** (Gad, 7 Dec 2026): every listing gets 2–4 one-sentence `differentiators` saying what sets it apart from the other tools on its shelf, shown under the summary as "What sets it apart". A structured field rather than a summary rewrite, so it can later feed shelf rows and Alternatives and can be checked. Each item records the shelf peers it was checked against (`vs`); the build warns when a shelf gains a tool a claim wasn't checked against, and rejects praise words. The Summary keeps what it is, how it works and who it's for. Jambl and PatchWorld done first; the rest backfill shelf by shelf.
