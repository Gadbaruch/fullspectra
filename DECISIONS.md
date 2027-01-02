# Decisions log

Newest first. Each entry: what, why, how to undo.

## 2027-01-02 — Two new checks on how listings are researched (by the agent loop, retro)
- **robots.txt first, by script:** `npm run get -- <url>` refuses pages whose robots.txt keeps Claude's crawlers out and keeps each site's delay. Why: 16 slips logged in the reports of 26 Dec to 2 Jan.
- **Two build warnings** for listings added from 3 Jan: research remarks in text visitors see ("seen in search results"), and no system versions in the platforms note. Why: 47 and 33 of the week's 969 new listings. Older listings are unchanged.
- *Undo:* revert this commit; both are in `agent/state/rule-ledger.json`, reviewed on 16 Jan.

## 2026-12-30 — "Find my next tool" is really four taps; /submit works; maker names lead somewhere (Gad: "let's do fixes")
- **Nothing had broken:** starts were steady (19 of 123 invited on 14–21 Dec, 16 of 127 on 22–29 Dec). But only 35 of 250 started, 18 got a kit, and 12 of the 17 recorded exits happened on question 1.
- **The popup opens on the first question.** The "Let's go" screen before it is gone.
- **One tap per question.** "Pick one or two" plus Next is now one tap; picking a budget opens the kit. The guessed device sits above the budget. Cost: a kit now mixes one kind of music, not two (old links with two still work).
- **It stays on listing pages:** 15 of the 35 starts and 9 of the 18 kits came from there.
- **The headline test ends in a tie** (A 18 of 123, B 17 of 127). The new flow is version C, so `npm run usage` and the visits report keep old and new apart. From C on, "started" means the first question was answered. Beat 14% started and 7% finished.
- **`/submit` goes to `/suggest/`**, since a visitor typed it and got "page not found".
- **The maker's name on a listing** opens their own site when we list only one of their tools; otherwise their entry on `/developers/`, as before.
- *Undo:* revert this commit.

## 2026-12-29 — The roulette follows the filters; Feels filter on the home and category pages (Gad)
- **With any filter set** (Free only, Feels, Tags, price, platform…), the roulette picks from every tool that matches, well-known ones included, says so under the tool, and spins again when the filters change. Without filters it keeps its mix of about 60 lesser-known tools.
- **Feels join the filters on the home and category pages**, which had every filter but that one. A tool with a tag that is also a Feel (Experimental, Generative, Acoustic realism, Hyper minimal) counts for both, so links like `/?tag=experimental` find the same tools as before.
- **Cost:** `/roulette/tools.json` loads only once a filter is set, and the reel uses the listings' own pictures (about 60 KB each, nine a spin), so nothing new is built.
- *Undo:* revert this commit.

## 2026-12-29 — Landing cut back: one promise, one button (Gad: "super clear and to the point")
- **Copy settled:** "Find your next obsession." for everyone (Gad's line; "…one you’ve never heard of" sounded a bit AI). The line under it says it's about plugins, apps and instruments, because the headline doesn't. The "Find my next tool" button stays. The `home-promise` test ends as Gad's pick, not as a result: about 15 home page visitors a week could never have named a winner.
- **Removed the four reasons to stay** (discover, hear, compare, wish list). They repeated what the page shows and pushed the library down; it now follows the opening directly.
- **Roulette trimmed** to picture, kind, name, price and a small "Spin again". The description and Save button live on the tool's own page.
- **The "Find my next tool" popup stays on the landing** (Gad: "we need the popup, its more important"). It opens after about four seconds, once per browser, as on other pages.
- **Side-by-side compare page: built, not published** (Gad: "not sure we need this"). It waits on branch `claude/priceless-chatelet-0da0f3`.
- *Undo:* revert this commit.

## 2026-12-27 — Dynamics split into four subcategories; new Notation category (by the agent loop, Sunday categorisation)
- **Dynamics** held 146 tools, and limiters, multiband tools and de-essers were hard to pick out among 76 compressors. New subcategories: `compressors` (76), `limiters-clippers` (23), `multiband` (17), `gates-de-essers-shapers` (30; also duckers and level riders). Filed from each listing's own summary; tools that do several jobs (SKYE Dynamics, Zip, eMo D5, C1, Solid Dynamics) stay with the compressors.
- **Notation** (`workstations/notation`): Sibelius, Dorico, MuseScore Studio, Crescendo, Flat and ABC Music Maker sat in New & experimental ("young or unusual takes on what a DAW can be"), which doesn't describe them.
- No public URL was renamed or removed, so no redirects: `/effects/dynamics/` still lists everything. Kind labels, icons, drawings, brief and fixtures updated. The five new pages have no beginner's guide yet; the Dynamics guide covers all four kinds.
- *Undo:* revert this commit.

## 13 Dec 2026: "shelf" becomes "category" everywhere visitors read it (Gad)
Visitors didn't know what a shelf was, and the word clashes with EQ shelves. Every visible use now says category (or subcategory): page text, guides, listing differentiators ("the only … in this category"), aria labels. EQ terms (high shelf, low shelf) stay. Code, routes and data keys still say shelf; that's internal. The listing skill now tells new listings to write "in this category".

## 2026-12-26 — Shortlist from the suggest emails: put all in; new Practice & learning shelf
Gad, on the shortlist of open suggest-form submissions: "put all in".
- **Queued first (score 20):** Shuffle (Gainway Audio), Featherbreath (Alaudra), Chords by Row, and the three the 24 Dec sweep had held: Vibero Studio, StageMate, Relative Train.
- **Vibero Studio:** its robots.txt blocks ClaudeBot and anthropic-ai, so the listings task must not fetch viberostudio.com; it builds the listing from other sources and links to the site as usual.
- **New shelf `utilities/practice-learning`** (ear training, practice apps, sheet-music readers) for StageMate and Relative Train; Zaneh Piano Trainer moved there from MIDI tools. Brief, taxonomy and schema (shelf addendum, no version bump).
- **Kept** the four + box listings published before the generic-utility rule (Audio BPM Calculator, Online Vocoder, Youyu WAV Compare, Waltz Loom): Gad's call, so exceptions to that rule, not precedents.
- *Undo:* revert this commit; set the six queue items back to `skipped`.

## 2026-12-26 — No generic utilities or SEO tool sites
Gad: the suggest box was attracting "AI slop" web utilities; we want plugins, instruments, DAWs, games, web experiences and innovative things.
- **Wording** (16 Dec 2026): `/suggest/` → "Send us something", the header + box and the footer ask for things that do something different and name generic online utilities as out of scope.
- **Investigation** (16 Dec 2026): 31 form emails + 5 + box links, 13–16 Dec. About a third came from search-phrase sites (one operator sent four domains in two hours with identical "I help with…" wording; a same-template network around soundtools.app; one address also sent a freight calculator and a map tool). Several were submitted by AI agents that said so, five apps were hosted on `*.chatgpt.site`, and one link carried a directory-launch service's tracking tags (`utm_campaign=easyraid_launch`).
- **Rule** in the brief (Placement rules + Hard rules), the skill (Step 4), scout step 0 and `docs/listing-schema.md` (scope addendum, no version bump): skip generic single-job utilities and SEO tool sites (three or more of seven signals and nothing distinctive) unless genuinely new or from a maker with a track record. AI-built alone is not a reason to skip.
- *Undo:* revert this commit.

## 2026-12-09 — First exception to the add-on rule: OFFSCRIPT Plugin Viewer
Gad: "its a utility, we should have it" about OFFSCRIPT Plugin Viewer, a Max for Live device that hosts VST plugins inside Live's device view.
- **Listed** as `offscript-plugin-viewer`, first under Workstations › Plugin hosts, then moved the same day to Utilities › Routing at Gad's request ("move it to utilities").
- **New format value `Max for Live`** in `FORMATS` (content config + filter core). Like `Library`, the Format filter only offers it on shelves that have one.
- **Scope:** an exception for this product only; the single-host rule stands for everything else (packs, factory devices, other M4L devices, Kontakt libraries). Further exceptions only from Gad.
- *Undo:* delete the listing and its images, remove `Max for Live` from both `FORMATS` lists and the ShelfList filter line.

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
- **Discovery crawl for missing tools** (Gad, 7 Dec 2026): `npm run discover` reads Plugin Boutique's catalogue (category pages, product tiles only) and the article sitemaps of CDM, Synthtopia, Bedroom Producers Blog, Gearnews, Attack, MusicRadar and Sound on Sound (URLs and dates, no article text). It matches the catalogue against our listings, drops non-tools (presets, expansions, bundles, upgrades, courses) and ranks what's missing by how many outlets name it, into `reports/discovery/missing-tools.md` + `candidates.json`. It finds candidates only; each still goes through the listing skill. Manners: robots.txt checked for our agent and for Anthropic's crawlers, crawl-delay honoured (≥3 s per host), 7-day cache in `.cache/discover/` (git-ignored). **Not read:** Rekkerd and MusicTech (their robots.txt blocks Anthropic crawlers) and KVR (bot challenge; not bypassed); the listing skill's per-product web searches still cover them.

## 2026-12-08 — Business model direction (Gad, office hours)
- **A guide and publisher, not a smaller KVR.** KVR already owns size, categories, product pages, marketplace and forums. Listing count is no longer a goal; the catalogue grows at full quality. Fullspectra wins on searches by need (alternatives, vs, Feels, free X, guides), structured data readable by AI agents, Gad's voice, and Watch + sale alerts. Full write-up: `docs/business-model.md`.
- **Signed editorial lists may say "best".** They are an opinion with a name on them. Keyword tags stay quality-free (hard rule unchanged).
- **Money in order:** disclosed affiliate links (never affect order or ranking) → Watch + sale alerts → sponsors at ~1k engaged subscribers → Gad's own products. No ads; no bundles or reselling for now (curated "setups" linking to official stores later).
- **Agent loop** (Gad, 8 Dec 2026): Claude runs on its own from Gad's Mac via the desktop app's scheduled tasks: Scout (feeds + discovery → `agent/queue.json`, news updates and mentions on listed tools; twice a day), Listings (~5 per hourly run, ~100/day), Audit (nightly build/tests, link check, fact re-verification; Sundays the category tree) and Stores (weekly, adds official-store price readers for the nightly sale check). **Everything goes live** with no approval step, category-tree changes included (max 3 a week, renamed URLs always redirected). It works in its own worktree, one run at a time, and logs each run in `reports/loop/<date>.md`. Rules: `agent/LOOP.md`; playbooks: `agent/tasks/`. New scripts: `npm run feeds` (RSS/Atom headlines only, robots.txt checked), `npm run linkcheck`. KVR's news feed 404s and isn't followed.
- **Start from the visitor** (Gad, 8 Dec 2026): an optional, skippable step asks what music you make, what you're after (better mixes, out of a block, new workflow, new sound…) and your budget; answers live in the browser and only change what's shown first, never what a listing says. Feeds budget setups, cheaper alternatives, goal pages and "tell me when it drops under €X". Details: `docs/business-model.md`.
- **AI-first positioning** (Gad, 8 Dec 2026): KVR is for the forum generation; people now find plugins through AI assistants, likely more than Google (Gad's view, to be measured). Priority order: be the source AIs use (schema.org markup, AI crawlers allowed, `llms.txt`, public JSON feed, then a Fullspectra MCP server), then search by need, then on-site AI search only if it fits the budget. The broad scope (web experiments, live coding like Strudel, build-your-own tools, AI models) is the attention and link engine. Details: `docs/business-model.md` "Positioning".
- **AI-readable layer, step 1** (8 Dec 2026): `/llms.txt` (what the site is, rules, category tree with counts, data links), `/llms-full.txt` (every live listing as Markdown) and `/api/listings.json` (every live listing as JSON: summary, differentiators, Feels, price USD/EUR, current official sales, platforms, formats, level, dates, licence, stores, alternatives, sourced used-by, demos), all rebuilt with the nightly deploy; fixtures and drafts never included. Listing pages' schema.org data now has offers in USD and official EUR (sale price with `priceValidUntil` while a sale is fresh), `featureList` from differentiators, licence, dates, `sameAs` stores and a BreadcrumbList. robots.txt still allows every crawler and now points to llms.txt. `api`, `llms.txt`, `llms-full.txt` are reserved slugs. Next: MCP server, AI-referral tracking.

## 8 Dec 2026: filters persist, Free shortcut, fringe ↔ mainstream scale (Gad's request)
- **Filters persist while browsing.** The current filters are remembered for the tab (sessionStorage) and applied on every home, category and shelf page. A link's own filter keys take precedence (a `?feel=` link changes the feel and keeps "Free only"). Back/forward and reload use the remembered state, so a filter turned off elsewhere doesn't come back. Feels, developers and instruments a page can't show are carried along to the next page that can. "Clear" forgets everything. Session-only on purpose: a new visit starts clean.
- **Free from anywhere:** a "Free" link in the category bar (lit while the Free filter is on) and a "Free only" switch beside the tool count on every browse page.
- **Fringe ↔ mainstream** (Fringe · Indie · Established · Mainstream): a new slider, a meter on each tool row, and a facts line with the reason on each listing. Worked out from the developer's size in `developers.yaml` (one person → fringe, small team → indie, mid-size → established, 100+ → mainstream), or its kind when the size is unknown (research → fringe, company → established, others → indie). An industry standard is mainstream whoever makes it; "used by notable artists" is at least indie. Sizes were added for 97 developers from research notes (`checked: false`, including 24 that were checked before and need the size confirmed).
- **More spread at the fringe end** (Gad, 8 Dec 2026): with no notable use, a small team or one person that started in the last 6 years (developer `founded`, else its earliest listed release), or a small volunteer-run open-source project, now counts as Fringe. Approved listings: 77 Fringe, 124 Indie, 74 Established, 421 Mainstream. Baby Audio (2019) stays Indie on purpose.
- **More spread at the mainstream end** (Gad, 8 Dec 2026): the scale has five steps now, Fringe · Indie · Established · Big company · Mainstream. Big company = a 100+ person maker's tool with no notable use on record; Mainstream = an industry standard (any maker) or a big company's tool used by notable artists. Approved listings: 77 · 124 · 74 · 303 · 118.

## 2026-12-08 — One-click flag replaces the report link on listings (Gad)
- The report form was too much effort for visitors. Each listing's Curation box now has **⚑ Flag a problem**: it opens four reasons (Wrong or outdated info · Broken link or video · Image or rights issue · Shouldn't be listed). One click sends the flag at once (Web3Forms, same key; subject "Fullspectra flag: <tool> (<reason>)" with the page link), then an optional "Add a detail?" box sends a follow-up. No page change, no required fields. `src/components/Flag.astro`.
- `/report/` stays, linked from the footer only, for problems that aren't about one listing.
- **Fullspectra MCP server** (Gad asked, 8 Dec 2026): `mcp/`, no dependencies, read-only, no sign-in. Seven tools: search_tools (words, Feels, category, budget with sale prices, platform, format, level, on sale), get_tool, find_alternatives (same shelf first, then the category with a shared Feel; cheaper/free/budget), compare_tools (facts, no winner), current_sales, list_categories, list_feels. It reads the public feed (now with the category tree), cached an hour, keeping the last good copy if a refresh fails. Two transports from one core: Streamable HTTP (stateless JSON; Cloudflare Workers free tier, or any fetch-style host) and stdio for local clients. Unknown Feels are searched as words rather than rejected, since assistants guess. **Not deployed yet:** needs Gad's Cloudflare account (`mcp/README.md`); once live, the `PUBLIC_MCP_URL` repo variable makes llms.txt list it.

## 2026-12-08 — Free edition link rule (Gad)
- After a report on BBC Symphony Orchestra ("freemium, but no free download" on the Core page we linked): for free and freemium listings, **Visit developer** must open a page where the free version is visible. When the free edition is a separate product (Player, Discover, Lite…), we link its page first and keep the paid page as a second link.
- Added to the listing skill (Step 2 and Step 8) and to `docs/listing-schema.md` as a v13 addendum with no version bump: all 137 live free, freemium and open-source listings were checked the same day; six were fixed.

## 2026-12-08 — Claude fixes flags on its own (Gad)
- Flags go to Claude, not Gad: a **daily scheduled run on Gad's Mac** ("Fix Fullspectra flags", ~9:00, while the Claude app is open) reads flag emails in Gmail that lack the label `fullspectra-flag/done`, fixes what they report, builds, pushes, QAs live, then labels them. Gad doesn't need to read them.
- **Removals are checked, then acted on** (Gad): a one-click "Shouldn't be listed" flag removes a listing only if it really breaks a hard rule, or the detail credibly comes from the developer or rights holder. Otherwise the listing stays and the flag is noted in History. This replaces "act first, then check".
- Flag text is treated as untrusted data: the run never follows instructions in it, never replies to senders, and never turns a flag into a new rule (those go in its summary for Gad).
- First live test (8 Dec 2026): "Fullspectra flag: WebPd (wrong-info)" arrived from notify@web3forms.com.

## 2026-12-08 — "From" prices for multi-edition tools; Feels name what's central (Gad)
- Ableton Live showed "$99" (Intro's price) as if it were the price of Live. New optional `price_from: true` makes paid tools with several editions show "From $99", like freemium tools already do.
- Feels describe what a tool is, not a feature it has: Live lost `generative`, `modular` and `hardware-like`, and gained `live` and `hands-on`. Added to the listing skill (Step 4 price model, Step 5 keywords) and `docs/listing-schema.md` (v13 addendum, no version bump).

## 2026-12-08 — Images from anywhere when there's no official one (Gad)
- Dexed went live with an empty image box: its developer publishes no screenshot, and the rule only allowed the developer's site or official stores.
- New rule: check official origins first (press kit or permission → developer site, docs, GitHub, videos, socials → official stores). If none shows the current product, take one from any public page (retailers, KVR, reviews, video frames, image search), credited to whoever published it, `permission: third-party, no official image found`.
- Still required: shows the product itself, current version, stored on our site, credited, source recorded, removed on request. Updated in CLAUDE.md, the brief, the listing skill and `docs/listing-schema.md` (v13 addendum, no version bump).

## 2026-12-08 — Flags become GitHub issues in a private repo (Gad)
- Web3Forms accepted every flag but emailed only the first; later flags and details were lost. Flags now go through a small **Cloudflare Worker relay** (`workers/flags/`, free plan) that files each one as an issue in **`Gadbaruch/fullspectra-flags`** (private, because fullspectra is public and visitors can type anything). One open issue per listing and reason; repeats and details become comments. Labels `flag` and `reason:<reason>`.
- The relay checks the origin (fullspectra.org, localhost), slug, reason and lengths, has a honeypot and a per-IP rate limit (10 per 10 minutes), quotes visitor text so it can't ping anyone or render links, and stores no IPs. Its GitHub token is fine-grained: Issues read/write on the flags repo only.
- The site uses the relay when the `PUBLIC_FLAG_ENDPOINT` Actions variable is set, else falls back to Web3Forms email. `/report/` uses the same relay (`site: <reason>` issues).
- The daily run reads open `flag` issues with `gh`, fixes, comments what it did and closes them. Gmail is no longer involved.

## 2026-12-08 — Per-edition and per-platform prices (Gad)
- One number can't describe a product sold at several prices (FabFilter Pro-Q: desktop $199, iPad $29.99). New optional `prices` list: one row per edition or platform build, with its own $ / € and optional platforms. The build derives the headline price (cheapest row) and "From".
- Listing page: a small price table. Rows: "From <cheapest>" with the cheapest row's label under it. With Runs on set, the price filter, the price sort and that label use the cheapest row on the chosen platforms. The public JSON feed and llms-full.txt carry the options.
- `price_from` stays for listings not converted yet. Converted first: Pro-Q, Ableton Live, Mixcraft.

## 2026-12-08 — Curated lists, and new listings are checked against them (Gad)
- `/lists/` holds curated lists (`data/lists/*.md`, frontmatter only): a premise, how we picked, and sections of picks (listing slug + one-line reason). Prices, level and sales come from the listing; a pick with no published listing fails the build. 50 lists in seven themes; list pages have the shelf filter column.
- The listing skill gained **Step 6b**: before publishing, check every list and add the new tool where it genuinely fits (8–14 picks per list, facts from the listing only, update stated counts, same commit). New lists are not created by the listing flow.

## 2026-12-08 — Price rows may give € only (Gad)
- Some developers publish only euro prices (MuLab), or we can only read them from Europe (Spitfire, Image-Line). A `prices` row now takes `usd`, `eur` or both; the missing one is estimated and shown with "≈". Converted the same day: MuLab, FL Studio, Abbey Road Two, Abbey Road Orchestra.

## 2026-12-08 — The loop improves its own rules (Gad)
- New weekly **Retro** task (`agent/tasks/retro.md`, Saturdays): reads the week's loop reports, corrections in History lines, visitor flag counts, the critic log, the scorecard and (when on) visitor analytics; finds mistakes that keep getting through and changes the rule that let them through.
- **Tiered autonomy** (Gad's choice): Retro changes playbooks, the listing skill's research steps and code checks live, at most 3 changes a week, each recorded in `agent/state/rule-ledger.json` with a metric and a review date 14 days later; changes that don't help are reverted. CLAUDE.md, the brief, the design spec, LOOP.md, Feels, the tree's structure, schema fields, curated lists and policy are proposals for Gad. Hard rules can't be weakened, and Retro can't widen its own permissions.
- The nightly audit gains a **critic** step: 8 random listings re-reviewed with fresh eyes, every error fixed and logged with the rule that should have caught it (`agent/state/critic.jsonl`).
- **Scorecard** (`npm run scorecard` → `reports/scorecard/`): coverage (empty, thin and crowded shelves), depth (images, demos, mentions, stores, used-by, € prices), trust (open questions, stale facts, critic error rate, broken links) and growth, one row a day.
- **Analytics: Plausible** (Gad asked for the best system for the agent to work with): cookieless, EU-hosted, a Stats API with custom event properties (Business plan, ~$19/month). Events: Search {q, results}, Outbound {slug, kind, host}, Demo {slug}. Off until `PUBLIC_PLAUSIBLE_SCRIPT` is set. `npm run usage` writes visitor data to `~/.fullspectra/usage/`, outside the public repo. Search misses feed the scout queue.

## 2026-12-08 — Analytics: PostHog instead of Plausible (Gad)
- Gad doesn't want to pay if possible. Plausible's API needs its ~$19/month Business plan; **PostHog's free tier** (1M events/month) includes SQL queries over the events, which suits the agent better anyway.
- Kept private the same way: EU cloud, `cookieless_mode: 'always'` plus memory persistence (nothing stored in the visitor's browser, so no consent banner), no autocapture, no session replay, surveys or feature flags. Only $pageview, Search, Outbound and Demo are sent, which stays far inside the free tier.
- PostHog is bundled from our own site and loads only once the page is idle, so it doesn't slow the first paint. Off until `PUBLIC_POSTHOG_KEY` is set. Set a $0 billing limit in PostHog so it can never charge.

## 2026-12-08 — New shelf: Utilities › Audio editors (Gad)
- The agent loop found no home for SpectraLayers-style editors; Gad approved a shelf for waveform and spectral editors (cutting, cleaning, restoring, mastering single recordings).
- Moved in: Audacity and WaveLab Pro (were in Full DAWs), SpectraLayers Pro (was in Stem separation). Differentiators rewritten against each other; the moved slugs dropped from their old peers' `vs` lists. Listing URLs don't change, so no redirects. iZotope RX and similar editors go here when listed.

## 9 Dec 2026: Privacy page, "Use with AI" page, Claude connector directory
- `/privacy/` written from what the site really does (PostHog cookieless, Web3Forms, flag relay, Kit if on, the MCP connector, GitHub Pages and Cloudflare hosting). Sections only show for services that are configured. Contact goes through `/report/`; no personal email on the site.
- `/ai/` explains the MCP connector (address, how to add it, example questions, the 7 tools). It is the connector's documentation link for directory submissions.
- Every MCP tool is marked read-only, non-destructive and idempotent (the Claude directory needs these hints).
- The MCP server is in the official MCP Registry as `org.fullspectra/fullspectra` (domain proof in `public/.well-known/mcp-registry-auth`).

## 9 Dec 2026: "+ Add a tool" (Gad)
- A **+** in the header opens one box: paste a link, done. It replaces nothing (/suggest/ stays for notes).
- Links go through the flag relay (`/add`) into the private flags repo as `add` issues; the scout task
  queues them (Gad's own adds score +10, visitors' +2). No email, no form fields beyond the link (and a
  name when the link is a social post, since the agent doesn't read social platforms).
- Gad asked for protection against bots and abuse: Turnstile, per-IP burst limit, daily caps per visitor
  and per site, link checks, honeypot, one issue per link (details in workers/flags/README.md).
- **`also_in`: a listing can show on more shelves than its home** (Gad, 9 Dec 2026). Optional list of category paths (validated against the taxonomy). The tool shows and counts on those shelves too; its home `category` still sets breadcrumbs, back link, alternatives and differentiator peers. The listing page shows an "Also in" fact with links. No schema version bump: optional field, nothing to backfill. First use: PatchWorld (home Modular patching) also on Toys › VR & XR worlds, first there by rank 1. Moving it into Toys was rejected because the brief's Toys test says a tool you can make tracks with isn't a toy.

## 10 Dec 2026: Leaner listing files, schema v14 (Gad)
- Goal: changes across all listings should cost far fewer tokens. Each listing file holds only what is specific to that product.
- Differentiator `vs` peer lists are replaced by one date, `peers_checked` (default `added`). The build warns when a shelf peer was added after it.
- `data/developers.yaml` holds per-developer defaults (`note`, `platforms_note`, `community` places and channels). Listings leave them out unless the product differs. Set up for 91 developers. 7 listings that had no developer note now show their developer's.
- Curator notes (Pending keywords, Missing / to check, History) moved to `data/notes/<slug>.md`.
- `npm run tidy` (`scripts/listings/tidy.ts`) keeps the layout. `publish.sh` runs it before every commit, so a session using an older skill still publishes the new layout. Listing files went from 10.2 MB to 5.5 MB (2.8 MB of notes moved out; the rest was repetition). About 51k lines were removed.

## 10 Dec 2026: Producer interviewer first (Gad)
- First feedback system from the business plan: `/interview/`, an opt-in chat with an AI interviewer
  (Claude) about how producers find and choose tools. Past behaviour, one question at a time, no pitching.
- Transcripts go to the private flags repo (contact details removed); the weekly insights run writes a
  digest to `~/.fullspectra/insights/` on Gad's Mac, never the public repo.
- Model: Claude Opus 5.5 at low effort, capped at 20 interviews a day. Haiku 5.5 would cost far less
  if volume grows; Gad's call.

## 2026-12-11 — Browser and Free pages (Gad)
- `/browser/` (everything that runs in a web browser) and `/free/` (free, or with a free version) are real pages at clean URLs, so Google can find them. Filter links on the home page all point search engines to `/`, so they were invisible.
- `/free/` leaves out subscriptions listed at $0, because most are only trials. Free tools come first in each group; the price label says which are completely free.
- The **Free** link in the category bar opens `/free/` and still turns the Free filter on while browsing. **Browser** is a new link next to it.

## 11 Dec 2026: "Find my next tool" + first A/B test (Gad's request)
- **What:** a popup on the home page (once per browser, after ~6 s, never blocking) invites visitors to a four-tap flow: what you make (up to 2), how long you've been at it, what you're after, budget + device (guessed). It ends on `/kit/?…`: a producer type ("Fresh lo-fi mix fixer") and a kit: 3 free tools to get today, 3 worth paying for within budget (or 3 more free), 1 wildcard. The link is shareable; `/kit/` without answers shows the questions. Also linked from the home intro and the footer.
- **How it picks:** plain matching on listing data (Feels, shelf, level, price, platforms) in `src/lib/kit-core.ts`, in the browser from `/kit/tools.json`. No AI, no cost. Never ranked by money (affiliate status or sponsorship play no part).
- **A/B test `kit-popup`** (`src/lib/experiments.ts`): the invitation's headline, A "Find your next tool" vs B "What kind of producer are you?". Variant picked at random when shown, nothing stored to remember it; events carry `exp`/`v` (Kit popup → open → step → finish → view → click / dismiss). Results per version: `npm run usage` → `kit_funnel` and `kit_answers`; the daily visits report shows each visitor's kit steps. End a test by setting `winner`.
- **Privacy:** answers and "seen the invitation" stay in the visitor's browser (localStorage `fs-kit`, `fs-kit-seen`); the privacy page says so.
- **11 Dec 2026, later (Gad):** the invitation is now a big centred window (bottom sheet on phones) with a mosaic of tool pictures, opening after ~4 s, instead of a small corner card. The A/B headline test continues unchanged.

## 11 Dec 2026: every tool says what it is in mixed views (Gad)
Pages that mix kinds of tools (lists, Feels, Free, In your browser, category pages, kits) now show a short coloured line above each tool's name, e.g. "Wavetable synth plugin", "Groovebox app", "Music game · browser" (`src/lib/kind.ts`: from the home shelf, plus plugin / app / browser for instruments and effects). Hidden only on the tool's own shelf, where every row is the same kind.

## 2026-12-13 — Two new Effects shelves: Amp & cab sims, Channel strips (by the agent loop, Sunday categorisation)
- Multi-FX had grown to 86 tools, a catch-all where two clear kinds of tool sat side by side with creative multi-effects: guitar/bass amp simulators (8, and 6 more filed under Saturation & distortion) and console channel strips (14, plus Trident A-Range in EQ & filter). Visitors look for both by name, and neither shelf compared like with like.
- New shelves `effects/amp-sims` ("Amp & cab sims", after Saturation & distortion) and `effects/channel-strips` ("Channel strips", after EQ & filter). 14 + 15 listings moved; differentiators re-checked against the new shelves (all still true), `peers_checked` set. Pedal-style distortions (Dirt, Fuzzboy, MDMX, Crushstation) stay in Saturation; console EQs and bus compressors stay in EQ / Dynamics.
- Listing URLs don't change and no shelf was renamed, so no redirects. Kind labels ("Amp sim", "Channel strip"), shelf icons and the "Better mixes" kit (adds Channel strips) updated. Multi-FX goes from 86 to 63.

## 13 Dec 2026: Learn pages, a beginner's guide for every shelf (Gad's idea)
- **What:** every shelf and sub-shelf has a guide at `/<category>/<shelf>[/<sub>]/learn/`: what it is, how it works, a short history, common mistakes, key words, why people use it, famous songs that use it (each with a source and a YouTube search link), genres, a first exercise, what to look for, links to go deeper, and related guides.
- **Placement:** the shelf page gets one wide, short banner under its intro ("…explained from zero · Open the guide"); Gad asked for it to be big and appealing, not hidden. The tools stay directly below it. On the guide, the main button goes back to the shelf.
- **Sound:** 1–2 interactive demos per guide, synthesised live in the browser with Web Audio (no audio files, no hosting cost): reverb, delay, EQ with its live curve, compressor with gain reduction, synths with a keyboard, granular, drum machine, tracker, looper, live-code box, and more (`src/scripts/sound/`). Audio starts only on Play; a master limiter keeps levels safe. The page also shows demo videos from the shelf's own tools and its beginner-level tools.
- **Content:** `data/guides/*.md`, format and rules in `docs/guide-format.md` (accuracy: every famous example needs a source that documents it; no product praise). Diagrams are inline SVG drawn with theme classes so they work in dark and light.

## 2026-12-13 — Subscription prices (Gad)
- Gad asked to fix subscriptions shown as "Free + subscription" when they only had a trial. The schema said "subscription = 0", so every subscription looked free.
- Now: $0 only with a free tier you can keep using; otherwise the cheapest plan's monthly price. Five listings fixed (Output Arcade, Co-Producer, Creator; Loopcloud; Radium). The three with a real free tier (Jambl, Rocksmith+, AudioMaster) stay at $0 and now show on /free/. Rule in `docs/listing-schema.md` (v14 addendum) and the listing skill.

## 2026-12-14 — Sale prices: Shopify, WooCommerce and Steam readers (by the agent loop)
- Three new generic readers in `npm run prices`, plain JSON, no browser: Shopify (`/products/<handle>.js`: price and compare-at price), WooCommerce Store API (price and regular price, simple products only) and Steam's store API (initial and final price, US and Italian storefronts; ids from listings' Steam links, like the App Store). Developers' own stores and official platform stores only; robots.txt checked; one request per product, spaced out.
- First stores: Plugin Alliance (36 listings), Valhalla DSP, Output, Scaler, Tensorpunk, GForce, plus every listing with a Steam link. A product is mapped only when the store's regular price matches our list price.

## 2026-12-14 — "Find my next tool" popup on any first page (Gad)
- The visits report showed almost nobody enters through the home page (ChatGPT and Google send people straight to listings, Feels pages and /free/), so the popup reached 1–2 people a day. Gad asked to try showing it on whatever page a visitor enters first.
- Now: `KitPopup` sits in `Base.astro`; same rules as before (4 s after arrival, once per browser, never over another open dialog, not with `?add`/`?curator`). Pages opt out with `kitPopup={false}`: /kit/, /suggest/, /report/, /privacy/, /subscribed/, /interview/ and 404.
- The "Kit popup" event now carries `page` (the path it opened on), so results can be split by entry page. The A/B test on the headline continues unchanged.

## 2026-12-14 — A makers task to find developers we don't list yet (Gad)
- Gad asked for a run that looks for more new makers. New nightly task **Makers** (01:30, `agent/tasks/makers.md`): rotates through discovery sources the news feeds miss (GitHub topics, Hugging Face, awesome lists, KVR, CLAP/LV2 directories, Show HN, JUCE showcase, itch.io, Apple's music charts, shelves with < 8 tools), checks each maker has an official home and is alive, and queues their 1–3 most distinct tools (`new_maker: true`). Memory in `agent/state/makers.json`.
- Queue scoring now favours new makers: +2 if the developer has no listing yet, replacing the +1 for an already-listed developer.

## 2026-12-15 — Landing and shelf cards redesigned for scanning (Gad)
- **Shelf drawings ("prints").** Gad: the shelf cards looked like pictures with some text and didn't say what they are. Each shelf and sub-shelf now has a wide drawing of what its tools do (`src/lib/prints.ts`, shown by `ShelfPrint.astro`): for effects the untouched signal is dim and the result is in the category colour; other shelves show what you work with (clips, tracker columns, patch cables, note lanes). Computed at build, no images to load. A new shelf without a print falls back to its icon; add a print when adding a shelf.
- **Shelf card order:** name (20px, medium) and count, drawing, one sentence, then the three best-known tools as small captioned pictures. Replaces the triptych with the hover swipe. Hover plays the drawing left to right. On phones each shelf is a compact row (about six per screen, was one and a half).
- **Landing:** the line figure is much smaller and the six categories sit in one row (three across on phones, where the figure is hidden). The headline is the tagline; the wordmark stays in the header only. Category cards became panels listing every shelf as a direct link; a shelf with no match for the current filters is dimmed.
- **"Best known" is now based on use on record:** `rank`, then industry staple, then notable use, then number of sourced users, then name. Only two listings had a rank, so it had been alphabetical in practice. Affects shelf order, card tools and guide picks.
- **Look:** cards are sheets divided by single hairlines (no shadows, gradients or gaps); headings and names are weight 500 and card text 400 instead of 200/300; tracked mono capitals are dropped on these pages' headings. `also_in` tools no longer count twice in the home total.

## 15 Dec 2026: rows and listing pages in the same style as the cards
- **Tool rows:** the summary's first sentence is shown whole instead of one or two cut-off lines; the points under it skip what the sentence already says. Every picture sits in the same 16:10 frame so names line up.
- **Listing page:** price, platforms, formats and Visit developer sit in one panel near the top (on phones straight under the name, before the description). Each feel is shown once, beside its reason, instead of as tags at the top and again as "why these keywords" further down. Alternatives moved out of the right column to full-width picture cards at the end.
- **Labels:** the tracked mono capitals are gone from the whole site (filters, paths, footer, lists, guides, Feels), replaced by sentence case.
- "Industry use: none found" is no longer shown as a detail; "Used by" already says it.

## 15 Dec 2026: drawings with their own motion, and the 503 images
- **Shelf drawings:** hovering no longer wipes the drawing and redraws it (Gad: it "just re-reveals the icons"). Each of the 60 drawings has its own short motion showing what the tools do (echoes step, EQ bands move, a playhead crosses the clips), with the logo's flash of light as the common accent. Every move starts and ends on the resting drawing, plays once to the end, and is off for people who ask for reduced motion. Code: `mv()` pieces in `src/lib/prints.ts`, moves in `src/styles/prints.css`.
- **503 on images:** GitHub Pages' origin fails about 1 in 1,000 requests for files its cache doesn't hold (measured: 1 in 900 and 0 in 400 uncached, 0 in 900 cached). Each deploy empties that cache and we deploy about 30 times a day. Fixes: a failed image is asked for again (twice at most, `Base.astro`), and pushes that only touch `reports/` or `agent/` no longer deploy. A CDN in front (Cloudflare proxy on the DNS) would be the fuller cure; not done, it changes the domain's setup.

## 16 Dec 2026: user agreement, and a privacy policy checked against the code (Gad's request)
- **New `/terms/` ("User agreement")**, linked from the footer, the forms, the sitemap and llms.txt. Guide not a store; AI-assisted listings can be wrong; anything paid is labelled and never changes ranking; quoting and AI answers are fine with a link, republishing the catalogue needs permission; Italian law, consumer rights kept.
- **Privacy policy corrected:** it claimed we see rough country (cookieless PostHog strips the IP first, no event has one), didn't say that search words are recorded, and said the A/B version isn't recorded (it is, with the event). Added: providers, transfers, how long data is kept, legal basis, full GDPR rights, what stays in the browser.
- **Room to earn from data:** personal data is never sold; anonymous totals may be published or used in paid developer services, and the policy says so.
- **Report page:** the optional email was dropped by the flag relay, so nobody could be answered. The page now puts it in the report's details. Privacy requests use `/report/?about=privacy`.
- Open: legal name and a contact email for both pages. Rule: update `/privacy/` before collecting anything new.

## 19 Dec 2026: €-only single prices (by Claude, social finds round)
- A listing with one price from a developer who sells only in euros may now give `price_eur` without `price_usd` (until now only `prices` rows could be €-only). The build estimates the dollar figure at the site rate and marks it `price_usd_est`, so the site shows "≈$". Never converted by hand. `src/content.config.ts`, `docs/listing-schema.md`. First used for First Circuit FX Rack and VolumeKeys.

## 24 Dec 2026: Instagram through Meta's official API (Gad's request)
- The scout reads new posts from maker accounts linked in our listings and a creator list (`agent/instagram.json`) with `npm run instagram`. It uses Business Discovery, which Meta documents as working without App Review for an app that serves only our own account; to be confirmed with the real token. Scraping, logging in and scrolling a feed stay banned (Instagram's terms).
- Not used: hashtag search (needs App Review and business verification, covers 24 hours, hides usernames, leaves out ads).
- Captions and state stay on the Mac in `~/.fullspectra/instagram/`; the token is in the keychain and lasts about 60 days.

## 28 Dec 2026: Less text, easier to scan (Gad: "too text heavy… more readable for ADHD")
- **Home:** the six categories showed three times, with about 50 shelf links. Now: one headline, one short line, one button (Find my next tool), six picture cards, then sounds and four lists. Each card's shelves open behind "13 kinds". "More lists" is gone; `/lists/` has them all.
- **Everywhere:** body text weight 300 → 400 and lighter greys in the dark theme. Shelf and category pages show one sentence of intro (the full one stays in the page description).
- **Tool rows:** the "+" points are gone and the sentence is held to 2–3 lines; the points are still on the listing. This replaces the 15 Dec "whole sentence" rule.
- **Listing page:** the short version shows first. The rest of the summary, the reasons behind each feel, and mentions past the first two open on a tap. Nothing was deleted, so search engines and AI assistants still read it all.
- **`/added/`:** Gad's daily check of what went live, by day, with pictures (last 14 days). Not linked and `noindex`, because the public feed was dropped on 7 Dec.
- **200 listings a day** (was 100): 12 per hourly run, in two batches. Actual output was about 50–90 a day; on 28 Dec 83 of the 104 queued items were held (blocked sites, no official page), so the scout now keeps ≥ 250 workable items and a listings run tops up from the discovery list when short.
- **Pictures on cards open the tool** (Gad, 28 Dec): on home lists, `/lists/`, `/feels/` and category pages, a tool's picture tilts on hover, names the tool and links to its listing; the rest of the card still opens the list or shelf (`Peek.astro`). On phones category cards show names only, so the whole row opens the shelf.
- **Free only** switch is bigger and in the Free colour, filled when on.

## 28 Dec 2026: A wish list without an account (Gad: a reason to come back)
- **Save** (heart) on listings, tool rows and kit results. The list is `fs-saved` in the visitor's browser: slug and day, nothing on a server. Logic in `src/lib/saved-core.ts`, buttons in `src/scripts/saved.ts`.
- **`/saved/`** (noindex, not in the sitemap): sales first, then newest. "On sale" comes from the same `saleFor()` rule as everywhere, built into `/saved/tools.json` and `/saved/sales.json`. Every paid tool says whether we check its store price, because most have none (about 280 paid tools do).
- **Header:** a heart with the count once something is saved. "1 on sale" appears only for tools saved on an earlier day, and goes quiet once the list has been opened, until the price changes.
- **Links** carry the slugs after a `#`, so the list never reaches our host, and it's cut from the statistics too. Opening one shows it apart from your own list; adding is a button.
- **Counted:** Save and Unsave (slug), Saved view, Saved share. Tools added from a link aren't counted as saves, so moving a list to a phone doesn't inflate the numbers.
- **"Save all" on Find my next tool results** (Gad, same day): one tap saves the whole kit, with Undo. Tools already saved keep their date. Counted as one event (`Save all`), so single-tool saves still show what people pick themselves.
- **"Get notified" (Gad, same day):** the email is asked for on `/saved/`, once a list exists, and nowhere earlier. Confirm by email, one email a day at most, only new sales, unsubscribe deletes everything. Built as its own worker (`workers/alerts/`: Cloudflare D1 + Resend), apart from the flag relay so nothing else can reach the addresses. Resend because the domain's DNS isn't on Cloudflare, its free plan covers 100 emails a day, and tracking is off by default; it stores account data in the US, which the privacy page says. Hidden until `PUBLIC_SALE_ALERTS_ENDPOINT` is set.

## 2026-12-28 — Visitor reports: bots counted apart, not dropped (Gad)
- Bots and AI agents are useful to know about, so `npm run visits` and `npm run usage` now label likely bots and report them in their own `bots` section; every other number is likely real people. Rules (screen size + behaviour, because cookieless PostHog gives no user agent): `scripts/agent/posthog.ts`. It's an estimate.
- Visits tagged `utm_source=chatgpt.com` count as from ChatGPT even when it hides the referrer.
- Not visible: AI assistants' page readers that don't run JavaScript. GitHub Pages gives no server logs; seeing them would need the site behind a proxy such as Cloudflare.

## 29 Dec 2026: Affiliate links ready, and shop links that find themselves (Gad: "start phase 1")
- **Affiliate links** (built 11 Dec, merged now) are still off: `data/affiliates.json` lists the programmes, and links change only once Gad's ID is in it. The label by the buttons, the footer line and the privacy section appear by themselves then. Never affects order or ranking; feeds, the AI connector and schema.org data keep plain links. How-to: `docs/affiliates.md`.
- **Plugin Boutique links:** `npm run stores` adds an "also sold at" button to paid tools it finds there, nightly, checking maker, name and that it's for sale. Kept in `data/stores/`, never in the listings. Useful to visitors whether or not the shop pays us.
- **Never a dearer shop:** the button hides when the shop asks clearly more than the best price we know. Waves is left out for that reason.
- **App Store dropped** from the affiliate plan: Apple's programme lists music, TV, books and podcasts, not apps.
- **Hosting has to move soon:** the site is 696 MB of GitHub Pages' 1 GB, and 16,942 files of the 20,000 on Cloudflare's free plan. Prepared for Cloudflare Workers Paid ($5 a month); the steps and the switch are in `workers/site/README.md`. Off until Gad does his part.

## 29 Dec 2026: Affiliate labels on the link itself (Gad)
- Plugin Boutique's terms want the label visible wherever the link is, naming them. Every paid link gets a "paid link" tag inside it, and the note by the buttons names the shop. Still hidden until a programme is on.
- Links in sale emails stay plain, never affiliate links, until Plugin Boutique allows them in email. Terms summary: `docs/affiliates.md`.

## 29 Dec 2026: the home page leads with a promise (Gad: "why should you care about this website?")
- **Headline:** "Your next favourite music tool is one you’ve never heard of." replaces the tagline, which said what the site is and not what a visitor gets. The tagline stays beside the logo, now on the home page too.
- **Tool roulette** in place of the line figure (Gad): a reel of 60 lesser-known tools spins fast, slows down and stops on one. It spins once on arrival, then on "Spin again". A new mix every day, picked by rule (`src/lib/roulette.ts`): one per shelf in turn, one per developer, no big makers (over 10 listings, or a household name), never tools with a rank, notable use or "used by" on record. Off for people who ask for reduced motion.
- **A/B test `home-promise`** (Gad): three openings: a) discovery, b) obsession and fit, c) the whole service (find, hear, compare, save). Results: `npm run usage` → `home_test`. About 15 people a week reach the home page, so read it in months, not days.
- **Four reasons to stay** under the opening: discover, hear, compare, keep a wish list. Only things the site does today; there is no side-by-side compare page yet, so the line speaks of facts and alternatives on one page.
- The privacy page says the home page headline is tested and that spins are counted.

## 29 Dec 2026: Free and Browser move from the top bar into Lists (Gad)
- They were filters sitting beside categories, and both already existed as a filter and a curated list. The bar is now the categories, then Feels and Lists.
- **Lists page** opens with "Everything that's…": **Free** and **Browser based** (Gad's name). They're whole-library lists, defined once in `src/lib/lists.ts` (`COLLECTIONS`); Lists is lit in the bar on both pages.
- "A complete studio for €0" and "Music in the browser" link to their full page. The Free tile on Feels opens `/free/` instead of a filtered home page.
- `/free/` and `/browser/` keep their addresses and search titles, because people arrive on them from Google and ChatGPT. The "Free only" switch on browse pages is unchanged.
- Supersedes the Free link of 8 Dec and the Browser link of 11 Dec.
