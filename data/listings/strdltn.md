---
schema_version: 14
name: strdltn
slug: strdltn
developer: alienmind
category: code/live-coding
platforms:
- macOS
- Windows
- Linux
- Web
platforms_note: Web page for computer, tablet or phone · VS Code extension (1.95+) for Windows, macOS and Linux; the maker tests on Windows, and expects macOS to work
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: Free and open source (AGPL-3.0 or later)
difficulty: intermediate
difficulty_reason: Faders and clips help, but a song is still Strudel code.
first_release: 2026-12
first_release_confidence: high
last_update: 2026-12
last_update_note: v0.9.0, 31 December 2026 (GitHub releases)
added: &id001 2027-01-01
peers_checked: 2027-01-01
keywords:
- k: loop-based
  why: Clips and scenes launch from a grid, one column for each part.
- k: visual
  why: Scopes and piano rolls sit between the lines of code.
- k: live
  why: You change the song while it plays, by typing or from a MIDI controller.
- k: educational
  why: A guided tour and a 20-stage game that listens to your code.
differentiators:
- text: Runs inside VS Code as an extension, or as a web page that also fits a phone.
- text: Every fader, knob and clip you touch is written into the song as normal Strudel code, which also plays on strudel.cc.
- text: Launches clips and scenes from a Launchkey or a Push, which shows the song on its screen.
- text: Renders a song to WAV, MP3 or MIDI, and records knob moves as automation.
tags:
- open-source
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://www.strdltn.com
stores: []
links:
- label: Developer
  url: https://www.strdltn.com
- label: Open in the browser
  url: https://livecode.strdltn.com
- label: VS Code extension
  url: https://marketplace.visualstudio.com/items?itemName=alienmind.strdltn
- label: Source code (GitHub)
  url: https://github.com/alienmind/strdltn
- label: Manual
  url: https://github.com/alienmind/strdltn/blob/main/doc/USERMANUAL.md
images:
- src: /images/tools/strdltn/ui-1.webp
  alt: 'strdltn in VS Code: Strudel code with a piano roll between the lines, above a rack with a keyboard, envelope and filter'
  source: 'Image: alienmind'
  permission: official source, https://github.com/alienmind/strdltn, downloaded 2027-01-01
- src: /images/tools/strdltn/ui-2.webp
  alt: 'strdltn’s Clips view: a coloured column of clips for each part, with scenes on the right'
  source: 'Image: alienmind'
  permission: official source, https://github.com/alienmind/strdltn, downloaded 2027-01-01
demos:
- title: '[str]dltn Live[code] 0.8.0: your Strudel code, shown as devices (free VS Code extension)'
  youtube_id: NCgtRf0yFSE
  source: AlienMind (YouTube)
  official: true
- title: Malfunctioning Collective - Sea of Souls [strdltn live code cover]
  youtube_id: j3DoGGZGwxE
  source: AlienMind (YouTube)
  official: true
- title: 'Strudel, function by function: hear it, see it'
  youtube_id: 2VwtYzMTNH8
  source: AlienMind (YouTube)
  official: true
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/alienmind/strdltn/issues
  channels:
  - label: YouTube
    url: https://www.youtube.com/@AlienMindzZz
used_by: []
---

## Summary
strdltn puts the Strudel live-coding language inside something that looks like a DAW: faders, devices, clips, a piano roll and a sound browser around the code. You can type, or move the controls and watch the code change. It’s for people who like writing music as code but want to see and mix it too.
