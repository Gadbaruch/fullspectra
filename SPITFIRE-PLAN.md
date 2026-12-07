# Spitfire Audio working plan

Draft listings for Spitfire Audio's current software (branch `claude/listings-spitfire-7188b2`). Remove this file once the drafts are approved, as with the Arturia plan.

Source: spitfireaudio.com product sitemap (199 products on 7 Dec 2026) and the shop's own "Type" filter (Orchestras, Brass, Choir & Vocals, Drums, Experimental, Folk & World, FX, Guitars, Hybrid, Percussion, Pianos & Keys…). LABS lives on labs.spitfireaudio.com.

## Scope change: Kontakt-only libraries dropped (Gad, 7 Dec 2026)
New single-host rule (product brief, on claude/listings-ableton-225004): never list anything that only works inside one product. Everything that runs only in Kontakt / Kontakt Player was removed; anything with its own Spitfire plug-in or Splice INSTRUMENT stays. 36 listings remain (was 87). The tables below are the original drafting record.
- Batch 1 removed (18): harp, albion-iceni, albion-iv-uist, albion-legacy, albion-loegria, albion-neo, albion-one, albion-solstice, albion-tundra, chamber-strings, hans-zimmer-percussion, hans-zimmer-piano, lco-strings, lco-textures, solo-strings, studio-orchestra, symphonic-strings-evolutions, symphony-orchestra
- Batch 2 removed (33, same rule): evo-grid-3, glass-and-steel, goldfinger-percussion, joey-santiago-guitars, ricotti-mallets, sacconi-strings, samuel-sim-chrysalis, sound-dust, union-chapel-organ, alternative-solo-strings, ambient-guitars, aperture-orchestra, bernard-herrmann-composer-toolkit, british-drama-toolkit, contemporary-drama-toolkit, edna-earth, hans-zimmer-drums, hauschka-composer-toolkit, hearth-and-hollow, kepler-orchestra, mg-soft-acoustic-guitar, mg-soft-nylon-guitar, olafur-arnalds-chamber-evolutions, olafur-arnalds-composer-toolkit, olafur-arnalds-evolutions, olafur-arnalds-stratus, orchestral-swarm, percussion-swarm, ronroco, serendipity, symphonic-organ, tape-rooms, the-grange
- British Drama Toolkit went too (Kontakt Player); its Brass and Reeds add-on uses Spitfire's plug-in and could become its own listing.
- The artist-collaborations listing now covers only the 16 plug-in / INSTRUMENT libraries.
- Suggestion for the Native Instruments Kontakt listing (not ours to edit): link to Spitfire's Kontakt libraries there.

## Taxonomy v12 applied (schema 12, 7 Dec 2026)
All 36 listings bumped to v12. Multi-section libraries list every instrument family they cover (BBC SO, Abbey Road One / Orchestra, Heirloom, Impressionism, Aperture Cassette Symphony, Albion Colossus, Eternity). Realism quotes strengthened 7 Dec 2026; Eric Whitacre Choir and Heirloom have no plain realism sentence on their pages (flagged). the 24 moved listings have `backfill_review: pending` and a History line with the developer wording.
- real-instruments/strings: BBC Symphony Orchestra, Abbey Road One / Two / Orchestra, Appassionata, Heirloom (`ensemble` keyword added)
- real-instruments/keys: BBC SO Piano, Château Piano, Shakespeare's Church Organ · real-instruments/voices: Eric Whitacre Choir, Mervyn Warren Choir
- hybrid: Hans Zimmer Strings (its page says sampling should create "sounds that are impossible to recreate in reality", so no realism goal; flagged), Symphonic Motions, Fractured Strings, Fragile String Evolutions, Woodwind Evolutions, Contrast, Cells, Impressionism, Aperture Cassette Symphony, Albion Colossus
- samplers: Originals, LABS · experimental: Resonate (instrument: percussion)

## Grouping rules
- **Editions are one listing.** Discover / Core / Professional (BBCSO, Abbey Road), Essentials / Professional, Solo Violin / Solo Cello inside Solo Strings: one listing per instrument, editions and prices in `price_note`.
- **Series sold as separate section libraries are one listing** when the parts are one recording project (Abbey Road One volumes, Abbey Road Orchestra sections, Spitfire Studio Orchestra).
- **LABS is one listing** (free; notable instruments named in the summary).
- **Originals is one listing**: ~25 low-cost single-instrument libraries in one range and one plugin.
- Each **Albion** volume is its own listing: different ensembles, rooms and prices.
- Engine noted per listing in `platforms_note`: "Spitfire Audio plug-in" or "Kontakt / Kontakt Player".
- Images: official press/product art and UI shots from spitfireaudio.com (Shopify CDN on the same site).

## Batch 1: drafted on this branch
| # | Slug | Product | Proposed path | Engine |
|---|---|---|---|---|
| 1 | spitfire-audio-bbc-symphony-orchestra | BBC Symphony Orchestra (Discover / Core / Professional) | instruments/sample-based/orchestral | Spitfire plug-in |
| 2 | spitfire-audio-symphony-orchestra | Spitfire Symphony Orchestra (+ Discover) | instruments/sample-based/orchestral | to check |
| 3 | spitfire-audio-abbey-road-one | Abbey Road One (Orchestral Foundations + section volumes) | instruments/sample-based/orchestral | to check |
| 4 | spitfire-audio-abbey-road-two-iconic-strings | Abbey Road Two: Iconic Strings | instruments/sample-based/orchestral | to check |
| 5 | spitfire-audio-abbey-road-orchestra | Abbey Road Orchestra (section libraries) | instruments/sample-based/orchestral | to check |
| 6 | spitfire-audio-studio-orchestra | Spitfire Studio Orchestra (Strings, Brass, Woodwinds) | instruments/sample-based/orchestral | to check |
| 7 | spitfire-audio-chamber-strings | Spitfire Chamber Strings | instruments/sample-based/orchestral | to check |
| 8 | spitfire-audio-solo-strings | Spitfire Solo Strings | instruments/sample-based/orchestral | to check |
| 9 | spitfire-audio-appassionata-strings | Spitfire Appassionata Strings | instruments/sample-based/orchestral | to check |
| 10 | spitfire-audio-hans-zimmer-strings | Hans Zimmer Strings | instruments/sample-based/orchestral | to check |
| 11 | spitfire-audio-symphonic-strings-evolutions | Spitfire Symphonic Strings Evolutions | instruments/sample-based/orchestral | to check |
| 12 | spitfire-audio-harp | Spitfire Harp | instruments/sample-based/orchestral | to check |
| 13 | spitfire-audio-lco-strings | London Contemporary Orchestra Strings | instruments/sample-based/orchestral | to check |
| 14 | spitfire-audio-lco-textures | London Contemporary Orchestra Textures | instruments/sample-based/orchestral | to check |
| 15–23 | spitfire-audio-albion-* | Albion ONE, Legacy, Loegria, Iceni, IV Uist, Solstice, Tundra, Neo, Colossus | instruments/sample-based/orchestral (or hybrid, per Spitfire's type) | to check |
| 24 | spitfire-audio-hans-zimmer-percussion | Hans Zimmer Percussion | instruments/drums-percussion/drum-kits (see proposals) | to check |
| 25 | spitfire-audio-hans-zimmer-piano | Hans Zimmer Piano | instruments/sample-based/pianos-keys | to check |
| 26 | spitfire-audio-eric-whitacre-choir | Eric Whitacre Choir | instruments/sample-based/vocals-choirs | to check |
| 27 | spitfire-audio-mervyn-warren-choir | Mervyn Warren Choir | instruments/sample-based/vocals-choirs | to check |
| 28 | spitfire-audio-bbc-radiophonic-workshop | BBC Radiophonic Workshop | instruments/hybrid | to check |
| 29 | spitfire-audio-originals | Spitfire Originals (range) | instruments/sample-based/samplers? (see proposals) | to check |
| 30 | spitfire-audio-labs | LABS (free) | instruments/sample-based/samplers? (see proposals) | LABS plug-in |
| 31 | spitfire-audio-air-studios-reverb | AIR Studios Reverb (+ Essentials) | effects/reverb | Spitfire plug-in |

## Covered inside a listing above (no own listing)
- BBCSO Discover / Core / Professional → 1. BBC Symphony Orchestra Piano (Core/Pro) → mention in 1 (to decide: own listing in batch 2).
- Spitfire Symphony Orchestra: Discover → 2.
- Abbey Road One: Orchestral Foundations, Legendary Low Strings, Soaring High Strings, Grand Brass, Thematic Horns, Thematic Trumpets, Sparkling Woodwinds, Mysterious Reeds, Vibrant Reeds, Wondrous Flutes, The Collection → 3.
- Abbey Road Two: Iconic Strings Professional → 4.
- Abbey Road Orchestra sections (violins, violas, cellos, basses, flutes, oboes, clarinets, bassoons, high/low/metal percussion; Core and Professional) → 5.
- Spitfire Studio Strings / Brass / Woodwinds (+ Professional), Studio Core, Studio Professional → 6.
- Chamber Strings Essentials / Professional → 7. Solo Violin, Solo Cello, Alternative Solo Strings (to check) → 8.
- AIR Studios Reverb Essentials → 31. Hans Zimmer Percussion Professional → 24.
- The Albions Orchestral Selects, Albion The Collection → bundles, mentioned in Albion listings.
- Spitfire Scoring Essentials, Starter Scoring Trio, Classic Cinematic, Cinematic Force, Symphonic Extras: bundles/compilations → skip.
- Eric Whitacre The Collection, Ólafur Arnalds The Collection, BT The Collection, Aperture The Stack: bundles → skip.

## Batch 2: drafted on this branch (Gad, 7 Dec 2026: "draft batch 2")
56 listings. Engine: P = Spitfire plug-in, KP = Kontakt Player, K = full Kontakt, I = Splice INSTRUMENT.
- **Orchestral** (instruments/sample-based/orchestral): Ólafur Arnalds Evolutions (KP), Chamber Evolutions (KP), Cells (P); Bernard Herrmann Composer Toolkit (KP); British Drama Toolkit + Brass and Reeds add-on (KP / P); Symphonic Motions (P); Woodwind Evolutions (P); Fragile String Evolutions (P); Orchestral Swarm (KP); Kepler Orchestra (KP); Evo Grid 3 (K); Aperture Orchestra + Aperture Strings (KP); Aperture Cassette Symphony (P); Sacconi Strings (K); Fractured Strings (P); Alternative Solo Strings (KP); Heirloom (P); Impressionism (P)
- **Pianos & keys**: Ólafur Arnalds Stratus (KP), Composer Toolkit (KP); Hauschka Composer Toolkit (KP); Château Piano (P); BBC SO Piano Core + Professional (P); Symphonic Organ (KP); Union Chapel Organ (K); Shakespeare's Church Organ (P)
- **Vocals & choirs**: Eric Whitacre Contrast (P)
- **Guitars & bass**: Ronroco (KP), Joey Santiago Guitars (K), Ambient Guitars (KP), MG Soft Acoustic Guitar (KP), MG Soft Nylon Guitar (KP)
- **Samplers**: Serendipity (KP); Hearth and Hollow, 3 products grouped (KP)
- **Drums & percussion / drum-kits**: Hans Zimmer Drums (KP), The Grange (KP), Hammers (P), Percussion Swarm (KP), Resonate (P), Goldfinger Percussion (K), Glass and Steel (K), Ricotti Mallets (K)
- **Hybrid**: Eric Whitacre Eternity (I, new Nov 2026); Contemporary Drama Toolkit (KP); Phoenix (P, new Sep 2026); Polaris (P); BT Phobos (P); Orbis (P); Jupiter by Trevor Horn (P); eDNA Earth (KP)
- **Experimental**: Mercury (P); Tenebra (P); Samuel Sim Chrysalis (K); Tape Rooms (KP); Sound Dust Vol. 1–2 (K); **Spitfire Audio artist collaborations** (one grouped listing, about 22 small artist libraries: Hainbach, Lea Bertucci ×2, Darkstar, Alex Epton, Alev Lenz, Raven Bush, Nok Cultural Ensemble, GAIKA, Glotman, Smith-Rolla, OPW ×3, Trinz, BlankFor.ms, Fink, Estática, Feathered Flute, Afterglow, Soft String Textures, GAZE, Crystal Bowls)

Grouping decisions to confirm: Aperture Strings into Aperture Orchestra; BDT Brass and Reeds into BDT; BBCSO Piano editions; Hearth and Hollow (3); Sound Dust (2); the artist-collaborations range (name is ours).

## Progress
- [x] Batch 1 research (product pages, prices €/$, engine, images): 31 drafts
- [x] Demos (YouTube, official channel first; all checked with oEmbed)
- [x] Mentions + used-by search (no sourced users found)
- [x] Drafts committed; build passes with no Spitfire warnings
- [x] LABS kept as LABS (Gad, 7 Dec 2026)
- [x] Batch 2: 56 drafts; every demo checked with oEmbed; build passes with no Spitfire warnings

## Findings that change the plan
- **LABS has moved into Splice INSTRUMENT** (labs.spitfireaudio.com redirects to splice.com; LABS plug-in and LABS+ ended 31 Oct 2026). Gad decided (7 Dec 2026) to keep the listing as LABS; no image available.
- **Originals now run in Splice INSTRUMENT**, not Spitfire's plug-in (free Splice account).
- Engines: dedicated Spitfire plug-in = BBCSO, Abbey Road One/Two/Orchestra, Appassionata, Hans Zimmer Strings, Albion Colossus, both choirs, Radiophonic Workshop, AIR Studios Reverb. Kontakt Player = SSO, Studio Orchestra, Chamber Strings, Solo Strings, Symphonic Strings Evolutions, LCO Strings/Textures, Albion ONE/Legacy/Loegria/Iceni/Uist/Solstice/Tundra/Neo, HZ Percussion, HZ Piano. **Full Kontakt** = Spitfire Harp. Batch 2 engines are in the list above; Estática and Eric Whitacre Eternity run in Splice INSTRUMENT.
- **Used by (batch 2)**: Orchestral Swarm and Fractured Strings carry a used_by entry sourced only to Spitfire's own product page (Blue Planet II, "(ocean) bloom", Frozen Planet II via Bleeding Fingers, who co-made the libraries). Flagged for Gad.
