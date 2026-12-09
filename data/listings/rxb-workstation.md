---
schema_version: 13
name: "RXB Workstation"
slug: rxb-workstation
developer: Brand RPB
developer_note: "Steam credits Brand RPB; the App Store lists Ryno Brand and the YouTube channel is Global_X_Brand"
category: workstations/grooveboxes
platforms: [Windows, iOS]
platforms_note: "Windows 10/11 64-bit on Steam; iPad on the App Store (iPadOS 16+, no MIDI controller input on iPad) · runs fully offline, no account"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Windows", platforms: [Windows], usd: 4.99, eur: 4.89, note: "Steam" }
  - { label: "iPad", platforms: [iOS], usd: 9.99, note: "App Store" }
price_note: "Prices on 9 Dec 2026"
difficulty: intermediate
difficulty_reason: "Pads play the moment it opens, but the step grid, bus mixer, chopping, song mode and DMX output take time to learn."
first_release: "2026-09"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "2.6.9 (NOISE polysynth and KEYS) on 12 Nov 2026 and a GRID KEYGRP update on 20 Nov 2026 (developer page); iPad release 22 Nov 2026; Steam release 16 Sep 2026"
added: 2026-12-09
keywords:
  - k: hands-on
    why: "Sixteen pads that are always live: nothing to arm or route, and edits land while the transport runs."
  - k: live
    why: "A clip launcher triggers scenes quantised to the bar, and song mode plays the arrangement section by section."
  - k: loop-based
    why: "A 32-step grid per pad with sixteen scenes for patterns, chained into sections in song mode."
  - k: audiovisual
    why: "Art-Net DMX output runs eight lighting scenes from the same transport as the music."
differentiators:
  - text: "Sends Art-Net DMX over the local network, with a master dimmer, beat sync and eight lighting scenes driven by the music's transport."
    vs: &peers [ableton-note, akai-mpc-3, arturia-spark-2, audiomodern-playbeat-4, auxdemux-kiseleen, auxdemux-v-gr1d, beatmaker-3, drambo, drumbit, fantasysynth, first-circuit, groovedeck, jimaudio-groove-rider-2, koala-sampler, korg-gadget-3, native-instruments-maschine, patterning-3, pizzaboss, rp-8, rytmik-studio, subverselab-ru-8]
  - text: "Mixes through five fixed summing buses (drums, music, vox, FX, backing), with LUFS and true-peak metering and sidechain compression keyed from any pad."
    vs: *peers
  - text: "Eight backing-track lanes for stems share one timeline with the song sections, next to the pads."
    vs: *peers
  - text: "Runs fully offline with no account, and its factory sounds were synthesised by its own engine, cleared for commercial use."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://rynobrand.github.io/rxb-workstation/
stores:
  - label: "Steam (Windows)"
    url: https://store.steampowered.com/app/5157640/RXB_Workstation/
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/rxb-workstation/id6834072824
links:
  - label: "Developer"
    url: https://rynobrand.github.io/rxb-workstation/
images:
  - src: /images/tools/rxb-workstation/ui-1.webp
    alt: "RXB Workstation: the main view with a song waveform across the top, a kick pad's waveform, the 4×4 pad grid, a control surface and the step strip"
    source: "Image: Brand RPB"
    permission: "official store page, https://store.steampowered.com/app/5157640/RXB_Workstation/ (screenshot 1), downloaded 2026-12-09"
  - src: /images/tools/rxb-workstation/ui-2.webp
    alt: "RXB Workstation: the mixer with drums, music, vox, FX and backing buses beside the pad grid"
    source: "Image: Brand RPB"
    permission: "official store page, https://store.steampowered.com/app/5157640/RXB_Workstation/ (screenshot 4), downloaded 2026-12-09"
  - src: /images/tools/rxb-workstation/ui-3.webp
    alt: "RXB Workstation: the full-screen DAW view with four backing-track lanes under coloured song sections"
    source: "Image: Brand RPB"
    permission: "official store page, https://store.steampowered.com/app/5157640/RXB_Workstation/ (screenshot 2), downloaded 2026-12-09"
  - src: /images/tools/rxb-workstation/ui-4.webp
    alt: "RXB Workstation: the maximised step grid with red hits per pad and the MIDI file exchange panel"
    source: "Image: Brand RPB"
    permission: "official store page, https://store.steampowered.com/app/5157640/RXB_Workstation/ (screenshot 5), downloaded 2026-12-09"
demos:
  - title: "Sixteen pads, zero setup — RXB // 01"
    youtube_id: "3pBZtnB1dpY"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "Draw it, then break it — RXB // 03"
    youtube_id: "rGec2vocJ7k"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "Eight backing tracks, one clock — RXB // 04"
    youtube_id: "F1mDzMwNpng"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "One pad, four sounds — RXB // 07"
    youtube_id: "pnbJxTxrrPU"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "Make a track with your pads as keys — RXB // 08"
    youtube_id: "5wWL8gdCNRg"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "Chop a break, flip a beat — RXB // 09"
    youtube_id: "ZXmPQJnKJhk"
    source: "Global_X_Brand (YouTube)"
    official: true
  - title: "Build a song, then play it — RXB // 10"
    youtube_id: "j-Q6kXdlICQ"
    source: "Global_X_Brand (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board; the developer page has a support page"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Global_X_Brand
  sentiment: "Too new to judge: Steam release Sept 2026, iPad Nov 2026, no App Store ratings yet."
used_by: []
---

## Summary
A pad-first beat-making and mixing workstation for Windows and iPad. Sixteen pads across four banks each hold four sample layers and a 32-step grid with per-step velocity, pan, probability and ratchet; a keygroup mode and the NOISE polysynth play melodies. You chop samples onto pads without touching the source file, mix through drums, music, vox, FX and backing buses, run eight lanes of backing tracks and arrange scenes into a song you can launch live. It's for beatmakers and performers who want a self-contained, offline groovebox.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Developer credit differs by store: Brand RPB (Steam, site footer), Ryno Brand (App Store), Global_X_Brand (YouTube). Listed as Brand RPB.
- iPad euro price not read.
- MIDI: Windows supports a MIDI keyboard for NOISE/KEYS; the iPad version leaves out MIDI controller input (developer page). MIDI file import/export shown in a Steam screenshot.
- No VST hosting mentioned anywhere.
- Mentions: no coverage found ("RXB Workstation" search returns only unrelated results). Reddit not checked.
- Used by: none found; not expected.
- Reality confidence medium: on sale on Steam and the App Store with a developer page and a video series, but no independent coverage.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad; filed under Grooveboxes: the developer calls it "a pad-first production and mixing workstation" with 16 pads and a 32-step grid. Facts from the developer page (rynobrand.github.io), the Steam store API, the iTunes lookup API and YouTube oEmbed.
- 2026-12-09 differentiators checked against all 21 live listings on the shelf (Claude).
- 2026-12-09 added to the list "Sample flipping: chop, stretch, resample" (Chop it).
- 2026-12-09 peer re-check (Steam round): fantasysynth, groovedeck joined the shelf; differentiators still hold, added to `vs`.
