---
schema_version: 14
name: Resonant Grand
slug: nefoxya-resonant-grand
developer: Nefoxya
category: instruments/real-instruments/keys
instrument:
  - piano
platforms:
  - macOS
  - Windows
platforms_note: Windows x64 with AVX2 and FMA · macOS 13 or later, Apple Silicon or Intel · the Mac version is not notarized by Apple, so macOS or your DAW may block it
formats:
  - VST3
  - AU
  - CLAP
  - Standalone
price_usd: 0
price_model: open-source
price_note: Free download on GitHub, no account needed
licence: MIT
difficulty: beginner
difficulty_reason: Pick one of 18 presets and play; the hammer and string controls are optional.
first_release: 2026-12
first_release_confidence: high
last_update: 2026-12
last_update_note: v12.1.0 (15 Dec 2026), which lowers CPU use
keywords:
  - k: realistic
    why: Models a concert grand from the hammer strike to the air under the lid.
  - k: detailed
    why: Felt, hammer mass, strike position and dampers can each be changed.
  - k: lightweight
    why: A small download with no sample library, though it works the CPU hard.
differentiators:
  - text: "You can rebuild the hammers: change their mass, felt and strike point, then read the contact time and peak force of the note you just played."
  - text: Ships with a studio app that records your playing, shows it on a piano roll and exports 24-bit WAV at up to 192 kHz.
  - text: Near, distant and under-soundboard microphones are part of the model, so you can move the listening position after recording.
  - text: Free and open source under the MIT licence, with the physics written up in its documentation.
tags:
  - open-source
industry_use: none found
url: https://github.com/cyrcule/ResonantGand
stores: []
links:
  - label: GitHub (download)
    url: https://github.com/cyrcule/ResonantGand
  - label: Listening room
    url: https://cyrcule.github.io/ResonantGand/
  - label: How the model works
    url: https://github.com/cyrcule/ResonantGand/blob/main/docs/en/physics.md
images:
  - src: /images/tools/nefoxya-resonant-grand/studio.webp
    alt: Resonant Grand main window with the Concert preset, acoustics knobs and a full keyboard
    source: "Image: Nefoxya"
    permission: official GitHub repository, https://github.com/cyrcule/ResonantGand, 2026-12-15
  - src: /images/tools/nefoxya-resonant-grand/hammers.webp
    alt: Resonant Grand hammer workshop with sliders for felt, mass, crown radius and strike position
    source: "Image: Nefoxya"
    permission: official GitHub repository, https://github.com/cyrcule/ResonantGand, 2026-12-15
  - src: /images/tools/nefoxya-resonant-grand/velocity.webp
    alt: Resonant Grand velocity curve editor above the keyboard
    source: "Image: Nefoxya"
    permission: official GitHub repository, https://github.com/cyrcule/ResonantGand, 2026-12-15
demos: []
mentions:
  - outlet: Synthtopia
    title: Free Physically-Modeled Concert Piano, Resonant Grand, For Mac & Windows
    url: https://www.synthtopia.com/content/2026/12/14/free-physically-modeled-concert-piano-resonant-grand-for-mac-windows/
    date: 2026-12
    note: Launch news with the main features listed.
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/cyrcule/ResonantGand/discussions
used_by: []
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-15
added: 2026-12-15
peers_checked: 2026-12-25
---

## Summary
A virtual concert grand that calculates its sound as you play instead of playing back recordings. It models the hammers, strings, soundboard and dampers, and runs as an app or inside a DAW. For pianists and producers who want a free grand piano they can adjust down to the felt.
