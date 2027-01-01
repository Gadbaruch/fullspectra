---
schema_version: 14
name: SoundFlow
slug: soundflow
developer: LSXPrime
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
- iOS
- Android
platforms_note: .NET 8 or later · the maker says Android can be unstable with the standard audio backend
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (MIT)
licence: MIT
difficulty: expert
difficulty_reason: You write C#, and the library covers a lot of ground.
first_release: 2025-02
first_release_confidence: high
last_update: 2026-10
last_update_note: v1.4.2, 23 October 2026 (GitHub releases); the maintainer is away until February 2027, with limited support
added: &id001 2027-01-01
keywords:
- k: modular
  why: Players, effects and analysers connect into chains.
- k: high-level
  why: Playing a file or building a multitrack project takes a few objects, not raw audio code.
- k: real-time
  why: Handles live input, output and device changes while running.
differentiators:
- text: Written in C#, for sound in .NET apps on desktop and phones.
- text: Includes multitrack projects you can edit and save, next to simple playback and recording.
- text: Has a synth that plays SoundFonts and takes MPE, with MIDI effects such as an arpeggiator.
- text: Can watermark, sign, encrypt and fingerprint audio files.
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
url: https://github.com/LSXPrime/SoundFlow
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/LSXPrime/SoundFlow
- label: Documentation
  url: https://lsxprime.github.io/soundflow-docs/
- label: NuGet package
  url: https://www.nuget.org/packages/SoundFlow
images: []
demos: []
mentions: []
community:
  places:
  - type: GitHub Discussions
    status: official
    url: https://github.com/LSXPrime/SoundFlow/discussions
  - type: GitHub issues
    status: official
    url: https://github.com/LSXPrime/SoundFlow/issues
used_by: []
---

## Summary
SoundFlow is an audio and MIDI engine for .NET. It handles playback, recording, mixing, effects, synthesis and analysis, so a C# app can play sound or become a small audio editor. For .NET developers who want one library instead of several.
