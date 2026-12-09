---
schema_version: 13
name: "FamiStudio"
slug: famistudio
developer: BleuBleu
developer_note: "Pseudonymous developer of the open-source FamiStudio"
category: workstations/trackers
platforms: [Windows, macOS, Linux, Android]
platforms_note: "Windows, macOS, Linux, Android"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source · Android version on Google Play"
difficulty: beginner
difficulty_reason: "A DAW-style piano roll with no hexadecimal."
first_release: "2019-04"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "Updated on itch.io 2026-11"
added: 2026-12-09
tags: [open-source]
differentiators:
  - text: "A NES music editor with a modern DAW-style piano roll instead of a tracker grid."
    vs: &peers [1oogames-lovely-composer, 8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, furnace, klystrack, lsdj, milkytracker, openmpt, oxide-tracker, pata-tracker, plynth, radium, renoise, schism-tracker, sunvox, wavetracker, poketrack]
  - text: "Supports the NES expansion chips (VRC6, VRC7, FDS, MMC5, Namco 163, S5B, EPSM) and DPCM samples."
    vs: *peers
  - text: "Exports WAV, NSF, ROM and sound-engine code for NES homebrew."
    vs: *peers
keywords:
  - k: chiptune
    why: "Real NES sound."
  - k: detailed
    why: "Every expansion chip and engine export."
  - k: visual
    why: "Piano roll, no hex."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://famistudio.org/
links:
  - label: itch.io
    url: https://bleubleu.itch.io/famistudio
  - label: Developer
    url: https://famistudio.org/
images:
  - src: /images/tools/famistudio/interface.webp
    alt: "FamiStudio window: coloured note blocks in a piano roll over the song timeline, with the FamiStudio logo"
    source: "Image: BleuBleu (itch.io page)"
    permission: "official page, https://bleubleu.itch.io/famistudio, downloaded 2026-12-09"
demos:
  - title: "FamiStudio 4.0.0 - Tutorial"
    youtube_id: "46jjM9c36ZE"
    source: "FamiStudio (YouTube)"
    official: true
  - title: "FamiStudio 4.0.0 - Release Trailer"
    youtube_id: "pgJYHGu8yio"
    source: "FamiStudio (YouTube)"
    official: true
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free NES music editor that works like a modern DAW: a piano roll with drag-and-drop notes, instruments and envelopes, but every sound is the real Nintendo chip and its expansions. It exports audio, NSF files and code for homebrew games.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Release month estimated from itch.io upload order (no date shown on the page).

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Trackers: an NES music editor.
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
