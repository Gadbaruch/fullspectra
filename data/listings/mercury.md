---
schema_version: 13
name: Mercury
slug: mercury
developer: Timo Hoogland
developer_note: "Dutch live coder, drummer and educator; first built Mercury in 2018 during a master's at HKU Utrecht"
category: code/live-coding
platforms: [Web, macOS, Windows]
platforms_note: "Mercury Playground runs in the browser (any OS) · the original version runs inside Max 8+ on macOS and Windows"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0); donations via Ko-fi and Patreon"
licence: "GPL-3.0"
difficulty: beginner
difficulty_reason: "Readable one-line commands (new sample, set tempo) and an in-browser tutorial; the developer pitches it at beginners."
first_release: "2018"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Mercury repository commit 24 Nov 2026; Playground updated Oct 2026"
added: 2026-12-07
differentiators:
  - text: "Small, readable syntax designed for beginners and audiences."
    vs: &peers [extempore, gibber, glicol, kabelsalat, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Runs in a browser Playground or a Max-based version with visuals."
    vs: *peers
keywords:
  - k: live
    why: "A language for live-coded electronic music performances."
  - k: minimal
    why: "Deliberately small, human-readable syntax, written so the audience can follow it."
  - k: educational
    why: "Beginner-friendly, with tutorials and workshops built around it."
  - k: generative
    why: "List and random functions generate melodies and rhythms algorithmically."
  - k: collaborative
    why: "Can be played together in the browser through the Flok collaborative editor."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://mercury-playground.cc/
stores: []
links:
  - label: Developer (Mercury Playground)
    url: https://mercury-playground.cc/
  - label: Documentation
    url: https://tmhglnd.github.io/mercury/docs/
  - label: Source code (Max version)
    url: https://github.com/tmhglnd/mercury
  - label: Source code (Playground)
    url: https://github.com/tmhglnd/mercury-playground
images:
  - src: /images/tools/mercury/playground.webp
    alt: "Mercury Playground in the browser, with code lines and live waveforms under each instrument"
    source: "Image: Timo Hoogland"
    permission: "official repo, https://github.com/tmhglnd/mercury-playground (media/mercury-windows.png), downloaded 2026-12-07"
  - src: /images/tools/mercury/max-version.webp
    alt: "The original Mercury environment (Max version) with code over generated visuals"
    source: "Image: Timo Hoogland"
    permission: "official repo, https://github.com/tmhglnd/mercury (media/mercury-screenshot2.png), downloaded 2026-12-07"
demos:
  - title: "Mercury Playground (Live Coding in the Browser)"
    youtube_id: "AY5alukk6Ko"
    source: "TMHGLND (YouTube)"
    official: true
  - title: "Mercury Tutorial 00: Interface"
    youtube_id: "J2tQ7Ku-C-M"
    source: "TMHGLND (YouTube)"
    official: true
  - title: "Mercury Tutorial 04: Melodies & Scales"
    youtube_id: "H1owVsoXFdo"
    source: "TMHGLND (YouTube)"
    official: true
  - title: "Sasj & Timo - Amalgam (Live at Github Satellite 2020)"
    youtube_id: "zzmgX4QSBMM"
    source: "TMHGLND (YouTube)"
    official: true
  - title: "The Overkill festival 2021 - ./drum.code by Timo Hoogland - live coding performance"
    youtube_id: "FcidMtMYTRQ"
    source: "Sickhouse / The Overkill (YouTube)"
    official: false
mentions:
  - outlet: "Cycling '74"
    title: "Mercury - Live Coding Environment"
    url: https://cycling74.com/projects/mercury-live-coding-environment
    date: "2019"
    note: "Project page on the Max maker's site describing the language and its goals."
  - outlet: "ICLC 2019"
    title: "Mercury: a live coding environment focussed on quick expression for composing, performing and communicating"
    url: https://zenodo.org/record/3946338
    date: "2019"
    note: "The developer's conference paper on the design."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/vt59NYU
      note: "Invite from the Mercury README (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/tmhglnd/mercury/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/tmhglnd
used_by: []
used_by_note: "None found."
---

## Summary
A small, readable live-coding language for algorithmic electronic music: lines like "new sample kick time(1/4)" start a part, and you reshape it as it plays. Try it straight away in the browser Playground, or use the original Max-based version with visuals. Made by Timo Hoogland with beginners and audiences in mind, and taught in workshops.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Scope check: the original version runs inside Max (single-host), but the browser Playground is standalone, so it passes the add-on test. Listed as one tool with Web as the main platform; confirm.
- Playground lives at mercury-playground.cc (older link mercury.timohoogland.com still in the README).
- Independent press mentions: none found in CDM, Synthtopia or the review outlets.
- First release: 2018 per the docs (Max version); GitHub repo from Nov 2019. Medium confidence.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Live coding: README "a ... beginner-friendly, minimal and readable language for the live coding of algorithmic electronic music performances".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
