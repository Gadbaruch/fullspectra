---
schema_version: 14
name: ToneShiftEQ
slug: toneshifteq
developer: brummer10
category: effects/eq-filter
platforms:
  - Linux
  - Windows
platforms_note: "64-bit Linux: LV2, CLAP, VST3, an AppImage and a standalone app that needs JACK · 64-bit Windows: CLAP and VST3 · no macOS build"
formats:
  - VST3
  - CLAP
  - LV2
  - Standalone
price_usd: 0
price_model: open-source
price_note: Free; ready-made downloads on the GitHub releases page, source under the BSD 3-Clause licence (28 Dec 2026)
licence: BSD-3-Clause
difficulty: intermediate
difficulty_reason: Drawing a curve is quick; the two engines and per-band dynamics need some EQ know-how.
first_release: 2026-07
first_release_confidence: high
last_update: 2026-10
last_update_note: v1.3.0, 8 Oct 2026 (GitHub releases)
added: 2026-12-28
peers_checked: 2026-12-29
keywords:
  - k: visual
    why: You can draw the curve straight onto the live spectrum.
  - k: transparent
    why: Meant for corrective work, without adding colour.
  - k: lightweight
    why: A light engine for recording and live use.
differentiators:
  - text: Hold Ctrl and draw a curve on the spectrum, and the nearest of its 12 bands move to follow it.
  - text: Reads and writes Equalizer APO files, and rebuilds an impulse response as 12 editable bands.
  - text: "Two engines behind one panel: convolution for mixing and mastering, and light biquad filters for live use."
  - text: One window can show the spectra of up to 12 copies in a session (CLAP and VST3).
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
url: https://github.com/brummer10/ToneShiftEQ
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/brummer10/ToneShiftEQ
  - label: Downloads (GitHub releases)
    url: https://github.com/brummer10/ToneShiftEQ/releases
  - label: Manual
    url: https://github.com/brummer10/ToneShiftEQ/blob/main/Manual.md
images:
  - src: /images/tools/toneshifteq/ui.webp
    alt: "ToneShiftEQ: twelve coloured bands over input and output spectra, with a tilted threshold line and the selected band’s frequency, gain and Q knobs below"
    source: "Image: brummer10 (GitHub)"
    permission: official repository screenshot, https://github.com/brummer10/ToneShiftEQ (ToneShiftEQ.png), downloaded 2026-12-28
demos: []
mentions: []
community:
  places:
    - type: Forum
      status: unofficial
      url: https://discourse.ardour.org/t/toneshifteq-v0-3-0-first-public-release/113447
      note: Release thread on the Ardour forum, started by the developer
  channels: []
used_by: []
---

## Summary
A free 12-band equalizer for Linux and Windows. Drag bands or draw the curve you want on a live spectrum, and let any band react to level like a compressor. It also runs as an app of its own. For Linux producers and engineers who want a dynamic EQ with open code.
