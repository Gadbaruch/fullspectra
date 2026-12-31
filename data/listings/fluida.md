---
schema_version: 14
name: Fluida
slug: fluida
developer: brummer10
category: instruments/sample-based/samplers
platforms:
  - Linux
  - Windows
platforms_note: 64-bit Linux and 64-bit Windows, LV2 only, so it needs a host that loads LV2 · no macOS build · packaged for several Linux distributions
formats:
  - LV2
price_usd: 0
price_model: open-source
price_note: Free; ready-made downloads on the GitHub releases page, source under GPL-2.0 (28 Dec 2026). SoundFonts come from elsewhere.
licence: GPL-2.0
difficulty: beginner
difficulty_reason: Load a SoundFont, pick a preset and play; you do have to find the SoundFonts.
first_release: 2020-11
first_release_confidence: high
last_update: 2026-11
last_update_note: v0.9.6, 2 Nov 2026 (GitHub releases)
added: 2026-12-28
peers_checked: 2026-12-31
keywords:
  - k: lightweight
    why: A small panel around the FluidSynth engine.
  - k: minimal
    why: One window of knobs and a second for channels.
  - k: hands-on
    why: Envelope, filter and effects are on knobs and MIDI controllers.
differentiators:
  - text: Puts FluidSynth inside a DAW as an instrument, with a window of its own instead of a command line.
  - text: A channel page gives each of the 16 MIDI channels its own preset, so one copy can play a whole arrangement.
  - text: Reverb, chorus, envelope and filter are on the panel, and the filter and envelope answer to standard MIDI controllers.
tags:
  - open-source
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-28
url: https://github.com/brummer10/Fluida.lv2
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/brummer10/Fluida.lv2
  - label: Downloads (GitHub releases)
    url: https://github.com/brummer10/Fluida.lv2/releases
images:
  - src: /images/tools/fluida/ui.webp
    alt: "Fluida: a preset menu and tuning menu over reverb, chorus, envelope, filter and master knobs, with a keyboard at the bottom"
    source: "Image: brummer10 (GitHub)"
    permission: official repository screenshot, https://github.com/brummer10/Fluida.lv2 (Fluida.png), downloaded 2026-12-28
  - src: /images/tools/fluida/channels.webp
    alt: "Fluida’s channel page: sixteen MIDI channels, each with its own preset menu"
    source: "Image: brummer10 (GitHub)"
    permission: official repository screenshot, https://github.com/brummer10/Fluida.lv2 (Fluida_Channel_matrix.png), downloaded 2026-12-28
demos: []
mentions: []
community: {}
used_by: []
---

## Summary
A free plug-in that plays SoundFonts, the sample banks behind many General MIDI sounds. It wraps the FluidSynth engine in a small window with presets, effects and a keyboard, for Linux and Windows hosts that load LV2. For anyone who wants quick pianos, strings and drums in a session.
