---
schema_version: 13
name: Elementary Audio
slug: elementary-audio
developer: Nick Thompson
developer_note: "Audio developer; Elementary is his project (copyright Nick Thompson)"
category: code/web-audio-libraries
platforms: [Web, macOS, Windows, Linux]
platforms_note: "JavaScript library that runs in the browser (WebAssembly renderer) and natively via its C++ runtime, including inside plugins"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: advanced
difficulty_reason: "Functional, declarative DSP in JavaScript; needs JS fluency and some signal-processing knowledge."
first_release: "2021"
first_release_confidence: medium
last_update: "2024-12"
last_update_note: "@elemaudio/core 4.0.0 (8 Dec 2024); last commit on main Dec 2024 (GitHub)"
added: 2026-12-07
differentiators:
  - text: "Describe sound as a function of app state, declaratively, and the graph updates itself."
    vs: &peers [abcjs, audiomotion-analyzer, howler-js, meyda, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "The same code runs in the browser or natively, including in plugins."
    vs: *peers
keywords:
  - k: low-level
    why: "Build DSP from primitives (oscillators, filters, delays) sample by sample."
  - k: high-level
    why: "Describe sound as a function of app state; the engine works out the changes."
  - k: real-time
    why: "Live-updating audio graphs in the browser or a native host."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.elementary.audio/
stores: []
links:
  - label: Developer
    url: https://www.elementary.audio/
  - label: Source code (GitHub)
    url: https://github.com/elemaudio/elementary
images:
  - src: /images/tools/elementary-audio/logo.webp
    alt: "Elementary logo"
    source: "Image: Elementary Audio"
    permission: "official site, https://www.elementary.audio/ (Lockup.svg), downloaded 2026-12-07"
demos:
  - title: "Introducing Elementary Audio (by Nick Thompson)"
    youtube_id: "AvCdrflFHu8"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Elementary Audio Tutorial 01 - A Simple Polyphonic Synth (with Nick Thompson)"
    youtube_id: "xIOpQbL9tAM"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "21 - Audio Programming with JavaScript | Nick Thompson (Elementary Audio)"
    youtube_id: "_nHGB2gb-ZY"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Web Audio Dev: Exploring the Elementary Audio library"
    youtube_id: "eCCDmcbgcR8"
    source: "Chromatone (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Inside Cristian Vogel's ShifterMesh, a multi-effect inspired by Chilean forests"
    url: https://cdm.link/inside-cristian-vogel-nel-shiftermesh/
    date: "2024-07"
    note: "Vogel explains that Elementary is the backbone of his plugin's DSP."
  - outlet: "The Audio Programmer"
    title: "Audio Programming with JavaScript w/ Nick Thompson (Elementary Audio) | Ep 21"
    url: https://www.theaudioprogrammer.com/podcast/audio-programming-with-javascript-w-nick-thompson-elementary-audio-ep-21
    note: "Podcast interview with the creator."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/xSu9JjHwYc
      note: "Invite from elementary.audio and the README (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/elemaudio/elementary/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by:
  - who: "Cristian Vogel (electronic musician)"
    what: "Built the DSP of his ShifterMesh multi-effect on Elementary (CDM, Jul 2024)"
    source_url: https://cdm.link/inside-cristian-vogel-nel-shiftermesh/
used_by_note: "Read at source."
---

## Summary
A JavaScript library for audio signal processing with a functional, declarative style: you describe the sound you want as a function of your app's state, and Elementary updates the running audio graph efficiently. The same code runs in the browser or natively, so it's also used to build plugins.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- declarative → suggest: high-level (already used)

## Missing / to check
- Activity: no release since Dec 2024. Still MIT and documented; reality_confidence kept high but worth a look.
- First release: early tutorials date from ~2021 (The Audio Programmer). Repo on GitHub starts Jan 2023 (moved). Medium confidence.
- industry_use: one sourced use (Cristian Vogel); judgement call.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the developer calls it "a JavaScript library for digital audio signal processing".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
