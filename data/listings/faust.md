---
schema_version: 13
name: Faust
slug: faust
developer: GRAME-CNCM
developer_note: "Research department of GRAME, a national centre for musical creation in Lyon, France; INRIA co-maintains parts of the compiler"
category: code/audio-languages
platforms: [macOS, Windows, Linux, Web]
platforms_note: "Compiler for desktop · Faust Web IDE and Playground in the browser · compiles to C++, C, LLVM, WebAssembly, Rust and more, then to plugins, standalone apps, mobile, web and microcontrollers"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (compiler LGPL-2.1+; the libraries carry their own licences)"
licence: "LGPL-2.1-or-later (compiler)"
difficulty: expert
difficulty_reason: "Functional block-diagram syntax and DSP thinking; the developers say it's simpler than C++, but you need signal-processing knowledge."
first_release: "2002"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "2.95.5 (GitHub release, 28 Nov 2026)"
added: 2026-12-07
differentiators:
  - text: "A functional language that compiles signal flow into C++, WebAssembly, Rust and more."
    vs: &peers [chuck, ciaramella, cmajor, csound, mimium, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "A browser IDE where you hear code as you type."
    vs: *peers
keywords:
  - k: low-level
    why: "Describes DSP sample by sample, compiled to efficient C++ or WebAssembly."
  - k: minimal
    why: "A few lines of functional code define a full synth or effect."
  - k: real-time
    why: "Built for high-performance real-time audio on everything from plugins to microcontrollers."
  - k: experimental
    why: "Research-driven: physical models, spatial audio and new targets keep arriving."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://faust.grame.fr/
stores: []
links:
  - label: Developer
    url: https://faust.grame.fr/
  - label: Faust Web IDE
    url: https://faustide.grame.fr/
  - label: Source code (GitHub)
    url: https://github.com/grame-cncm/faust
images:
  - src: /images/tools/faust/ide.webp
    alt: "Faust Web IDE with code, an oscilloscope plot and DSP controls"
    source: "Image: GRAME-CNCM"
    permission: "official site, https://faust.grame.fr/ (img/faustide.jpg), downloaded 2026-12-07"
demos:
  - title: "Faust Quick Start"
    youtube_id: "ov8kU_AQGnA"
    source: "grameFaust (YouTube)"
    official: true
  - title: "Faust: A Programming Language For Sound (with Romain Michon)"
    youtube_id: "0ZAtn3SNQDw"
    source: "Developer Voices (YouTube)"
    official: false
  - title: "Music 250a 2023 - Audio Processing in Faust (Part I)"
    youtube_id: "hDkur8zOcv0"
    source: "Romain Michon (YouTube)"
    official: false
  - title: "Make Electronic Musical Instruments With Faust and Microcosmos - Daniele Pagliero - ADC21"
    youtube_id: "lvg6iM8aBaY"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "Make an Eight Channel Mixer in the Faust IDE"
    youtube_id: "W4zyZisuAJ4"
    source: "Julius Smith (YouTube)"
    official: false
  - title: "FAUST in TouchDesigner (Audio Coding Demo)"
    youtube_id: "0qi2lp_TgE0"
    source: "David Braun (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "Minimal Instruments Nagi Offers A No-Code Route To Building Native Audio Plugins"
    url: https://www.synthtopia.com/content/2026/09/23/minimal-instruments-nagi-offers-a-no-code-route-to-building-native-audio-plugins/
    date: "2026-09"
    note: "A plugin builder that combines a node editor with Faust code."
  - outlet: "rekkerd.org"
    title: "MAGDA free DAW updated to v0.8.0 incl. FAUST-driven effect devices"
    url: https://rekkerd.org/magda-free-daw-updated-to-v0-8-0-incl-faust-driven-effect-devices/
    date: "2026-05"
    note: "A DAW whose effect devices are built on Faust."
  - outlet: "rekkerd.org"
    title: "Grame updates Faust to v0.9.43"
    url: https://rekkerd.org/grame-updates-faust-to-v0-9-43/
    date: "2011-07"
    note: "Early release news."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/qPPcXzJdmR
      note: "Invite from faust.grame.fr/community/help (7 Dec 2026)"
    - type: Mailing list
      status: official
      url: https://sourceforge.net/projects/faudiostream/lists/faudiostream-users
    - type: GitHub Issues
      status: official
      url: https://github.com/grame-cncm/faust/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: GitHub
      url: https://github.com/grame-cncm
used_by: []
used_by_note: "No artist credits found. Faust is used inside other products (see the official 'Powered by Faust' page); not listed as 'used by'."
---

## Summary
A functional language for writing synths and effects: you describe the signal flow in a few lines and the compiler turns it into fast C++, WebAssembly, Rust and more, wrapped as a plugin, app, web page or embedded firmware. It comes from GRAME's research lab, has a large standard library (filters, reverbs, physical models) and a browser IDE where you can hear code as you type.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- First release year not confirmed (compiler copyright starts 2003; 2002 is the commonly cited date). Low confidence.
- Overlap with Plugin & app frameworks: Faust also exports plugins. Filed under Audio languages per the developer's own "Functional Programming Language for Real Time Signal Processing".

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: faust.grame.fr calls it "a functional programming language for sound synthesis and audio processing".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
