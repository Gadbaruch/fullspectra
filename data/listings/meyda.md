---
schema_version: 13
name: Meyda
slug: meyda
developer: Meyda core team
developer_note: "Hugh Rawlinson, Nevo Segal, Jakub Fiala and Sam Wray"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript library for the browser (Web Audio API) and Node.js; also a command-line tool for offline extraction"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Simple API, but using features like spectral centroid or MFCC well needs some audio-analysis knowledge."
first_release: "2014"
first_release_confidence: medium
last_update: "2024-04"
last_update_note: "v5.6.3 (GitHub release, 21 Apr 2024)"
added: 2026-12-07
differentiators:
  - text: "Extracts audio features like loudness, spectral centroid and MFCCs."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "For audio-reactive visuals and installations."
    vs: *peers
keywords:
  - k: real-time
    why: "Extracts loudness, spectral and timbre features live from a microphone or stream."
  - k: high-level
    why: "Ask for a feature by name; the FFT and windowing are handled for you."
  - k: minimal
    why: "A small, focused library that does one job: audio feature extraction."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://meyda.js.org/
stores: []
links:
  - label: Developer (docs)
    url: https://meyda.js.org/
  - label: Source code (GitHub)
    url: https://github.com/meyda/meyda
images:
  - src: /images/tools/meyda/logo.webp
    alt: "Meyda logo"
    source: "Image: Meyda"
    permission: "official GitHub organisation avatar, https://github.com/meyda, downloaded 2026-12-07"
demos: []
mentions: []
community:
  places:
    - type: Slack (Web Audio Slack, #meyda)
      status: official
      note: "Linked from meyda.js.org; sign-up required"
    - type: GitHub Issues
      status: official
      url: https://github.com/meyda/meyda/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A JavaScript library for audio feature extraction: it reads sound live through the Web Audio API (or from arrays offline) and reports things like loudness, spectral centroid, rolloff and MFCCs. Useful for audio-reactive visuals, music analysis and interactive installations in the browser.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- analysis → suggest: new

## Missing / to check
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- No demos found (YouTube results were generic feature-extraction tutorials in Python). No press mentions; the site links an academic paper (not read).
- Last release Apr 2024.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the site calls it "a JavaScript audio feature extraction library".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
