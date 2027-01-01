---
schema_version: 14
name: "Beamer"
slug: beamer
developer: "Helpermedia"
category: code/plugin-app-frameworks
platforms: [macOS, iOS]
platforms_note: "Builds VST3 and Audio Units on Mac (Apple silicon) and AUv3 for iOS, tested only in the simulator so far; Windows is planned"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: expert
difficulty_reason: "Needs Rust, plus web skills for the interface."
first_release: "2026-01"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Last change on 29 December 2026; v0.2.4 is from July (GitHub)"
added: 2026-12-30
peers_checked: 2027-01-01
keywords:
  - k: low-level
    why: "You write the sound processing in Rust."
  - k: visual
    why: "Interfaces are web pages, in React, Svelte or plain HTML."
  - k: high-level
    why: "Macros write the host and preset-saving code for you."
differentiators:
  - text: "Joins sound code in Rust with an interface made as a web page."
  - text: "Builds Audio Units as well as VST3 from Rust, including AUv3."
  - text: "Can wrap a plug-in as its own iOS app, for now in the simulator only."
  - text: "Mac only today: Windows support is planned, not finished."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/helpermedia/beamer
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/helpermedia/beamer
images:
  - src: /images/tools/beamer/ui.webp
    alt: "Beamer’s example compressor: a curve display with threshold, ratio and attack knobs"
    source: "Image: Helpermedia"
    permission: "official GitHub repository, https://github.com/helpermedia/beamer (an example plug-in made with it), 2026-12-30"
demos: []
mentions: []
used_by: []
---

## Summary
A framework for making audio plug-ins. You write the sound part in Rust and the interface with web tools, and it handles the plug-in formats, parameters and saving. For Mac developers who know Rust and the web better than C++.
