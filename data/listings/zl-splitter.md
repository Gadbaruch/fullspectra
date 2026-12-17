---
schema_version: 14
name: "ZL Splitter"
slug: zl-splitter
developer: "ZL Audio"
category: utilities/routing
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 12 or later with Metal, Windows 10 or later, Linux builds made on Ubuntu 24.04; Intel and ARM builds for all three · Audio Unit on Mac, LV2 on Windows and Linux · the installers are not notarized"
formats: [VST3, AU, LV2]
price_usd: 0
price_model: open-source
price_note: "Free download from the project's installation page; open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "The plug-in is simple, but you have to route its second output to another track in your DAW."
first_release: "2024-07"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 0.4.0, 7 Nov 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-17
keywords:
  - k: visual
    why: "Draws the two halves in different colours as a spectrum, level history or waveform."
  - k: minimal
    why: "One split type at a time, with a handful of controls for it."
  - k: transparent
    why: "Meant to divide a sound, not colour it: the crossover keeps a flat level response."
differentiators:
  - text: "Splits one sound in two inside a DAW track and sends each part to its own output, rather than carrying audio between apps."
  - text: "Separates the attack of a sound from its sustained part, by spectrum or by level."
  - text: "Also splits left from right, mid from side, or low from high, with an optional linear-phase crossover."
  - text: "A plug-in (VST3, AU and LV2), where most tools in this category are standalone apps or system drivers."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://zl-audio.github.io/plugins/zlsplitter/installation/
stores: []
links:
  - {label: "Download", url: "https://zl-audio.github.io/plugins/zlsplitter/installation/"}
  - {label: "Manual", url: "https://zl-audio.github.io/plugins/zlsplitter/manual/"}
  - {label: "Installation help", url: "https://zl-audio.github.io/help/plugin_installation/"}
  - {label: "Source code (GitHub)", url: "https://github.com/ZL-Audio/ZLSplitter"}
images:
  - src: /images/tools/zl-splitter/screen-1.webp
    alt: "ZL Splitter in transient/steady mode: a waveform with the transients in orange over the steady part in blue, and four controls on the left"
    source: "Image: ZL Audio"
    permission: "official site, https://zl-audio.github.io/plugins/zlsplitter/manual/, downloaded 2026-12-17"
demos:
  - {title: "ZL Splitter: Free and Open-source Audio Splitter Plugin", youtube_id: "-RVm9mbbQtA", source: "Luyu Liu (YouTube)", official: true}
  - {title: "Best Audio Splitter VST Plugin in 2024? ZL Splitter, ZL Audio", youtube_id: "mS9jVlSkwbI", source: "Plugin Librarian (YouTube)", official: false}
  - {title: "ZL Splitter (Russian)", youtube_id: "Z1tzoMHtwVc", source: "Эмфасиз (YouTube)", official: false}
mentions:
  - {outlet: "Bedroom Producers Blog", title: "ZL Audio releases FREE ZL Splitter plugin for macOS, Windows, and Linux", url: "https://bedroomproducersblog.com/2025/09/04/zl-splitter/", date: "2025-09", note: "News of version 0.2, listing its ways of splitting a sound."}
community:
  places:
    - {type: GitHub Discussions, status: official, url: "https://github.com/ZL-Audio/ZLSplitter/discussions"}
  channels: []
used_by: []
---

## Summary
A free, open-source plug-in that divides a sound into two parts and sends them to separate outputs: left and right, mid and side, low and high, or the attack and the sustain. You then process each part on its own track and let them add up again. It's for parallel processing on any DAW that supports multi-output effects.
