# Output catalogue crawl — working plan

Side session for Gad, 7 Dec 2026. Output-only file; delete once the drafts are approved (as with ARTURIA-PLAN.md).

Scope: every current Output (output.com) software product, one listing each, `status: draft`, schema v11.
Source of the catalogue: output.com/products and the sitemap (7 Dec 2026). Output's site is a client-rendered app, so pages were read in the in-app browser.

## Listings (13)

| Listing | Slug | Category | Price model | Needs Kontakt |
|---|---|---|---|---|
| Arcade | output-arcade | instruments/sample-based/samplers | subscription ($12.99/mo; in Output One) | no (own plugin) |
| Co-Producer | output-co-producer | utilities/sample-management | subscription ($9.99/mo; in Output One) | no |
| Creator | output-creator | workstations/new-experimental | subscription ($9.99/mo; in Output One) | no (standalone app) |
| Portal | output-portal | effects/spectral-granular | paid $149 one-off (also in Output One) | no |
| Thermal | output-thermal | effects/saturation-distortion | paid $149 one-off (also in Output One) | no |
| Movement | output-movement | effects/modulation | paid $149 one-off (also in Output One) | no |
| Signal | output-signal | instruments/hybrid | paid $199 one-off (Signal Free folded in) | yes (free Kontakt Player) |
| Rev | output-rev | instruments/hybrid | paid $199 one-off | yes (free Kontakt Player) |
| Rev X-Loops | output-rev-x-loops | instruments/sample-based/samplers | paid $99 one-off | yes (free Kontakt Player) |
| Substance | output-substance | instruments/hybrid | paid $199 one-off | yes (free Kontakt Player) |
| Exhale | output-exhale | instruments/sample-based/vocals-choirs | paid $199 one-off | yes (free Kontakt Player) |
| Analog Strings | output-analog-strings | instruments/hybrid | paid $199 one-off | yes (free Kontakt Player) |
| Analog Brass & Winds | output-analog-brass-and-winds | instruments/hybrid | paid $199 one-off | yes (free Kontakt Player) |

Category reasoning (by Output's own description, schema v11):
- Arcade: "playable sampler and instruments plugin"; also loads your own samples → Samplers.
- Co-Producer: plugin that "listens to your track" and finds matching samples from Output's library → Sample management (closest shelf; see taxonomy note).
- Creator: standalone "music creation desktop app" with record, arrange, export stems → Workstations › New & experimental.
- Portal: "Granular FX Plugin" → Spectral & granular. Thermal: "Interactive Distortion Plugin" → Saturation & distortion.
- Movement: rhythmic modulation of several effects ("rhythm engine"); filed with Arturia Efx MOTIONS and Xfer LFO Tool under Modulation; Multi-FX is the alternative.
- Signal, Rev, Substance: Output calls them "engines" that layer sampled instruments with synths and heavy processing → Hybrid (matches Arturia Augmented precedent).
- Analog Strings, Analog Brass & Winds: sampled orchestra sections fused with vintage synths → Hybrid (same precedent as Arturia Augmented STRINGS/BRASS); Orchestral is the alternative.
- Exhale: "vocal engine" of sampled singers and choirs → Vocals & choirs.
- Rev X-Loops: reverse loop library in the Rev Loops engine, locks to key and tempo → Samplers (loop player); alternative Hybrid.

## Not listed
- Output One (subscription bundle: Arcade, Co-Producer, Creator, Portal, Thermal, Movement, FX expansions): bundle, mentioned in price notes.
- FX Bundle, Instruments Bundle, FX + Instruments Bundle: bundles, mentioned in price notes.
- Expansions (preset packs for Portal, Thermal, Movement, Signal, Rev, Substance, Exhale, Analog Strings/B&W): preset packs, out of scope.
- Signal Free: free cut-down Signal (15-minute limit in Kontakt Player) → folded into Signal.
- Sample Pack Generator (output.com/pack-generator): builds free sample packs, out of scope (sample packs).
- Output hardware and merch: out of scope.

## Progress
- [x] Facts: versions, release dates, system requirements (Output Help Center, SOS/MusicRadar/Gearnews/KVR launch coverage)
- [x] Images: 21 WebP from output.com product pages (stills and frames of the pages' own UI videos)
- [x] Demos: 4–8 per listing, oEmbed-checked (Creator and Rev X-Loops have fewer)
- [x] Mentions: up to 5 per listing (none for Creator)
- [x] Used-by search: Diplo (Arcade), Selective Response (Portal), Quivver (Movement)
- [x] 13 drafts written, `npm run build` passes with no warnings for output-*
