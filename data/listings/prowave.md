---
schema_version: 14
name: "ProWave"
slug: prowave
developer: "ProWave contributors"
category: workstations/new-experimental
platforms:
- Windows
- macOS
- Linux
platforms_note: "Builds are unsigned, so Windows and macOS warn on first launch · Windows 10/11 x64 · macOS on Apple Silicon and Intel · Linux as .deb, .rpm, AppImage or Flatpak · hosts CLAP, VST3 and LADSPA effects, and AU on macOS"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free download; open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Laid out like Logic Pro, so it is familiar to Logic users, but it is alpha software with many menu entries still to come."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 0.3.3, 23 Nov 2026 (GitHub releases); the README says core development is paused"
added: 2026-12-17
peers_checked: 2026-12-17
keywords:
- k: linear
  why: "You record and arrange tracks along a timeline."
- k: lightweight
  why: "The program is about 15 MB and has no web browser inside."
- k: detailed
  why: "It has separate editors for notes, score, steps, events and automation."
differentiators:
- text: "Copies the layout and workflow of Logic Pro, and opens Logic projects with their tracks, MIDI, audio regions and plug-ins."
- text: "Runs each third-party plug-in in its own process on macOS and Linux, so one that crashes doesn’t close the program."
- text: "Includes a score view with MusicXML export, pitch and time editing for audio, and a modelled electric piano."
- text: "Unfinished: an alpha with just over half its menu entries working, and its makers have paused core development."
tags: []
industry_use: none found
reality_confidence: high
risk_label: use at your own risk
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://fabox-os.github.io/Pro-Wave/
stores: []
links:
- label: "Developer (download)"
  url: https://fabox-os.github.io/Pro-Wave/
- label: "GitHub"
  url: https://github.com/fabox-os/Pro-Wave
- label: "Releases"
  url: https://github.com/fabox-os/Pro-Wave/releases
- label: "Roadmap"
  url: https://github.com/fabox-os/Pro-Wave/blob/main/ROADMAP.md
images:
- src: /images/tools/prowave/ui.webp
  alt: "ProWave main window: library, channel strips, six tracks with MIDI and audio regions, and the mixer below"
  source: "Image: ProWave"
  permission: "official GitHub repository, https://github.com/fabox-os/Pro-Wave (docs/screenshots/tracks-and-mixer.webp), downloaded 2026-12-17"
- src: /images/tools/prowave/piano-roll.webp
  alt: "ProWave with the piano roll open under the tracks, showing quantize controls and a velocity lane"
  source: "Image: ProWave"
  permission: "official GitHub repository, https://github.com/fabox-os/Pro-Wave (docs/screenshots/piano-roll.webp), downloaded 2026-12-17"
demos:
- title: "Finally… Logic Pro for WINDOWS?! (Pro-Wave DAW)"
  youtube_id: WuRbOCip8Xo
  source: "Soniq Sounds (YouTube)"
  official: false
- title: "Someone Open Sourced Logic Pro!"
  youtube_id: QwC8nmdVoU8
  source: "Busy Works Beats (YouTube)"
  official: false
- title: "I Built a Logic Pro Clone With ChatGPT (ProWave)"
  youtube_id: -F1mGi8Yhlg
  source: "Mr. Mig (YouTube)"
  official: false
mentions:
- outlet: "Open Source Alternatives"
  title: "Pro Wave"
  url: https://www.opensourcealternatives.to/item/pro-wave
  note: "A directory entry that lists it as an open alternative to Logic Pro, Ableton Live and FL Studio."
community:
  places:
  - type: "Discord"
    status: official
    url: https://discord.gg/MRFgBsUNV4
used_by: []
---

## Summary
ProWave is a free recording and arranging program modelled on the way Logic Pro looks and works, for Windows and Linux as well as Mac. It has audio and MIDI tracks, a piano roll, a mixer with built-in effects, and plug-in hosting. It’s for people who want to try a Logic-style program on another system and don’t mind unfinished software; keep backups.
