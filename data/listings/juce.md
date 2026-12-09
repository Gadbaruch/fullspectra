---
schema_version: 13
name: JUCE
slug: juce
developer: JUCE (Raw Material Software / PACE)
developer_note: "Created by Julian Storer; owned by ROLI from 2014 and by PACE Anti-Piracy since 2020"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux, iOS, Android]
platforms_note: "Targets Windows, macOS, Linux, iOS and Android · plugin formats VST, VST3, AU, AUv3, AAX and LV2 plus standalone apps · builds with CMake, Xcode, Visual Studio, Android Studio or Makefiles"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Dual licence: AGPLv3, or the JUCE licence · Starter free (revenue up to $20,000) · Indie $40/user/month or $800 perpetual (revenue up to $300,000) · Pro $175/user/month or $3,500 perpetual · Educational free (juce.com, 7 Dec 2026)"
licence: "AGPL-3.0 / JUCE commercial licence (dual)"
difficulty: expert
difficulty_reason: "A large C++ framework; free courses and tutorials exist, but you need to be comfortable with C++ and DSP."
first_release: "2004"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "9.0.6 (GitHub release, 19 Nov 2026); JUCE 9 launched July 2026"
added: 2026-12-07
differentiators:
  - text: "The most widely used C++ audio framework, for plugins and apps on desktop and mobile."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, hise, iplug2, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Free under AGPLv3 or for small developers."
    vs: *peers
keywords:
  - k: low-level
    why: "C++ all the way down: audio callbacks, DSP and graphics."
  - k: high-level
    why: "Ready-made modules for plugin wrappers, GUI widgets, DSP blocks and app plumbing."
  - k: real-time
    why: "Built for real-time audio apps and plugins across desktop and mobile."
industry_use: staple
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://juce.com/
stores:
  - label: Licences (juce.com)
    url: https://juce.com/get-juce/
links:
  - label: Developer
    url: https://juce.com/
  - label: Documentation
    url: https://docs.juce.com/master/index.html
  - label: Source code (GitHub)
    url: https://github.com/juce-framework/JUCE
  - label: Licence (JUCE 9 EULA)
    url: https://juce.com/legal/juce-9-licence/
images:
  - src: /images/tools/juce/logo.webp
    alt: "JUCE logo"
    source: "Image: JUCE"
    permission: "official repo README, https://github.com/juce-framework/JUCE (JUCE_banner_github.png), downloaded 2026-12-07"
demos:
  - title: "FREE AUDIO PLUGIN DEVELOPMENT COURSE: Learn JUCE C++ Framework for Beginners"
    youtube_id: "5qRkCBUw89w"
    source: "JUCE (YouTube)"
    official: true
  - title: "How To Learn Audio Plugin Development With JUCE in 2026 (for free) - Jan Wilczek & Tom Poole - ADC"
    youtube_id: "MCL1BRsEEYc"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "How to Make Your First VST Plugin | #00: What is JUCE?"
    youtube_id: "4AIo4QpmPKI"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Learn Modern C++ by Building an Audio Plugin (w/ JUCE Framework) - Full Course"
    youtube_id: "i_Iq4_Kd7Rc"
    source: "freeCodeCamp.org (YouTube)"
    official: false
  - title: "Juce Tutorial 60 - Create your first MIDI Plug-in with Eyal Amir (Xfer Records)"
    youtube_id: "tgf6J8foCiw"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "How I Set Up Every Audio Plugin C++ Project with JUCE, CMake, and Unit Tests"
    youtube_id: "Uq7Hwt18s3s"
    source: "WolfSound (YouTube)"
    official: false
mentions:
  - outlet: "rekkerd.org"
    title: "JUCE open source software development framework updated to v9"
    url: https://rekkerd.org/juce-open-source-software-development-framework-updated-to-v9/
    date: "2026-07"
    note: "JUCE 9 release: new SVG parser, UI and embedded improvements."
  - outlet: "Bedroom Producers Blog"
    title: "JUCE launches a FREE audio plugin development course for beginners"
    url: https://bedroomproducersblog.com/2026/01/19/juce-plugin-development-course/
    date: "2026-01"
    note: "The official free beginner course."
  - outlet: "rekkerd.org"
    title: "JUCE 8 sets new standards in audio application & plugin development"
    url: https://rekkerd.org/juce-8-sets-new-standards-in-audio-application-plugin-development/
    date: "2024-06"
    note: "JUCE 8 release news."
  - outlet: "MusicTech"
    title: "Why should you care that ROLI sold JUCE to PACE?"
    url: https://musictech.com/news/industry/roli-pace-juce-acquisition/
    date: "2020-04"
    note: "Explains the ownership change and why it matters to plugin users."
  - outlet: "Synthtopia"
    title: "JUCE 7 Now Available, With Updated API Support, Improved Graphics & More"
    url: https://www.synthtopia.com/content/2022/06/21/juce-7-now-available-with-updated-api-support-improved-graphics-more/
    date: "2022-06"
    note: "JUCE 7 release news (ARA, LV2)."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.juce.com/
    - type: GitHub Issues
      status: official
      url: https://github.com/juce-framework/JUCE/issues
    - type: Discord
      status: none-found
      note: "No Discord linked from juce.com"
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/c/JUCElibrary
    - label: Audio Developer Conference
      url: https://audio.dev
used_by: []
used_by_note: "Industry status reflects use by plugin makers, not artists: juce.com's 'Made with JUCE' list names companies such as Arturia, Korg and Roland (not read in detail). Listings in this library built on JUCE include Surge XT (rekkerd, Jan 2022). No artist 'used by' applies."
---

## Summary
The most widely used C++ framework for audio software. One codebase builds VST3, AU, AAX and LV2 plugins and standalone apps for desktop and mobile, with modules for DSP, GUIs, MIDI and audio devices. It's free under AGPLv3 or for small developers, with paid licences for larger commercial products.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- cross-platform → suggest: new

## Missing / to check
- industry_use "staple" is based on company adoption (official list), not artist credits; Gad to decide if that's the right reading for frameworks.
- First release year: JUCE is usually dated to 2004; rekkerd's oldest news is v1.50 (2009). Low confidence.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- juce.com blocks curl; pages read via the web-fetch agent.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: juce.com calls it an "Open Source C++ Application Development Framework" for "applications and plug-ins".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
