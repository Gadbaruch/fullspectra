---
schema_version: 13
name: Sardine
slug: sardine
developer: Raphaël Forment and contributors
developer_note: "Raphaël Forment (BuboBubo), French live coder and researcher; presented at ICLC 2023 with Jack Armitage"
category: code/live-coding
platforms: [macOS, Windows, Linux]
platforms_note: "Python 3.10+ library (pip package sardine-system) · sends MIDI and OSC, or plays through SuperCollider/SuperDirt · works from its own web editor, VS Code, Vim, Emacs or Flok"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "Needs a Python setup and, for sound, SuperCollider and SuperDirt; the docs are thorough but assume coding comfort."
first_release: "2022"
first_release_confidence: medium
last_update: "2025-05"
last_update_note: "Last release v0.4.0 (18 Jul 2023); last commits May 2025 (GitHub)"
added: 2026-12-07
differentiators:
  - text: "Turns the Python interpreter into a live-coding instrument."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Choose between several built-in pattern languages."
    vs: *peers
keywords:
  - k: live
    why: "Turns the Python interpreter into an instrument for improvisation and algorave sets."
  - k: generative
    why: "Several pattern languages (Sardine's own, Ziffers, Vortex) for algorithmic sequences."
  - k: high-level
    why: "Plain Python: anything the language can do can drive the music."
  - k: experimental
    why: "Built as a hackable research tool with swappable clocks, parsers and outputs."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://sardine.raphaelforment.fr/
stores: []
links:
  - label: Developer (docs)
    url: https://sardine.raphaelforment.fr/
  - label: Source code (GitHub)
    url: https://github.com/Bubobubobubobubo/sardine
  - label: ICLC 2023 paper
    url: https://iclc.toplap.org/2023/catalogue/paper/sardine-a-modular-python-live-coding-environment.html
images:
  - src: /images/tools/sardine/algorave.webp
    alt: "Sardine code projected during an algorave performance"
    source: "Image: Sardine (Raphaël Forment)"
    permission: "official repo, https://github.com/Bubobubobubobubo/sardine (pictures/sardine_intro_picture_repo.png), downloaded 2026-12-07"
demos:
  - title: "Live Coding on Python (Sardine)"
    youtube_id: "_aj_GdIibdQ"
    source: "BuboBubo (YouTube)"
    official: true
  - title: "Sardine X Ziffers - ICLC 2023 Algorave: Live Coding with Python"
    youtube_id: "LCdURi6KWMc"
    source: "BuboBubo (YouTube)"
    official: true
  - title: "!!Playing around w `Sardine 🐟🐟#livecoding live-coding with Python 3.11"
    youtube_id: "DAB_hdGVKb4"
    source: "afa lfl (YouTube)"
    official: false
  - title: "Hydrophone (Sardine First Gig)"
    youtube_id: "CFsEffROrL0"
    source: "BuboBubo (YouTube)"
    official: true
    kind: short
mentions:
  - outlet: "ICLC 2023"
    title: "Sardine: A Modular Python Live Coding Environment"
    url: https://iclc.toplap.org/2023/catalogue/paper/sardine-a-modular-python-live-coding-environment.html
    date: "2023-04"
    note: "Conference paper by Forment and Armitage on the design of the library."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/aPgV7mSFZh
      note: "Invite from the official GitHub README (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/Bubobubobubobubo/sardine/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Python library that turns the interpreter into a live-coding instrument. You write small players and recursive functions that send patterns to MIDI gear, OSC software or SuperCollider, choosing between several built-in pattern languages. Made for improvisation and algorave sets by people who already like Python.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Activity: no release since Jul 2023 and last commit May 2025. The author's newer work may have moved elsewhere; check before approving.
- Only one mention (the conference paper); no press found in CDM / Synthtopia searches.
- YouTube channel link points to a video because the channel URL wasn't read from an official page.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the README calls it a "Live Coding Library for Python".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
