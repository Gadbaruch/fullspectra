---
schema_version: 13
name: Kabelsalat
slug: kabelsalat
developer: Felix Roos
developer_note: "Co-creator of Strudel; the ICLC 2025 paper is co-authored with Raphaël Maurice Forment"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser at kabel.salat.dev · also published as JavaScript packages (@kabelsalat/web) · code on Codeberg"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (AGPL-3.0-or-later)"
licence: "AGPL-3.0-or-later"
difficulty: advanced
difficulty_reason: "Short JavaScript lines in the browser, but you need to think like a modular synth patch."
first_release: "2024"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Codeberg commit 30 Nov 2026; @kabelsalat/web 0.4.1 on npm"
added: 2026-12-07
differentiators:
  - text: "A live-codable modular synth: JavaScript chains become a signal graph."
    vs: &peers [extempore, gibber, glicol, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Synthesis from scratch rather than samples."
    vs: *peers
keywords:
  - k: modular
    why: "You patch oscillators, filters and envelopes like cables on a modular synth, written as code."
  - k: live
    why: "A browser REPL for changing the audio graph while it plays, used at algoraves."
  - k: minimal
    why: "A small, experimental set of DSP nodes rather than a full sample-based system."
  - k: experimental
    why: "The developers call it an experimental live-codable modular synthesizer."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://kabel.salat.dev/
stores: []
links:
  - label: Developer
    url: https://kabel.salat.dev/
  - label: Docs
    url: https://kabel.salat.dev/learn/
  - label: Source code (Codeberg)
    url: https://codeberg.org/froos/kabelsalat
  - label: ICLC 2025 paper
    url: https://iclc.toplap.org/2025/catalogue/paper/kabelsalat-live-coding-audio-visual-graphs-on-the-web-and-beyond.html
images:
  - src: /images/tools/kabelsalat/ui-1.webp
    alt: "Kabelsalat editor with patch code on the left and its generated cable graph on the right"
    source: "Image: screenshot of the app"
    permission: "screenshot of the official web app at https://kabel.salat.dev/, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "eddyflux algorave set @ rudolf5"
    youtube_id: "MXz8131Ut0A"
    source: "eddyflux (YouTube)"
    official: false
  - title: "#looptober 02"
    youtube_id: "_9FFQm7tHjo"
    source: "pulusound (YouTube)"
    official: false
mentions:
  - outlet: "ICLC 2025"
    title: "Kabelsalat: Live Coding Audio-Visual Graphs on the Web and Beyond"
    url: https://iclc.toplap.org/2025/catalogue/paper/kabelsalat-live-coding-audio-visual-graphs-on-the-web-and-beyond.html
    date: "2025"
    note: "Conference paper describing the graph language, its browser REPL and its other targets."
community:
  places:
    - type: Codeberg Issues
      status: official
      url: https://codeberg.org/froos/kabelsalat/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A live-codable modular synthesizer in the browser: you write short JavaScript chains of oscillators, filters and envelopes, and they become a signal graph you can rewire while it plays. It comes from Strudel co-creator Felix Roos and is small and experimental, aimed at live coders who want synthesis from scratch rather than samples.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: one screenshot of the official web app (no official image exists); replace if the developer publishes one.
- Demos: both videos are by users; descriptions (per search results) say they use Kabelsalat. "eddyflux" may be Felix Roos's own artist name; not confirmed, so marked unofficial.
- No press mentions found outside the ICLC paper (searched CDM, Synthtopia and others).
- First release: GitHub repo started Jun 2024 (now moved to Codeberg). Medium confidence.
- Reality confidence medium: young project, version 0.4.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Live coding: README "an experimental live-codable modular synthesizer", repo description "live coding audio graphs".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 screenshot of the official web app added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
