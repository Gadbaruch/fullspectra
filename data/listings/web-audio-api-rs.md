---
schema_version: 14
name: "web-audio-api-rs"
slug: web-audio-api-rs
developer: "Otto Rottier"
category: code/web-audio-libraries
platforms: [macOS, Windows, Linux, Android]
platforms_note: "Rust library (crate “web-audio-api”); browser output is experimental"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: expert
difficulty_reason: "You write Rust and need to know how audio graphs work."
first_release: "2021-01"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "v1.8.0, 12 November 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2027-01-02
keywords:
  - k: low-level
    why: "You connect audio nodes in code."
  - k: modular
    why: "Sources, filters and outputs join in a graph."
  - k: real-time
    why: "Plays straight to the sound card."
differentiators:
  - text: "Takes the browser’s Web Audio system out of the browser, for desktop apps and command-line tools."
  - text: "Written in Rust, and stays close to the official Web Audio standard, with names changed to suit Rust."
  - text: "A sister project brings it to Node.js, so JavaScript can use it without a browser."
  - text: "Reads common audio files itself, including MP3, FLAC, AAC, Ogg and WAV."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/orottier/web-audio-api-rs
stores: []
links:
  - label: "Developer"
    url: https://github.com/orottier/web-audio-api-rs
  - label: "Documentation"
    url: https://docs.rs/web-audio-api/
  - label: "Node.js version"
    url: https://github.com/ircam-ismm/node-web-audio-api
images: []
demos: []
mentions: []
used_by: []
---

## Summary
A Rust version of the Web Audio API, the sound system built into browsers. It gives programs outside the browser the same building blocks: sources, filters, gains and spatial panning joined in a graph. For Rust developers, and web audio developers moving to desktop.
