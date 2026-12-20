---
schema_version: 14
name: Futureboard Studio
slug: futureboard-studio
developer: Futureboard
category: workstations/full-daws
platforms:
  - Windows
  - macOS
  - Linux
platforms_note: Windows x64 installer · universal macOS DMG (Apple Silicon and Intel) · Linux AppImage and .deb · pre-alpha beta builds; ASIO only in the Professional Edition
formats:
  - Standalone
price_usd: 0
price_model: freemium
price_note: The Community Edition is free and open source (MIT), with beta installers on the GitHub releases page (read 19 Dec 2026). A separately licensed Professional Edition adds ASIO and other features; its price was not read.
licence: "Community Edition: MIT · Professional Edition: commercial licence"
difficulty: advanced
difficulty_reason: A full recording, editing and mixing DAW with routing, buses and plug-in hosting, in a pre-alpha state where features and project formats still change.
first_release: 2026-08
first_release_confidence: medium
last_update: 2026-11
last_update_note: Version 2026.11.1-beta2.0.0, 12 Nov 2026 (GitHub releases)
added: 2026-12-19
peers_checked: 2026-12-20
keywords:
  - k: linear
    why: A timeline DAW with audio, MIDI, bus and folder tracks, takes, markers and automation lanes.
  - k: detailed
    why: Piano roll with controller lanes, a spectrogram view, PFL/AFL listening and a performance monitor.
  - k: experimental
    why: A young pre-alpha DAW that its makers say still has breaking changes.
differentiators:
  - text: Written in Rust with a GPU-rendered interface built on GPUI; only the built-in plug-ins' editors use web views.
  - text: Hosts VST3, CLAP, VST2 and AU plug-ins out of process, with ARA 2 support.
  - text: "Audio repair is built in: noise reduction, de-click, de-hum and spectral repair, next to stem extraction and tempo and key detection."
  - text: Its interface is translated into Thai, Japanese, Simplified Chinese and Lao as well as English.
tags:
  - open-source
  - experimental
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-19
url: https://github.com/futureboard/futureboard-studio/releases
stores: []
links:
  - label: Futureboard Studio Community Edition (free, GitHub releases)
    url: https://github.com/futureboard/futureboard-studio/releases
  - label: Developer
    url: https://futureboard.studio
  - label: Source code (GitHub)
    url: https://github.com/futureboard/futureboard-studio
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/Mx2BWRmwSA
    - type: GitHub Issues
      status: official
      url: https://github.com/futureboard/futureboard-studio/issues
used_by: []
images:
  - src: /images/tools/futureboard-studio/ui-1.webp
    alt: Arrangement with coloured audio tracks above a docked mixer with a channel strip per track
    source: "Image: Futureboard"
    permission: official GitHub README (packages/assets/new_screenshots/workspace.webp), https://github.com/futureboard/futureboard-studio, 2026-12-19
  - src: /images/tools/futureboard-studio/ui-2.webp
    alt: Mixer window with inserts, sends, pan and faders for each channel
    source: "Image: Futureboard"
    permission: official GitHub README (packages/assets/new_screenshots/mixer.webp), https://github.com/futureboard/futureboard-studio, 2026-12-19
  - src: /images/tools/futureboard-studio/ui-3.webp
    alt: Audio Repair window over a spectrogram, with noise reduction, de-click and de-hum controls
    source: "Image: Futureboard"
    permission: official GitHub README (packages/assets/new_screenshots/audio-repair.webp), https://github.com/futureboard/futureboard-studio, 2026-12-19
---

## Summary
Futureboard Studio is a desktop DAW for recording, arranging and mixing, written in Rust by a Thai developer and built in the open. It has audio, MIDI, instrument, bus and folder tracks, a piano roll, a mixer with sends and a Control Room path, built-in instruments and effects, and hosts third-party plug-ins. The free Community Edition is MIT-licensed; it's for people happy to try a pre-alpha DAW and report what breaks.
