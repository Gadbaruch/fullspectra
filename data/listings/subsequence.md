---
schema_version: 14
name: Subsequence
slug: subsequence
developer: Simon Holliday
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
platforms_note: Python 3.10 or later (pip install subsequence) · needs a synth, drum machine or DAW to play
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (AGPLv3) · commercial licence on request for closed-source products
licence: AGPL-3.0; a commercial licence is available from the author
difficulty: expert
difficulty_reason: You write Python and connect your own instruments, though the guide starts from a first beat.
first_release: 2026-02
first_release_confidence: high
last_update: 2026-09
last_update_note: Version 0.7.2, 26 September 2026 (GitHub)
added: 2026-12-28
peers_checked: 2027-01-01
keywords:
- k: generative
  why: Euclidean rhythms, cellular automata, L-systems and Markov chains write the notes.
- k: evolving
  why: Every pattern is rebuilt before each cycle, so it can change with the piece.
- k: high-level
  why: You describe patterns, chords and sections, not raw MIDI messages.
- k: live
  why: Save the file while it plays and the change comes in at the next bar.
differentiators:
- text: Rebuilds each pattern before every cycle, knowing the current chord, section and what the other parts are doing.
- text: 'Has a sense of harmony and form: weighted chord changes, voice leading and named sections.'
- text: Plays Scala tunings and equal temperaments through pitch bend, without special hardware.
- text: A seed repeats a generated piece exactly, and a session can be saved as a MIDI file.
tags:
- open-source
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-28
url: https://subsystem.co/subsequence
stores: []
links:
- label: Developer
  url: https://subsystem.co/subsequence
- label: Guide
  url: https://subsystem.co/subsequence/guide
- label: Source code (GitHub)
  url: https://github.com/simonholliday/subsequence
- label: PyPI
  url: https://pypi.org/project/subsequence/
images: []
demos: []
mentions: []
community:
  places:
  - type: GitHub Discussions
    status: official
    url: https://github.com/simonholliday/subsequence/discussions
    note: Questions and ideas
used_by: []
---

## Summary
A Python library for music that writes itself and is played by your own synths or DAW. You describe rhythms, chords and sections as short functions, and it sends the notes out as MIDI, changing them as the piece goes on. For musicians who code a little, or want to start.
