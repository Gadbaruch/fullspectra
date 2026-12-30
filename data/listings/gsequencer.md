---
schema_version: 14
name: "GSequencer"
slug: gsequencer
developer: "Joël Krähemann"
category: workstations/full-daws
platforms: [macOS, Windows, Linux]
platforms_note: "Mac App Store (macOS 11+), Linux packages and AppImage, Windows build · hosts LADSPA, DSSI, LV2, VST3 and Audio Unit plug-ins"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0), also free on the Mac App Store"
licence: "GPL-3.0-or-later"
difficulty: advanced
difficulty_reason: "You add machines and link their channels by hand in a properties window."
first_release: "2005"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Version tag 9.7.21, 26 December 2026 (GitHub)"
added: 2026-12-30
peers_checked: 2026-12-30
keywords:
  - k: modular
    why: "Machines are added one by one and linked to outputs."
  - k: detailed
    why: "Every audio channel can be edited on its own."
  - k: low-level
    why: "Built on a threaded audio library that others can use."
differentiators:
  - text: "Works as a set of machines (drum and matrix sequencers, synths, SoundFont players) whose channels you link to an output."
  - text: "Edits notes, automation and waves across many audio channels at once."
  - text: "Made so the whole program can be run from the keyboard."
  - text: "Its audio engine is a separate C library, documented for other programs to build on."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://www.nongnu.org/gsequencer/
stores:
  - label: "Mac App Store"
    url: https://apps.apple.com/us/app/com-gsequencer-gsequencer/id6474871937
links:
  - label: "Developer"
    url: https://www.nongnu.org/gsequencer/
  - label: "Source code (GitHub)"
    url: https://github.com/gsequencer/gsequencer
images:
  - src: /images/tools/gsequencer/ui.webp
    alt: "GSequencer: rows of machine channels above a piano roll, in a blue theme"
    source: "Image: GSequencer"
    permission: "official site, https://www.nongnu.org/gsequencer/, 2026-12-30"
demos:
  - title: "Advanced Gtk+ Sequencer - screencast 11-01-2020"
    youtube_id: "Drz8d61wEMs"
    source: "GSequencer (YouTube)"
    official: true
  - title: "Advanced Gtk+ Sequencer synth #008"
    youtube_id: "-U6RnJOjIxA"
    source: "GSequencer (YouTube)"
    official: true
  - title: "gsequencer v0.9.18 - screencast"
    youtube_id: "0qIMoHb1pnk"
    source: "GSequencer (YouTube)"
    official: true
  - title: "gsequencer screencast"
    youtube_id: "X3BveA9xgqs"
    source: "GSequencer (YouTube)"
    official: true
mentions: []
used_by: []
---

## Summary
A sequencer and small studio, short for Advanced Gtk+ Sequencer. You add drum machines, synths and sample players, write in a piano roll, record audio and draw automation. For Linux users above all, and anyone who likes wiring things up themselves.
