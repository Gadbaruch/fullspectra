---
schema_version: 14
name: "DawVert"
slug: dawvert
developer: "DawVert"
category: utilities/midi-tools
platforms:
- Windows
- Linux
platforms_note: "A set of Python scripts you run yourself, not an installer · needs Python and several packages · its ready-made helper libraries are .dll and .so files, for Windows and Linux; macOS isn’t mentioned"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free download; open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "You install Python packages yourself, and the documented way to use it is typed commands."
first_release: "2022-07"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Development branch, 18 Nov 2026; the main branch last changed in Sep 2026 (GitHub)"
added: 2026-12-17
peers_checked: 2026-12-26
keywords:
- k: automatic
  why: "You name an input file and an output type, and it writes the new project."
- k: low-level
  why: "It is run from a command line, with options for each format."
- k: chiptune
  why: "It reads FamiStudio, FamiTracker, DefleMask and other chip-music files."
differentiators:
- text: "Converts whole projects between DAWs: it reads and writes FL Studio, Ableton Live 11, LMMS, Reaper and DAWproject files."
- text: "Opens old tracker and chip-music files, such as MOD, XM, IT, DefleMask and FamiTracker text, and turns them into DAW projects."
- text: "Reads songs saved from browser tools such as BeepBox, Soundation, Amped Studio and Online Sequencer."
- text: "Can swap some FL Studio and LMMS built-in devices for free plug-ins, for example Vital in place of SimSynth."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://github.com/DawVert/DawVert
stores: []
links:
- label: "GitHub (download)"
  url: https://github.com/DawVert/DawVert
- label: "Supported inputs"
  url: https://github.com/DawVert/DawVert/blob/main/docs/input_plugins.md
- label: "Supported outputs"
  url: https://github.com/DawVert/DawVert/blob/main/docs/output_plugins.md
images: []
demos: []
mentions: []
community:
  places:
  - type: "Discord"
    status: official
    url: https://discord.gg/SWkR6Z9pQC
  - type: "GitHub Discussions"
    status: official
    url: https://github.com/DawVert/DawVert/discussions
used_by: []
---

## Summary
DawVert converts music project files from one program’s format to another, so a song started in one DAW can be opened in a different one. You give it a file and the format you want, from the command line, and it writes the new project. It’s for people comfortable with Python who are moving between DAWs or rescuing songs from old trackers and web tools.
