---
schema_version: 14
name: "midish"
slug: midish
developer: "Alexandre Ratchov"
category: utilities/midi-tools
platforms: [Linux]
platforms_note: "Linux (ALSA) and OpenBSD (sndio); other Unix-like systems through raw MIDI devices · built from source, or from some distributions’ packages"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free source download on midish.org, no account · donations welcome"
licence: "BSD-style"
difficulty: expert
difficulty_reason: "Everything is a typed command, and the maker’s own instructions have you compile it."
first_release: "2003"
first_release_confidence: low
last_update: "2026-08"
last_update_note: "Version 1.5.0, 30 August 2026 (midish.org); commits continue on GitHub (December 2026)"
added: 2026-12-28
peers_checked: 2027-01-02
keywords:
  - k: lightweight
    why: "A small command-line program built for steady real-time timing."
  - k: low-level
    why: "Devices, channels, filters and tracks are all set up by hand."
  - k: minimal
    why: "No windows or buttons: a prompt and commands."
  - k: linear
    why: "Records and plays tracks along bars, with tempo and time-signature changes."
differentiators:
  - text: "Works like a shell: you record, cut, quantise and route MIDI by typing commands, and can write your own procedures."
  - text: "Filters MIDI as you play: split a keyboard, remap controllers, transpose or merge devices, live."
  - text: "Runs from scripts in batch mode, and other programs can act as its front end."
  - text: "Made for Linux and OpenBSD, using each system’s own MIDI layer (ALSA or sndio)."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-28
url: https://midish.org/
stores: []
links:
  - label: "Developer"
    url: https://midish.org/
  - label: "Manual"
    url: https://midish.org/manual.html
  - label: "Source code (GitHub)"
    url: https://github.com/ratchov/midish
images: []
demos: []
mentions: []
used_by: []
---

## Summary
A MIDI sequencer and filter that runs in a terminal. You type commands to record and edit tracks, route and transform what your keyboards send, sync to other gear, and import or export standard MIDI files. It makes no sound itself. For Linux and OpenBSD users with hardware or software synths to drive.
