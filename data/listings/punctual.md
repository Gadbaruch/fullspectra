---
schema_version: 13
name: Punctual
slug: punctual
developer: David Ogborn
developer_note: "Live coder and professor at McMaster University; also leads the Estuary collaborative live-coding platform, where Punctual is one of the languages"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser (Web Audio for sound, WebGL for visuals), standalone or inside Estuary · no installation"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "Compact signal notation that makes sound and shaders from the same code; few tutorials."
first_release: "2018"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Release 0.5.2.3 (May 2026); repository pushed Nov 2026"
added: 2026-12-07
differentiators:
  - text: "The same expression drives an audio signal and a shader."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Runs on its own page or inside the Estuary collaborative platform."
    vs: *peers
keywords:
  - k: audiovisual
    why: "One line of code can produce both sound and moving image."
  - k: live
    why: "A live notation for improvising audio and visuals in performance."
  - k: minimal
    why: "Very short expressions describe whole signal networks."
  - k: experimental
    why: "A research language exploring what live-coding notations can do."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://dktr0.github.io/Punctual/
stores: []
links:
  - label: Developer (play in browser)
    url: https://dktr0.github.io/Punctual/
  - label: Source code (GitHub)
    url: https://github.com/dktr0/Punctual
  - label: ICLC 2025 paper (Punctual 0.5)
    url: https://iclc.toplap.org/2025/catalogue/paper/punctual-0-5-combinatorial-variation-in-a-live-notation-for.html
images:
  - src: /images/tools/punctual/ui-1.webp
    alt: "Punctual web editor with an example audiovisual program"
    source: "Image: screenshot of the app"
    permission: "screenshot of the official web app at https://dktr0.github.io/Punctual/, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "dktr0 solo live coding with Punctual (11 April 2025)"
    youtube_id: "naeaG7ybCzY"
    source: "David Ogborn (YouTube)"
    official: true
  - title: "Punctual demo: one block of code produces audio and video"
    youtube_id: "xSyfqwjpZ00"
    source: "David Ogborn (YouTube)"
    official: true
  - title: "NIL Live Coding Intensive 2019: Punctual workshop"
    youtube_id: "GThoPrdOQFA"
    source: "David Ogborn (YouTube)"
    official: true
  - title: "Learning Punctual Audiovisual Programming"
    youtube_id: "Evhx9tJUAPs"
    source: "Carl Testa (YouTube)"
    official: false
mentions:
  - outlet: "ICLC 2025"
    title: "Punctual 0.5: Combinatorial Variation in a Live Notation for Audiovisual Improvisation"
    url: https://iclc.toplap.org/2025/catalogue/paper/punctual-0-5-combinatorial-variation-in-a-live-notation-for.html
    date: "2025"
    note: "The developer's own paper on the 0.5 rewrite and its new audio engine."
community:
  places:
    - type: Discord
      status: official
      url: https://bit.ly/EstuaryDiscord
      note: "Estuary Discord, linked from the Punctual README (7 Dec 2026); short link, not a direct invite"
    - type: GitHub Issues
      status: official
      url: https://github.com/dktr0/Punctual/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A browser language for live coding sound and visuals at once: the same short expression can drive an audio signal and a shader. Nothing to install; it runs on its own page or inside the Estuary collaborative platform. Made by live coder David Ogborn as a solo research project, it suits performers who want audio and image from one compact notation.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: one screenshot of the official web app (no official image exists); replace if the developer publishes one.
- Official YouTube channel: videos are posted by "David Ogborn"; channel URL not captured.
- Discord link is a bit.ly short link to the Estuary server; not followed.
- The repository says outside code contributions aren't accepted (use and discussion are welcome).
- Press mentions: none found outside academic papers.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Live coding: repo description "browser-based, zero-installation, audio-visual live coding language".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 screenshot of the official web app added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
