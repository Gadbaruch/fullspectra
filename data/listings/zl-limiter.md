---
schema_version: 14
name: "ZL Limiter"
slug: "zl-limiter"
developer: "ZL Audio"
category: "effects/dynamics/limiters-clippers"
platforms:
  - "macOS"
  - "Windows"
  - "Linux"
formats:
  - "VST3"
  - "AU"
  - "LV2"
price_usd: 0
price_model: "open-source"
price_note: "Free download from the project’s installation page; open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: "intermediate"
difficulty_reason: "Gain and ceiling are simple; the two-stage timing and metering need some mastering knowledge."
first_release: "2026-10"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "Version 0.1.1, 30 Dec 2026 (GitHub releases)"
added: 2027-01-02
keywords:
  - k: "visual"
    why: "Input, output and gain reduction scroll past as one graph."
  - k: "transparent"
    why: "Meant to control peaks and protect transients."
  - k: "detailed"
    why: "Separate timing for peaks and for sustained level, plus full loudness readings."
differentiators:
  - text: "Open source, with ready-made Linux builds for Intel and ARM as well as Mac and Windows."
  - text: "Two stages: lookahead and recovery catch the peaks, and a slower attack and release handle sustained level."
  - text: "Stereo Delta sets how far gain reduction may differ between left and right."
  - text: "Loudness, loudness range, true peak and phase correlation are shown beside the waveform."
tags: []
industry_use: "none found"
risk_label: "use at your own risk"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by:
  - "claude"
approved_on: 2027-01-02
url: "https://zl-audio.github.io/plugins/zllimiter/installation/"
stores: []
links:
  - label: "Download"
    url: "https://zl-audio.github.io/plugins/zllimiter/installation/"
  - label: "Manual"
    url: "https://zl-audio.github.io/plugins/zllimiter/manual/"
  - label: "Source code (GitHub)"
    url: "https://github.com/ZL-Audio/ZLLimiter"
images:
  - src: "/images/tools/zl-limiter/ui.webp"
    alt: "ZL Limiter: a scrolling waveform with gain reduction in red, timing knobs below and loudness readings on the right"
    source: "Image: ZL Audio"
    permission: "official site, https://zl-audio.github.io/plugins/zllimiter/manual/, downloaded 2027-01-02"
demos:
  - title: "ZL Limiter: Free and Open-source Mastering Limiter Plugin"
    youtube_id: "Lego37TvBmA"
    source: "Luyu Liu (YouTube)"
    official: true
mentions:
  - outlet: "Gearnews"
    title: "ZL Limiter, ClassicQlite, simpleTapeStop: Free Plugins of the Week"
    url: "https://www.gearnews.com/zl-limiter-free-plugins/"
    date: "2026-11"
    note: "Lists its features among three free plug-ins of the week."
community:
  places:
    - type: "GitHub Discussions"
      status: "official"
      url: "https://github.com/ZL-Audio/ZLLimiter/discussions"
  channels: []
used_by: []
---

## Summary
A free, open-source limiter for raising the level of a mix without letting peaks through. It limits true peaks, oversamples up to 32 times and can add dither on export, with the waveform and loudness on screen the whole time. For finishing tracks, and for seeing what a limiter is doing.
