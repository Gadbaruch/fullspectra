---
schema_version: 14
name: ro-mono-303
slug: lemus-ro-mono-303
developer: Lemus
category: instruments/synths/analog-style
platforms:
- macOS
- Windows
- Linux
platforms_note: 'macOS 11+ (Universal) · Windows 10+ · Linux x64, also LV2 · beta · unsigned: macOS and Windows warn at install'
formats:
- VST3
- AU
- LV2
- Standalone
price_usd: 0
price_model: open-source
price_note: Free download, no account · source code under GNU AGPLv3
difficulty: intermediate
difficulty_reason: The voice is simple; the original’s sequencer has its own way of entering notes and time.
first_release: 2026-12
first_release_confidence: medium
last_update: 2026-12
last_update_note: Version 0.5.2, 28 December 2026 (GitHub)
added: 2026-12-28
peers_checked: 2027-01-02
keywords:
- k: vintage
  why: Models the 1981 Roland TB-303 from its service notes.
- k: hardware-like
  why: Can run the original sequencer program, programmed as on the hardware.
- k: detailed
  why: A service view opens six trimmers with test meters.
differentiators:
- text: 'Pick which 303 you play: factory settings or one of four measured units, among them acid trance artist Kai Tracid’s.'
- text: With the original’s CPU ROM file, which you must supply, it runs the TB-303’s own sequencer program; without it, it is a voice played over MIDI.
- text: The developer publishes its measurements against real units and a list of what still differs.
tags:
- emulation
- open-source
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-28
url: https://lemusdev.org/ro-mono-303/
stores: []
links:
- label: Developer
  url: https://lemusdev.org/ro-mono-303/
- label: User guide
  url: https://lemusdev.org/ro-mono-303/guide/
- label: Source code (GitHub)
  url: https://github.com/lemus-dev/lemus
images:
- src: /images/tools/lemus-ro-mono-303/ui.webp
  alt: 'ro-mono-303 in voice mode: a silver TB-303 style panel with knobs, pattern dials and a small keyboard'
  source: 'Image: Lemus'
  permission: official site, https://lemusdev.org/ro-mono-303/, downloaded 2026-12-28
- src: /images/tools/lemus-ro-mono-303/kai-tracid.webp
  alt: 'ro-mono-303 with the Kai Tracid unit selected: blue lights and a tracid sticker on the panel'
  source: 'Image: Lemus'
  permission: official site, https://lemusdev.org/ro-mono-303/, downloaded 2026-12-28
demos:
- title: I Turned My Original Roland TB-303 Into a FREE Plugin
  youtube_id: fsNqa__8XUM
  source: Kai Tracid (YouTube)
  official: false
- title: Lemus ‘ro-mono-303’ Roland TB-303 Bass Line VST emulation of Kai Tracid’s personal hardware
  youtube_id: i0drQQ9-2OY
  source: Unidance 303 Mods and Clones (YouTube)
  official: false
- title: 303 comparison abl3 vs ro-mono-303
  youtube_id: V69fkY1vUNw
  source: Sergio Frias (YouTube)
  official: false
- title: Lemus “ro-mono-303” (Plugin Demo, in Japanese)
  youtube_id: iq6j4Akhizc
  source: DTMer_info (YouTube)
  official: false
  kind: short
mentions:
- outlet: Gearnews
  title: Get Your Hands on Kai Tracid’s TB-303 as a Free Plugin
  url: https://www.gearnews.com/kai-tracids-tb-303-synth/
  date: 2026-12
  note: How Kai Tracid’s own unit came to be measured, and what the ROM adds.
community:
  places:
  - type: Forum
    status: official
    url: https://lemus.discourse.group
    note: Lemus forum, linked from lemusdev.org
used_by: []
---

## Summary
An open-source emulation of the Roland TB-303 bass synth, modelled from the schematics and fitted to recordings of real units. It works as a bass voice over MIDI straight away; the original step sequencer needs a ROM file that isn’t included. For acid lines, and for people who like to look inside the machine.
