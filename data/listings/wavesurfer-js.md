---
schema_version: 13
name: wavesurfer.js
slug: wavesurfer-js
developer: katspaugh and contributors
developer_note: "Open-source project started in 2012 by katspaugh; supported by sponsors"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "TypeScript/JavaScript library for any modern browser (HTML5 Audio and Web Audio)"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD-3-Clause)"
licence: "BSD-3-Clause"
difficulty: beginner
difficulty_reason: "A few lines create an interactive waveform player; plugins add regions, timelines and spectrograms."
first_release: "2012"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "8.1.1 (GitHub release, 24 Nov 2026)"
added: 2026-12-07
differentiators:
  - text: "A ready-made waveform player for the browser: it plays the audio itself and draws an interactive, zoomable waveform."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, tone-js, web-audio-modules, webmidi-js, webpd]
  - text: "Plugins for regions, spectrograms and recording."
    vs: *peers
keywords:
  - k: high-level
    why: "Ready-made waveform player with plugins for regions, markers and spectrograms."
  - k: minimal
    why: "Focused on one job: drawing and controlling audio waveforms."
  - k: real-time
    why: "Waveforms follow playback, seeking and edits live."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://wavesurfer.xyz/
stores: []
links:
  - label: Developer
    url: https://wavesurfer.xyz/
  - label: Source code (GitHub)
    url: https://github.com/katspaugh/wavesurfer.js
images:
  - src: /images/tools/wavesurfer-js/ui-1.webp
    alt: "A waveform rendered by wavesurfer.js"
    source: "Image: wavesurfer.js"
    permission: "official repo README, https://github.com/katspaugh/wavesurfer.js (README screenshot), downloaded 2026-12-07"
demos:
  - title: "How To Add Music Wave On Website Using HTML CSS JavaScript | Wavesurfer Tutorial"
    youtube_id: "RJjz10PD16A"
    source: "GreatStack (YouTube)"
    official: false
  - title: "Awesome Audio Visualization HTML CSS Wavesurfer JS"
    youtube_id: "HiXQTrQV5bo"
    source: "WebDevPie (YouTube)"
    official: false
  - title: "WaveSurfer.js From Beginner to Professional | Visual Control of Audio Waves with Quality"
    youtube_id: "dXBT_hfnIMQ"
    source: "Hossam Rashad (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Discussions / Issues
      status: official
      url: https://github.com/katspaugh/wavesurfer.js/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open-source library for interactive audio waveforms in the browser. Drop in an audio file and you get a playable, zoomable waveform; plugins add regions, markers, timelines, minimaps, spectrograms and recording. A common building block for web-based editors, sample browsers and music players.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- visual → suggest: new

## Missing / to check
- Scope: visualisation/playback rather than sound generation; added to round out the shelf. Gad may prefer to drop it.
- Maintainer real name not checked.
- Images: a waveform screenshot from the official README.
- No press mentions found.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the site calls it "an open-source audio visualization library for creating interactive, customizable waveforms".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers abcjs and Peaks.js (batch 11), slugs added to vs (Claude). Differentiator 1 reworded because Peaks.js also draws zoomable waveforms: "Interactive, zoomable waveforms in the browser." → "A ready-made waveform player for the browser: it plays the audio itself and draws an interactive, zoomable waveform."
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
