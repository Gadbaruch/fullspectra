---
schema_version: 14
name: "ZL Equalizer 2"
slug: zl-equalizer-2
developer: "ZL Audio"
category: effects/eq-filter
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 12 or later with Metal, Windows 10 or later, Linux builds made on Ubuntu 24.04; Intel and ARM builds for all three · Audio Unit on Mac, LV2 on Windows and Linux · the installers are not notarized"
formats: [VST3, AU, LV2]
price_usd: 0
price_model: open-source
price_note: "Free download from the project's installation page; open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "Drag bands on a graph to start; the filter structures and dynamic settings take some reading."
first_release: "2025-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.4.2, 9 Nov 2026 (GitHub releases)"
added: 2026-12-17
keywords:
  - k: visual
    why: "Bands are dragged on a live spectrum that also marks where two signals collide."
  - k: transparent
    why: "Filters designed to keep their analog-style shape up to the highest frequencies."
  - k: detailed
    why: "Up to 24 bands, each with its own type, slope, stereo placement and dynamics."
differentiators:
  - text: "Six filter structures to choose from, from a plain minimum-phase EQ to matched, mixed and zero phase."
  - text: "Any of its 24 bands can react to level, with its own threshold, attack, release and side-chain filter."
  - text: "Matches the overall tone of one sound to another, and highlights where the side-chain signal overlaps yours."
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
url: https://zl-audio.github.io/plugins/zlequalizer2/installation/
stores: []
links:
  - {label: "Download", url: "https://zl-audio.github.io/plugins/zlequalizer2/installation/"}
  - {label: "Manual", url: "https://zl-audio.github.io/plugins/zlequalizer2/manual/"}
  - {label: "Installation help", url: "https://zl-audio.github.io/help/plugin_installation/"}
  - {label: "Source code (GitHub)", url: "https://github.com/ZL-Audio/ZLEqualizer"}
images:
  - src: /images/tools/zl-equalizer-2/screen-1.webp
    alt: "ZL Equalizer 2: an EQ curve over a live spectrum with red collision zones, and one dynamic high-shelf band open below"
    source: "Image: ZL Audio"
    permission: "official site, https://zl-audio.github.io/images/zlequalizer2/dark_crop.jpg, downloaded 2026-12-17"
demos:
  - {title: "ZL Equalizer 2: Free and Open-source Dynamic Equalizer Plugin", youtube_id: "VzmNqjWfE2Y", source: "Luyu Liu (YouTube)", official: true}
  - {title: "A FREE OPEN SOURCE EQ THAT'S GOOD? Z L EQUALIZER 2", youtube_id: "ualIekYK2ug", source: "Studio Life (YouTube)", official: false}
  - {title: "ZL Equalizer 2: The Free FabFilter Pro-Q 3 Alternative (Full Review)", youtube_id: "eQu-0Yz-blw", source: "CoinxDaProducer (YouTube)", official: false}
  - {title: "ZL Equalizer 2 - Revisión en Español", youtube_id: "ynEU9diVgII", source: "Alonso Ararat (YouTube)", official: false}
mentions:
  - {outlet: "Bedroom Producers Blog", title: "ZL Equalizer 2 is a new FREE alternative to FabFilter Pro-Q", url: "https://bedroomproducersblog.com/2025/11/14/zl-equalizer-2/", date: "2025-11", note: "News of the second version, which the site sets beside a well-known paid EQ."}
community:
  places:
    - {type: GitHub Discussions, status: official, url: "https://github.com/ZL-Audio/ZLEqualizer/discussions"}
  channels: []
used_by: []
---

## Summary
A free, open-source equalizer with up to 24 bands, each of which can be static or react to the level of the sound. Drag points on a live spectrum, choose how each band treats the stereo field, and pick the filter structure for the whole plug-in. It's for mixing on any of the three desktop systems.
