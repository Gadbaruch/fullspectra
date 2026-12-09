---
schema_version: 13
name: "plynth"
slug: plynth
developer: plynth
developer_note: "Independent developer of plynth"
category: workstations/trackers
platforms: [Linux]
platforms_note: "Steam Deck and x86_64 Linux PCs · not Arm handhelds"
formats: [Standalone]
price_usd: 24.99
price_model: paid
price_note: "$24.99 on itch.io (Steam key included before 14 Dec 2026) · demo available"
difficulty: intermediate
difficulty_reason: "LSDJ-style tracker with FX commands; a built-in tutorial helps."
first_release: "2026-11"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Updated on itch.io 2026-12"
added: 2026-12-09
differentiators:
  - text: "A tracker designed for the Steam Deck’s gamepad, in the line of LSDJ and the Dirtywave M8."
    vs: &peers [1oogames-lovely-composer, 8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, famistudio, furnace, klystrack, lsdj, milkytracker, openmpt, oxide-tracker, pata-tracker, radium, renoise, schism-tracker, sunvox, wavetracker, poketrack]
  - text: "16 tracks, three FX lanes per row and 24 synth engines on the open-source Plaits voice."
    vs: *peers
  - text: "WAV sampling, wavetables and insert effects."
    vs: *peers
keywords:
  - k: hands-on
    why: "Played on a gamepad."
  - k: low-level
    why: "Three-character FX commands."
  - k: hardware-like
    why: "Feels like an M8."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://plynth.fm/manual
links:
  - label: itch.io
    url: https://plynth.itch.io/plynth
  - label: Manual
    url: https://plynth.fm/manual
images:
  - src: /images/tools/plynth/interface.webp
    alt: "plynth pattern screen: hex-style tracker rows in pink and purple with a waveform display"
    source: "Image: plynth (itch.io page)"
    permission: "official page, https://plynth.itch.io/plynth, downloaded 2026-12-09"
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
A tracker for the Steam Deck, built around the gamepad like LSDJ or the Dirtywave M8. Sixteen tracks, Plaits-based synth engines, sampling and effects, with a tutorial to get you started.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- No demo video found.

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Trackers: a gamepad tracker for the Steam Deck.
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
