---
schema_version: 13
name: iPlug2
slug: iplug2
developer: Oli Larkin and iPlug2 contributors
developer_note: "Reworking (2018-) of iPlug, first released in 2008 in Cockos' WDL library"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, iOS, Web]
platforms_note: "Builds CLAP, VST2, VST3, AUv2, AUv3, AAX (Native) and Web Audio Module plugins, plus standalone Windows/macOS apps and REAPER extensions · official minimums: Windows 8, macOS 10.13, iOS 14"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (zlib-like licence, usable in closed-source products)"
licence: "zlib-style (WDL licence)"
difficulty: expert
difficulty_reason: "C++ framework; the developers call it simple to use, but you still need C++ and plugin-format knowledge."
first_release: "2018"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Commits on 6 Dec 2026 (GitHub); no tagged releases"
added: 2026-12-07
differentiators:
  - text: "Also compiles to WebAssembly, so a plugin can run in a web page."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, hise, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Targets AUv3 and Web Audio Modules alongside desktop formats."
    vs: *peers
keywords:
  - k: minimal
    why: "Pitched as minimalistic code that targets many plugin APIs at once."
  - k: low-level
    why: "C++ DSP layer with its own lightweight graphics toolkit (IGraphics)."
  - k: real-time
    why: "Plugins and apps for real-time audio, including in the browser via WebAssembly."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://iplug2.github.io/
stores: []
links:
  - label: Developer
    url: https://iplug2.github.io/
  - label: Source code (GitHub)
    url: https://github.com/iPlug2/iPlug2
  - label: Starter template (iPlug2OOS)
    url: https://github.com/iPlug2/iPlug2OOS
images:
  - src: /images/tools/iplug2/logo.webp
    alt: "iPlug logo"
    source: "Image: iPlug2"
    permission: "official GitHub organisation avatar, https://github.com/iPlug2, downloaded 2026-12-07"
demos:
  - title: "Oli Larkin - An Introduction to iPlug2"
    youtube_id: "YT_0TEftO54"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "iPlug 2 - FAUST / WAMs / AUv3 intro tutorial"
    youtube_id: "AlDw6iCD-7Y"
    source: "Oli Larkin (YouTube)"
    official: true
  - title: "iPlug2: Desktop Plug-in Framework Meets Web Audio Modules by Oliver Larkin"
    youtube_id: "DDrgW4Qyz8Y"
    source: "Web Audio Conf (YouTube)"
    official: false
  - title: "Machine Learning Audio Plug-ins with iPlug2 and ONNX Runtime | Oli Larkin (Ableton)"
    youtube_id: "t662qg12f_Y"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "Oli Larkin: Creator of iPlug2 and Web Audio Modules | WolfTalk #015"
    youtube_id: "MxOryjYAHlY"
    source: "WolfSound (YouTube)"
    official: false
mentions:
  - outlet: "LWN.net"
    title: "The Clever Audio Plugin"
    url: https://lwn.net/Articles/893048/
    note: "Article on the CLAP format that names iPlug2 among the frameworks CLAP adoption depends on."
community:
  places:
    - type: GitHub Discussions / Issues
      status: official
      url: https://github.com/iPlug2/iPlug2/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A lightweight C++ framework for audio plugins and apps. One codebase targets CLAP, VST3, AU, AUv3, AAX and Web Audio Modules, and its own vector graphics toolkit handles the interface, or you can use HTML/CSS or SwiftUI on top. It also compiles to WebAssembly, so the same plugin can run in a web page. Free for closed-source use.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Platforms: Linux not listed as an official target on the site; omitted.
- Only one mention found (LWN, ~2022, date not read). Press coverage thin.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- Licence wording: "liberal zlib-like license" per site; exact licence file not read.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: the site calls it "a simple-to-use C++ framework for developing cross-platform audio plug-ins/apps".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
