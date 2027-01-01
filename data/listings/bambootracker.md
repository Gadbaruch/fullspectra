---
schema_version: 14
name: BambooTracker
slug: bambootracker
developer: BambooTracker contributors
category: workstations/trackers
platforms:
- macOS
- Windows
- Linux
platforms_note: Downloads for Windows 7 and later, macOS and Linux (64-bit; 32-bit on Windows too) · also packaged for FreeBSD
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: Free and open source (GPL-2.0 or later)
difficulty: advanced
difficulty_reason: You need to know tracker notation and how FM operators work.
first_release: 2018-11
first_release_confidence: high
last_update: 2025-03
last_update_note: v0.6.5, 8 March 2025 (GitHub releases); the code was still being changed in December 2026
added: &id001 2027-01-01
keywords:
- k: chiptune
  why: Writes for the sound chip of old Japanese PCs.
- k: vintage
  why: Keeps to what the NEC PC-88 and PC-98 could play.
- k: low-level
  why: Every FM operator has its own envelope sliders.
differentiators:
- text: Writes for one chip, the Yamaha YM2608 (OPNA) from NEC’s PC-8801 and PC-9801 computers.
- text: Combines FM, square-wave (SSG), rhythm and ADPCM sample channels in one song, each with its own instrument editor.
- text: Loads sounds from other chip tools, such as DefleMask presets and PMD, FMP and MUCOM88 banks.
- text: Exports WAV, plus VGM and S98 files for chip-music players.
tags:
- open-source
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://bambootracker.github.io/BambooTracker/
stores: []
links:
- label: Developer
  url: https://bambootracker.github.io/BambooTracker/
- label: Source code (GitHub)
  url: https://github.com/BambooTracker/BambooTracker
- label: Downloads
  url: https://github.com/BambooTracker/BambooTracker/releases
- label: Manual (wiki)
  url: https://github.com/BambooTracker/BambooTracker/wiki
images:
- src: /images/tools/bambootracker/ui-1.webp
  alt: 'BambooTracker: a dark blue pattern grid behind an FM instrument window with four rows of operator sliders and envelope curves'
  source: 'Image: BambooTracker'
  permission: official source, https://bambootracker.github.io/BambooTracker/ (frame of the overview animation), downloaded 2027-01-01
demos:
- title: Calamari Inkantation (Splatoon) - Bambootracker test (OPNA / YM2608)
  youtube_id: KTBtpW8Wn6s
  source: Jake Kaufman (YouTube)
  official: false
- title: Joutounin of Ceramics - Touhou 17 [BambooTracker YM2608] (PC-98)
  youtube_id: S1TbRE0IjJk
  source: BlankPxl (YouTube)
  official: false
- title: BambooTracker Export Out and Play on MSX VGMPlay Test
  youtube_id: XxnavBDSesA
  source: ToughkidCST Kim (YouTube)
  official: false
mentions:
- outlet: LinuxLinks
  title: BambooTracker - Yamaha YM2608 music tracker
  url: https://www.linuxlinks.com/bambootracker-yamaha-ym2608-music-tracker/
  date: 2026-11
  note: Short overview of its features, aimed at Linux users.
community:
  places:
  - type: Discord
    status: official
    url: https://discord.gg/gBscTMF
  - type: GitHub issues
    status: official
    url: https://github.com/BambooTracker/BambooTracker/issues
used_by:
- who: Jake Kaufman, game composer (Shovel Knight Dig)
  what: Made a Splatoon cover in it while learning it for a work project, he says under his own video.
  source_url: https://www.youtube.com/watch?v=KTBtpW8Wn6s
---

## Summary
BambooTracker is a tracker for the Yamaha YM2608, the FM sound chip in NEC’s PC-88 and PC-98 computers. You type notes and effects into columns, and shape each FM or sample instrument in its own window. It’s for chiptune writers after the sound of old Japanese PC games.
