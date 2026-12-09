---
schema_version: 13
name: "Anukari"
slug: anukari
developer: Anukari
developer_note: "One-person company (Anukari Music) run by founder Evan Mezeske, Prescott, Arizona"
category: instruments/synths/physical-modelling
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 12+ (Apple Silicon or Intel with AVX2) · Windows 10+ · Linux (2022+ distros, best-effort support) · Windows/Linux need a 64-bit AVX2 CPU and a Vulkan 1.2+ GPU · AU on macOS only, LV2 on Linux"
formats: [VST3, AU, AAX, LV2, Standalone]
price_usd: 149
price_eur: 149
price_model: paid
price_note: "$149 / €149 list on anukari.com · one-time purchase, three devices per licence · 7-day free trial (full version, email activation) · 1.1 was a free update for owners"
difficulty: advanced
difficulty_reason: "Presets play straight away, but building your own means wiring masses, springs, exciters and mics together in a 3D editor."
first_release: "2025-05"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.1 released 10 Nov 2026 (download page shows 1.1.4); 1.0 left beta in June 2026"
added: 2026-12-08
differentiators:
  - text: "You build each instrument yourself in a 3D editor from masses, springs, mallets, bows and virtual mics, and watch the structure move as it plays."
    vs: &peers [aas-chromaphone-3, aas-string-studio-vs-3, audio-modeling-swam-percussion-designer, baby-audio-atoms, expressive-e-imagine, expressive-e-noisy-2, korg-prophecy, madrona-labs-kaivo, physical-audio-preparation-2, physical-audio-tetrad, rhizomatic-plasmonic, soule-dsp-resonarium, tabs-labs-sculptor, horror-engine, crodr, punk-labs-onetrick-chonk, cardamomflower-koipond]
  - text: "Also an effect: audio input can excite the structures, and 17 kinds of FX (reverb to vocoder) can be wired inside a preset."
    vs: *peers
  - text: "Runs on Linux as standalone, VST3 and LV2, as well as on macOS and Windows."
    vs: *peers
  - text: "Resonators (strings, bars, plates, membranes, tubes, bells) can be struck, bowed or blown through a mouthpiece and wired into mass-spring structures."
    vs: *peers
keywords:
  - k: experimental
    why: "Open-ended building blocks rather than a fixed synth layout; results come from the physics you set up."
  - k: visual
    why: "Every instrument is a 3D scene you see and edit, animated as it sounds."
  - k: chaotic
    why: "Coupled masses and springs can swing, bounce and collide unpredictably."
  - k: evolving
    why: "Physical motion keeps sounds shifting over time, helped by LFOs and the Modulosphere."
  - k: playful
    why: "Building contraptions and hearing what they do is the core of using it."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://anukari.com/
links:
  - label: Developer
    url: https://anukari.com/
  - label: Features & FAQ
    url: https://anukari.com/features
  - label: User manual
    url: https://anukari.com/manual
  - label: Free trial
    url: https://anukari.com/try-for-free
  - label: Devlog
    url: https://anukari.com/blog/devlog
images:
  - src: /images/tools/anukari/interface.webp
    alt: "Anukari's editor with a 3D instrument of a plate, a bell, mallets and mics, the object palette, a keyboard and the parameter panel"
    source: "Image: Anukari"
    permission: "official press kit, https://anukari.com/press, downloaded 2026-12-08"
  - src: /images/tools/anukari/resonator-plate.webp
    alt: "Anukari 3D view of a plate resonator played by a bow, with mics and links against a sky backdrop"
    source: "Image: Anukari"
    permission: "official site, https://anukari.com/, downloaded 2026-12-08"
  - src: /images/tools/anukari/wall-of-sound.webp
    alt: "Anukari 3D view of a large grid of masses, springs and speaker-like oscillators"
    source: "Image: Anukari"
    permission: "official site, https://anukari.com/, downloaded 2026-12-08"
demos:
  - title: "What is a 3D physics synthesizer? Physical modeling with Anukari"
    youtube_id: "yDyAt3pBQKI"
    source: "Anukari 3D Physics Synthesizer (YouTube)"
    official: true
  - title: "How to build a physics synth | Anukari Quickstart"
    youtube_id: "ODrfL2IRGSU"
    source: "Anukari 3D Physics Synthesizer (YouTube)"
    official: true
  - title: "Anukari 1.1: Strings, Tubes, Wind, and 1,000+ New Presets"
    youtube_id: "eS5KkCLxFXU"
    source: "Anukari 3D Physics Synthesizer (YouTube)"
    official: true
  - title: "Spiderweb gong chill time | Anukari physical modeling synth"
    youtube_id: "nnCGWQyCLtg"
    source: "Anukari 3D Physics Synthesizer (YouTube)"
    official: true
  - title: "You've Never Seen a Synth Like This"
    youtube_id: "d2RF2CCvwJc"
    source: "Plugin Boutique (YouTube)"
mentions:
  - outlet: "Synthtopia"
    title: "New Anukari Synthesizer Based On Principals Of Newtonian Physics (Sneak Preview)"
    url: https://synthtopia.com/content/2023/06/15/new-anukari-synthesizer-based-on-principals-of-newtonian-physics-sneak-preview
    date: "2023-06"
    note: "Early preview."
  - outlet: "Synthtopia"
    title: "Anukari 3D Physics Synthesizer Now Available As Public Beta"
    url: https://www.synthtopia.com/content/2025/05/02/anukari-3d-physics-synthesizer-now-available-as-public-beta/
    date: "2025-05"
    note: "Public beta news."
  - outlet: "CDM"
    title: "3D masses, springs, soundmakers: Anukari physics-based instrument"
    url: https://cdm.link/anukari-physics-based-instrument/
    date: "2025-05"
    note: "Beta feature."
  - outlet: "Sound On Sound"
    title: "Anukari's 3D Physics Synthesizer now available"
    url: https://www.soundonsound.com/news/anukaris-3d-physics-synthesizer-now-available
    date: "2025-05"
    note: "Beta news."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/ywwYfhGbDp
      note: "Linked from anukari.com; has a #linux channel"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@anukarimusic
used_by: []
---

## Summary
A synth and effect built on a real-time 3D physics simulation: you build an instrument from masses, springs, mallets, bows, plectrums and virtual microphones, then play it and hear what the physics does. Resonating strings, plates, tubes and bells, a mouthpiece to blow into them, LFOs, macros and full MPE extend it, and audio input turns any structure into an effect. Over 1,300 presets; for sound designers and experimenters who like to build their own sounds.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Testimonials on anukari.com (Mick Gordon, Cylob, Mike Schapiro, Andrew Huang's MIDI Innovation Award video) are praise quotes, not evidence of use in released work; used_by left empty.
- MusicTech 1.0 review ("Anukari is a unique modelling synth that dares to be different…") returned 403; not read, so not listed. Add with date once checked.
- Exact date of 1.1.4 not found; last_update uses the 1.1 release (10 Nov 2026).
- Plugin Boutique sells it (product 17641); list price there not checked, so no store link added.
- Anukari won the 2026 MIDI Innovation Awards (Commercial), per the developer's homepage; not confirmed on midi.org.
- First release is the paid public beta (May 2025); 1.0 in June 2026.

## History
- 2026-12-08 created and published by Claude from the scout queue; filed under Physical modelling: the developer calls it a "3D physical modeling synthesizer" built from masses and springs.
- 2026-12-08 differentiators re-checked against new shelf peers (aas-chromaphone-3, aas-string-studio-vs-3, audio-modeling-swam-percussion-designer, madrona-labs-kaivo, rhizomatic-plasmonic, soule-dsp-resonarium) after merging main; still hold (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (korg-prophecy); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (physical-audio-preparation-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tabs-labs-sculptor); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peers (physical-audio-tetrad); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (aas-chromaphone-3); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (horror-engine, crodr, punk-labs-onetrick-chonk, cardamomflower-koipond); still hold, `vs` updated (Claude).
