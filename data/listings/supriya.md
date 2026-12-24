---
schema_version: 14
name: "Supriya"
slug: supriya
developer: "Supriya project"
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
platforms_note: "Python package (pip install supriya), Python 3.11 or later · needs SuperCollider installed separately"
formats:
- Library
price_usd: 0
price_model: open-source
price_note: "Free; open source (MIT)"
licence: "MIT"
difficulty: expert
difficulty_reason: "You write Python and need to know how SuperCollider’s server, synth definitions and buses work."
first_release: "2022-01"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "Version 26.10b1, 20 Oct 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-24
keywords:
- k: low-level
  why: "Nodes, buses, buffers and synth definitions are all handled directly from code."
- k: real-time
  why: "It starts SuperCollider’s sound engine and controls it as it plays."
- k: experimental
  why: "Begun to bring Python to its author’s electro-acoustic music."
differentiators:
- text: "Controls SuperCollider’s sound engine from Python, with no need to write SuperCollider’s own language."
- text: "Synth definitions are written as Python functions and compiled by the library itself."
- text: "The same code style covers live playing and offline scores rendered without real-time playback."
- text: "Built to work with Python’s asyncio, with clocks that follow tempo and metre and patterns to schedule on them."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://supriya-project.github.io/supriya/
stores: []
links:
- label: "Documentation"
  url: https://supriya-project.github.io/supriya/
- label: "GitHub"
  url: https://github.com/supriya-project/supriya
- label: "PyPI"
  url: https://pypi.org/project/supriya/
- label: "SuperCollider (needed)"
  url: https://supercollider.github.io/
images: []
demos: []
mentions: []
community:
  places:
  - type: "GitHub Discussions"
    status: official
    url: https://github.com/supriya-project/supriya/discussions
used_by: []
---

## Summary
Supriya is a Python library for making music with SuperCollider’s sound engine. You define synths, play them, and schedule patterns in Python, and SuperCollider makes the sound, live or rendered to a file. It’s for programmers and composers who already think in Python and want SuperCollider’s synthesis.
