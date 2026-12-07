# Spitfire Audio working plan

Draft listings for Spitfire Audio's current software (branch `claude/listings-spitfire-7188b2`). Remove this file once the drafts are approved, as with the Arturia plan.

Source: spitfireaudio.com product sitemap (199 products on 7 Dec 2026) and the shop's own "Type" filter (Orchestras, Brass, Choir & Vocals, Drums, Experimental, Folk & World, FX, Guitars, Hybrid, Percussion, Pianos & Keys…). LABS lives on labs.spitfireaudio.com.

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

## Batch 2: proposed, not drafted (Gad to choose)
Distinct instruments that could each get a listing later:
- Ólafur Arnalds Evolutions, Chamber Evolutions, Stratus, Cells, Composer Toolkit
- Eric Whitacre Contrast, Eternity; Hans Zimmer Drums; Bernard Herrmann / Hauschka / British Drama / Contemporary Drama Composer Toolkits
- Spitfire Symphonic Motions, Woodwind Evolutions, Orchestral Swarm, Percussion Swarm, Kepler Orchestra, Aperture (Orchestra / Strings / Cassette Symphony)
- Sacconi Strings Quartet, Fractured Strings, Fragile String Evolutions, Glass and Steel, Hammers, Heirloom, Mercury, Phoenix, Polaris, Orbis, Resonate, Serendipity, Estatica, Impressionism, Tenebra, Jupiter by Trevor Horn, Château Piano, BBC SO Piano, Symphonic Organ, Union Chapel Organ, Shakespeare's Church Organ, Goldfinger Percussion, Ricotti Mallets, Ronroco, Joey Santiago Guitars, Ambient Guitars, MG Soft Acoustic / Nylon Guitar, Hearth and Hollow (3), Evo Grid 3, The Grange, Peter Flint Tape Rooms, Sound Dust 1–2, and the artist "Spotlight" libraries (Alev Lenz, Hainbach, Lea Bertucci, Aska Matsumiya, Darkstar, Gaika, Raven Bush, etc.)

## Progress
- [x] Batch 1 research (product pages, prices €/$, engine, images): 31 drafts
- [x] Demos (YouTube, official channel first; all checked with oEmbed)
- [x] Mentions + used-by search (no sourced users found)
- [x] Drafts committed; build passes with no Spitfire warnings

## Findings that change the plan
- **LABS has moved into Splice INSTRUMENT** (labs.spitfireaudio.com redirects to splice.com; LABS plug-in and LABS+ ended 31 Oct 2026). Drafted as `spitfire-audio-labs` with the change flagged; no image available.
- **Originals now run in Splice INSTRUMENT**, not Spitfire's plug-in (free Splice account).
- Engines: dedicated Spitfire plug-in = BBCSO, Abbey Road One/Two/Orchestra, Appassionata, Hans Zimmer Strings, Albion Colossus, both choirs, Radiophonic Workshop, AIR Studios Reverb. Kontakt Player = SSO, Studio Orchestra, Chamber Strings, Solo Strings, Symphonic Strings Evolutions, LCO Strings/Textures, Albion ONE/Legacy/Loegria/Iceni/Uist/Solstice/Tundra/Neo, HZ Percussion, HZ Piano. **Full Kontakt** = Spitfire Harp.
