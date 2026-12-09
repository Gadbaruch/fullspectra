---
schema_version: 13
name: Nerve
slug: xfer-nerve
developer: Xfer Records
developer_note: "Steve Duda's company, makers of Serum"
category: instruments/drums-percussion/drum-samplers
platforms: [macOS, Windows]
platforms_note: "macOS 10.11+ · Windows 7 SP1+ · Also VST2 · 8 stereo outputs · MIDI in and out"
formats: [AU]
price_usd: 199
price_model: paid
price_note: "$199 · 20-minute demo (saving disabled)"
difficulty: intermediate
difficulty_reason: "Drag in samples and click in beats quickly; per-pad sequencing, slicing and resynthesis take longer to learn."
first_release: "2010-02"
first_release_confidence: medium
last_update: "2010"
last_update_note: "Unknown: Xfer publishes no changelog. Placeholder year = first release."
added: 2026-12-07
differentiators:
  - text: "Slices loops with groove extraction, and resynthesises sounds offline with no CPU cost."
    vs: &peers [decomposer-sitala, gforce-icondrum, hydrogen, klevgrand-oneshot, native-instruments-battery, spectrasonics-stylus-rmx, steinberg-backbone, steinberg-groove-agent-6, tal-software-tal-drum, wave-alchemy-triaz, waves-intrigger-drum-replacer, xln-audio-xo, excite-audio-bloom-drum-machine, nimble-kick]
  - text: "Per-pad pattern lengths for polyrhythms."
    vs: *peers
keywords:
  - k: loop-based
    why: "Slices REX and WAV loops across a pad and pulls their groove onto other parts."
  - k: experimental
    why: "22 offline DSP processes bend and resynthesise samples into new sounds."
  - k: playful
    why: "Random sample selection and a Repeater for on-the-fly fills."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://xferrecords.com/products/nerve
stores: []
links:
  - label: Developer
    url: https://xferrecords.com/products/nerve
images:
  - src: /images/tools/xfer-nerve/ui.webp
    alt: "Nerve drum machine with pads, step sequencer and sound controls"
    source: "Image: Xfer Records"
    permission: "official product page, https://xferrecords.com/products/nerve, downloaded 2026-12-07"
  - src: /images/tools/xfer-nerve/slice-editor.webp
    alt: "Nerve slice editor"
    source: "Image: Xfer Records"
    permission: "official product page, https://xferrecords.com/products/nerve, downloaded 2026-12-07"
demos:
  - title: "Nerve Introduction"
    youtube_id: "Gxbx-fvvsGI"
    source: "XferRecords (YouTube)"
    official: true
  - title: "Nerve Tutorial 2"
    youtube_id: "dYfde2JE_yk"
    source: "XferRecords (YouTube)"
    official: true
  - title: "Xfer Nerve Tutorial - Everything you need to know in 2021"
    youtube_id: "LjlqrOiokTA"
    source: "Deep Circuits (YouTube)"
    official: false
  - title: "Xfer Records Nerve Drum and Loop Plugin (Workflow + Demo)"
    youtube_id: "ACksBkdx4oo"
    source: "Sean Divine (YouTube)"
    official: false
  - title: "Nerve Drum Virtual Instrument Review"
    youtube_id: "QaP3C0qNrXU"
    source: "Production Expert (YouTube)"
    official: false
  - title: "Quik-E#21: Xfer Record's Nerve Drum Machine +"
    youtube_id: "AzcOdCXwck8"
    source: "PlugInGuruVideo (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "Xfer Records Nerve review"
    url: https://www.musicradar.com/reviews/drums/xfer-records-nerve-254374
    date: "2010-06"
    note: "Launch-era review; aimed at sample- and loop-heavy house producers."
  - outlet: "MusicRadar"
    title: "GusGus's favourite music software"
    url: https://www.musicradar.com/news/gusguss-favourite-music-software
    date: "2019-08"
    note: "GusGus pick Nerve for beat programming with their own samples."
community:
  places:
    - type: Forum
      status: official
      url: https://xferrecords.com/forums
    - type: Support
      status: official
      url: https://support.xferrecords.com
    - type: Discord
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@XferRecords
used_by:
  - who: "GusGus (Icelandic electronic group)"
    what: "Moved to Nerve for beat programming with their own Eurorack-sampled percussion (MusicRadar / Computer Music, Aug 2019)."
    source_url: https://www.musicradar.com/news/gusguss-favourite-music-software
---

## Summary
A drum machine plug-in for building beats from your own samples or its 2 GB factory library: a mouse-driven step sequencer, per-pad patterns and lengths for polyrhythms, loop slicing with groove extraction, and offline DSP that resynthesises sounds without CPU cost. A Repeater makes live fills, and MIDI out lets it sequence other instruments. For producers who build drums from samples and loops.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- loop-based is a Workstations feel; used here because Nerve is built around slicing loops.

## Missing / to check
- Shelf: Xfer calls it "beat manipulation and creation" with a built-in step sequencer. Filed under Drum samplers (loads and shapes your own sounds); Workstations › Grooveboxes is the alternative.
- Formats: Xfer says "VSTi or AudioUnit"; VST2 is not a filter value, so only AU shows in filters. A Production Expert video mentions an AAX version; not on Xfer's page.
- Screenshot is the long-standing UI on Xfer's page; current version unknown.
- Release: official intro video 26 Feb 2010; MusicRadar review Jun 2010.

## History
- 2026-12-07 draft created by agent (maker crawl: Xfer Records), requested by Gad. Filed under Drum samplers: Xfer's description (create beats from your own sounds, pads, sample editing).
- 2026-12-07 approved by Gad ("approve all")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 2 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `steinberg-backbone` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (gforce-icondrum, klevgrand-oneshot); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `hydrogen` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (excite-audio-bloom-drum-machine); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nimble-kick); still hold, `vs` updated (Claude).
