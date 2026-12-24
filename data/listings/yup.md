---
schema_version: 14
name: "YUP"
slug: yup
developer: "kunitoki"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux, iOS, Android, Web]
platforms_note: "Apps run on all six · plug-ins build as CLAP and VST3 on Mac and Windows, plus Audio Unit on Mac; Linux and AAX plug-ins are in progress · needs a C++20 compiler and CMake 3.31"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, 24 Dec 2026"
licence: "ISC"
difficulty: expert
difficulty_reason: "You write C++20, and the developer warns that the framework is early and its functions may change."
first_release: "2026-07"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 3.0.0, 15 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-25
keywords:
  - k: "real-time"
    why: "Built for live audio and graphics running together."
  - k: "visual"
    why: "Interfaces are drawn on the graphics card, with animation and 3D."
  - k: "modular"
    why: "Split into modules you add one by one, including community ones."
differentiators:
  - text: "Grew out of the permissively licensed parts of JUCE 7, and keeps the ISC licence, with no revenue limit for closed-source products."
  - text: "Draws interfaces on the graphics card through the open-source Rive renderer, and can play Rive and Lottie animations."
  - text: "Includes audio-graph and plug-in hosting parts, so the same framework can build plug-ins and the apps that load them."
  - text: "Interfaces can be written in C++ or as text files that reload while the app runs."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://yup.audio/
stores: []
links:
  - label: "Developer"
    url: "https://yup.audio/"
  - label: "Get started"
    url: "https://yup.audio/get-started.html"
  - label: "Documentation"
    url: "https://yup.readthedocs.io/en/latest/"
  - label: "GitHub"
    url: "https://github.com/kunitoki/yup"
  - label: "Compared with other frameworks"
    url: "https://yup.audio/compare.html"
  - label: "Retrace, a synth built with it (web demo)"
    url: "https://kunitoki.github.io/yup-demos/demos/retrace"
images:
  - src: "/images/tools/yup/audio-graph.webp"
    alt: "YUP’s audio graph example: oscillator, filter, sample and spectrum modules joined by yellow cables"
    source: "Image: kunitoki"
    permission: "official GitHub repo, https://github.com/kunitoki/yup, downloaded 2026-12-24 (README)"
  - src: "/images/tools/yup/retrace.webp"
    alt: "Retrace, a synth plug-in built with YUP, with oscillator, filter and envelope displays above a keyboard"
    source: "Image: kunitoki"
    permission: "official GitHub repo, https://github.com/kunitoki/yup, downloaded 2026-12-24 (README)"
  - src: "/images/tools/yup/spectrum.webp"
    alt: "YUP’s spectrum analyzer example, showing a single peak below its settings"
    source: "Image: kunitoki"
    permission: "official GitHub repo, https://github.com/kunitoki/yup, downloaded 2026-12-24 (README)"
demos: []
mentions: []
community:
  places:
    - {type: "Discord", status: "official", url: "https://discord.gg/UnqExfjhQX"}
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/kunitoki/yup/discussions"}
    - {type: "JUCE forum thread", status: "unofficial", url: "https://forum.juce.com/t/yup-is-approaching-v1/69090"}
used_by: []
---

## Summary
YUP is a C++ framework for building audio apps and plug-ins, with one codebase for desktop, phones and the web. It covers sound, MIDI, plug-in formats and a graphics-card-drawn interface. It’s for developers who want JUCE-style tools under a permissive licence and can live with a young project.
