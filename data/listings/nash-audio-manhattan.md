---
schema_version: 14
name: "Manhattan"
slug: nash-audio-manhattan
developer: nash.audio (Chris Nash)
developer_note: "UK-registered not-for-profit run by Dr Chris Nash, senior lecturer in music technology at UWE Bristol, where Manhattan is used to teach computational thinking; he also made the reViSiT tracker plug-in and Klang Studio"
category: workstations/new-experimental
platforms: [Windows, macOS]
platforms_note: "Standalone app and VST/AU plug-in (installed from the File menu); Steam is the recommended download, also on the Mac App Store and as zip builds on nash.audio · Linux not mentioned"
formats: [Standalone, AU]
price_usd: 0
price_model: free
price_note: "Free on Steam and nash.audio (v2.0 beta, Early Access on Steam); Steam mentions possible paid professional features later"
difficulty: intermediate
difficulty_reason: "Starts as a pattern sequencer with interactive tutorials for non-coders, but the formula language grows into loops, functions and lambdas."
first_release: "2014"
first_release_confidence: medium
last_update: "2025-11"
last_update_note: "Presented at NIME in 2014; on Steam (Early Access) since 27 Dec 2022; v2.0 Beta 14 announced on Steam 15 Nov 2025, and nash.audio offers v2.0 Beta 18 (date not given) in Dec 2026"
added: 2026-12-09
keywords:
  - k: generative
    why: "Formulas in the pattern generate or change notes as it plays, and Steam leads with procedural generation."
  - k: educational
    why: "Built-in interactive tutorials teach coding concepts through well-known pieces; used in UWE Bristol courses."
  - k: experimental
    why: "A research project that treats music as 'patterns and processes', used in crowd-driven public artworks."
  - k: real-time
    why: "Code embedded in the sequence runs live, reacting to MIDI input and data while the music plays."
differentiators:
  - text: "Spreadsheet-style formulas sit inside the cells of a tracker-like pattern editor, so code and notes share one grid."
  - text: "Switches between vertical tracker-style and horizontal DAW-style editing, with score and piano-roll views of the same pattern."
  - text: "Comes with step-by-step coding tutorials built around pieces by New Order, John Williams, Max Richter and OutKast."
  - text: "Free, and runs as a standalone app or as a VST/AU plug-in inside a DAW."
peers_checked: 2026-12-10
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://nash.audio/manhattan/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/1766320/Manhattan/
links:
  - label: "Developer"
    url: https://nash.audio/manhattan/
  - label: "NIME 2014 paper"
    url: https://nime.org/proc/nime2014_cnash/
images:
  - src: /images/tools/nash-audio-manhattan/ui-1.webp
    alt: "Manhattan: tracker-style columns for piano, synth bass and percussion, with a cell editor open on a formula and a tutorial panel on the right"
    source: "Image: nash.audio"
    permission: "official store page, https://store.steampowered.com/app/1766320/Manhattan/ (screenshot 1), downloaded 2026-12-09"
  - src: /images/tools/nash-audio-manhattan/ui-2.webp
    alt: "Manhattan: coloured tracker channels of notes and effect codes, with a formula like (@Counter mod 4) shown in a pattern cell"
    source: "Image: nash.audio"
    permission: "official store page, https://store.steampowered.com/app/1766320/Manhattan/ (screenshot 3), downloaded 2026-12-09"
demos:
  - title: "What is Manhattan?"
    youtube_id: "Z4zlU0SMAuc"
    source: "nash_audio (YouTube)"
    official: true
  - title: "Manhattan - Tutorial 1 - Pattern Basics"
    youtube_id: "bnPv5xiHens"
    source: "nash_audio (YouTube)"
    official: true
  - title: "Manhattan - Tutorial 2 - Simple Expressions"
    youtube_id: "bmTDpEx6lAo"
    source: "nash_audio (YouTube)"
    official: true
  - title: "Manhattan - Procedural Game Music - Ars Arcus Demo"
    youtube_id: "Oc7jJnLE-5g"
    source: "nash_audio (YouTube)"
    official: true
  - title: "Robert Miles - Children (coded in Manhattan)"
    youtube_id: "LTHFmY3bs64"
    source: "nash_audio (YouTube)"
    official: true
  - title: "Crowd-driven Music in Manhattan (Chris Nash, NIME 2020)"
    youtube_id: "u6-n4Puuhfs"
    source: "nash_audio (YouTube)"
    official: true
mentions:
  - outlet: Sonicstate
    title: "ADC-25: Nash Audio Manhattan and Klang Studio Free Tools"
    url: https://sonicstate.com/news/2025/11/14/adc-25-nash-audio-manhattan-and-klang-studio-free-tools/
    date: "2025-11"
    note: "Audio Developer Conference interview: a free tracker-like editor with spreadsheet formulas, with game-engine integration."
  - outlet: NIME
    title: "Manhattan: End-User Programming for Music"
    url: https://nime.org/proc/nime2014_cnash/
    date: "2014"
    note: "The research paper that introduced it: formulas integrated into a grid-based music sequencer."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board; a Beta 11 note thanks users on 'the forum'"
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@nash_audio
  sentiment: "Steam reviews are positive (88% of 36)."
used_by: []
---

## Summary
A free hybrid of music sequencer and programming language. Notes go into a pattern editor you can view as tracker columns, DAW-style rows, piano roll or score, and any cell can hold a formula that generates or transforms the music as it plays, from simple expressions to loops, functions and parallel threads. It comes with 100+ sampled instruments, subtractive, FM and physical-modelling synths, mixing and effects, and runs standalone or as a VST/AU plug-in. Interactive tutorials teach coding through familiar pieces, so it's for musicians who want to learn to code, and coders who want to write music.
