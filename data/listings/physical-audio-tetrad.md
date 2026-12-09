---
schema_version: 13
name: "Tetrad"
slug: physical-audio-tetrad
developer: Physical Audio
developer_note: "UK company built from the Next Generation Sound Synthesis research project at the University of Edinburgh; Tetrad was made with composer and artist Gadi Sassoon"
category: instruments/synths/physical-modelling
platforms: [macOS, Windows]
platforms_note: "macOS Monterey to Tahoe (Intel or Apple Silicon) and Windows 11 (Intel or AMD) · VST3, AU, AAX · MPE and MTS-ESP microtuning · sidechain audio input · quad output"
formats: [VST3, AU, AAX]
price_usd: 99
price_eur: 97.60
price_model: paid
price_note: "$99 list (KVR, Sound On Sound) · €97.60 list on Physical Audio's store (shown at €57.34 in a sale, 9 Dec 2026) · free demo mode"
difficulty: intermediate
difficulty_reason: "Presets and macro controls get results quickly; per-bus quad editing and the modulation matrix take longer, and no manual was found."
first_release: "2025-06"
first_release_confidence: high
last_update: "2025-11"
last_update_note: "v1.15 (KVR lists 1.1.5) added MTS-ESP and a resizable interface, 27 Nov 2025 (KVR news)"
added: 2026-12-09
tags: [experimental]
differentiators:
  - text: "Four oscillators run through a 4×4 matrix mixer into four busses, each with amplitude modulation, a granulator and its own modelled metal plate."
    vs: &peers [anukari, baby-audio-atoms, expressive-e-imagine, expressive-e-noisy-2, korg-prophecy, physical-audio-preparation-2, aas-chromaphone-3, aas-string-studio-vs-3, audio-modeling-swam-percussion-designer, madrona-labs-kaivo, rhizomatic-plasmonic, soule-dsp-resonarium, tabs-labs-sculptor, horror-engine, crodr, punk-labs-onetrick-chonk, cardamomflower-koipond]
  - text: "A software twin of Gadi Sassoon's sound sculpture of slashed metal plates; the four plates are placed by hand on a virtual sound stage."
    vs: *peers
  - text: "A sidechain input can replace the oscillators with outside audio, and the four busses can leave on separate outputs."
    vs: *peers
keywords:
  - k: experimental
    why: "Modelled from an art installation of slashed metal plates driven by sound."
  - k: evolving
    why: "Eight LFOs, envelope followers and a granulator keep textures moving."
  - k: detailed
    why: "Separate controls per bus for AM, grains, filters and plates."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://physicalaudio.co.uk/products/tetrad/
stores:
  - label: KVR Marketplace
    url: https://www.kvraudio.com/marketplace/tetrad-by-physical-audio
  - label: Plugin Boutique
    url: https://www.pluginboutique.com/product/1-Instruments/4-Synth/15692-Tetrad
links:
  - label: Developer
    url: https://physicalaudio.co.uk/products/tetrad/
  - label: Demo download
    url: https://physicalaudio.co.uk/downloads/
images:
  - src: /images/tools/physical-audio-tetrad/interface.webp
    alt: "Physical Audio Tetrad interface: quad oscillator, 4x4 matrix mixer, Quad AM, Quad Granulator and Quad Plates panels around four animated metal plates and a sound stage"
    source: "Image: Physical Audio"
    permission: "official site, https://physicalaudio.co.uk/products/tetrad/, downloaded 2026-12-09"
  - src: /images/tools/physical-audio-tetrad/mod-matrix.webp
    alt: "Physical Audio Tetrad modulation matrix with LFO, envelope, MIDI and MPE sources routed to plate, AM and grain targets"
    source: "Image: Physical Audio"
    permission: "official site, https://physicalaudio.co.uk/products/tetrad/, downloaded 2026-12-09"
demos:
  - title: "Tetrad – VST/AU/AAX – Official Trailer"
    youtube_id: "qfKiQW7kFk8"
    source: "Physical Audio (YouTube)"
    official: true
  - title: "Tetrad Core Concepts - Overview"
    youtube_id: "Ncu8OrxF398"
    source: "Physical Audio (YouTube)"
    official: true
  - title: "Tetrad Preset Playthrough - An Overview"
    youtube_id: "SF0jrR5dDiM"
    source: "Physical Audio (YouTube)"
    official: true
  - title: "Tetrad update with MTS-ESP micro tuning (HD)"
    youtube_id: "ByG1hElsm1M"
    source: "Physical Audio (YouTube)"
    official: true
  - title: "This Plugin Was Born from a Sound Sculpture!"
    youtube_id: "7tDDL6gPzqI"
    source: "Autodafe (YouTube)"
    official: false
  - title: "This Synth Changed How I Hear Sound — TETRAD Review"
    youtube_id: "yhnVHJIhU8U"
    source: "Adrian Earnshaw (YouTube)"
    official: false
  - title: "Tetrad Synthesizer by Physical Audio (No Talking)"
    youtube_id: "fii09M8X15s"
    source: "Elektronick Musick (YouTube)"
    official: false
  - title: "Physical Audio Tetrad - Showcase 2"
    youtube_id: "7ovUrp7ib4A"
    source: "exposada (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Physical Audio introduce Tetrad"
    url: https://www.soundonsound.com/news/physical-audio-introduce-tetrad
    date: "2025-06"
    note: "Launch news: the sculpture origin, signal chain, formats and prices."
  - outlet: "Synthtopia"
    title: "New Synth, Tetrad, Combines Physical Modeling & Granular Synthesis"
    url: https://www.synthtopia.com/content/2025/06/21/new-synth-tetrad-combines-physical-modeling-granular-synthesis/
    date: "2025-06"
    note: "Launch news walking through each stage of the engine."
  - outlet: "Attack Magazine"
    title: "Tetrad Synth Plugin Marries Physical Modelling and Experimental Art"
    url: https://www.attackmagazine.com/news/tetrad-synth-plugin-marries-physical-modelling-and-experimental-art/
    date: "2025-07"
    note: "News on the plugin and the installation it is based on."
  - outlet: "MusicTech"
    title: "Granular synth plugin Tetrad is \"like no other\", apparently"
    url: https://musictech.com/news/gear/tetrad-is-a-soft-synth-like-no-other-apparently/
    note: "Launch news."
  - outlet: "KVR Audio"
    title: "Physical Audio updates Tetrad, Modus and Preparation 2 to include MTS-ESP support and resizable UIs"
    url: https://www.kvraudio.com/news/physical-audio-updates-tetrad-modus-and-preparation-2-to-include-mts-esp-support-and-resizable-uis-65536
    date: "2025-11"
    note: "Update news: microtuning and a scalable interface."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=621727
      note: "KVR Instruments forum thread, with replies from Physical Audio"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/c/PhysicalAudio
    - label: Instagram
      url: https://www.instagram.com/physicalaudiouk/
    - label: SoundCloud
      url: https://soundcloud.com/physicalaudio
  sentiment: "At launch, KVR forum users liked its atmospheric sounds and flexibility; complaints were CPU use, a fixed-size window (since made resizable) and no manual."
used_by: []
used_by_note: "Gadi Sassoon co-developed Tetrad from his own installation, so he isn't counted as a user. Equipboard lists no artists."
---

## Summary
A synth plugin modelled on Gadi Sassoon's sound sculpture, in which speakers drive slashed metal plates. Four oscillators (basic, chord, modal chord, free and flex modes, with FM) feed a 4×4 matrix mixer and four busses. Each bus passes through amplitude modulation, a granulator, a filter and finally a modelled metal plate, and you place the plates on a virtual sound stage. A sidechain input lets outside audio drive the chain, so it also works as an effect. For sound designers after metallic, resonant and shifting textures.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- metallic → suggest: new (central to the plate sound; no Feel covers it)

## Missing / to check
- macOS requirements differ: the developer page says Monterey to Tahoe; Sound On Sound and KVR say 10.13+. The developer page is used.
- Version: KVR's news says v1.15, its product page 1.1.5; same release assumed.
- MusicTech article date not read (page blocked fetch). Sonic State launch news seen in search only, not read.
- No manual found on the product page (a KVR forum user also noted this).
- No official forum or Discord found; Reddit nothing found.
- Product page's plate-movement image (TetradMovPlate) shows the physical sculpture, not the plugin, so it isn't used.

## History
- 2026-12-09 created and published by Claude from the discovery queue; filed under Physical modelling: Physical Audio calls it a hybrid of physical modelling and granular synthesis whose quad chain ends in four modelled metal plates (the granulator is one processing stage; alternative would be Hybrid).
- 2026-12-09 differentiators re-checked against new shelf peers (aas-chromaphone-3); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers `aas-string-studio-vs-3`, `audio-modeling-swam-percussion-designer`, `madrona-labs-kaivo`, `rhizomatic-plasmonic`, `soule-dsp-resonarium`, `tabs-labs-sculptor` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (horror-engine, crodr, punk-labs-onetrick-chonk, cardamomflower-koipond); still hold, `vs` updated (Claude).
