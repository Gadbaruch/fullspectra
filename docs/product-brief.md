# Fullspectra — Product Brief

_Last updated: 6 Dec 2026 (design approved for build). Project formerly called "Plugin Playground"._

## One-liner
A curated library of music software you browse by **what it is** and **what it sounds and feels like**, with demos, reviews, community links and press mentions on every entry, plus a running feed of the new and weird stuff.

## What it is
A **curated discovery guide**, not a store (yet). Closest analogy: **Discogs** (catalogue first, marketplace later) crossed with **Letterboxd** (taste, browsing) and **Product Hunt** (the new-things feed). Long term it could become an "Amazon for software".

Founder and lead curator: Gad (music producer and product builder, Milan).

## Why it's different
- **KVR** (~35.8k products) is the complete catalogue, but its tags describe what a product *is*, not how it *sounds*, and the interface is dated.
- **Stores** (Plugin Boutique, Plugin Alliance) curate by character, but only their own catalogue.
- **Magazines** write vibe-based lists, but each one is a single article you can't explore.
- **Equipboard** tracks which artists use which gear, but doesn't do character-based discovery or the new/indie scene.
- **"Vibe Market"-style marketplaces for vibe-coded apps** keep launching and stalling empty. Fullspectra curates existing tools from day one.

## Core pillars
1. **Navigation.** A layered category tree (up to 3 levels), search, general filters and Feels.
2. **Connectivity.** Every entry links demos, reviews, community links (Discord, forums), developer pages and sourced "used by" info. No switching tabs.
3. **New & weird feed.** Vibe-coded tools, free releases, browser tools, musical toys, new DAWs, code and AI tools, and the old classics. Also sent as the weekly newsletter.

## Name & identity
- **Name: Fullspectra.** Plural of spectrum: every tool has its own character, every category its own range.
- **Logo:** the wordmark FULLSPECTRA alone, thin and widely spaced, the letters running through the full spectrum (cyan → violet → pink → peach → yellow). No icon.
- **Tagline (beside the logo):** "All the music software, organised for humans."
- **Open:** domain availability (fullspectra.com / .io / .app / .fm) and trademark search (EUIPO + USPTO; classes 9, 35, 42). "FULL SPECTRUM" is registered in unrelated classes; spoken, "Fullspectra" can be misheard as "full spectrum".

## Design direction (approved)
See `docs/design-spec.md` for tokens and components. Summary:
- **A library, not a SaaS site.** The home page opens with one promise and a tool to meet; no hero search, no marketing sections.
- **Looks like an expensive synth plugin** (the feel of Serum-class interfaces, not a copy): dark slate panels, soft top highlights, hairline borders, smooth surfaces.
- **Thin type:** Manrope light; JetBrains Mono light for small-caps labels.
- **No graphics besides iconography.** One custom stroke icon per category, always small, like a mark. Cards use **product images** and text.
- **Colour:** each category has its own accent. Filter groups have colours (platform cyan, format violet; price slider teal → purple; level slider green → yellow → red; each feel keyword its own hue). **Primary buttons use the rainbow gradient**; secondary buttons are slate.

### Navigation layers (Thomann-style: each layer is its own grid; only the bottom is a list)
- **Library** (home): one promise, one button into "Find my next tool" and the tool roulette (lesser-known tools; with filters set, any tool that matches them), then straight to the grid of 6 category cards.
- **Category** (e.g. Instruments): grid of its shelves.
- **Shelf** (e.g. Synths): if it has sub-shelves, small text tiles for them, then the list of all tools on the shelf. Otherwise just the list.
- **Sub-shelf** (e.g. Wavetable): the list.
- **Listing page.**

### Page structure (top to bottom)
1. **Header:** gradient logo + tagline on the left; a **search icon** top right that opens a search field in place.
2. **Category bar:** 6 category icons + names. Current one coloured and underlined.
3. **Shelf row:** inside a category, a darker row with its shelves (current underlined in the category colour).
4. **Sub-shelf row:** on a shelf that has sub-shelves, a third, darker row: All + sub-shelves.
5. **Path** as a small mono line (LIBRARY / INSTRUMENTS / SYNTHS /), then the title with the category icon, and a **1–2 sentence intro** on every page.
6. Content of the layer.
7. **Footer:** newsletter signup ("New & weird, once a week") next to **Suggest new** ("Know a tool we're missing?"), then a thin line: tagline and "We never host downloads."

**Mobile:** rows 3–4 collapse into one control (a "Browse" button or the path itself, opening the tree); the shelf and sub-shelf cards on each page still give full navigation. The filter column becomes a "Filters" button that opens a full-height sheet.

### Cards
- **Category and shelf cards:** image area showing the most famous / best-scored products in that tree (auto-swipes between them on hover), then name, one-line description and product count ("388 products").
- **Sub-shelf tiles:** text only: name, one-line description, count.

### Shelf list (bottom layer)
- **Left column: filters**, fixed, Thomann-style, on shelf and sub-shelf pages; on the home and category grids the same filters, Feels included, fold away behind a Filters button:
  1. **Feels** (keyword chips: the Feels the tools on that page use, most used first)
  2. **Price** range slider (Free · $25 · $50 · $100 · $250 · $500+), teal → purple
  3. **Level** range slider (Beginner → Expert), green → yellow → red
  4. **Runs on** checkboxes (macOS, Windows, Linux, iOS, Android, Web browser, VR)
  5. **Format** checkboxes (VST3, AU, AAX, CLAP, AUv3, LV2, Standalone)
  6. Clear all filters
- **Active labels** above the list (subtle, tinted in their group colour; × on hover), tool count, sort ("most known" default).
- **Rows**, spacious, not inside a card, separated by hairlines: large product image · name, developer, 2-line summary, keyword tags, demo/mention counts · small table with price, runs on, format, level, age.

### Listing page
- Left: large product image + thumbnails. Right: name (large, thin), developer, summary, **What sets it apart** (2–4 differentiators vs the other tools on its shelf; schema v13), keyword tags, rainbow **Visit developer ↗** + store buttons, a note that we never host downloads, facts table (price + note, runs on, format, level + reason, around since / last update, industry use).
- Below, main column: **Why these keywords** · **Demos** (video slots) · **Mentions** (source, headline, our one-liner) · **Community** (tiles for Discord / forum / subreddit etc., official ones outlined in mint, "none found" greyed; official channels; Reddit sentiment) · **Used by** (sourced only).
- Side column: **Alternatives** (same shelf) · **Related** (other categories, shared keywords) · **Links** · **Curation** (curator badge, reality check, disclosure note).

## Taxonomy (v12, schema v12)
Full data with descriptions in `data/taxonomy.json`. **Rule: shelves answer "what is it"; feels answer "what is it like".** A third level is added only where a shelf would otherwise hold more than ~40 tools.

1. **Workstations:** Full DAWs · Notation · New & experimental · Browser DAWs · Plugin hosts · Grooveboxes · Live & looping · Modular & patching (visual patchers: Max, Pure Data, VCV Rack).
2. **Instruments:**
   - **Synths:** Wavetable · Analog-style · FM & additive · Physical modelling · Modular synths
   - **Real instruments:** Keys · Strings · Winds · Percussion · Voices. Tools that aim to reproduce an acoustic or electromechanical instrument realistically, sampled or modelled. Split by an Instrument filter (piano, organ, bowed strings, brass…); a 4th level only past ~40 tools per type.
   - **Sample-based:** Samplers · Granular
   - **Drums & percussion:** Drum kits · Drum samplers · Drum synths
   - **Hybrid** (samples + synthesis)
   - **Experimental:** sound generation outside conventional synthesis (neural/AI instruments, stranger methods). Defined by method, not mood.
3. **Effects:** Reverb · Delay · Saturation & distortion · Dynamics (Compressors · Limiters & clippers · Multiband dynamics · Gates, de-essers & shapers) · EQ & filter · Modulation · Stereo & imaging · Pitch & vocal · Spectral & granular · Multi-FX · Lo-fi & degrade. (Third level likely later for Saturation and Reverb.)
4. **Utilities:** Metering & analysis · Routing · Sample management · Plugin managers · Stem separation · Audio editors · Mastering assistants · MIDI tools · Practice & learning.
5. **Toys:** Musical toys · Music games · VR & XR worlds · Generative pieces. Test: if you could realistically make a track with it, it's a tool instead.
6. **Code:** Live coding · Audio languages · Plugin & app frameworks · Web audio libraries · Audio & analysis libraries · AI music models.

Placement rules:
- **Web is a platform, not a category** ("Web browser" in Runs on).
- **Real instruments** is by goal, not technique: realism as the developer describes it. Synth emulations stay in Synths, blends of recorded instruments and synthesis in Hybrid, drum kits in Drums & percussion.
- **Code** holds things you write, run or build on. A finished app goes in its functional category even if AI-powered. A **playable AI instrument** goes in Instruments › Experimental; a **raw model** goes in Code › AI music models.
- **Out of scope: single-host add-ons.** We never list anything that only works inside one specific product: its factory instruments and effects (e.g. Live's Operator or Roar, Logic's Alchemy), packs and expansions, patches and devices for Max, Max for Live, Pure Data, Reaktor or VCV Rack, Kontakt-only libraries and other content that needs one specific player, presets and sample packs. The host itself is listed (Live, Max, Reaktor, Kontakt, VCV Rack), and its listing links to these add-on platforms and stores (e.g. Ableton Live → Max for Live, Packs). Hardware firmware is also out of scope.
- **Test:** could someone use it without one particular product (a standalone app, a web tool, or a plug-in in any standard host)? If not, it's an add-on: add a link on the host's listing, not a listing.
- **Out of scope: generic single-job utilities and SEO tool sites** (Gad, 26 Dec 2026). We don't list tools that do one stock job many free sites already do (format converters, cutters and trimmers, pitch, tempo or BPM changers, loudness normalizers, left/right and speaker tests, tuners, metronomes, BPM and key finders, vocal-remover and stem-splitter front ends with an unnamed model, text-to-song wrappers), unless it does something genuinely new (a new way to play, write, shape or hear sound) or comes from a maker with a track record (a named person or company with a history or other products). Built with AI is not by itself a reason to skip: judge the thing.
- **SEO tool site signals:** no named person or company (no about page or imprint); the domain is the search phrase; one of a network of same-template sites or a "more tools" link farm; engine or model unnamed; no changelog, repo, community or updates; new site with more SEO text and FAQ than tool; pitched with directory-launch traces (tracking tags such as `utm_campaign=…launch`, "submitted on behalf of", the same wording across sites). Three or more signals and nothing distinctive → skip.

### Filters ("Will it work for me?")
Runs on, Format, Price (slider over actual price; price model stays in data, maybe a filter later), Level (slider). DAW / "my setup" filter deferred.

### Feels ("Is it my kind of thing?")
- 3–6 keywords per product, chosen from **one shared Feels list** (`feels` in `data/taxonomy.json`). Any feel can fit any category: playful can describe a synth, an effect, a DAW or a toy. A shelf's filter column shows only the Feels its tools use.
- **No quality words** (pro, pristine, premium, best…): every keyword must be something a user could legitimately not want.
- Keyword results stay **grouped by category**, never one mixed list.
- Master keyword list with synonyms, definitions and the categories each keyword is valid in; drop keywords that cover more than ~30% of a category.

## Curation model
Curated, not open. Curators send links; the `music-tool-listing` skill researches the listing (developer page, dates, publication search, social sweep, community links, Equipboard, sourced famous use, category, difficulty, keywords) and Claude publishes it directly, with no approval step (Gad, 7 Dec 2026). Problems are fixed after the fact: anyone can send a **Report a problem** form from any listing or the footer, and removal requests are acted on first. Listings carry `schema_version`; rule changes are logged in `docs/listing-schema.md` with backfill steps. The public can suggest links (footer) into the same queue.

"Most famous / best scored" (card images, default sort) needs a defined score; until then curators pick the top 3 per category, shelf and sub-shelf.

## Hard rules
- Never host downloads; link straight to developers and official stores. (Click counting via `/go/<slug>` was dropped on 6 Dec 2026; see DECISIONS.md.)
- No cracked software.
- No single-host add-ons (factory devices, packs, Max/Reaktor/VCV patches, Kontakt-only libraries): link them from the host's listing instead.
- No generic single-job utilities or SEO tool sites (see Placement rules).
- "Used by" only with a cited source.
- Keywords never describe quality.
- No conflict-of-interest check (Gad, 7 Dec 2026): it's Gad's site, and his own or friends' products are listed like any other. A `disclosure` line is optional and shown when a listing has one.
- Third-party content: headline, link, a very short excerpt and our own summary only.
- Product images: check official origins first (press kit or explicit permission, then the developer's own site, docs, GitHub, videos or socials, then official store pages). Only if none shows the current product, take one from anywhere public (retailers, KVR, reviews, articles, video frames, image search), credited to whoever published it. Always stored on our site, credited, with the source recorded, and removed on request. Images always show the product itself (its interface, or the hardware), never artwork, logos, studio photos or portraits. AI models show their licence.

## Listings so far
- `data/listings/patchworld.md` — approved.
- `data/listings/jambl.md` — approved.
Both still need the v2 research steps (publication search, social sweep).

## Business model
Curated site + weekly "new & weird" newsletter. Revenue later: paid featured slots for indie developers, affiliate links. Decide what to sell from click data.

## Costs
Infrastructure ~€0–50/month at the start; agent enrichment ~€10–50/month; main cost is review time.

## Risks
Approval bottleneck; keyword quality; sourced-only "used by"; uneven social coverage; AI search eating directory traffic (build brand + newsletter); name confusion; product-image rights; AI model licences.

## Next steps
1. **Build the MVP with Claude Code** (handover package: `CLAUDE.md`).
2. Domains and trademark check.
3. Master keyword list (~100–150) per category, plus banned words.
4. 20–50 seed listings through the skill (cover every category, including Code and Toys); run the v2 backfill on PatchWorld and Jambl.
5. Restyle the keyword-results and curator-review screens (still old style in the mockups) during the build.
