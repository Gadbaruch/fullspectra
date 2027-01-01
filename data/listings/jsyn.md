---
schema_version: 14
name: JSyn
slug: jsyn
developer: Phil Burk
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
- Android
platforms_note: Runs wherever Java does; the maker offers a sample project for Android
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (Apache 2.0)
licence: Apache-2.0
difficulty: expert
difficulty_reason: You write Java, though the first example is only a sine wave.
first_release: '1997'
first_release_confidence: medium
last_update: 2026-11
last_update_note: v17.3.1, 9 November 2026 (GitHub releases)
added: &id001 2027-01-01
keywords:
- k: modular
  why: Small sound units are plugged into each other in code.
- k: real-time
  why: Units can be connected and changed while they play.
- k: educational
  why: Comes with a programmer’s guide and many short examples.
differentiators:
- text: Written in Java, for adding live sound to Java programs and Android apps.
- text: On the maker’s site since 1997, and still updated, including a new wave-shaping oscillator in October 2026.
- text: 'Made for playing as well as rendering: voices take note-on and note-off, and a MIDI keyboard can drive them.'
- text: Includes a grain player and envelopes drawn from any number of points.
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
approved_on: *id001
url: https://www.softsynth.com/jsyn/
stores: []
links:
- label: Developer
  url: https://www.softsynth.com/jsyn/
- label: Source code (GitHub)
  url: https://github.com/philburk/jsyn
- label: Programmer’s guide
  url: https://www.softsynth.com/jsyn/docs/usersguide.php
- label: Downloads
  url: https://github.com/philburk/jsyn/releases
images: []
demos: []
mentions: []
community:
  places:
  - type: GitHub Discussions
    status: official
    url: https://github.com/philburk/jsyn/discussions
  - type: GitHub issues
    status: official
    url: https://github.com/philburk/jsyn/issues
used_by: []
---

## Summary
JSyn is a Java library for making sound in code. You connect oscillators, filters, envelopes and noise, then change them while the program runs. It suits Java programmers building sound toys, games, installations or teaching projects.
