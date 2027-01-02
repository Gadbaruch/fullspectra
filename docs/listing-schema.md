# Listing schema & backfill log

This doc is how listings stay consistent when the rules change. **Every time we add or change something about listings** (a new field, a new research step, a new rule, a category change, a keyword merge), it gets a new version here, with instructions for updating old listings. The `music-tool-listing` skill reads this doc on every run.

**Current schema version: 14**

## How it works
1. **Every listing carries `schema_version`** in its frontmatter. A listing with no `schema_version` counts as version 1.
2. **When a rule changes:**
   1. Update the brief (`claude/product-brief.md`) and, if needed, the skill.
   2. Add a new version entry below. It says what changed and exactly how to backfill: which steps to re-run and which fields to add or change.
   3. Bump **Current schema version**.
   4. Run a backfill.
3. **Backfill run** (triggered by "backfill", or offered automatically when the skill notices outdated listings):
   1. List every listing in `listings/` whose `schema_version` is lower than current.
   2. For each, apply **only** the backfill steps for the versions it's missing. Don't redo work that isn't affected, and don't change approved content that the new version doesn't touch.
   3. Save the changes with `schema_version` bumped, and add a History line ("backfilled to vN: …").
   4. **Approval status** (since 7 Dec 2026 there is no review step: Claude applies judgement changes directly and notes them in History; `backfill_review` stays `none`. The text below is kept for history):
      - Purely mechanical changes (renamed field, category renamed, keyword merged into its canonical form, new factual links) keep `status: approved`.
      - New judgement calls (new keywords, difficulty level, a category move, new "used by" claims) go into a `## Backfill to review` section on the listing, and the listing gets `backfill_review: pending`. Status stays approved, so the live listing isn't pulled.
   5. Show the reviewer one compact batch summary: per listing, what changed and what needs a decision. Accept replies like "approve all backfill", "approve jambl, patchworld: difficulty should be advanced".
4. **Rejected listings** are skipped unless the change could reverse the rejection (for example, a category becoming in scope). Mention those separately.
5. **Keyword master list changes** (merging synonyms, renaming, removing a keyword) are a schema change too: log them here, so every listing using the old term gets updated.
6. **Mechanical steps from a later version may be applied early** (for example, a category rename), even while judgement or research steps from an earlier version are still pending. Note it in History. `schema_version` only moves up when every step for that version is done.

## Version history

### v1 — 2026-12-06 — initial listing format
Fields: name, developer, slug, category, platforms, formats, price, first_release, last_update, keywords, industry_use, risk_label, reality_confidence, status, curator, approved_by, url. Sections: Summary, Keywords, Demos, Mentions, Used by, Links, Pending keywords, Missing / to check, History.

### v2 — 2026-12-06 — difficulty, conflict check, deeper research
What changed:
- **`difficulty`** field: beginner / intermediate / advanced / expert, with a one-line reason.
- **Conflict-of-interest check:** flag if the curator or reviewer is connected to the product, and suggest a disclosure line.
- **Targeted publication search:** search each outlet group directly (see the skill for the list).
- **Social and community sweep:** YouTube (demos/tutorials), Reddit (sentiment), Instagram/TikTok (official accounts and notable posts, from search results and curator links only).
- New **`## Community`** section.

Backfill steps for v1 → v2:
1. If `difficulty` is missing: decide it (judgement → Backfill to review).
2. Run the conflict-of-interest check if it hasn't been run; add the flag to Missing if relevant.
3. Run the targeted publication search; add new mentions (up to 5 total, keep the best). New mentions are factual and don't need review, but list them in the batch summary.
4. Run the social and community sweep; add the `## Community` section and any newly found demo videos.
5. Re-check keywords against anything new from Reddit/reviews; proposed keyword changes → Backfill to review.

### v3 — 2026-12-06 — category renames
What changed:
- "DAWs & Environments" → **Workstations** (subcategories unchanged; "Live/looping hosts" is now written "Live & looping").
- "Toys & Experiences" → **Toys**.
- "Hardware Firmware & Alt OS" → **Firmware** (later dropped in v4).
- "MIDI & Composition" → merged into **Effects › MIDI tools**.

Backfill steps for v2 → v3:
1. Rewrite each `category` path with the new names (mechanical).
2. A listing under "MIDI & Composition › X" becomes "Effects › MIDI tools" with X kept in the summary (mechanical).

### v4 — 2026-12-06 — Firmware dropped; web is a platform filter only
What changed:
- **Firmware category removed** (too device-specific). Hardware firmware is now out of scope.
- Web tools are found only through the **Web browser** platform filter (platform `Web` already exists in the data).

Backfill steps for v3 → v4:
1. Any listing in Firmware: flag it in Missing as out of scope and ask the reviewer whether to reject or re-file it (judgement → Backfill to review). Currently none exist.

### v5 — 2026-12-06 — new top category: Code
What changed:
- New sixth top category **Code**: Live coding · Audio languages · Plugin & app frameworks · Web audio libraries · AI music models.
- **Rule:** Code holds things you write, run or build on. A finished app goes in its functional category even if it's AI-powered. Visual patchers (Max, Pure Data, VCV Rack) stay in Workstations › Modular & patching.
- Code has its own Feels set.

Backfill steps for v4 → v5:
1. Check whether any listing is a language, library, framework or model; if so, propose moving it to Code (judgement → Backfill to review). Currently none.

### v6 — 2026-12-06 — community links
What changed:
- New **`## Community links`** section: places to talk (Discord, official forum, dedicated subreddit, Facebook group, GitHub Discussions, Slack/Matrix/Telegram), each marked official or unofficial, plus official channels (YouTube, Instagram, TikTok, X, Facebook page, Twitch, SoundCloud…).
- Sources in order: developer site → store pages → web search. Discord invites only from the developer's current site (old invites expire). "none found" per type. No joining, logging in or scraping.

Backfill steps for v5 → v6:
1. Find community links and add the `## Community links` section (mechanical: factual links).

### v7 — 2026-12-06 — third tree level; Instruments restructured; Grooveboxes
What changed:
- **Category paths can have 3 levels** (Category › Shelf › Sub-shelf). A third level exists only where a shelf would otherwise hold more than ~40 tools. A listing is filed at the deepest level that exists.
- **Instruments** restructured:
  - Synths › Wavetable · Analog-style · FM & additive · Granular · Physical modelling · Modular synths
  - Sample-based › Samplers · Pianos & keys · Orchestral · Guitars & bass · Vocals & choirs
  - Drums & percussion › Drum kits · Drum samplers · Drum synths
  - Hybrid (no sub-shelves)
  - Experimental (no sub-shelves): sound generation outside conventional synthesis, e.g. neural/AI instruments. Defined by method, not mood.
- **Workstations** gains **Grooveboxes** (all-in-one beat machines with sequencers).
- **Rule:** a playable AI instrument → Instruments › Experimental; a raw model → Code › AI music models. Shelves answer "what is it"; feels answer "what is it like".
- Optional frontmatter for the site build (fill when known): `images` (list of URLs with source/permission note), `licence` (for code and AI models), `price_usd` (number, for the price slider).

Backfill steps for v6 → v7:
1. Map old Instruments paths: Wavetable synths → Synths › Wavetable; Analog-style synths → Synths › Analog-style; FM & additive → Synths › FM & additive; Physical modelling → Synths › Physical modelling; Samplers → Sample-based › Samplers; Orchestral & acoustic → Sample-based › Orchestral (or Pianos & keys / Guitars & bass if more specific); Drum machines → Drums & percussion › Drum samplers / Drum synths / Drum kits, or Workstations › Grooveboxes. Exact one-to-one renames are mechanical; anything needing a choice → Backfill to review.
2. Add `price_usd` where the price is a single known amount (mechanical).
Currently no listings are in Instruments; PatchWorld and Jambl are unaffected.

Listing status:
- `patchworld` — v1. v3 rename and v6 community links applied early; v4, v5, v7 don't affect it. Still needs v2 steps 3–5.
- `jambl` — v1. v3 rename and v6 community links applied early (no Discord or forum found); v4, v5, v7 don't affect it. Still needs v2 steps 3–5.

### v8 — 2026-12-06 — structured frontmatter for the site
What changed:
- Everything the website shows is now **typed frontmatter**, validated at build time (`src/content.config.ts`). The body keeps `## Summary` (rendered on the site); everything after the `<!-- Everything below is for curators -->` marker (Pending keywords, Missing / to check, History, Backfill to review) is never rendered.
- Field changes:
  - `category` → taxonomy slug path, e.g. `workstations/live-looping`, `instruments/synths/wavetable` (slugs in `data/taxonomy.json`). Must be filed at the deepest level that exists.
  - `platforms` → only `macOS, Windows, Linux, iOS, Android, Web, VR` (iPadOS counts as iOS). Details go in `platforms_note`.
  - `formats` → only `VST3, AU, AAX, CLAP, AUv3, LV2, Standalone, Library` (`Library` for Code items).
  - `price` → `price_usd` (number: what it costs to start using it; freemium = 0; subscription = 0 only with a free tier you can keep using, otherwise the cheapest plan's monthly list price — see the v14 addendum of 13 Dec 2026), `price_model` (free · paid · freemium · subscription · donation · open-source), `price_note` (shown text). Optional `price_eur`: the developer's official euro list price (added 2026-12-07; no backfill needed, the site estimates euros as "≈€" when it's missing). Both are list prices, never sale prices.
  - `difficulty` → `difficulty` (enum) + `difficulty_reason`.
  - `first_release` / `last_update` → `"YYYY"` or `"YYYY-MM"` strings, with optional `first_release_confidence` / `last_update_note`.
  - `keywords` → list of `{k, why}` (the "Why these keywords" text moves here).
  - New: `developer_note`, `added` (date it went live; drives the New & weird feed), `approved_on`, `stores`, `links`, `images` (`{src, alt, source, permission}`), `demos` (`{title, youtube_id, source, official}`), `mentions` (`{outlet, title, url, date?, lang?, note}`, max 5), `community` (`places: {type, status: official|unofficial|none-found, url?, note?}`, `channels`, `sentiment?`), `used_by` (`{who, what, source_url}`; empty = none found), `used_by_note`, `disclosure` (public line), `rank` (lower = more known), `featured` (card image pick), `fixture` (dev-only).
- `licence` is required for listings in `code/ai-music-models`.

Backfill steps for v7 → v8:
1. Convert frontmatter and the Keywords, Demos, Mentions, Community links, Used by and Links sections into the fields above (mechanical).
2. Map `category` to the slug path (mechanical when the name matches; otherwise judgement → Backfill to review).
3. Write a public `disclosure` line where the conflict check flagged one (judgement → Backfill to review, unless already approved).
4. Set `added` to the approval date (mechanical). `rank` / `featured` are curator calls (judgement).

Listing status (v8):
- `patchworld`, `jambl` — v8 steps applied early (mechanical; disclosure wording from the approved mockup). Still need v2 steps 3–5, so `schema_version` stays 1.

### v9 — 2026-12-06 — product images from official pages
What changed:
- **Image rule relaxed** (decided by Gad): images may come from the developer's own site or official store pages, not only press kits or written permission. Never from image search results, resellers or fan sites. Prefer press kits / permission when they exist.
- Images are downloaded into `public/images/tools/<slug>/` (no hotlinking). Each `images` entry records `src` (our path), `alt`, `source` (the public credit shown under the image, e.g. "Image: Valhalla DSP") and `permission` (where it came from: page URL + date, and `official site` / `press kit` / `written permission`).
- Prefer the current version's UI (check the version shown in the screenshot against the latest release). 1–4 images per listing; the first is the card/OG image.
- Removal on request: delete the files and the `images` entries, note it in History.

Backfill steps for v8 → v9:
1. Find official images and add them (mechanical: factual).

Listing status (v9):
- Valhalla DSP drafts (10): images added at creation.
- `patchworld`, `jambl`: still on v1; add images when their v2 steps are run.

### v10 — 2026-12-06 — dedicated industry-use search; more demos incl. shorts
What changed:
- **Famous use** is now a dedicated multi-outlet search (see the skill, step 8), with every candidate read at the source. One general query is no longer enough to write "none found".
- **Demos:** aim for 4–10 per listing: the developer's own videos first, then independent demos, reviews and tutorials, plus YouTube Shorts (`kind: short`, shown vertical in the demo feed). Check each video exists and who posted it (YouTube oEmbed). No TikTok/Instagram embeds (they set cookies and load tracking scripts); link official accounts under community channels instead.
- **Community places** with status `none-found` are no longer shown on the site (kept in the file for curators).

Backfill steps for v9 → v10:
1. Run the dedicated famous-use search; new sourced claims → Backfill to review (judgement).
2. Add demos and shorts up to the target (mechanical: factual).

Listing status (v10):
- Valhalla DSP drafts (10): done at creation.

### v11 — 2026-12-06 — file by the official description
What changed:
- **Category comes from the developer's own description and categorisation** (product page copy, shop/menu section, manual), never from the product name. Decided by Gad after Valhalla UberMod was filed under Modulation because of its name; Valhalla files it under Delay.
- History records the evidence for the shelf.

Backfill steps for v10 → v11:
1. Re-check each listing's category against the developer's description; any move → Backfill to review (judgement).

Listing status (v11):
- Valhalla DSP (10): checked against valhalladsp.com shop sections; UberMod moved to Delay, the other nine already match.

### v11 addendum — 2026-12-07 — optional `tags` (no version bump)
- New optional field `tags`: any of `ai`, `emulation`, `experimental`, `open-source`. Cross-category filter values, shown on every level of the library.
- Set `emulation` when the product models specific hardware or a hardware type (a named synth, tape machine, plate, BBD delay…), and `ai` when it uses machine learning in how it makes or shapes sound.
- `experimental` (from the keyword), `open-source` (from `price_model`) and `ai` (for Code › AI music models) are derived automatically; no need to repeat them.
- Optional, so older listings stay valid; add tags when a listing is next touched.

### v12 — 2026-12-07 — Real instruments shelf + `instrument` field
What changed (decided by Gad):
- **New shelf Instruments › Real instruments**, with sub-shelves by type: Keys · Strings · Winds · Percussion · Voices.
- **Rule:** a tool goes in Real instruments when the developer's own description says it aims to reproduce an acoustic or electromechanical instrument realistically. Sampled, modelled or both all qualify. Technique doesn't decide the shelf for these tools.
  - Emulations of synthesizers stay in Synths (Solina V → Analog-style).
  - Tools that blend recorded instruments with synthesis into new sounds stay in Hybrid (Arturia's Augmented series).
  - Drum kits, acoustic included, stay in Drums & percussion. Percussion holds mallets, timpani, orchestral and hand percussion.
  - Full-orchestra and ensemble libraries: file by their main section (usually Strings). `ensemble` is a new Instruments Feel for the sound of a section rather than a solo player.
  - Vocal phrase and chop tools aren't Voices: they go to Sample-based › Samplers (or Hybrid).
  - The v11 rule still applies: the evidence is the developer's wording, recorded in History.
- **Sample-based** now holds only Samplers and Granular. Its instrument sub-shelves are gone: `pianos-keys` → `real-instruments/keys`, `orchestral` → strings / winds / percussion, `guitars-bass` → `strings`, `vocals-choirs` → `voices`.
- **Physical modelling** keeps models that don't reproduce a specific real instrument (resonators, abstract strings and membranes). A modelled piano goes to Keys.
- **New optional field `instrument`** (closed list): `piano`, `electric-piano`, `organ`, `other-keys`, `bowed-strings`, `plucked-strings`, `guitar`, `bass`, `woodwind`, `brass`, `mallets`, `percussion`, `voice`, `choir`.
  - The real instrument a tool *is* or reproduces, never the sounds in its presets (Mellotron V is `other-keys`, not strings or choir).
  - Full-orchestra and multi-section libraries list every section they include (e.g. `bowed-strings, brass, woodwind, percussion`), so the Instrument filter finds them under each section.
  - `bass` is bass guitar and double bass, never synth bass.
  - Only for Instruments listings. Required (at least one) in Real instruments; optional elsewhere in Instruments, e.g. Hybrid tools built around a real instrument.
  - Shown as an "Instrument" filter (any of the ticked values) on shelf pages where the tools are more than one instrument. Alternatives rank tools with the same instrument first.
  - A 4th tree level (e.g. Keys › Pianos / Organs) comes only when a type passes ~40 tools, and will be cut along these values.

Backfill steps for v11 → v12:
1. Listings outside Instruments, and Instruments listings not on the old Sample-based instrument sub-shelves or in Hybrid / Physical modelling: nothing to change; bump `schema_version` (mechanical).
2. Listings on `sample-based/pianos-keys`, `orchestral`, `guitars-bass`, `vocals-choirs`: re-file by the rule above against the developer's wording (judgement → Backfill to review).
3. Listings in Hybrid and Physical modelling that reproduce a real instrument: check the developer's wording for a realism goal; move to Real instruments if it's there (judgement → Backfill to review).
4. Set `instrument` on every Real instruments listing, and on other Instruments listings built around a real instrument (judgement → Backfill to review).

Listing status (v12):
- All listings at v11 on main (187) bumped; nothing else changed for those outside the steps below.
- Arturia (judgement, `backfill_review: pending`):
  - Piano V, Stage-73 V, Wurli V, CP-70 V, Clavinet V, B-3 V, Farfisa V, Vox Continental V, Mellotron V → Real instruments › Keys, each with its product page's realism wording.
  - Solina V → Synths › Analog-style.
  - Augmented GRAND PIANO, STRINGS, BRASS, WOODWINDS, VOICES, MALLETS, YANGTZE, PERSIA: stay in Hybrid ("blend" wording) and get `instrument` values.
- Merged before v12 landed (Native Instruments, Plugin Alliance, Ableton and others): bumped. Output Exhale, Analog Strings and Analog Brass & Winds were rejected the same day as Kontakt-only add-ons (scope addendum); Exhale's path moved mechanically from the removed `vocals-choirs` to `sample-based/samplers` so it still validates.
- Branches still open at v11 (e.g. Spitfire): run the steps above when they merge.
- Waves (234, merged after v12): bumped. Bass Fingers and Bass Slapper → Real instruments › Strings (`bass`); Clavinet, Electric 88, Electric 200, Electric Grand 80 and Grand Rhapsody → Real instruments › Keys, each with Waves' realism wording (judgement, `backfill_review: pending`).

### Scope addendum — 2026-12-07 — single-host add-ons (no version bump)
- Decided by Gad: **never list anything that only works inside one specific product**: factory instruments and effects of a DAW or app (e.g. Live's Operator, Roar), packs and expansions, patches and devices for Max, Max for Live, Pure Data, Reaktor or VCV Rack, Kontakt-only libraries, presets and sample packs. This tightens the old "patches/devices … out of scope" line, which drafts had read as allowing exceptions.
- The host is listed; its listing links to the add-on platforms and stores (`links`), e.g. Ableton Live → Max for Live, Packs, Extensions SDK.
- Test: can someone use it without one particular product (standalone app, web tool, or plug-in in any standard host)? If not, it's an add-on.
- Check existing listings (judgement): any listing that only runs inside one product (e.g. Reaktor ensembles such as Reaktor Spark / Prism, Kontakt-only libraries) → flag in Missing as out of scope and ask the reviewer whether to reject it and add a link on the host's listing instead.
- First application: the Ableton batch dropped 12 drafts (Live's built-in devices, Granulator III, Inspired by Nature, Max for Live, Extensions SDK) and added links on `ableton-live`.

### Scope addendum — 2026-12-26 — generic utilities and SEO tool sites (no version bump)
- Decided by Gad after a wave of agent-made submissions (13–16 Dec 2026: search-phrase domains, same-template networks, directory-launch tracking tags): **don't list generic single-job utilities or SEO tool sites** unless the tool does something genuinely new or the maker has a track record. Full rule, the seven signals and the test: brief (Placement rules) and skill Step 4.
- Scout step 0 (the + box) applies it before queueing; the listings task applies it at Step 4.
- Check existing listings (judgement): web listings published from visitor adds before the rule are put to Gad (26 Dec 2026): `audio-bpm-calculator` (BPM finder, search-phrase domain, tool-farm site), `youyu-wav-compare` and `night-bell-waltz-loom` (anonymous `*.chatgpt.site` apps), `online-vocoder` (search-phrase domain, anonymous operator). The older web Utilities listings are from named makers (Waves, BandLab, Moises, LALAL.AI, AudioShake, Gaudio Lab, Fadr, eMastered, Masterchannel, GoldWave, Tim Exile and others) and are not affected.

### Image addendum — 2026-12-07 — show the product itself (no version bump)
- Decided by Gad: **product images always show the product itself**: the plugin or app interface (or the hardware for a hardware product). Never cover or box artwork, logos, studio or room photos, artist portraits, lifestyle shots or banners.
- Take the interface screenshot from the official product page (Spitfire pages name them `GUI`, `UI` or `interface`). If the only interface view sits inside a composite with other photos, crop to the interface and say so in `permission`. A suite or collection shows one of its instruments' interfaces and the `alt` says which one.
- No interface image on the developer's own or official store pages → keep the current image, add "no official interface image found" to Missing, and recheck at the next refresh. Code tools with no interface (languages, libraries) may show the official editor/playground screenshot, else the logo until one exists.
- Check existing listings (judgement): any image whose `alt` says artwork, logo, photo or portrait.
- First application: 34 Spitfire listings moved from cover artwork to interface screenshots. Then Learning Synths (Ableton blog photo cropped to the app on a phone) and ChucK (miniAudicle editor screenshot). Left: Heirloom (no interface image on Spitfire's page), Labs (no image), Cmajor and Glicol (no official screenshot anywhere: site, docs or repos; logos stay under the code-tool exception).

### Shelf addendum — 2026-12-07 — Code › Audio & analysis libraries (no version bump)
- Decided by Gad: new Code shelf **Audio & analysis libraries** (`code/audio-analysis-libraries`) for libraries you call from code to process or analyse audio outside the browser (Python, C++…), e.g. librosa, Essentia, Pedalboard.
- Browser-first libraries stay in Web audio libraries; toolkits for building plugins or apps stay in Plugin & app frameworks; models stay in AI music models.
- Check existing listings (judgement): any Code listing that is mainly an audio-processing or analysis library → move here (Backfill to review if approved).
- First application: Pedalboard, librosa and Essentia (drafts) moved from Plugin & app frameworks.
- Music-theory libraries (notes, chords, scales; no sound of their own) also go here, in any language, including browser ones: Tonal (draft) moved from Web audio libraries, decided by Gad.

### Trackers addendum — 2026-12-07 — Workstations › Trackers shelf (no version bump)
- Decided by Gad: **trackers get their own shelf**, `workstations/trackers`: pattern editors where notes and effects are typed in vertical columns (ProTracker, FastTracker and Impulse Tracker style, chip trackers, modern tracker DAWs). They no longer go to New & experimental. A tracker that runs in the browser is filed here too; the Web platform filter covers it.
- `tracker` is **not a keyword**: the shelf says it. `chiptune` is on the shared Feels list for the retro chip sound, on or off this shelf.
- Hybrids (a tracker joined to a modular synth, like SunVox) go by what the developer leads with; note the alternative in Missing.
- Check existing listings: any Workstations listing whose developer calls it a tracker → move here and note it in History.
- First application: Renoise, OpenMPT, MilkyTracker, Furnace, Radium, SunVox and BassoonTracker.

### Shelf addendum — 2026-12-26 — Utilities › Practice & learning (no version bump)
- Decided by Gad: a shelf for tools made to help someone practise or learn music: ear training, scale and chord trainers, practice players, sheet-music readers and page turners. `utilities/practice-learning`.
- Not here: games built for play (Toys › Music games), VR lessons (Toys › VR & XR worlds), generators that export MIDI for production (MIDI tools), courses and video lessons (out of scope).
- Check existing listings (judgement): Zaneh Piano Trainer moved from MIDI tools (26 Dec 2026). Polyrhythm 3 stays in MIDI tools (a generator with MIDI export).
- First application: StageMate and Relative Train, queued 26 Dec 2026.

### Conflict-check addendum — 2026-12-07 — no conflict-of-interest check (no version bump)
- Decided by Gad: **drop the conflict-of-interest check** (from v2). Don't research or flag whether the curator or anyone else is connected to a product, and don't add "Conflict of interest: …" notes. It's Gad's site; his own or friends' products are listed like any other.
- `disclosure` stays an optional field and is shown when a listing has one. No listing has one now: Jambl's and PatchWorld's were removed (Gad, 7 Dec 2026). Add one only when Gad asks.
- Existing listings: the "Conflict of interest: none found" notes were removed from Missing (mechanical).

### v13 — 2026-12-07 — differentiators
What changed (decided by Gad):
- **New field `differentiators`**: 2–4 one-sentence items saying what sets the tool apart from the **other tools on its shelf**. It's a core part of every listing and is shown right under the summary ("What sets it apart").
  ```yaml
  differentiators:
    - text: Turns each session into a music video, auto-edited to your beat.
      vs: [dublive, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro]
  ```
- **Rules:**
  1. One sentence each (max 200 characters), naming something concrete: a feature, a workflow, a platform, a price model, a sound. A trait every tool on the shelf shares isn't a differentiator.
  2. Compared with the listing's own shelf (same `category` path), never the whole library.
  3. No quality claims (best, most powerful, cleanest…), as with keywords. The build rejects common praise words.
  4. "The only…" / "unlike the others on this shelf…" only after reading every live listing on the shelf. Otherwise write it without the comparison, or "unlike most…".
  5. ~~`vs` lists the shelf peers (slugs) the claim was checked against.~~ Replaced in v14 by `peers_checked` (a date).
- **The Summary gets shorter**: what it is, how it works, who it's for. Comparison sentences ("unlike most beat apps…", "it's unusual because…") move into differentiators.
- Required (at least 2) for listings at `schema_version: 13`; optional before that, so older listings stay valid.

Backfill steps for v12 → v13:
1. Read every live listing on the shelf, write 2–4 differentiators with `vs`, and move comparison sentences out of the Summary (judgement; since 7 Dec there's no review step, so apply and note in History).
2. Work shelf by shelf, busiest shelves first, so one read of a shelf serves all its listings.

Listing status (v13):
- `jambl`, `patchworld`: applied early (first examples). They stay on `schema_version: 1` until their v2 steps are done.
- Everyone else: backfilled 7–8 Dec 2026, all 696 live listings, shelf by shelf (busiest first), from each listing's own summary and fields compared with every other live listing on its shelf. Six single-tool shelves were compared with the rest of their parent category, noted in History. Listings already on v12 moved to `schema_version: 13`; older ones keep their version until their earlier steps are done.

### v13 addendum — 2026-12-08 — free edition link (no version bump)
Decided by Gad after a report on BBC Symphony Orchestra ("we say it's freemium but I don't find a free download"):
- For `price_model: free` or `freemium`, `url` (the **Visit developer** button) must open a page where the free version is visible: a "Free" price, a free download or sign-up, or a free plan. A FAQ mention or a trial doesn't count.
- If the free edition is a separate product (Player, Lite, Discover, Intro, Play, Free, Nucleus…), `url` and the first link go to its page, labelled with the edition name ("Kontakt Player (free)"); the paid page is added as its own link.
- `price_note` says where the free edition is and what it needs (account sign-in, free plan).
- Backfill: done on 8 Dec 2026 for all 137 live free, freemium and open-source listings (mechanical). Fixed: BBC Symphony Orchestra, Guitar Rig, Massive XL, Reaktor, Waveform, Voltage Modular. No version bump, so no listing needs re-backfilling.

### v13 addendum — 2026-12-08 — `price_from`; Feels name what's central (no version bump)
Decided by Gad after a report on Ableton Live (price "$99" read as the price of Live; "it's not generative even though it has some features like that"):
- New optional field `price_from: true` for paid tools sold in several editions. `price_usd` / `price_eur` stay the cheapest edition's list price; the site shows "From $99". `price_note` names every edition with its price.
- Feels describe what the tool is, not features it has. A side feature (a DAW's MIDI generators, Racks) doesn't earn `generative` or `modular`.
- Backfill: none required; apply when a listing is next touched. Ableton Live updated the same day.
- **Superseded the same day by `prices`** (Gad: "maybe need better ui for dif price on different platforms"): an optional list of editions or platform builds, each `{ label, platforms?, usd, eur?, note? }` (at least 2). With `prices`, leave out `price_usd`, `price_eur` and `price_from`: the build sets them from the cheapest row (cheapest row in each currency). The listing page shows a price table; rows show "From <cheapest>" with the cheapest row's label under it; with Runs on set, the price filter, sort and that label use the cheapest row on the chosen platforms. `price_from: true` stays valid for listings not yet converted. Converted first: FabFilter Pro-Q, Ableton Live, Mixcraft.
- **€-only rows** (Gad, 8 Dec 2026): a row may give `usd`, `eur` or both. The missing currency is estimated at the site rate and shown with "≈" (`price_usd_est` / `price_eur_est` mark an estimated headline). Never convert a price yourself; enter only what the developer or official store shows. First used for MuLab, FL Studio, Abbey Road Two and Abbey Road Orchestra.
- **€-only single price** (19 Dec 2026): a one-price listing from a developer who sells only in euros may give `price_eur` with no `price_usd`; the build estimates the dollar figure and marks it (`price_usd_est`, shown with "≈"). First used for First Circuit FX Rack and VolumeKeys.

### v13 addendum — 2026-12-08 — images from anywhere when no official one exists (no version bump)
What changed (Gad, after Dexed went live with no image because the developer publishes no screenshot):
- **Check official origins first**, in order: press kit or explicit permission; the developer's own site, docs, GitHub, official videos and socials; official store pages.
- **Only if none shows the current product**, take an image from anywhere public (retailers, KVR, reviews, articles, video frames, image search). Credit whoever published it in `source` ("Image: KVR Audio"); set `permission` to `third-party, no official image found` plus page URL and date; list the official places checked in *Missing / to check*.
- Everything else stands: the image shows the product itself (interface or hardware), current version, stored on our site, removed on request. Swap a third-party image for an official one when one appears.

Backfill: none required. Listings with no images may get one under this rule (mechanical: factual), noted in History.

### v14 — 2026-12-10 — leaner listing files (layout only)
Why (decided by Gad): changes across all listings cost far fewer tokens when each file holds only what is specific to that product.
What changed:
- **`vs` lists are gone.** A listing has `peers_checked: YYYY-MM-DD`, the day its differentiators were last checked against every live tool on its shelf. Left out, it is the listing's `added` date. The build warns when a shelf peer was `added` after that date. After re-checking, set `peers_checked` to today. (An old `vs` is still accepted and ignored; `npm run tidy` removes it.)
- **Developer defaults in `data/developers.yaml`.** A developer entry can hold `note` (shown as the developer note), `platforms_note`, and `community: {places, channels}`. A listing leaves these out when they're the same as its developer's. It gives its own value only where the product differs, and that value wins. `platforms_note: ""` means "none" even when the developer has one. A change to a developer's channels, support link or note is one edit in `developers.yaml`.
- **Curator notes live in `data/notes/<slug>.md`** (Pending keywords, Missing / to check, History, Backfill to review). The listing file is the frontmatter plus `## Summary` only. History lines go in the notes file.
- **`npm run tidy`** (`scripts/listings/tidy.ts`) puts listings in this layout. It's safe to run any time, and `scripts/agent/publish.sh` runs it before every commit. `--developers` moves values that 2 or more of a developer's listings share into `developers.yaml`. `--check` reports without changing anything.

Backfill steps for v13 → v14:
1. `npm run tidy` (mechanical; done for every listing on 10 Dec 2026, which also set up the defaults for 91 developers with `--developers`). Listings below v13 got the layout too but keep their version until their own steps are done.

### v14 addendum — 2026-12-13 — subscription prices (no version bump)
What changed (Gad: "fix the wrong subscription price labels"):
- A **subscription** listing gets `price_usd: 0` only when it has a free tier you can keep using (Jambl, Rocksmith+, AudioMaster). A free **trial** doesn't count: give the cheapest plan's monthly list price (or `prices` rows per plan). The site shows $0 subscriptions as "Free + subscription" and puts them on /free/, so a trial at $0 tells visitors it's free when it isn't.
- Backfill: done on 13 Dec 2026 for all 20 subscription listings (judgement, from each `price_note`). Fixed: Output Arcade ($12.99), Output Co-Producer ($9.99), Output Creator ($9.99), Loopcloud ($10.95), Radium (€3/month, €20/year rows). No listing needs re-backfilling.

### Shelf addendum — 2026-12-27 — Dynamics subcategories; Notation (no version bump)
- `effects/dynamics` now needs a third level: `compressors` · `limiters-clippers` (also loudness maximisers) · `multiband` (anything that treats frequency ranges separately, spectral compressors included) · `gates-de-essers-shapers` (gates, expanders, de-essers, duckers, level riders, transient shapers). A tool that does several of these jobs goes with the compressors.
- New shelf `workstations/notation`: editors for sheet music and tablature. Code libraries that draw or parse notation stay in Code.
- Backfill: done on 27 Dec 2026 for all 146 + 6 listings.

### Research addendum — 2027-01-02 — robots.txt by script; no research remarks (no version bump)
- Pages are opened with `npm run get -- <url>`, which reads robots.txt first. Blocked pages are neither opened another way nor cited.
- How a fact was found ("seen in search results") goes in the notes file, never in a field visitors see. `platforms_note` gives the system versions, or says "system requirements not stated". The build warns on listings added from 3 Jan 2027.
- Backfill: none required. 138 older listings have such remarks and 252 name no system version; fix them when they're next re-checked (judgement).

## Template for new entries
```
### vN — YYYY-MM-DD — short title
What changed:
- ...
Backfill steps for v(N-1) → vN:
1. ...
(mark each step as mechanical or judgement → Backfill to review; for mechanical ones, prefer adding a step to `scripts/listings/tidy.ts` or a one-off script over editing files by hand)
```
