---
schema_version: 13
name: "Signal"
slug: signal-midi-sequencer
developer: ryohey
developer_note: "Independent developer (Japan); a weekend project"
category: workstations/browser-daws
platforms: [Web]
platforms_note: "Chrome, Firefox and Safari on desktop · installable as a PWA · Web MIDI input and output"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT) · sponsors welcome"
difficulty: beginner
difficulty_reason: "A clean multitrack piano roll in the browser with nothing to install."
first_release: "2016"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "GitHub repository last updated 23 Nov 2026"
added: 2026-12-07
keywords:
  - k: minimal
    why: "A lightweight MIDI editor focused on writing notes."
  - k: linear
    why: "Multitrack piano roll with tempo and time-signature changes along the song."
  - k: playful
    why: "Load a SoundFont and start composing in seconds, in the browser."
differentiators:
  - text: "A MIDI editor rather than a full DAW: piano roll, SoundFont playback and Web MIDI."
    vs: &peers [amped-studio, audiotool, bandlab, beepbox, fl-studio-web, gridsound, jummbox, opendaw, riffle, sesh, soundation, soundtrap, ultrabox, draum-1040, loopdaw]
  - text: "Installable as an app."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://signal.vercel.app/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://signal.vercel.app/
  - label: "Source code"
    url: https://github.com/ryohey/signal
images:
  - src: /images/tools/signal-midi-sequencer/ui-1.webp
    alt: "Signal piano roll with track list, velocity lane and transport"
    source: "Image: ryohey (Signal)"
    permission: "official GitHub README, https://github.com/ryohey/signal, downloaded 2026-12-07"
demos:
  - title: "Signal Midi Editor and (Web based) Claude"
    youtube_id: "qbCdSiP-b2g"
    source: "Calvin Williamson (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/ryohey/signal
  channels: []
used_by: []
---

## Summary
A free, open-source MIDI editor that runs in the browser: a multitrack piano roll with velocity, pitch bend and expression, SoundFont playback, Web MIDI recording and fast WAV export. It handles odd time signatures and tempo changes and can be installed as an app. It's a light alternative to a full DAW for sketching and arranging MIDI.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Workstations feels set)

## Missing / to check
- URL: the README links signalmidi.app while the live app was read at signal.vercel.app; confirm the canonical address.
- Images: the screenshot embedded in the GitHub README (2048×1536, resized).
- Only one demo found.
- Mentions: none added in this pass; look for independent reviews.
- Used by: none found. Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Browser DAWs: its site calls it a "Fully Open-sourced Online MIDI Editor"
- 2026-12-07 demo oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 images added from official pages (saved through a browser where the site blocks downloads)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (draum-1040, loopdaw); still hold, `vs` updated (Claude).
