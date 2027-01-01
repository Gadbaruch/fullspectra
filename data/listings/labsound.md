---
schema_version: 14
name: "LabSound"
slug: labsound
developer: "LabSound"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "C++14 static library you compile with CMake · tested on Windows 10, macOS 10.10 or later and Ubuntu 18.04; shown to work on iOS and Android in the past"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source; you build it from the source on GitHub"
licence: "BSD-2-Clause"
difficulty: expert
difficulty_reason: "You compile it yourself and write C++ to connect audio nodes."
first_release: "2012-12"
first_release_confidence: low
last_update: "2026-08"
last_update_note: "Code changes on 7 Aug 2026 (GitHub); last tagged release v1.2.0, 7 Feb 2023"
added: 2026-12-27
peers_checked: 2027-01-01
keywords:
  - k: low-level
    why: "A C++ engine you build into your own program."
  - k: modular
    why: "Sound is a graph of nodes you connect, as in the Web Audio API."
  - k: real-time
    why: "Runs live in games, visualisers and installations."
differentiators:
  - text: "Started as a fork of WebKit's Web Audio code, so the browser's audio node model works in native C++ programs."
  - text: "Places sounds around the listener on headphones, using the IRCAM HRTF database."
  - text: "Adds nodes the Web Audio standard lacks, such as ADSR, noise and stereo delay, plus a function node for your own processing."
  - text: "Comes with audiotexture, a command-line tool that draws an audio file as a PNG coloured by low, mid and high frequencies."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://github.com/LabSound/LabSound
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/LabSound/LabSound
  - label: "Examples"
    url: https://github.com/LabSound/LabSound/tree/master/examples
  - label: "LabSoundGraphToy (node editor)"
    url: https://github.com/LabSound/LabSoundGraphToy
images:
  - src: /images/tools/labsound/logo.webp
    alt: "LabSound logo"
    source: "Image: LabSound"
    permission: "official GitHub repository, https://github.com/LabSound/LabSound (assets/images/labsound_4x3.png), downloaded 2026-12-27"
demos: []
mentions: []
used_by: []
---

## Summary
LabSound is a free, open-source C++ audio engine. You build a graph of sources, effects and analysers in code, and it plays the result live or renders it to a WAV file. It is for programmers adding sound to games, visualisers, installations, plug-ins or audio tools.
