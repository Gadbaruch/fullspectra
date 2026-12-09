---
schema_version: 13
name: "FDSynthesizer"
slug: kamisaka-lab-fdsynthesizer
developer: Kamisaka Lab
developer_note: "Independent Japanese plugin developer"
category: instruments/synths/wavetable
platforms: [Windows, macOS]
platforms_note: "Windows, macOS"
formats: [VST3, AU, Standalone]
price_usd: 6.99
price_model: paid
price_note: "$6.99 on itch.io"
difficulty: intermediate
difficulty_reason: "Draw a 64-step wave and modulation table."
first_release: "2026-06"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "Updated on itch.io 2026-11"
added: 2026-12-09
differentiators:
  - text: "Emulates the Famicom Disk System expansion sound chip."
    vs: &peers [arturia-prophet-vs-v, arturia-sq80-v, korg-wavestation, minimal-audio-current, moog-animoog-galaxy, native-instruments-massive, native-instruments-massive-xl, rob-papen-vecto, tonecraft-tokyo-locus-wave, u-he-hive-2, u-he-zebra-3, u-he-zebracm, u-he-zebralette-3, vital, waldorf-blofeld-plugin, waldorf-largo-2, waves-codex-wavetable-synth]
  - text: "A 64-step wavetable combined with a 32-entry modulation table, as on the original."
    vs: *peers
  - text: "Adds modern conveniences on top of the chip behaviour."
    vs: *peers
keywords:
  - k: chiptune
    why: "FDS sound."
  - k: vintage
    why: "1980s console audio."
  - k: visual
    why: "Draw waves and harmonics."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://kamisakalab.itch.io/fdsynthesizer
links:
  - label: itch.io
    url: https://kamisakalab.itch.io/fdsynthesizer
images:
  - src: /images/tools/kamisaka-lab-fdsynthesizer/interface.webp
    alt: "FDSynthesizer harmonics editor: red harmonic bars and shelf and parametric controls in a retro window"
    source: "Image: Kamisaka Lab (itch.io page)"
    permission: "official page, https://kamisakalab.itch.io/fdsynthesizer, downloaded 2026-12-09"
demos:
  - title: "「FDSynthesizer」FDS sound synthesizer VST3/AU Plugin"
    youtube_id: "aT9-IZjlat4"
    source: "神坂なおや（Naoya Kamisaka） (YouTube)"
    official: true
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A plugin that emulates the Famicom Disk System's extra sound chip, known for its warbly wavetable tones. Draw the 64-step wave and modulation table, or build it from harmonics.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Release month estimated from itch.io upload order (no date shown on the page).

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Wavetable: a Famicom Disk System chip synth.
