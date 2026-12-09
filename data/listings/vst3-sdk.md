---
schema_version: 13
name: VST 3 SDK
slug: vst3-sdk
developer: Steinberg
developer_note: "Steinberg created the VST format; the SDK is the official reference implementation"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "C++ SDK built with CMake (Xcode, Visual Studio, Linux toolchains) · includes VSTGUI, example plugins, a validator and the VST3PluginTestHost"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT since VST 3.8, Oct 2025); the VST name and logo need a separate trademark agreement"
licence: "MIT"
difficulty: expert
difficulty_reason: "Raw C++ plugin API with CMake builds; most developers use a framework on top of it."
first_release: "2008"
first_release_confidence: medium
last_update: "2026-08"
last_update_note: "VST 3.8.1 (GitHub commit, 11 Aug 2026)"
added: 2026-12-07
differentiators:
  - text: "Steinberg's official VST 3 toolkit, MIT-licensed since 3.8."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, hise, iplug2, juce, nih-plug, tracktion-engine]
  - text: "Includes a validator and test host; no wrapper layer."
    vs: *peers
keywords:
  - k: low-level
    why: "The plugin standard's own C++ interfaces, without a framework in between."
  - k: real-time
    why: "Defines how plugins process audio and events inside a host's real-time thread."
  - k: modular
    why: "Separate processor and controller components, plus optional VSTGUI for the interface."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.steinberg.net/developers/
stores: []
links:
  - label: Developer
    url: https://www.steinberg.net/developers/
  - label: Documentation
    url: https://steinbergmedia.github.io/vst3_dev_portal/
  - label: Source code (GitHub)
    url: https://github.com/steinbergmedia/vst3sdk
  - label: Developer forum
    url: https://forums.steinberg.net/c/developer/vst-3-sdk/
images:
  - src: /images/tools/vst3-sdk/plugin-test-host.webp
    alt: "VST3PluginTestHost from the SDK running the AGain example plugin"
    source: "Image: Steinberg"
    permission: "official docs repo, https://github.com/steinbergmedia/vst3_doc (doxygfx/plugintesthost.jpg), downloaded 2026-12-07"
demos:
  - title: "How to setup the VST3 SDK's Sample Plugin Projects"
    youtube_id: "004zcWwgi1A"
    source: "Will Pirkle (YouTube)"
    official: false
  - title: "VST3 SDK Tutorial: Create your own VST3 Synth plug-in"
    youtube_id: "zdgytoRLKj0"
    source: "aikelab (YouTube)"
    official: false
  - title: "Building Your First Audio Plug-in (MacOS)"
    youtube_id: "Twcx6Sd6HBw"
    source: "Aura Audio (YouTube)"
    official: false
  - title: "Building Your First Audio Plug-in (Windows 10)"
    youtube_id: "4MQZyZKOPPM"
    source: "Aura Audio (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Open Steinberg: VST3 and ASIO SDKs now have open source licenses"
    url: https://cdm.link/open-steinberg-vst3-and-asio/
    date: "2025-10"
    note: "Explains the move from a dual proprietary/GPL licence to MIT."
  - outlet: "KVR Audio"
    title: "Steinberg Moves VST 3 SDK to MIT Open Source License, ASIO Now GPLv3"
    url: https://www.kvraudio.com/news/steinberg-moves-vst-3-sdk-to-mit-open-source-license-asio-now-gplv3-65179
    date: "2025-10"
    note: "News of the licence change with VST 3.8."
  - outlet: "rekkerd.org"
    title: "VST 3 now available under MIT License"
    url: https://rekkerd.org/vst-3-now-available-under-mit-license/
    date: "2025-10"
    note: "Short news item on the same change."
community:
  places:
    - type: Forum
      status: official
      url: https://forums.steinberg.net/c/developer/vst-3-sdk/
      note: "Steinberg developer forum (category URL from forum search results)"
    - type: GitHub Issues
      status: official
      url: https://github.com/steinbergmedia/vst3sdk/issues
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found. (Most plugins use it, directly or through frameworks; that isn't 'used by'.)"
---

## Summary
Steinberg's official toolkit for building VST 3 plugins and hosts in C++: the interfaces, the VSTGUI interface library, example plugins, a validator and a test host. Since VST 3.8 it's MIT-licensed, so you can ship closed-source plugins without a separate agreement (the VST logo still needs one). Frameworks like JUCE and iPlug2 wrap it; use it directly if you want no layer in between.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- First release: VST 3 launched in 2008 (with Cubase 4.? / Nuendo); not confirmed against a source in this pass. GitHub repo from 2017. Medium confidence.
- Licence-change date: CDM/KVR/rekkerd dates set to Oct 2025 from the 3.8 press release (dated Oct 2025); article dates not individually confirmed.
- Forum URL category path came from search results; check the link resolves.
- Overlap with Cubase/Nuendo listings: none; this is the developer SDK.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Plugin & app frameworks: steinberg.net/developers presents it as the SDK for building VST 3 plug-ins and hosts.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
