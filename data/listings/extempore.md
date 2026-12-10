---
schema_version: 14
name: Extempore
slug: extempore
developer: Andrew Sorensen and Ben Swift
developer_note: "Created by Andrew Sorensen (who earlier made Impromptu); Ben Swift is now the most active contributor"
category: code/live-coding
platforms: [macOS, Windows, Linux]
platforms_note: "Prebuilt binaries for macOS (Apple silicon), Linux (x86_64, ARM) and Windows · you code from a text editor (VS Code, Emacs, Vim) connected to the running Extempore process"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD-style licence)"
licence: "BSD 3-Clause style (copyright Andrew Sorensen)"
difficulty: expert
difficulty_reason: "A Scheme dialect plus a low-level, typed systems language (xtlang) for DSP; needs programming experience and sparse-ish docs."
first_release: "2011"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v0.13.0 (GitHub release, 27 Nov 2026)"
added: 2026-12-07
differentiators:
  - text: "Live-code the synths and effects themselves, down to the signal."
  - text: "Pairs Scheme with xtlang, which compiles to native code for real-time DSP."
peers_checked: 2026-12-09
keywords:
  - k: live
    why: "Built for live coding: you redefine running code, down to the DSP, during a performance."
  - k: low-level
    why: "Its xtlang half compiles to native code, so you write oscillators and filters sample by sample."
  - k: real-time
    why: "Hot-swaps compiled audio code while it plays, without stopping the sound."
  - k: experimental
    why: "A research language for 'cyber-physical programming', used as much in academia as on stage."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://extemporelang.github.io/
stores: []
links:
  - label: Developer (docs)
    url: https://extemporelang.github.io/
  - label: Source code (GitHub)
    url: https://github.com/digego/extempore
  - label: Releases
    url: https://github.com/digego/extempore/releases
images: []
demos:
  - title: "Live-Coding with Extempore: \"A Study in Keith\""
    youtube_id: "tQIQwQnX3hA"
    source: "Circu Virtu (YouTube)"
    official: false
  - title: "Live-Coding with Extempore: A Study in Pärt"
    youtube_id: "dOpWkM7WqJQ"
    source: "Circu Virtu (YouTube)"
    official: false
  - title: "Programming In Time - Live Coding for Creative Performances • Andrew Sorensen • GOTO 2014"
    youtube_id: "Sg2BjFQnr9s"
    source: "GOTO Conferences (YouTube)"
    official: false
  - title: "Codemania 2015: A Programmer's Guide To Western Music"
    youtube_id: "xpSYWd_aIiI"
    source: "Code Mania (YouTube)"
    official: false
  - title: "Techno Jam Livecoding 2024 06 27 [extempore lang]"
    youtube_id: "Mk31VUWwDnQ"
    source: "The Musical Code (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "The Musical 'Code Jamming' Of Andrew Sorensen"
    url: https://www.synthtopia.com/content/2013/10/13/the-musical-code-jamming-of-andrew-sorensen/
    date: "2013-10"
    note: "Profile of Sorensen live coding music in the languages he wrote."
  - outlet: "CDM"
    title: "Thought and Performance, Live Coding Music, Explained to Anyone"
    url: https://cdm.link/2010/07/thought-and-performance-live-coding-music-explained-to-anyone-really
    date: "2010-07"
    note: "Introduces Sorensen's live-coding practice (the Impromptu era, before Extempore)."
community:
  places:
    - type: Mailing list
      status: official
      url: https://groups.google.com/group/extemporelang
      note: "Linked from extemporelang.github.io (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/digego/extempore/issues
    - type: Chat
      status: unofficial
      url: https://chat.toplap.org/home
      note: "TOPLAP live-coding chat, linked from the README"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A live-coding environment where you can change not only the music but the synths and effects themselves while they play. It pairs a Scheme interpreter for patterns and timing with xtlang, a typed language that compiles to native code for real-time DSP. Made by Andrew Sorensen, whose recorded live-coded piano and orchestral pieces show what it can do; it suits programmers who want to go all the way down to the signal.
