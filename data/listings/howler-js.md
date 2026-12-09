---
schema_version: 13
name: howler.js
slug: howler-js
developer: James Simpson and contributors
developer_note: "Created by James Simpson (GoldFire Studios)"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript library for all browsers (Web Audio with HTML5 Audio fallback), including mobile and Cordova apps"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: beginner
difficulty_reason: "A few lines of JavaScript play, loop and fade sounds; for web developers more than musicians."
first_release: "2013"
first_release_confidence: medium
last_update: "2023-09"
last_update_note: "v2.2.4 (GitHub release, 19 Sep 2023); repository commits until Nov 2025. The site still shows v2.2.3"
added: 2026-12-07
differentiators:
  - text: "Makes audio playback reliable across browsers, with sprites and spatial panning."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, meyda, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "Built for web apps and games rather than synthesis."
    vs: *peers
keywords:
  - k: high-level
    why: "One consistent API for playback, sprites, fades and spatial audio."
  - k: minimal
    why: "About 7 KB gzipped with no dependencies."
  - k: real-time
    why: "Interactive playback and 3D panning for games and web apps."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://howlerjs.com/
stores: []
links:
  - label: Developer
    url: https://howlerjs.com/
  - label: Source code (GitHub)
    url: https://github.com/goldfire/howler.js
images:
  - src: /images/tools/howler-js/logo.webp
    alt: "howler.js logo"
    source: "Image: howler.js"
    permission: "official repo README, https://github.com/goldfire/howler.js (howler-logo.png), downloaded 2026-12-07"
demos:
  - title: "Sounds and Music in JavaScript games (Tutorial)"
    youtube_id: "hn7MhPt24L4"
    source: "Drew Conley (YouTube)"
    official: false
  - title: "#9 - Build a Chord Player with Javascript, Tonal.js and Howler.js - Playing Sound with Howler.js"
    youtube_id: "jfNwB4tw8B0"
    source: "Music and Coding (YouTube)"
    official: false
  - title: "Howler JS? Einfach Audio im Web nutzen mit JavaScript! [TUTORIAL]"
    youtube_id: "GMBp24YKSac"
    source: "Unleashed Design (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/goldfire/howler.js/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A small JavaScript library that makes playing audio on the web reliable across browsers. It handles loading, caching, looping, fades, audio sprites and 3D spatial panning with one simple API, falling back to HTML5 audio where Web Audio isn't available. Built for web apps and games rather than synthesis.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Scope: playback library, not a music-making tool. Kept because it was named in the brief and is a common building block for web music players; Gad may prefer to drop it.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- No press mentions found.
- Last release 2023; maintenance pace slow.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the developer calls it an "audio library for the modern web".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
