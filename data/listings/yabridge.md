---
schema_version: 14
name: "yabridge"
slug: yabridge
developer: Robbert van der Helm and contributors
category: workstations/plugin-hosts
platforms: [Linux]
platforms_note: "64-bit Linux with Wine Staging (tested with 9.21) · loads 32-bit and 64-bit Windows plug-ins · doesn't work with Flatpak versions of DAWs"
formats: [VST3, CLAP]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0 licence)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "Setup means installing Wine and running a command-line tool; after that plug-ins open like any other."
first_release: "2020-05"
first_release_confidence: high
last_update: "2024-11"
last_update_note: "Version 5.1.1, 4 Nov 2024 (GitHub releases); fixes for newer Wine versions are in the source but not yet released (Nov 2026)"
added: 2026-12-16
peers_checked: 2026-12-19
keywords:
  - k: transparent
    why: "Windows plug-ins show up in a Linux DAW as if they were native."
  - k: low-level
    why: "Set up from a terminal, with a text file for per-plug-in options."
  - k: lightweight
    why: "It has no window of its own; you only see the plug-ins it loads."
differentiators:
  - text: "Not a host with its own window: it makes Windows plug-ins appear inside the Linux DAW you already use."
  - text: "Loads Windows VST2, VST3 and CLAP plug-ins, including old 32-bit ones, through Wine."
  - text: "A command-line helper, yabridgectl, finds your Windows plug-ins and updates them all with one command."
  - text: "Can run several VST2 plug-ins in one shared process, so ones that talk to each other still can."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://github.com/robbert-vdh/yabridge
stores: []
links:
  - {label: "Developer (GitHub)", url: "https://github.com/robbert-vdh/yabridge"}
  - {label: "Releases", url: "https://github.com/robbert-vdh/yabridge/releases"}
images:
  - src: /images/tools/yabridge/screen-1.webp
    alt: "Bitwig Studio on Linux with several Windows plug-in windows open over the arrangement through yabridge"
    source: "Image: yabridge"
    permission: "official GitHub repo, https://github.com/robbert-vdh/yabridge (screenshot.png), downloaded 2026-12-16"
demos:
  - {title: "Windows VSTs On Linux With Yabridge", youtube_id: "u6J6nQyA3ug", source: "Interfacing Linux (YouTube)", official: false}
  - {title: "How to install Windows VST and CLAP plugins on Linux", youtube_id: "QTwbd6V7kw0", source: "Robert (YouTube)", official: false}
  - {title: "Yabridge Install windows VSTs on Linux", youtube_id: "1OCxlGaj100", source: "I use Devuan btw (YouTube)", official: false}
  - {title: "Linux for Music Production - Full Guide (DAWs, Wine/yabridge, Native Instruments / Kontakt, ...)", youtube_id: "F2MSx5kM3gY", source: "DaniMusiX (YouTube)", official: false}
mentions: []
community:
  places:
    - {type: Discord, status: official, url: "https://discord.gg/pyNeweqadf"}
  channels: []
used_by: []
---

## Summary
A bridge that lets Linux music software use plug-ins made for Windows. It runs each plug-in through Wine and presents it to the DAW like a native one, window included. It's for people who make music on Linux and need a plug-in that has no Linux version.
