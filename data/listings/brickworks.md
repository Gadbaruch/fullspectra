---
schema_version: 14
name: Brickworks
slug: brickworks
developer: Orastron
category: code/audio-analysis-libraries
platforms:
  - macOS
  - Windows
  - Linux
  - iOS
  - Android
  - Web
platforms_note: Source code, no installer; the maker says “any platform”, and the examples build VST3 and LV2 plug-ins, a Web Audio page, Android and iOS apps, a command-line program and Daisy Seed firmware
formats:
  - Library
price_usd: 0
price_model: open-source
price_note: Free under GPL-3.0; a one-off €3,000 licence covers closed-source products (28 Dec 2026). Brickworks Pro algorithms are sold separately.
licence: GPL-3.0, or a paid commercial licence
difficulty: expert
difficulty_reason: You write C or C++ and connect the audio blocks yourself.
first_release: 2022-11
first_release_confidence: high
last_update: 2026-07
last_update_note: v1.4.3, 25 Jul 2026 (GitHub releases)
added: 2026-12-28
peers_checked: 2027-01-01
keywords:
  - k: low-level
    why: Single DSP blocks in C, such as filters, oscillators and envelopes.
  - k: modular
    why: Blocks are combined into your own effect or synth.
  - k: lightweight
    why: Header files you include in a project.
differentiators:
  - text: "Made for building sounds, not analysing them: over 50 blocks such as filters, oscillators, distortion, delay and reverb."
  - text: Plain header files with both C and C++ interfaces, plus an example project for nearly every block.
  - text: Free for open-source projects; closed-source ones pay once, €3,000 for the whole set.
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
url: https://www.orastron.com/algorithms#brickworks
stores: []
links:
  - label: Developer
    url: https://www.orastron.com/algorithms#brickworks
  - label: Source code (GitHub)
    url: https://github.com/Orastron/brickworks
images: []
demos: []
mentions: []
community: {}
used_by: []
---

## Summary
A set of small audio building blocks for programmers: filters, oscillators, envelopes, distortion, delay, reverb and more, ready to include in C or C++ code. Combine them to make an effect, a synth or the sound engine of a device. For developers who would rather assemble than write DSP from zero.
