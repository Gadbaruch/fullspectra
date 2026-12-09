---
schema_version: 13
name: HISE
slug: hise
developer: Christoph Hart
developer_note: "Originally Hart Instruments Sampler Engine; built on JUCE"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "Precompiled HISE for Windows, macOS and Linux · exports VST, AU and AAX plugins and standalone apps"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv3); a commercial licence is available for closed-source plugins (see hise.dev)"
licence: "GPL-3.0-or-later / commercial"
difficulty: advanced
difficulty_reason: "Plug-and-play modules and a visual interface designer get you started without C++, but scripting and DSP graphs take time to learn."
first_release: "2016"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v4.9.7 (GitHub release, 25 Nov 2026)"
added: 2026-12-07
differentiators:
  - text: "Built for sample libraries: a streaming sampler, scripting and visual interface designer."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, dplug, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "A free route to the kind of instrument often built in Kontakt."
    vs: *peers
keywords:
  - k: high-level
    why: "Samplers, synths, modulators and effects as ready modules, plus a WYSIWYG interface editor."
  - k: low-level
    why: "Scriptnode DSP graphs and C++ when you need full control."
  - k: real-time
    why: "A disk-streaming sampler engine and a JavaScript-derived language tuned for real time."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://hise.dev/
stores: []
links:
  - label: Developer
    url: https://hise.dev/
  - label: Source code (GitHub)
    url: https://github.com/christophhart/HISE
  - label: Forum
    url: https://forum.hise.audio/
images:
  - src: /images/tools/hise/modules.webp
    alt: "HISE main workspace with the module tree and sampler"
    source: "Image: HISE"
    permission: "official site, https://hise.dev/ (Modules.webp), downloaded 2026-12-07"
  - src: /images/tools/hise/scriptnode.webp
    alt: "HISE Scriptnode DSP graph editor"
    source: "Image: HISE"
    permission: "official site, https://hise.dev/ (scriptnode.webp), downloaded 2026-12-07"
  - src: /images/tools/hise/interface-designer.webp
    alt: "HISE interface designer building a plugin UI"
    source: "Image: HISE"
    permission: "official site, https://hise.dev/ (interface_designer.webp), downloaded 2026-12-07"
demos:
  - title: "Build an instrument with HISE in 5 minutes"
    youtube_id: "_MvkQcMi89o"
    source: "Christoph Hart (YouTube)"
    official: true
  - title: "Cristoph Hart - Build virtual instruments with HISE"
    youtube_id: "how73v1PNng"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "Introduction to HISE"
    youtube_id: "SeetYsUX9YQ"
    source: "David Healey (YouTube)"
    official: false
  - title: "The HISE Bootcamp | Free Full Course for Building VST Plugins"
    youtube_id: "7i1vdOz3PSI"
    source: "David Healey (YouTube)"
    official: false
  - title: "HISE VST Tutorial - Getting Started With HISE in 10 Minutes"
    youtube_id: "d-Vp9zEX1mg"
    source: "Neomoon Studios (YouTube)"
    official: false
mentions:
  - outlet: "KVR Audio"
    title: "Hart Instruments Sampler Engine (HISE) v2.0 now available"
    url: https://www.kvraudio.com/news/hart-instruments-sampler-engine-hise-v2-0-now-available-43437
    note: "Release news (MPE support)."
  - outlet: "KVR Audio"
    title: "Hart Instruments Sampler Engine (HISE) v1.0.0 build 649 now available"
    url: https://www.kvraudio.com/news/hart-instruments-sampler-engine-hise-v1-0-0-build-649-now-available-37534
    note: "1.0 release news."
  - outlet: "rekkerd.org"
    title: "Hart Instruments Sampler Engine (HISE) updated to v1.5.0"
    url: https://rekkerd.org/hart-instruments-sampler-engine-hise-updated-to-v1-5-0/
    date: "2018-01"
    note: "Update news (move to JUCE 5)."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.hise.audio/
    - type: GitHub Issues
      status: official
      url: https://github.com/christophhart/HISE/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube (HISE playlist)
      url: https://www.youtube.com/playlist?list=PLynv7CujPCfbH2OPE-cC5F4ZK-sVGkBwx
used_by: []
used_by_note: "Used by many indie sample-library developers (site testimonials), not artist credits. None found."
---

## Summary
An open-source toolkit for building virtual instruments and effects, especially sample libraries. It bundles a streaming sampler, synths, modulators and effects as building blocks, a JavaScript-style scripting language, a node-based DSP editor and a visual interface designer, then compiles the result into VST, AU or AAX plugins. A free alternative route to the kind of instrument people often build in Kontakt.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- sample-based → suggest: new (its core focus)

## Missing / to check
- hise.audio now redirects to hise.dev; site's licensing section and commercial price not read.
- KVR news pages blocked to curl; titles from search results, dates unknown.
- First release: KVR shows v0.99 builds around 2016; repo created Aug 2016.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: the developer calls it "the open source toolkit for building virtual instruments and audio effects".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
