---
schema_version: 14
name: "DawDreamer"
slug: dawdreamer
developer: "David Braun"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit Python 3.11–3.14 (pip install dawdreamer) · macOS 11+ on Apple Silicon and Intel, Windows x86-64, Linux x86-64 and ARM64 · also runs in Google Colab and Docker"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0), from PyPI"
licence: "GPL-3.0"
difficulty: expert
difficulty_reason: "A Python library: you build the session, the routing and the automation in code."
first_release: "2021-01"
first_release_confidence: medium
last_update: "2026-08"
last_update_note: "Version 0.9.0, 12 Aug 2026 (GitHub release and PyPI)"
added: 2026-12-16
peers_checked: 2026-12-17
keywords:
  - k: automatic
    why: "Renders many variations of a session from a script."
  - k: modular
    why: "Instruments, effects and audio are nodes you connect in a graph."
  - k: detailed
    why: "Any parameter can be automated at audio rate."
differentiators:
  - text: "Builds whole sessions in code: instruments, effects, audio and MIDI join in one graph and render together, against a tempo."
  - text: "Compiles Faust code inside Python as effects or polyphonic instruments, and can translate it to JAX, C++, Rust and more."
  - text: "Time-stretches and loops audio using the warp markers saved by Ableton Live."
  - text: "Opens a VST plug-in's own window so you can set it by hand, then saves that state for later renders."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://dirt.design/DawDreamer/
stores: []
links:
  - {label: "Documentation", url: "https://dirt.design/DawDreamer/"}
  - {label: "Source code (GitHub)", url: "https://github.com/DBraun/DawDreamer"}
  - {label: "PyPI", url: "https://pypi.org/project/dawdreamer/"}
images: []
demos:
  - {title: "Automatic Mashups (w/ Python DawDreamer module) [long version]", youtube_id: "TkxCe3dOZiU", source: "David Braun (YouTube)", official: true}
mentions:
  - outlet: "arXiv"
    title: "DawDreamer: Bridging the Gap Between Digital Audio Workstations and Python Interfaces"
    url: https://arxiv.org/abs/2111.09931
    date: "2021-11"
    note: "The developer's own paper, shown as a late-breaking demo at the ISMIR 2021 conference."
community:
  places:
    - {type: GitHub Discussions, status: official, url: "https://github.com/DBraun/DawDreamer/discussions"}
    - {type: GitHub Issues, status: official, url: "https://github.com/DBraun/DawDreamer/issues"}
  channels: []
used_by: []
---

## Summary
A Python library that does the work of a DAW without the window. You load VST instruments and effects, Faust code, audio and MIDI, connect them, automate them and render the result from a script. It's for researchers making audio data sets and for programmers who want to produce or remix in code.
