---
schema_version: 13
name: Glicol
slug: glicol
developer: Qichao Lan (chaosprint) and contributors
developer_note: "Developed during Qichao Lan's PhD at the University of Oslo (RITMO)"
category: code/live-coding
platforms: [Web]
platforms_note: "Main use: browser app at glicol.org (WebAssembly + AudioWorklet) · also an npm package, a Rust crate, a terminal (CLI) version and experimental VST and Bela builds"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Synth-like node syntax with in-browser docs and demos; deeper DSP work needs more knowledge, and the developer calls it highly experimental."
first_release: "2020"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Commits on 7 Dec 2026 (GitHub); last tagged version v0.13.5 (Apr 2024)"
added: 2026-12-07
differentiators:
  - text: "A graph-oriented language: chain nodes like synth modules and rewire them as they run."
    vs: &peers [extempore, gibber, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Written in Rust and compiled to WebAssembly; also a JS package and Rust library."
    vs: *peers
keywords:
  - k: live
    why: "A live coding language: nodes are reconnected while the audio runs."
  - k: low-level
    why: "Sample-accurate audio synthesis down to the DSP graph."
  - k: high-level
    why: "Also short sequencer and synth chains, so both levels mix in one line."
  - k: experimental
    why: "Still pre-1.0 and described by its author as highly experimental."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://glicol.org/
stores: []
links:
  - label: Developer (web app)
    url: https://glicol.org/
  - label: npm docs
    url: https://glicol.js.org
  - label: Source code (GitHub)
    url: https://github.com/chaosprint/glicol
images:
  - src: /images/tools/glicol/logo.webp
    alt: "Glicol logo"
    source: "Image: Glicol"
    permission: "official repo, https://github.com/glicol/glicol-logo (logo.png), downloaded 2026-12-07"
demos:
  - title: "glicol cli: music live coding in your terminal"
    youtube_id: "f4oR94v5vEg"
    source: "chaosprint (YouTube)"
    official: true
  - title: "Glicol Live Coding Session"
    youtube_id: "kHH7wqzhVoo"
    source: "Carlos Perez (YouTube)"
    official: false
  - title: "Live Coding to Make 808 Trap beat with Glicol Code in Browsers"
    youtube_id: "3Ez_FiDXkmg"
    source: "chaosprint (YouTube)"
    official: true
    kind: short
  - title: "terminal live coding with Glicol"
    youtube_id: "jPrNL8FBs8o"
    source: "chaosprint (YouTube)"
    official: true
    kind: short
mentions:
  - outlet: "LinuxLinks"
    title: "Glicol - graph-oriented live coding language"
    url: https://www.linuxlinks.com/glicol-graph-oriented-live-coding-language/
    date: "2023-11"
    note: "Software directory write-up of features and platforms."
  - outlet: "University of Oslo (DUO)"
    title: "Qichao Lan's doctoral thesis record (includes Glicol)"
    url: https://duo.uio.no/handle/10852/101861
    note: "Academic background for the language."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/8tmK2bHcwa
      note: "Invite from the official GitHub README (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/chaosprint/glicol/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A "graph-oriented" live coding language: you chain nodes like synth modules (oscillator into filter into delay) and rewire them while the sound runs. Language and audio engine are written in Rust and compiled to WebAssembly, so the main version runs in the browser, and the same engine is available as a JavaScript package and a Rust library.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Only a logo is available as an official image (glicol.org renders in JS; no screenshots in README).
- DUO record title not read (page returned no title to curl); confirm it's the thesis that includes Glicol.
- Platforms: CLI and Rust crate imply macOS/Linux/Windows but no official binaries; kept to Web.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the README calls it a "graph-oriented live coding language".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
