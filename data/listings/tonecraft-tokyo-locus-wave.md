---
schema_version: 13
name: "LOCUS WAVE"
slug: tonecraft-tokyo-locus-wave
developer: Tonecraft Tokyo
developer_note: "Japanese maker of free plugins and apps"
category: instruments/synths/wavetable
platforms: [macOS, Windows]
platforms_note: "Windows 10/11 64-bit, VST3 · macOS 11 or later (Apple Silicon and Intel), VST3 and AU · on Mac, macOS blocks it as damaged until you clear the quarantine flag with a Terminal command, after every install or update · your DAW must accept MIDI on the plugin"
formats: [VST3, AU]
price_usd: 0
price_model: freemium
price_note: "Free, with every synth feature, 100 presets and 32 wavetables · Pro version with 500 presets and 200 wavetables $25 ($15 until 12 Jan 2027) via Gumroad"
difficulty: beginner
difficulty_reason: "Pick a preset and play; the placement and modulation are drag-and-drop."
first_release: "2026-11"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.1.0 (1 Dec 2026) added WAVESCAPE (load your own WAVs and samples) and bulk preset import"
added: 2026-12-08
differentiators:
  - text: "A wavetable synth that places each sound left to right and near to far, and keeps it moving while it plays."
    vs: &peers [arturia-prophet-vs-v, arturia-sq80-v, korg-wavestation, minimal-audio-current, moog-animoog-galaxy, native-instruments-massive, native-instruments-massive-xl, rob-papen-vecto, u-he-hive-2, u-he-zebra-3, u-he-zebracm, u-he-zebralette-3, vital, waldorf-blofeld-plugin, waldorf-largo-2, waves-codex-wavetable-synth, kamisaka-lab-fdsynthesizer]
  - text: "Delays come back from where the sound sits; effects can be put in any order."
    vs: *peers
  - text: "Load your own WAV wavetables and samples (version 1.1)."
    vs: *peers
keywords:
  - k: immersive
    why: "Moving sound placement in depth and width."
  - k: cheap-but-special
    why: "Free with every synth feature."
  - k: evolving
    why: "Presets built around movement."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.tonecraft.blue-x.tokyo/en/plugins/locus-wave
links:
  - label: Developer
    url: https://www.tonecraft.blue-x.tokyo/en/plugins/locus-wave
images:
  - src: /images/tools/tonecraft-tokyo-locus-wave/interface.webp
    alt: "LOCUS WAVE interface: wavetable oscillators, a placement pad and effects in a dark blue panel"
    source: "Image: Tonecraft Tokyo"
    permission: "official site, https://www.tonecraft.blue-x.tokyo/en/plugins/locus-wave, downloaded 2026-12-08 (cropped from the product thumbnail)"
demos:
  - title: "LOCUS WAVE Pro — Wavetable Synth That Puts Every Sound in Its Place"
    youtube_id: "SIiIegto1yI"
    source: "Tonecraft Tokyo (YouTube)"
    official: true
  - title: "Make Your Own Wave — LOCUS WAVE WAVESCAPE SYSTEM"
    youtube_id: "8y8ZR1QDnFc"
    source: "Tonecraft Tokyo (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "Tonecraft Tokyo LOCUS WAVE Is A Free Spatial Wavetable Synth For Mac & Windows"
    url: https://www.synthtopia.com/content/2026/12/08/tonecraft-tokyo-locus-wave-is-a-free-spatial-wavetable-synth-for-mac-windows/
    date: "2026-12"
    note: "Launch news."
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
A free wavetable synth that places each sound in space, left to right and near to far, and keeps it moving as it plays, with 100 moving presets. Version 1.1 loads your own wavetables and samples; a Pro version adds more presets and wavetables.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Only a small interface image (from the product thumbnail).

## History
- 2026-12-08 created and published by Claude from the discovery queue (100-listing round requested by Gad); filed under Wavetable: a free wavetable synth.
- 2026-12-09 differentiators re-checked against new shelf peers (moog-animoog-galaxy) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (waldorf-largo-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (kamisaka-lab-fdsynthesizer); still hold, `vs` updated (Claude).
- 2026-12-10 critic: platforms_note lacked the OS minimums (macOS 11+, Apple Silicon and Intel; Windows 10/11) from the product page; added, plus the free edition's preset/wavetable counts (Claude, audit)
