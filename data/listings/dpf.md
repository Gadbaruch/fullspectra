---
schema_version: 14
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
  - text: "Exports LV2, VST, CLAP, LADSPA and DSSI, with a standalone JACK test mode."
peers_checked: 2026-12-10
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
