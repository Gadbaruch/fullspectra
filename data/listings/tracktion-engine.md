---
schema_version: 13
name: Tracktion Engine
slug: tracktion-engine
developer: Tracktion
developer_note: "The engine behind Tracktion's Waveform DAW, released separately; lead developer Dave Rowland"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux, iOS, Android]
platforms_note: "JUCE module (C++) · also runs on Raspberry Pi · used to build DAWs, sequencers and hardware such as the LMN-3"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free under GPL-3.0; commercial licences in tiers for closed-source products"
licence: "GPL-3.0-or-later / commercial (dual)"
difficulty: expert
difficulty_reason: "A large C++ codebase on top of JUCE; reviewers say you need to be a competent C++ programmer."
first_release: "2018-11"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Repository pushed 5 Dec 2026; latest tagged release v3.2.0 (May 2025)"
added: 2026-12-07
differentiators:
  - text: "A full DAW engine as a JUCE module: tracks, clips, time-stretching and recording."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, hise, iplug2, juce, nih-plug, vst3-sdk]
  - text: "Behind Tracktion's Waveform and hardware like the LMN-3."
    vs: *peers
keywords:
  - k: high-level
    why: "A full timeline engine: tracks, clips, tempo and key curves, plugin hosting, recording and comping."
  - k: linear
    why: "Built for time-based, sequenced audio apps like a DAW."
  - k: real-time
    why: "Plays back and records multitrack audio and MIDI with plugin chains."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.tracktion.com/develop/tracktion-engine
stores: []
links:
  - label: Developer
    url: https://www.tracktion.com/develop/tracktion-engine
  - label: Source code (GitHub)
    url: https://github.com/Tracktion/tracktion_engine
images:
  - src: /images/tools/tracktion-engine/step-sequencer-demo.webp
    alt: "Step sequencer demo app built with Tracktion Engine, with drum rows and a tempo slider"
    source: "Image: Tracktion"
    permission: "official repo, https://github.com/Tracktion/tracktion_engine (tutorials/images/step_sequencer_demo/img_1.jpg), downloaded 2026-12-07"
demos:
  - title: "Juce Tutorial 43- Tracktion Engine Intro (Create your own DAW!)"
    youtube_id: "Ko9RWpjUHPc"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "01 - How DAWs work | Dave Rowland (Tracktion)"
    youtube_id: "M-BB-CCqdIc"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Introducing Tracktion Graph: A Topological Processing Library for Audio - Dave Rowland - ADC20"
    youtube_id: "Mkz908eP_4g"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "The guts of Tracktion are now open source for devs to make new stuff"
    url: https://cdm.link/the-guts-of-tracktion-are-now-open-source-for-devs-to-make-new-stuff/
    date: "2018-11"
    note: "On the open-sourcing of the engine and what developers can build with it."
  - outlet: "Synthtopia"
    title: "Tracktion DAW Engine Now Open Source"
    url: https://www.synthtopia.com/content/2018/11/16/tracktion-daw-engine-now-open-source/
    date: "2018-11"
    note: "Release news."
  - outlet: "KVR Audio"
    title: "Tracktion DAW Engine now Open Source"
    url: https://www.kvraudio.com/news/tracktion-daw-engine-now-open-source-43264
    date: "2018-11"
    note: "Release news with licensing tiers."
  - outlet: "Synthtopia"
    title: "The LMN-3, An Open Source Teenage Engineering OP-1"
    url: https://www.synthtopia.com/content/2022/06/25/the-lmn-3-an-open-source-teenage-engineering-op-1/
    date: "2022-06"
    note: "A DIY hardware DAW built on Tracktion Engine."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.juce.com/c/tracktion-engine
      note: "Tracktion Engine category on the JUCE forum, linked from the README"
    - type: GitHub Issues
      status: official
      url: https://github.com/Tracktion/tracktion_engine/issues
    - type: Discord
      status: none-found
  channels:
    - label: YouTube (Tracktion)
      url: https://www.youtube.com/@TracktionSoftware
used_by: []
used_by_note: "None found."
---

## Summary
The audio engine behind Tracktion's Waveform DAW, open-sourced as a JUCE module so you can build your own sequencer or DAW: tracks and clips, tempo and key changes, time-stretching, MIDI, plugin hosting, recording and comping. It's free under the GPL, with paid licences for closed-source products, and has been used for apps and hardware like the LMN-3.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Commercial licence tiers and prices: only 2018 figures found (KVR); check the current Tracktion page before showing any.
- Tagged releases lag behind development (v3.2.0, May 2025; develop branch active Dec 2026).
- Image shows a tutorial demo app from the official repo, not Waveform.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Plugin & app frameworks: README describes a JUCE module for building sequencer-based audio applications.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
