---
schema_version: 13
name: DPF (DISTRHO Plugin Framework)
slug: dpf
developer: DISTRHO
developer_note: "Open-source audio project led by Filipe Coelho (falkTX), also behind Carla and Cardinal"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "Builds LADSPA, DSSI, LV2, VST2, VST3 and CLAP plugins plus a JACK/standalone mode from one C++ codebase"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (ISC); some plugin formats add their own terms"
licence: "ISC"
difficulty: expert
difficulty_reason: "A compact C++ API with examples, but written for developers comfortable with C++ and Linux-style build tools."
first_release: "2014"
first_release_confidence: medium
last_update: "2025-10"
last_update_note: "Last commit 23 Oct 2025 (GitHub); no tagged releases"
added: 2026-12-07
differentiators:
  - text: "A small C++ framework popular in Linux audio."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dplug, hise, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Exports LV2, VST, CLAP, LADSPA and DSSI, with a standalone JACK test mode."
    vs: *peers
keywords:
  - k: minimal
    why: "A small C++ API; the README says it aims to make plugin development easy."
  - k: low-level
    why: "Plain C++ DSP and UI with key-value state between them."
  - k: real-time
    why: "A JACK/standalone mode for testing plugins live without a host."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/DISTRHO/DPF
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/DISTRHO/DPF
  - label: Documentation
    url: https://distrho.github.io/DPF/
images:
  - src: /images/tools/dpf/logo.webp
    alt: "DISTRHO logo"
    source: "Image: DISTRHO"
    permission: "official GitHub organisation avatar, https://github.com/DISTRHO, downloaded 2026-12-07"
demos: []
mentions: []
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/DISTRHO/DPF/discussions
      note: "Named in the README as the place for help and discussion"
    - type: GitHub Issues
      status: official
      url: https://github.com/DISTRHO/DPF/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A small C++ framework for building audio plugins with custom interfaces, popular in the Linux audio world. One codebase exports LV2, VST2, VST3, CLAP, LADSPA and DSSI, and a standalone JACK mode lets you test a plugin without a host. Free under the permissive ISC licence.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- No demos or press mentions found (YouTube and news searches for "DPF" are swamped by unrelated results). Thin listing; consider whether it earns a place or should wait.
- Platforms: macOS and Windows assumed from VST/CLAP targets; README doesn't list OSes explicitly. Check FEATURES.md.
- Known DPF-based projects (e.g. DISTRHO's own Cardinal) not verified from a page; not used.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: the README says it lets developers "create plugins with custom UIs using a simple C++ API".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
