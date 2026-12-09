---
schema_version: 13
name: Cabbage
slug: cabbage
developer: Rory Walsh and contributors
developer_note: "Rory Walsh, lecturer and Csound developer in Ireland"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "Cabbage 3 runs inside VS Code · exports VST3, CLAP and AU plugins · sound in Csound 7, interfaces in HTML, CSS and JavaScript"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv3)"
licence: "GPL-3.0-or-later"
difficulty: advanced
difficulty_reason: "Needs Csound for the sound and web code for the interface, though templates and a video series make the first plugin quick."
first_release: "2016"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Cabbage 3.0.81-beta (4 Dec 2026, cabbageaudio.com)"
added: 2026-12-07
differentiators:
  - text: "Turns Csound code into plugins, with interfaces built in HTML, CSS and JavaScript."
    vs: &peers [ableton-link, audiokit, clap, dpf, dplug, hise, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Exports from inside VS Code."
    vs: *peers
keywords:
  - k: high-level
    why: "Write a Csound instrument, add a web UI, export a plugin, all without C++."
  - k: experimental
    why: "Brings Csound's spectral and granular toolbox into ordinary DAW plugins."
  - k: real-time
    why: "Plugins run live in any DAW that hosts VST3, CLAP or AU."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://cabbageaudio.com/
stores: []
links:
  - label: Developer
    url: https://cabbageaudio.com/
  - label: Source code (GitHub)
    url: https://github.com/rorywalsh/cabbage
images:
  - src: /images/tools/cabbage/logo.webp
    alt: "Cabbage logo"
    source: "Image: Cabbage Audio"
    permission: "official site, https://cabbageaudio.com/ (img/cabbage-mark.svg), downloaded 2026-12-07"
demos:
  - title: "Cabbage 3 Overview and Features"
    youtube_id: "tBcK2GkMOQQ"
    source: "Rory Walsh (YouTube)"
    official: true
  - title: "1 - Installing Cabbage 3"
    youtube_id: "Z8OCGgWn42A"
    source: "Rory Walsh (YouTube)"
    official: true
  - title: "8 - Building a simple synth plugin with Cabbage 3"
    youtube_id: "2fD5TbgqH2Q"
    source: "Rory Walsh (YouTube)"
    official: true
  - title: "A Live-style sampler with Cabbage/Csound"
    youtube_id: "2u-ETiLsAKQ"
    source: "Rory Walsh (YouTube)"
    official: true
  - title: "Using Csound in Cabbage for the first time (Total Beginner Level)"
    youtube_id: "NjXReseTdnc"
    source: "emy_ ElectronicMusicYoustory (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Forum
      status: official
      url: https://forum.cabbageaudio.com
    - type: GitHub Issues
      status: official
      url: https://github.com/rorywalsh/cabbage/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A framework for turning Csound code into DAW plugins. You write the sound in Csound, build the interface with HTML, CSS and JavaScript, and export VST3, CLAP or AU plugins from inside VS Code. Version 3 (in beta) replaced the old standalone editor with this web-based workflow.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Cabbage 3 is labelled beta on its own site (3.0.81-beta) although the homepage says "out of alpha".
- First release: Cabbage dates back to around 2008 (older Csound-based plugins); the current repo starts Oct 2016. Low confidence.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- No press mentions found (searches returned only HISE).
- Overlap with Csound listing (Csound is the sound engine).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: cabbageaudio.com calls it "a framework for audio software development".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
