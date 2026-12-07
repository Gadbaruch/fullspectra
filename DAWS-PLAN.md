# Workstations DAW shelves — working plan

Side session for Gad, 7 Dec 2026, branch `claude/listings-daws-5afe52`. DAW-batch-only file; delete or archive once the drafts are approved.

Scope: the four DAW-type shelves of Workstations (`full-daws`, `browser-daws`, `new-experimental`, `plugin-hosts`), one listing per product (editions, mobile versions and prices go in the listing), `status: draft`, schema v11.
Already in `data/listings/` and skipped: none of these products existed when this plan was written.
Skipped on purpose: grooveboxes, live/looping and modular/patching apps (other shelves), audio editors (Utilities), DJ software.

Shelf choice follows the developer's own description (schema v11) plus the taxonomy's sample products: trackers and young/unusual DAWs go to `new-experimental` (Renoise, Zrythm and Ossia Score are its sample products), mainstream timeline DAWs to `full-daws`.

Sources: developer sites (product, pricing, release notes, press pages), official app stores, independent reviews (SOS, MusicRadar, MusicTech, Gearnews, CDM, BPB…), YouTube (oEmbed-checked), SOS Inside Track / developer artist pages for used-by.
Images: developer sites or official store pages only, converted to WebP, credited "Image: <developer>".

## Full DAWs (`workstations/full-daws`)

| Listing | Slug | Status |
|---|---|---|
| Ableton Live | ableton-live | drafted |
| Logic Pro (Mac + iPad) | apple-logic-pro | drafted |
| GarageBand (Mac + iOS) | apple-garageband | drafted |
| FL Studio | image-line-fl-studio | drafted |
| Bitwig Studio | bitwig-studio | drafted |
| Cubase | steinberg-cubase | drafted |
| Nuendo | steinberg-nuendo | drafted |
| Cubasis | steinberg-cubasis | drafted |
| Pro Tools | avid-pro-tools | drafted |
| Fender Studio Pro (formerly Studio One) | fender-studio-pro | drafted |
| Reaper | cockos-reaper | drafted |
| Reason | reason-studios-reason | drafted |
| Ardour | ardour | drafted |
| Mixbus | harrison-mixbus | drafted |
| LMMS | lmms | drafted |
| Cakewalk Sonar | bandlab-cakewalk-sonar | drafted |
| Digital Performer | motu-digital-performer | drafted |
| LUNA | universal-audio-luna | drafted |
| Waveform | tracktion-waveform | drafted |
| Mixcraft | acoustica-mixcraft | drafted |
| n-Track Studio | n-track-studio | drafted |
| MuLab | mutools-mulab | drafted |
| NanoStudio 2 | blip-interactive-nanostudio-2 | skipped: site certificate broken, not found on the US App Store |
| Audio Evolution Mobile Studio | extreamsd-audio-evolution-mobile | drafted |

## New & experimental (`workstations/new-experimental`)

| Listing | Slug | Status |
|---|---|---|
| Renoise | renoise | drafted |
| Zrythm | zrythm | drafted |
| ossia score | ossia-score | drafted |
| SunVox | sunvox | drafted |
| OpenMPT | openmpt | drafted |
| Furnace | furnace | drafted |
| MilkyTracker | milkytracker | drafted |
| Radium | radium | drafted |
| Helio | helio | drafted |

## Browser DAWs (`workstations/browser-daws`)

| Listing | Slug | Status |
|---|---|---|
| BandLab | bandlab | drafted |
| Soundtrap | soundtrap | drafted |
| Amped Studio | amped-studio | drafted |
| openDAW | opendaw | drafted |
| Audiotool | audiotool | drafted |
| Soundation | soundation | drafted |
| BeepBox | beepbox | drafted |
| Signal | signal-midi-sequencer | drafted |

## Plugin hosts (`workstations/plugin-hosts`)

| Listing | Slug | Status |
|---|---|---|
| Gig Performer | deskew-gig-performer | drafted |
| Cantabile | cantabile | drafted |
| Element | kushview-element | drafted |
| PatchWork | blue-cat-patchwork | drafted |
| MainStage | apple-mainstage | drafted |
| Carla | carla | drafted |
| AUM | kymatica-aum | drafted |
| Camelot Pro | audio-modeling-camelot-pro | drafted |
| Unify | pluginguru-unify | drafted |
| SuperRack | waves-superrack | skipped: Waves product pages returned 404, no official facts |
| Metaplugin | ddmf-metaplugin | drafted |

## Decisions and open questions
- One listing per product: Logic Pro and GarageBand cover Mac and iPad/iPhone (same name, same developer); FL Studio Mobile, Ableton Note, Cubasis stay separate (different names / products).
- Cakewalk Sonar covers the paid tiers; Cakewalk Next and the discontinued free Cakewalk by BandLab are mentioned in notes.
- Taxonomy proposals go to the final report, not into `data/taxonomy.json`.

## Progress
- [x] full-daws (23 drafts; NanoStudio 2 skipped)
- [x] new-experimental (9 drafts)
- [x] browser-daws (8 drafts)
- [x] plugin-hosts (10 drafts; SuperRack skipped)
- [x] build passes (npm run build, 7 Dec 2026; only pending-keyword warnings), report sent
