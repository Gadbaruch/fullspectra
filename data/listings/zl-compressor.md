---
schema_version: 14
name: "ZL Compressor"
slug: zl-compressor
developer: "ZL Audio"
category: effects/dynamics
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 12 or later with Metal, Windows 10 or later, Linux builds made on Ubuntu 24.04; Intel and ARM builds for all three · Audio Unit on Mac, LV2 on Windows and Linux · the installers are not notarized"
formats: [VST3, AU, LV2]
price_usd: 0
price_model: open-source
price_note: "Free download from the project's installation page; open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "The main knobs are standard; the four directions and the side-chain section need some compressor knowledge."
first_release: "2025-06"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "Version 0.6.1, 28 Sep 2026 (GitHub releases)"
added: 2026-12-17
keywords:
  - k: visual
    why: "Shows the level before and after and the gain reduction, scrolling together in one window."
  - k: transparent
    why: "The Clean style is described as precise control with little colour of its own."
  - k: detailed
    why: "Separate controls for knee, curve, pump, smoothing, hold, range and RMS behaviour."
differentiators:
  - text: "One switch turns it from compressor to expander or to upward versions of both."
  - text: "Four styles: Clean, Classic, Optical and Vocal, which differ in feedback or feedforward design and in how attack and release move."
  - text: "An 8-band EQ on the side-chain, drawn as a graph, decides which frequencies set it off."
  - text: "Open source, with ready-made Linux builds for Intel and ARM as well as Mac and Windows."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://zl-audio.github.io/plugins/zlcompressor/installation/
stores: []
links:
  - {label: "Download", url: "https://zl-audio.github.io/plugins/zlcompressor/installation/"}
  - {label: "Manual", url: "https://zl-audio.github.io/plugins/zlcompressor/manual/"}
  - {label: "Installation help", url: "https://zl-audio.github.io/help/plugin_installation/"}
  - {label: "Source code (GitHub)", url: "https://github.com/ZL-Audio/ZLCompressor"}
images:
  - src: /images/tools/zl-compressor/screen-1.webp
    alt: "ZL Compressor: level history with the gain reduction in pink and the compression curve in orange, above the threshold, ratio and timing controls"
    source: "Image: ZL Audio"
    permission: "official site, https://zl-audio.github.io/plugins/zlcompressor/manual/, downloaded 2026-12-17"
demos:
  - {title: "ZL Compressor: Free and Open-source Compressor Plugin", youtube_id: "WDxXEAfy4rg", source: "Luyu Liu (YouTube)", official: true}
  - {title: "ZL Audio「ZL Compressor」(Japanese)", youtube_id: "PJDnY7VW8D0", source: "DTMer_info (YouTube)", official: false}
mentions:
  - {outlet: "Bedroom Producers Blog", title: "ZL Audio just released ZL Compressor dynamics plugin for free", url: "https://bedroomproducersblog.com/2025/06/26/zl-audio-zl-compressor/", date: "2025-06", note: "News of the first release, with its four styles and side-chain EQ."}
community:
  places:
    - {type: GitHub Discussions, status: official, url: "https://github.com/ZL-Audio/ZLCompressor/discussions"}
  channels: []
used_by: []
---

## Summary
A free, open-source dynamics plug-in that can compress, expand or do either in the upward direction. The screen shows the incoming level, the result and the gain reduction as they happen, with a clipper after the main stage. It's for people who want to see what their dynamics settings do.
