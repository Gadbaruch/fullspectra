---
schema_version: 14
name: RustySynth
slug: rustysynth
developer: Nobuaki Tanaka
category: code/audio-analysis-libraries
platforms:
- macOS
- Windows
- Linux
platforms_note: Rust source, added to a project with Cargo · needs only Rust’s standard library
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (MIT)
licence: MIT
difficulty: expert
difficulty_reason: You write Rust, though a chord takes about a dozen lines.
first_release: 2023-01
first_release_confidence: high
last_update: 2026-10
last_update_note: v1.3.8, 20 October 2026 (crates.io)
added: &id001 2027-01-01
keywords:
- k: lightweight
  why: Depends on nothing but Rust’s standard library.
- k: minimal
  why: Load a SoundFont, send notes, get audio back.
- k: real-time
  why: Can answer notes live as well as render a file.
differentiators:
- text: Written in Rust, for adding SoundFont playback to Rust games and apps.
- text: Plays whole MIDI files as well as single notes, with tempo changes and loop points.
- text: Has SoundFont reverb and chorus built in.
- text: Works live or offline, filling a buffer your program then plays or saves.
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
url: https://github.com/sinshu/rustysynth
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/sinshu/rustysynth
- label: Package (crates.io)
  url: https://crates.io/crates/rustysynth
images: []
demos:
- title: RustySynth - A SoundFont synthesizer written in Rust (Reverb is now implemented)
  youtube_id: o9rPTJIPmVk
  source: Nobuaki Tanaka (YouTube)
  official: true
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/sinshu/rustysynth/issues
used_by: []
---

## Summary
RustySynth is a library that plays SoundFont instruments and MIDI files inside Rust programs. You load a .sf2 file, send it notes or a song, and it returns stereo audio. For game and app developers who need General MIDI-style music without a big audio engine.
