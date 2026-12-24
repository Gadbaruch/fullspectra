---
schema_version: 14
name: "TinySoundFont"
slug: tinysoundfont
developer: "Bernhard Schelling"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "C or C++ · the examples build on Windows, Linux and macOS"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, code on GitHub, 24 Dec 2026"
licence: "MIT"
difficulty: expert
difficulty_reason: "You need to write C or C++ and send the audio to the sound card yourself."
first_release: "2017-01"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Latest code change, 16 Nov 2026 (GitHub); the header calls itself version 0.9"
added: 2026-12-24
peers_checked: 2026-12-24
keywords:
  - k: "lightweight"
    why: "One header file that needs only the standard C library."
  - k: "low-level"
    why: "You call note-on and render functions and handle the audio output."
  - k: "minimal"
    why: "Does one job: turns notes and a SoundFont into samples."
differentiators:
  - text: "The whole library is one C header file you copy into a project, with nothing else to install or link."
  - text: "Plays SoundFont (SF2) instruments: load a file, start notes, and it fills a buffer with audio for your program to play."
  - text: "The standard C functions it uses for files, memory and maths can be swapped for your own, for small or unusual systems."
  - text: "Leaves out SoundFont modulators and the chorus and reverb sends, which its source lists as not yet done."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://github.com/schellingb/TinySoundFont
stores: []
links:
  - label: "GitHub"
    url: "https://github.com/schellingb/TinySoundFont"
  - label: "Documentation (in the header)"
    url: "https://github.com/schellingb/TinySoundFont/blob/master/tsf.h"
  - label: "Examples"
    url: "https://github.com/schellingb/TinySoundFont/tree/master/examples"
  - label: "Python version (by others)"
    url: "https://pypi.org/project/tinysoundfont/"
images: []
demos: []
mentions: []
used_by: []
---

## Summary
TinySoundFont is a small library that lets a C or C++ program play SoundFont instruments. The program tells it which notes to play, and it returns the audio. It’s for developers adding music to a game, tool or device without a large audio engine.
