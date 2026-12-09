---
schema_version: 13
name: Tone.js
slug: tone-js
developer: Yotam Mann and Tone.js contributors
developer_note: "Creative coder who also built Google's Chrome Music Lab experiments with it"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript/TypeScript library for any modern browser (npm package 'tone' or CDN)"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Musician-friendly concepts (synths, transport, notes, bars) on top of Web Audio, but you need basic JavaScript."
first_release: "2014"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "15.1.22 (GitHub release, 12 Jul 2026); newer 15.5.x builds appear on the docs version list"
added: 2026-12-07
differentiators:
  - text: "Musical building blocks over Web Audio: synths, a tempo-aware transport and sequences."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "Behind Chrome Music Lab and many web music toys."
    vs: *peers
keywords:
  - k: high-level
    why: "Synths, samplers, effects and a musical transport instead of raw audio nodes."
  - k: playful
    why: "The engine behind many browser music toys and experiments."
  - k: real-time
    why: "Sample-accurate scheduling for interactive music in the browser."
  - k: generative
    why: "Loops, patterns and sequences make it a common base for generative web music."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://tonejs.github.io/
stores: []
links:
  - label: Developer (docs)
    url: https://tonejs.github.io/
  - label: Source code (GitHub)
    url: https://github.com/Tonejs/Tone.js
images:
  - src: /images/tools/tone-js/logo.webp
    alt: "Tone.js logo"
    source: "Image: Tone.js"
    permission: "official GitHub organisation avatar, https://github.com/Tonejs, downloaded 2026-12-07"
demos:
  - title: "Getting Started with Tone.js | Web Audio Tutorial - Pt.1"
    youtube_id: "ftGuDvm5zDQ"
    source: "The Code Creative (YouTube)"
    official: false
  - title: "The “Hello World” of Tone.js | Web Audio Tutorial - Pt.2"
    youtube_id: "7ZhbKclhDf4"
    source: "The Code Creative (YouTube)"
    official: false
  - title: "How To Use EFFECTS in Tone.js | Web Audio Tutorial - Pt.3"
    youtube_id: "UCNRRag2GgE"
    source: "The Code Creative (YouTube)"
    official: false
  - title: "Make Musical Instruments from Pure Code with Javascript and Tone.js"
    youtube_id: "ZLCbw-tilbQ"
    source: "JP's Workshop (YouTube)"
    official: false
  - title: "Signal pathway and effects with Tone.js"
    youtube_id: "DlesiixiltU"
    source: "Matthew Bardin (YouTube)"
    official: false
mentions:
  - outlet: "Experiments with Google"
    title: "Chrome Music Lab: Song Maker"
    url: https://experiments.withgoogle.com/song-maker
    note: "Google's song-making experiment, built with Tone.js."
  - outlet: "Experiments with Google"
    title: "NSynth: Sound Maker"
    url: https://experiments.withgoogle.com/sound-maker
    note: "Magenta's neural-synth demo, built with TensorFlow and Tone.js."
  - outlet: "CDM"
    title: "BlokDust is an amazing graphical sound tool in your browser"
    url: https://cdm.link/2016/08/blokdust-amazing-graphical-sound-tool-browser/
    date: "2016-08"
    note: "A browser sound toy made with Tone.js."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/Tonejs/Tone.js/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "Used in products (Google Chrome Music Lab, per Experiments with Google), not artist credits."
---

## Summary
A JavaScript framework for making interactive music in the browser. It wraps the Web Audio API in musical building blocks (synths, samplers, effects, a tempo-aware transport, loops and sequences), so you think in notes and bars rather than audio nodes. Google's Chrome Music Lab and countless web music toys are built on it.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Version: GitHub "latest release" is 15.1.22 (Jul 2026) but the docs switcher lists 15.5.x builds (likely dev/next). Confirm what counts as current.
- Developer attribution to Yotam Mann rests on Experiments with Google credits for projects, not a Tone.js page; check the repo's author field.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the developer calls it "a Web Audio framework for creating interactive music in the browser".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
