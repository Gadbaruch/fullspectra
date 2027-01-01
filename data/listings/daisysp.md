---
schema_version: 14
name: DaisySP
slug: daisysp
developer: Electrosmith
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
- iOS
- Android
platforms_note: C++ source you build yourself · made first for Electrosmith’s Daisy boards, and also meant for plug-ins, phone apps and VCV Rack modules
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (MIT)
licence: MIT
difficulty: expert
difficulty_reason: You write C++, and usually load it onto a small circuit board.
first_release: 2020-03
first_release_confidence: medium
last_update: 2024-01
last_update_note: v1.0.0, 8 January 2024 (GitHub releases); the code was last changed in September 2026
added: &id001 2027-01-01
keywords:
- k: low-level
  why: You call each block once per sample from C++.
- k: modular
  why: Oscillators, filters and effects are small parts you join in code.
- k: lightweight
  why: Small enough to run on a circuit board.
differentiators:
- text: Written for the Daisy, a small board used in pedals and synth modules, but the same code also works in plug-ins and apps.
- text: 'Has ready drum voices: analog and synthetic bass drum and snare, and hi-hat.'
- text: Covers plucked strings, resonators and other physical models, as well as FM and a granular player.
- text: Free for closed-source products under MIT; a few LGPL parts live in a separate library.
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
approved_on: *id001
url: https://github.com/daisyaudio/DaisySP
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/daisyaudio/DaisySP
- label: Daisy boards
  url: https://daisy.audio
- label: Example programs
  url: https://github.com/electro-smith/DaisyExamples
images: []
demos:
- title: How to Play Audio Out of the Daisy (DaisyDuino)
  youtube_id: He9yUlpQ9B8
  source: Daisy (YouTube)
  official: true
- title: Electro-Smith Daisy Seed Oscillator with MIDI, frequency control, LFO, and wave select
  youtube_id: T7BeMALjfKM
  source: Dan Steeby (YouTube)
  official: false
- title: Basic 2 oscillators drone synth using Daisy Seed from Electro Smith
  youtube_id: 0pCuyUAaQdU
  source: Thomas COIN (YouTube)
  official: false
mentions: []
community:
  places:
  - type: Discord
    status: official
    url: https://discord.gg/ByHBnMtQTR
  - type: Forum
    status: official
    url: https://forum.electro-smith.com/
  channels:
  - label: YouTube
    url: https://www.youtube.com/@daisy_audio
  - label: Instagram
    url: https://www.instagram.com/daisy.audio_/
  - label: Facebook
    url: https://www.facebook.com/electrosmithco
used_by: []
---

## Summary
DaisySP is a C++ library of sound building blocks: oscillators, filters, drums, envelopes and effects. It was made for Daisy, a board for building your own pedals and synths, and can be used in plug-ins too. For programmers who want to make an instrument without writing every part from scratch.
