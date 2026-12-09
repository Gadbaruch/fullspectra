---
schema_version: 13
name: LFO Tool
slug: xfer-lfo-tool
developer: Xfer Records
developer_note: "Steve Duda's company, makers of Serum"
category: effects/modulation
platforms: [macOS, Windows]
platforms_note: "macOS 10.11+ · Windows 7 SP1+ · Also VST2 · Can send MIDI CC to other plug-ins and hardware"
formats: [AU, AAX]
price_usd: 49.95
price_model: paid
price_note: "$49.95 · 15-minute demo"
difficulty: beginner
difficulty_reason: "Pick a preset or draw a curve; it's mostly used for sidechain-style ducking that you can see."
first_release: "2011-03"
first_release_confidence: medium
last_update: "2011"
last_update_note: "Unknown: Xfer publishes no changelog. Screenshot file names suggest v1.5. Placeholder year = first release."
added: 2026-12-07
differentiators:
  - text: "Draw an LFO curve for volume, filter or pan, mostly used for sidechain pumping without a kick."
    vs: &peers [arturia-chorus-dimension-d, arturia-chorus-jun-6, arturia-efx-motions, arturia-efx-refract, arturia-flanger-bl-20, arturia-phaser-bi-tron, arturia-rotary-cls-222, baby-audio-magic-switch, baby-audio-pitch-drift, bleass-dragonfly, cableguys-timeshaper, crql-uzu, eventide-instant-flanger-mk-ii, eventide-instant-phaser-mk-ii, eventide-tricerachorus, eventide-undulator, minimal-audio-flex-chorus, minimal-audio-ripple-phaser, native-instruments-choral, native-instruments-flair, native-instruments-freak, native-instruments-phasis, output-movement, roland-juno-60-chorus, sinevibes-switch, soundtoys-panman, soundtoys-phasemistress, soundtoys-tremolator, valhalla-space-modulator, waves-doppler, waves-enigma, waves-kaleidoscopes, waves-metaflanger, waves-mondomod, waves-rogue-dimension, sync-audio-megamod]
  - text: "Switch between 12 graphs by MIDI note, or send the curve out as MIDI CC."
    vs: *peers
keywords:
  - k: visual
    why: "You draw the volume, filter and pan curves and see them move."
  - k: hands-on
    why: "Point-and-tension editor with 12 switchable graphs per preset."
  - k: lightweight
    why: "Written to keep CPU load low."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://xferrecords.com/products/lfo-tool
stores: []
links:
  - label: Developer
    url: https://xferrecords.com/products/lfo-tool
images:
  - src: /images/tools/xfer-lfo-tool/ui.webp
    alt: "LFO Tool graph editor with a drawn volume curve"
    source: "Image: Xfer Records"
    permission: "official product page, https://xferrecords.com/products/lfo-tool, downloaded 2026-12-07"
  - src: /images/tools/xfer-lfo-tool/ui-lower.webp
    alt: "LFO Tool lower panel with rate, filter and MIDI settings"
    source: "Image: Xfer Records"
    permission: "official product page, https://xferrecords.com/products/lfo-tool, downloaded 2026-12-07"
demos:
  - title: "How to sidechain with LFOTool"
    youtube_id: "Qc_dAK_3ABg"
    source: "Oversampled (YouTube)"
    official: false
  - title: "How to Sidechain with LFO Tool (Future Bass)"
    youtube_id: "CbZJfegGqYo"
    source: "Drayen (YouTube)"
    official: false
  - title: "Sidechaining with LFOTool In Logic Pro X"
    youtube_id: "HzOmjNRNvbo"
    source: "Tom Benjamin Morris (YouTube)"
    official: false
  - title: "Sidechaining Tutorial with LFOtool in FL Studio"
    youtube_id: "Q5vU4jbXgMQ"
    source: "Idealess (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "Xfer Records LFOTool review"
    url: https://www.musicradar.com/reviews/tech/xfer-records-lfotool-444811
    date: "2011-05"
    note: "Launch-era review."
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
  - who: "Ian Kirkpatrick (producer, Dua Lipa 'Don't Start Now')"
    what: "On the bass bus and the lead vocal, ducking with the kick; prefers it to sidechain compression for control over recovery (SOS Inside Track, May 2020)."
    source_url: https://www.soundonsound.com/techniques/inside-track-dua-lipa-dont-start-now
  - who: "Jacob Collier (artist/producer)"
    what: "Named it the plug-in that excited him most recently, for drawing custom side-chain curves (SOS, Nov 2019)."
    source_url: https://www.soundonsound.com/people/jacob-collier
---

## Summary
A drawable LFO that shapes volume, filter cutoff, resonance and pan in time with your track, best known as a sidechain-pumping tool that doesn't need a kick routed in. Draw any curve with points and tension, switch between 12 graphs by MIDI note or automation, and optionally send the curve out as MIDI CC to other synths or hardware. For producers who want ducking, gating and tremolo they can see and shape exactly.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- visual, hands-on, lightweight are Utilities feels, used here because no Effects feel describes "drawn modulation". Suggest: allow them for Effects, or a new 'rhythmic' / 'pumping' keyword.

## Missing / to check
- Shelf: Xfer calls it "LFO shaping" (volume / cutoff / pan); filed under Modulation. Dynamics is the alternative (most use it for sidechain ducking).
- Formats: Xfer says VST, AU and AAX (2+64-bit); VST3 not stated. VST2 is not a filter value.
- Release date: earliest official video 17 Mar 2011; MusicRadar review May 2011. Last update unknown.
- Only one mention found; no recent review.

## History
- 2026-12-07 draft created by agent (maker crawl: Xfer Records), requested by Gad. Filed under Modulation: Xfer's description "Powerful LFO Shaping" of volume, filter and pan.
- 2026-12-07 approved by Gad ("approve all")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 24 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (eventide-instant-flanger-mk-ii); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (minimal-audio-ripple-phaser); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (roland-juno-60-chorus, bleass-dragonfly); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (cableguys-timeshaper, minimal-audio-flex-chorus); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (eventide-undulator); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (crql-uzu); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peers (eventide-tricerachorus, eventide-instant-phaser-mk-ii, sinevibes-switch); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sync-audio-megamod); still hold, `vs` updated (Claude).
