---
schema_version: 13
name: NIH-plug
slug: nih-plug
developer: Robbert van der Helm and contributors
developer_note: "Also the author of yabridge; a community fork by BillyDM continues framework development on Codeberg"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "Rust framework that builds VST3 and CLAP plugins and standalone apps · GUI options include egui, iced and VIZIA"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (ISC for the framework; the bundled plugins have their own licences)"
licence: "ISC (framework)"
difficulty: expert
difficulty_reason: "Requires Rust and plugin-development knowledge; docs and a project template help."
first_release: "2022"
first_release_confidence: medium
last_update: "2026-09"
last_update_note: "Last commit Sep 2026 (GitHub). README says the framework is in maintenance mode and points to a community fork."
added: 2026-12-07
differentiators:
  - text: "The only Rust framework here, building VST3 and CLAP."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, hise, iplug2, juce, tracktion-engine, vst3-sdk]
  - text: "In maintenance mode, with a community fork continuing."
    vs: *peers
keywords:
  - k: minimal
    why: "Aims to remove 'unnecessary ceremony' with a simple, stateful plugin API."
  - k: low-level
    why: "Rust DSP code with direct control over buffers and parameters."
  - k: experimental
    why: "Built to make it easy to experiment with different approaches to plugin design."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/robbert-vdh/nih-plug
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/robbert-vdh/nih-plug
  - label: Documentation
    url: https://nih-plug.robbertvanderhelm.nl/
  - label: Community fork (Codeberg)
    url: https://codeberg.org/BillyDM/nih-plug
images: []
demos:
  - title: "Your First Audio Plugin in Rust (VST / CLAP)"
    youtube_id: "NWVsZHl_J-I"
    source: "Stephan Eckes (YouTube)"
    official: false
  - title: "Audio Plugin User Interfaces in Rust"
    youtube_id: "3xO2DNay51M"
    source: "Stephan Eckes (YouTube)"
    official: false
mentions:
  - outlet: "rekkerd.org"
    title: "artcode releases Drum, Bass & Synth virtual instruments"
    url: https://rekkerd.org/artcode-releases-drum-bass-synth-virtual-instruments/
    date: "2025-12"
    note: "Three instruments built with NIH-plug."
  - outlet: "LWN.net"
    title: "The Clever Audio Plugin"
    url: https://lwn.net/Articles/893048/
    note: "CLAP feature that points to the plugins built with NIH-plug."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/robbert-vdh/nih-plug/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found (indie plugins built with it are covered under mentions)."
---

## Summary
An audio plugin framework for Rust that builds VST3 and CLAP plugins from one codebase, with a deliberately small API and several GUI toolkits to choose from. It also ships a handful of the author's own plugins as examples. The original author now keeps it in maintenance mode, and a community fork carries on development.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Maintenance mode: should the listing point to the community fork (codeberg.org/BillyDM/nih-plug) as the main URL instead? Gad's call.
- Licence: ISC per GitHub metadata; README says the plugins are under various licences.
- No official images. Few demos (only independent tutorials).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: the README calls it "an API-agnostic audio plugin framework written in Rust".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
