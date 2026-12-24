---
schema_version: 14
name: "CPLUG"
slug: cplug
developer: "Trémus"
category: code/plugin-app-frameworks
platforms: [macOS, Windows]
platforms_note: "Builds VST3 and CLAP plug-ins, plus Audio Unit v2 on Mac, and standalone apps · Linux is only a “maybe” on the roadmap"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, 24 Dec 2026"
licence: "MIT or public domain; the VST3 files follow Steinberg’s VST 3 SDK licence"
difficulty: expert
difficulty_reason: "You write the plug-in in C or C++ and bring your own graphics and sound code."
first_release: "2024-02"
first_release_confidence: medium
last_update: "2025-11"
last_update_note: "Latest commit on the main branch, 18 Nov 2025; version 1.1 in the changelog"
added: 2026-12-24
peers_checked: 2026-12-25
keywords:
  - k: "low-level"
    why: "A thin layer over the plug-in formats’ own C interfaces."
  - k: "minimal"
    why: "Wraps the formats and leaves everything else out."
  - k: "lightweight"
    why: "A handful of source files with no outside dependencies."
differentiators:
  - text: "Written in C, not C++: you fill in a set of declared functions and compile them with one source file per plug-in format."
  - text: "Only wraps the formats: there are no sound-processing or interface tools, so you choose your own libraries for those."
  - text: "Standalone builds can reload your code while running, and have a menu for audio and MIDI devices."
  - text: "Leaves out less-used features such as parameter groups on purpose, to keep the code short enough to read and edit."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://github.com/Tremus/CPLUG
stores: []
links:
  - label: "Developer (GitHub)"
    url: "https://github.com/Tremus/CPLUG"
  - label: "Example plug-in"
    url: "https://github.com/Tremus/CPLUG/tree/master/example"
  - label: "Changelog"
    url: "https://github.com/Tremus/CPLUG/blob/master/CHANGELOG.md"
images: []
demos: []
mentions: []
community:
  places:
    - {type: "GitHub issues", status: "official", url: "https://github.com/Tremus/CPLUG/issues"}
used_by: []
---

## Summary
CPLUG is a small C library that turns your audio code into VST3, Audio Unit and CLAP plug-ins, or a standalone app. You write the sound and the interface yourself, and it handles talking to the host. It’s for programmers who find the big C++ frameworks too much.
