---
schema_version: 14
name: isobar
slug: isobar
developer: "Daniel Jones (ideoforms)"
category: code/audio-analysis-libraries
platforms:
- macOS
- Linux
platforms_note: "Python package (pip install isobar) · tested by its developer on Linux, Raspberry Pi and macOS, not officially on Windows"
formats:
- Library
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); install with pip install isobar"
licence: MIT
difficulty: expert
difficulty_reason: "You write Python and connect a synth, DAW or sound engine yourself."
first_release: "2019-10"
first_release_confidence: medium
last_update: "2025-08"
last_update_note: "Version 0.2.1, 8 Aug 2025 (GitHub and PyPI); code changes continued to Nov 2026"
added: 2026-12-17
peers_checked: 2026-12-17
keywords:
- k: generative
  why: "Patterns can be random walks, Markov chains, L-systems or Euclidean rhythms."
- k: evolving
  why: "A pattern can feed another pattern, so sequences keep changing."
- k: high-level
  why: "You describe notes, scales and durations, not raw MIDI messages."
differentiators:
- text: "Writes sequences rather than analysing sound: notes, velocities and durations each follow a pattern, on a timeline with its own tempo."
- text: "Pattern types include Euclidean rhythms, L-systems and Markov chains, and it can learn a Markov chain from MIDI you play."
- text: "Makes no sound itself: it plays MIDI gear, a DAW, SuperCollider, SignalFlow, FluidSynth or anything that takes OSC."
- text: "Keeps time with other gear through MIDI clock or Ableton Link, or writes the result to a MIDI file."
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
url: https://ideoforms.github.io/isobar/
stores: []
links:
- label: Documentation
  url: https://ideoforms.github.io/isobar/
- label: "Getting started"
  url: https://ideoforms.github.io/isobar/getting-started/
- label: GitHub
  url: https://github.com/ideoforms/isobar
- label: PyPI
  url: https://pypi.org/project/isobar/
images: []
demos: []
mentions: []
used_by: []
---

## Summary
isobar is a Python library for composing with patterns. You describe how notes, loudness and timing should behave, and a timeline plays the result through your synth, DAW or sound engine. It was first written for a sound installation that responded to the weather. It’s for programmers making generative music, installations or sonification.
