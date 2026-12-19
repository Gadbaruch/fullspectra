---
schema_version: 14
name: "Synkopa"
slug: synkopa
developer: "miskibin"
category: workstations/full-daws
platforms: [Windows, macOS, Linux]
platforms_note: "Apple Silicon Macs only (macOS 13.4+), not notarised yet, so it has to be allowed in System Settings · an early browser preview has only some of the features · hosts VST3 and CLAP, plus LV2 effects on Linux"
formats: [Standalone]
price_usd: 0
price_model: "open-source"
price_note: "Free download with no account; open source (AGPL-3.0)"
licence: "AGPL-3.0 (doesn’t cover the music you export)"
difficulty: "intermediate"
difficulty_reason: "Anyone who knows FL Studio will recognise it; newcomers have patterns, a playlist and a mixer to learn."
first_release: "2026-11"
first_release_confidence: "medium"
last_update: "2026-12"
last_update_note: "Version 0.9.61, 17 Dec 2026 (GitHub)"
added: 2026-12-17
peers_checked: 2026-12-19
keywords:
- k: loop-based
  why: "You build patterns in a Channel Rack and place them on a playlist."
- k: visual
  why: "Every built-in effect draws what it is doing to the sound."
- k: hands-on
  why: "Step sequencer, piano roll and pitch editor are all edited by mouse."
differentiators:
- text: "A note-by-note vocal pitch editor is built in, and can pull a take onto a guide vocal in one step."
- text: "Reads the tempo, key and chords of any audio clip offline, and sends the chords to the piano roll."
- text: "An FL Studio-style pattern workflow that also records audio, with loop takes and comping."
- text: "A command-line tool lets a script or an AI agent edit the open project, with each change one undo step."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://miskibin.github.io/synkopa/
stores: []
links:
- label: "Developer"
  url: https://miskibin.github.io/synkopa/
- label: "User guide"
  url: https://miskibin.github.io/synkopa/docs/
- label: "GitHub"
  url: https://github.com/miskibin/synkopa
- label: "Releases"
  url: https://github.com/miskibin/synkopa/releases/latest
images:
- src: /images/tools/synkopa/ui-1.webp
  alt: "Synkopa with a song open: patterns on the left, the playlist, the mixer below and an equaliser window"
  source: "Image: Synkopa"
  permission: "official GitHub repo, https://github.com/miskibin/synkopa (site/img/readme-hero.webp), downloaded 2026-12-17"
- src: /images/tools/synkopa/ui-2.webp
  alt: "The pitch editor showing the notes of a vocal take"
  source: "Image: Synkopa"
  permission: "official GitHub repo, https://github.com/miskibin/synkopa (site/img/readme/pitch.webp), downloaded 2026-12-17"
demos:
- title: "Open source DAW for people and AI, and Agent made this beat in it"
  youtube_id: "wtuHDyIQpYk"
  source: "synkopa (YouTube)"
  official: true
mentions: []
community:
  places:
  - type: "Discord"
    status: official
    url: https://discord.gg/zHMjE3fCY
  channels:
  - label: YouTube
    url: https://www.youtube.com/@miskibin
used_by: []
---

## Summary
Synkopa is a free DAW for making beats and recording vocals, with a workflow modelled on FL Studio. You write patterns in a step sequencer or piano roll, arrange them on a playlist, record over them and mix with 26 built-in effects or your own plug-ins. It’s for beatmakers who want that way of working for free, including on Linux. It can’t open FL Studio projects.
