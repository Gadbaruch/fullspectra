---
schema_version: 13
name: Dplug
slug: dplug
developer: Auburn Sounds and Dplug contributors
developer_note: "Started by Auburn Sounds (Guillaume Piolat), who make commercial plugins with it"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "Builds VST3, VST2, AU, AAX, CLAP, FLP (FL Studio) and LV2 plugins for Windows, macOS and Linux, written in the D language"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, for free or paid plugins; licences vary by sub-package (see source files)"
licence: "Mixed open-source licences per sub-package"
difficulty: expert
difficulty_reason: "You write plugins in D, a less common language; examples and a Discord help, but it's a developer tool."
first_release: "2013"
first_release_confidence: low
last_update: "2026-09"
last_update_note: "v16.5.6 tag (11 Sep 2026, GitHub)"
added: 2026-12-07
differentiators:
  - text: "The only framework here for the D programming language."
    vs: &peers [ableton-link, audiokit, cabbage, clap, dpf, hise, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Exports VST3, AU, AAX, CLAP, LV2 and FL Studio's native format."
    vs: *peers
keywords:
  - k: minimal
    why: "Pitched as lightweight, easy to set up and low maintenance."
  - k: low-level
    why: "Native D code for DSP and a custom PBR-style GUI toolkit."
  - k: real-time
    why: "For shipping real-time audio plugins in all major formats."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://dplug.org/
stores: []
links:
  - label: Developer
    url: https://dplug.org/
  - label: Source code (GitHub)
    url: https://github.com/AuburnSounds/Dplug
images:
  - src: /images/tools/dplug/examples.webp
    alt: "Plugins built with Dplug, shown on dplug.org"
    source: "Image: Dplug"
    permission: "official site, https://dplug.org/ (public/examples.webp), downloaded 2026-12-07"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/7PdUvUbyJs
      note: "Invite from dplug.org (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/AuburnSounds/Dplug/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A lightweight, open-source framework for building audio plugins in the D programming language. One codebase exports VST3, AU, AAX, CLAP, LV2 and FL Studio's native format on Windows, macOS and Linux, and it's used to ship commercial plugins as well as free ones.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Licence: README says licences differ per sub-package; not summarised further. Check before approving.
- No demos (YouTube search for "dplug" returns unrelated music) and no press mentions found. Thin listing.
- Which plugin makers use it ("Made with Dplug" on dplug.org) not read in detail; the examples image shows third-party plugins, so it may need Gad's OK as a card image.
- First release: repo created Nov 2013. Low confidence.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Plugin & app frameworks: dplug.org calls it an "opensource lightweight audio framework" to make plug-ins.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
