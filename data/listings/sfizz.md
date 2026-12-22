---
schema_version: 14
name: "sfizz"
slug: sfizz
developer: "SFZTools"
category: instruments/sample-based/samplers
platforms: [macOS, Windows, Linux]
platforms_note: "Universal macOS build, Windows 7+ (32 and 64-bit), Linux packages for many distributions · the standalone is a JACK client for Linux users"
formats: [VST3, AU, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from the project's site; open source (BSD 2-Clause)"
licence: "BSD-2-Clause"
difficulty: intermediate
difficulty_reason: "Playing a file is simple; the sounds, and any editing, come from SFZ files you find or write yourself."
first_release: "2020-01"
first_release_confidence: medium
last_update: "2024-01"
last_update_note: "Plug-ins 1.2.3, 15 Jan 2024 (GitHub releases); the library code was still being changed in Dec 2026"
added: 2026-12-16
peers_checked: 2026-12-22
keywords:
  - k: lightweight
    why: "Streams samples from disk and frees the ones no longer in use."
  - k: minimal
    why: "A plain window that loads a file and shows what is in it."
  - k: low-level
    why: "Instruments are text files you can write and change by hand."
differentiators:
  - text: "Reloads an SFZ file while it plays, so you can edit an instrument in a text editor and hear each change."
  - text: "Its engine is also a C and C++ library under a permissive BSD licence, which other music software can build in."
  - text: "Reads SFZ instruments directly: all of version 1 of the format and part of version 2."
  - text: "Comes as an LV2 plug-in as well as VST3 and Audio Unit, with ready-made packages for many Linux distributions."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://sfztools.github.io/sfizz/
stores: []
links:
  - {label: "Developer", url: "https://sfztools.github.io/sfizz/"}
  - {label: "Downloads", url: "https://sfztools.github.io/sfizz/downloads/"}
  - {label: "Source code: plug-ins (GitHub)", url: "https://github.com/sfztools/sfizz-ui"}
  - {label: "Source code: library (GitHub)", url: "https://github.com/sfztools/sfizz"}
images:
  - src: /images/tools/sfizz/screen-1.webp
    alt: "sfizz with a piano loaded: file name, voice count and volume at the top, region and sample counts, and a keyboard"
    source: "Image: SFZTools"
    permission: "official repo, https://github.com/sfztools/sfizz-ui (screenshot.png), downloaded 2026-12-16"
demos:
  - {title: "Virtual Playing Orchestra + making a psytrance track (unfa live 2020-02-02)", youtube_id: "xvowEZqgflw", source: "unfa🇺🇦 (YouTube)", official: false}
  - {title: "sfizz! - new in Max 8.6", youtube_id: "gky1pNJD94w", source: "Cycling '74 (YouTube)", official: false}
  - {title: "Como instalar Salamander Grand Piano en Ardour utilizando sfizz", youtube_id: "RBNijB0o-h0", source: "Danilo Lujambio (YouTube)", official: false}
mentions: []
community:
  places:
    - {type: Discord, status: official, url: "https://discord.gg/3ArE9Mw"}
    - {type: GitHub Discussions, status: official, url: "https://github.com/sfztools/sfizz/discussions"}
  channels: []
used_by: []
---

## Summary
A free, open-source player for SFZ, a text-based format many free sampled instruments use. Load a file and play it from your DAW, or write the file yourself and hear the edits as you save. It's for people who collect or build SFZ instruments, on Linux especially.
