---
schema_version: 14
name: "FluidSynth"
slug: fluidsynth
developer: "FluidSynth"
category: instruments/sample-based/samplers
platforms: [macOS, Windows, Linux, iOS, Android]
platforms_note: "On Linux and macOS it installs from package managers such as apt and Homebrew · iOS and Android builds are libraries for app developers, not apps"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, 24 Dec 2026"
licence: "LGPL-2.1"
difficulty: advanced
difficulty_reason: "It runs from a command line and has no window of its own; a separate program such as Qsynth adds one."
first_release: "2001"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Version 2.6.4, 13 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-29
keywords:
  - k: "lightweight"
    why: "Plays recorded samples, which its makers chose for low processor use."
  - k: "real-time"
    why: "Turns incoming MIDI into sound as you play."
  - k: "low-level"
    why: "Controlled by typed commands or from C code."
differentiators:
  - text: "Has no graphical interface: you type commands in its shell, or use a separate front end such as Qsynth."
  - text: "Also a C library that other music programs build in: LMMS, MusE and Denemo are among those shown on its site."
  - text: "Renders a MIDI file straight to an audio file from the command line, without playing it in real time."
  - text: "Loads SF2, compressed SF3 and DLS sound banks, and follows SoundFont modulators for live control of effects."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://www.fluidsynth.org/
stores: []
links:
  - label: "Developer"
    url: "https://www.fluidsynth.org/"
  - label: "Get FluidSynth"
    url: "https://www.fluidsynth.org/wiki/Download/"
  - label: "GitHub"
    url: "https://github.com/FluidSynth/fluidsynth"
  - label: "Documentation"
    url: "https://www.fluidsynth.org/wiki/"
images:
  - src: "/images/tools/fluidsynth/shell.webp"
    alt: "FluidSynth’s command shell in a Linux terminal, listing its commands for SoundFonts, channels and notes"
    source: "Image: FluidSynth"
    permission: "official site, https://www.fluidsynth.org/, downloaded 2026-12-24"
demos:
  - title: "How to play MIDI files in Linux (FluidSynth + GeneralUser GS v2)"
    youtube_id: "iNI8NuqnB6I"
    source: "S. Christian Collins (YouTube)"
    official: false
  - title: "How to play MIDI files in macOS (FluidSynth + GeneralUser GS v2)"
    youtube_id: "O8ZzgaGNLn0"
    source: "S. Christian Collins (YouTube)"
    official: false
mentions:
  - outlet: "LinuxLinks"
    title: "FluidSynth – SoundFont MIDI synthesizer"
    url: "https://www.linuxlinks.com/fluidsynth/"
    date: "2026-10"
    note: "Overview of what it plays, its features and how it is used."
  - outlet: "Linux Journal"
    title: "At the Sounding Edge: Using QSynth and QJackCtl"
    url: "https://www.linuxjournal.com/article/8354"
    date: "2005-06"
    note: "Column on playing FluidSynth through its Qsynth front end."
community:
  places:
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/FluidSynth/fluidsynth/discussions"}
used_by: []
---

## Summary
FluidSynth is a synthesizer that plays SoundFonts, files of recorded instruments, from MIDI notes or MIDI files. It works as a command-line program and as a library inside other music software. It’s for people who want General MIDI sounds without a DAW, and for developers who need a sound engine.
