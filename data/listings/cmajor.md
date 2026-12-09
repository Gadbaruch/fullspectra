---
schema_version: 13
name: Cmajor
slug: cmajor
developer: Cmajor Software
developer_note: "Led by Julian Storer (creator of JUCE) and Cesare Ferrari; successor to their earlier SOUL language"
category: code/audio-languages
platforms: [macOS, Windows, Linux, Web]
platforms_note: "VS Code extension and command-line tools · a VST/AU plugin that loads Cmajor patches in your DAW · exports C++ or JUCE projects, and WebAssembly for the browser"
formats: [Library, VST3, AU]
price_usd: 0
price_model: open-source
price_note: "Free under GPLv3 · commercial licences for closed-source products, from free personal tiers upward (cmajor.dev)"
licence: "GPL-3.0-or-later / commercial (dual)"
difficulty: expert
difficulty_reason: "C-like syntax and DSP concepts; tutorials exist, but it's aimed at developers writing plugins and instruments."
first_release: "2022"
first_release_confidence: medium
last_update: "2026-09"
last_update_note: "1.0.3209 (GitHub release, 24 Sep 2026)"
added: 2026-12-07
differentiators:
  - text: "A C-style language only for DSP, from the creator of JUCE."
    vs: &peers [chuck, ciaramella, csound, faust, mimium, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "Hear changes instantly in VS Code or your DAW, then export to C++ or WebAssembly."
    vs: *peers
keywords:
  - k: low-level
    why: "A C-family language for sample-level DSP, compiled with LLVM."
  - k: real-time
    why: "Patches hot-reload in VS Code or a DAW while you edit."
  - k: high-level
    why: "Graphs of processors and ready examples (Pro-54 synth, reverbs) to start from."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://cmajor.dev/
stores: []
links:
  - label: Developer (docs)
    url: https://cmajor.dev/
  - label: Licence options
    url: https://cmajor.dev/docs/Licence
  - label: Source code (GitHub)
    url: https://github.com/cmajor-lang/cmajor
images:
  - src: /images/tools/cmajor/logo.webp
    alt: "Cmajor logo"
    source: "Image: Cmajor Software"
    permission: "official site, https://cmajor.dev/ (assets/images/Cmajor-Logo.png), downloaded 2026-12-07"
demos:
  - title: "Cmajor: Audio Programming Language - ADC26"
    youtube_id: "QwHbtriqrlM"
    source: "sonicstate (YouTube)"
    official: false
  - title: "The Pro-54: Recreating a Classic Synth with Cmajor | Jules Storer + Cesare Ferrari"
    youtube_id: "7Q4cJ2wNhDQ"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "SoundStacks' New Cmajor Platform - Julian Storer, Cesare Ferrari, Lucas Thompson, Harriet Drury ADC"
    youtube_id: "qGVyaEVH0o0"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "CMajor Tutorial 00 - An Exciting New Way to Create Audio Plugins!"
    youtube_id: "Ky5W5GODsB4"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Cmajor Tutorial Part 1: Building a Sine Synth from Scratch."
    youtube_id: "uEx2QzKwVaE"
    source: "SineCoder (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "CMajor Releases FREE Pro-54 Browser-Based Synthesizer"
    url: https://bedroomproducersblog.com/2024/03/18/cmajor-pro-54/
    date: "2024-03"
    note: "A free synth built in Cmajor that runs in the browser."
  - outlet: "MusicTech"
    title: "Amorph is a FREE plugin that turns text prompts into fully functioning instruments and effects"
    url: https://musictech.com/news/music/artists-in-dsp-amorph/
    date: "2026-02"
    note: "A third-party plugin whose engine generates and runs Cmajor code."
  - outlet: "rekkerd.org"
    title: "Amorph text-to-DSP plugin gets custom user interfaces & MIDI plugin generation"
    url: https://rekkerd.org/amorph-text-to-dsp-plugin-gets-custom-user-interfaces-midi-plugin-generation/
    date: "2026-04"
    note: "Update news for the Cmajor-powered Amorph."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/Abtc5xabcT
      note: "Invite from cmajor.dev (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/cmajor-lang/cmajor/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: GitHub
      url: https://github.com/cmajor-lang
used_by: []
used_by_note: "None found."
---

## Summary
A C-style language made only for audio DSP, from the creator of JUCE. You write processors and connect them into graphs, hear changes instantly in VS Code or inside your DAW through the Cmajor plugin, then export to C++, JUCE or WebAssembly. Free under GPLv3, with commercial licences for closed products.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Formats: VST3/AU refer to the Cmajor host plugin that loads patches; the language itself is a library/toolchain.
- price_model open-source chosen for the GPL option; commercial licence prices not read.
- First release: repo created May 2022; Cmajor was presented at ADC 2022 (video). Exact public 1.0 date not confirmed.
- Only a logo as image.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: described as a C-family programming language for audio DSP on cmajor.dev and its GitHub.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
