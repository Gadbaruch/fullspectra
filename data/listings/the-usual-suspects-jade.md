---
schema_version: 13
name: "Jade"
slug: the-usual-suspects-jade
developer: The Usual Suspects
developer_note: "Open-source group that emulates classic synths at chip level, behind Osirus and OsTIrus"
category: instruments/hybrid
platforms: [macOS, Windows, Linux]
platforms_note: "Windows, macOS (unsigned: run the setup script or the TUS Plugin Manager), Linux x64 and aarch64 · needs your own JD-990 firmware and wave ROM files"
formats: [VST3, AU, CLAP, LV2, Standalone]
price_usd: 0
price_model: free
price_note: "Free and open source (GPL-3.0) · you must supply the JD-990 ROM files yourself"
difficulty: intermediate
difficulty_reason: "Install needs ROM files; the synth then works like the hardware's menus and patches."
first_release: "2026-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Public release Dec 2026 (Sonicstate); alpha for supporters from Aug 2026"
added: 2026-12-08
tags: [emulation, open-source]
differentiators:
  - text: "Emulates Roland's 1993 JD-990 rack synth by running its original firmware on emulated chips."
    vs: &peers [arturia-analog-lab, arturia-augmented-brass, arturia-augmented-grand-piano, arturia-augmented-mallets, arturia-augmented-persia, arturia-augmented-strings, arturia-augmented-voices, arturia-augmented-woodwinds, arturia-augmented-yangtze, arturia-minifreak-v, arturia-pigments, arturia-pure-lofi, future-audio-workshop-sublab, kilohearts-phase-plant, korg-m1, korg-trinity, kv331-audio-synthmaster-2, kv331-audio-synthmaster-3, lunacy-cube, native-instruments-form, roland-d-50, roland-jd-800, spitfire-audio-albion-colossus, spitfire-audio-aperture-cassette-symphony, spitfire-audio-bbc-radiophonic-workshop, spitfire-audio-bt-phobos, spitfire-audio-eric-whitacre-contrast, spitfire-audio-eric-whitacre-eternity, spitfire-audio-fractured-strings, spitfire-audio-fragile-string-evolutions, spitfire-audio-hans-zimmer-strings, spitfire-audio-impressionism, spitfire-audio-jupiter, spitfire-audio-olafur-arnalds-cells, spitfire-audio-orbis, spitfire-audio-phoenix, spitfire-audio-polaris, spitfire-audio-symphonic-motions, spitfire-audio-woodwind-evolutions, surge-xt, uvi-falcon, waves-ovox-vocal-resynthesis, xfer-serum-2, gothic-instruments-dronar, klevgrand-tomofon, uvi-rumble, softube-parallels, tracktion-biotek-3, tracktion-dawesome-myth, eastwest-forbidden-planet, nakst-apricot, tatreal-oktopus]
  - text: "Free and open source under GPL-3.0, for Windows, macOS and Linux (including ARM)."
    vs: *peers
  - text: "Comes as an instrument and as JadeFX, an effect version for processing audio through the JD-990's effects."
    vs: *peers
keywords:
  - k: vintage
    why: "Emulation of a 1993 Roland rack synth."
  - k: bright
    why: "Early-90s PCM wave sound."
  - k: detailed
    why: "Full JD-style tone editor."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://theusualsuspects.io/downloads/jade
links:
  - label: Developer
    url: https://theusualsuspects.io/downloads/jade
  - label: Source and releases
    url: https://github.com/dsp56300/gearmulator
images:
  - src: /images/tools/the-usual-suspects-jade/interface.webp
    alt: "Jade main page: a green LCD showing a patch name above menu and tone buttons"
    source: "Image: The Usual Suspects"
    permission: "official site, https://theusualsuspects.io/downloads/jade, downloaded 2026-12-08"
  - src: /images/tools/the-usual-suspects-jade/editor.webp
    alt: "Jade editor page with WG, TVF, TVA, LFO and envelope controls for four tones"
    source: "Image: The Usual Suspects"
    permission: "official site, https://theusualsuspects.io/downloads/jade, downloaded 2026-12-08"
mentions:
  - outlet: "Sonicstate"
    title: "FREE Roland JD-990 For Your DAW"
    url: https://sonicstate.com/news/2026/12/04/a-free-roland-jd-990-for-your-daw/
    date: "2026-12"
    note: "Release news."
  - outlet: "Synth Anatomy"
    title: "The Usual Suspects JADE: a free Roland JD-990 Super JD Synthesizer simulator – now in alpha"
    url: https://synthanatomy.com/2026/08/the-usual-suspects-jade-a-free-roland-jd-990-super-jd-synthesizer-simulator.html
    date: "2026-08"
    note: "Alpha news."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/WJ9cxySnsM
      note: "The Usual Suspects' Discord, linked from the Jade page."
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free, open-source emulation of Roland's JD-990 Super JD, a 1993 rack synth based on the JD-800. Like The Usual Suspects' other emulators, it runs the hardware's original firmware on emulated chips, so you need your own copy of the JD-990 firmware and wave ROMs. It also comes as an effect version, JadeFX.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- No demo video found yet.

## History
- 2026-12-08 created and published by Claude from the discovery queue (100-listing round requested by Gad); filed under Hybrid: a PCM rack synth emulation (same shelf as the D-50 and M1).
- 2026-12-08 differentiators re-checked against new shelf peers (gothic-instruments-dronar, klevgrand-tomofon); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (uvi-rumble); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (softube-parallels, tracktion-biotek-3, tracktion-dawesome-myth); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (eastwest-forbidden-planet); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nakst-apricot); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): tatreal-oktopus joined the shelf; differentiators still hold, added to `vs`.
