---
schema_version: 14
name: ZL Spectrum Equalizer
slug: zl-spectrum-equalizer
developer: ZL Audio
category: effects/eq-filter
platforms:
  - macOS
  - Windows
  - Linux
formats:
  - VST3
  - AU
  - LV2
price_usd: 0
price_model: open-source
price_note: Free download from the project’s installation page; open source (AGPL-3.0)
licence: AGPL-3.0
difficulty: advanced
difficulty_reason: Drag bands to start, but the spectral settings (resolution, smoothing, skew, gate) assume you know dynamics.
first_release: 2026-07
first_release_confidence: high
last_update: 2026-11
last_update_note: Version 0.1.2, 9 Nov 2026 (GitHub releases)
added: 2026-12-28
peers_checked: 2026-12-28
keywords:
  - k: detailed
    why: Works on narrow resonances inside each band.
  - k: visual
    why: Bands are dragged on a live spectrum that marks where signals collide.
  - k: transparent
    why: Linear-phase bands change level without shifting phase.
differentiators:
  - text: A dynamic band here acts on each resonance inside its range, not on the band as a whole as in ZL Equalizer 2.
  - text: Up to 24 linear-phase bands, with 10 filter types and a stereo placement for each.
  - text: Attack and release can be skewed by frequency, so lows and highs react at different speeds.
  - text: Free and open source, with ready-made builds for Intel and ARM on Mac, Windows and Linux.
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
url: https://zl-audio.github.io/plugins/zlspeceq/installation/
stores: []
links:
  - label: Download
    url: https://zl-audio.github.io/plugins/zlspeceq/installation/
  - label: Manual
    url: https://zl-audio.github.io/plugins/zlspeceq/manual/
  - label: Source code (GitHub)
    url: https://github.com/ZL-Audio/ZLSpectrumEqualizer
images:
  - src: /images/tools/zl-spectrum-equalizer/ui.webp
    alt: "ZL Spectrum Equalizer: a jagged gain curve following resonances over a live spectrum, with a dynamic high-shelf band’s controls open below"
    source: "Image: ZL Audio"
    permission: official site, https://zl-audio.github.io/images/zlspeceq/dark_crop.jpg, downloaded 2026-12-28
demos:
  - title: "ZL Spectrum Equalizer: Free and Open-source Spectrum Equalizer Plugin"
    youtube_id: qp_mmVIGBcc
    source: Luyu Liu (YouTube)
    official: true
  - title: ZL Spectrum Equalizer is incredibly powerful!
    youtube_id: IS0d4aVv0Q4
    source: unfa (YouTube)
    official: false
  - title: BEST Alternative Equalizer & Spectrum EQ from ZL Audio [FREE!]
    youtube_id: HzcCvOZTBX0
    source: Jeffy G (YouTube)
    official: false
mentions: []
community: {}
used_by: []
---

## Summary
A free, open-source equalizer that works on the spectrum itself. Set up to 24 bands, and any of them can watch for resonances inside its range and turn down only those. For mixers who want to tame harshness or make room between two tracks, and don’t mind some latency.
