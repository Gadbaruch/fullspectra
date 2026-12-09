---
schema_version: 13
name: ChucK
slug: chuck
developer: ChucK Team (Stanford CCRMA)
developer_note: "Created in the early 2000s at Princeton by Ge Wang and Perry R. Cook; now developed at Stanford's CCRMA and elsewhere"
category: code/audio-languages
platforms: [macOS, Windows, Linux, Web]
platforms_note: "Command line plus the miniAudicle editor on desktop · WebChucK IDE in the browser · also Chunity (Unity), ChucKDesigner (TouchDesigner) and other hosts"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT or GPL-2.0+, your choice)"
licence: "MIT / GPL-2.0-or-later (dual)"
difficulty: advanced
difficulty_reason: "Pitched as easy to learn, with a book and online course, but you still write programs and reason about time in code."
first_release: "2003"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "1.5.5.9 (VERSIONS log, November 2026)"
added: 2026-12-07
differentiators:
  - text: "Time is part of the code: you say exactly when things happen."
    vs: &peers [ciaramella, cmajor, csound, faust, mimium, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "Runs in the browser, Unity and TouchDesigner."
    vs: *peers
keywords:
  - k: real-time
    why: "'Strongly-timed': code says exactly when each sample-accurate event happens."
  - k: live
    why: "Code is added and changed on the fly while it runs; used by laptop orchestras."
  - k: experimental
    why: "Research tool with audio analysis, AI (ChAI) and graphics (ChuGL) add-ons."
  - k: playful
    why: "Laptop-orchestra and teaching roots; the developers call it fun to learn."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://chuck.stanford.edu/
stores: []
links:
  - label: Developer
    url: https://chuck.stanford.edu/
  - label: WebChucK IDE
    url: https://chuck.stanford.edu/ide/
  - label: Source code (GitHub)
    url: https://github.com/ccrma/chuck
images:
  - src: /images/tools/chuck/interface.webp
    alt: "ChucK code in the miniAudicle editor, with the Virtual Machine and console windows"
    source: "Image: ChucK / Stanford CCRMA"
    permission: "official site, https://chuck.stanford.edu/doc/images/miniAudicle-1.jpg (linked from the official miniAudicle repo README), downloaded 2026-12-07"
demos:
  - title: "Welcome to ChuGL (audiovisual programming in ChucK)"
    youtube_id: "R143lRtSGT8"
    source: "ChucK Programming Language (YouTube)"
    official: true
  - title: "Welcome to SMucK (symbolic music in ChucK)"
    youtube_id: "Ftd0N9B2ok0"
    source: "ChucK Programming Language (YouTube)"
    official: true
  - title: "Episode #6: \"Coding Music with the ChucK programming language\" — Artful Design TV"
    youtube_id: "ZtQDSx7hkV0"
    source: "Ge Wang (YouTube)"
    official: true
  - title: "Ge Wang: The DIY orchestra of the future"
    youtube_id: "ol1b5mMeP7s"
    source: "TED (YouTube)"
    official: false
  - title: "WebChucK IDE 2 is here!"
    youtube_id: "tR3XivXSsp4"
    source: "terry feng (YouTube)"
    official: false
  - title: "28 - MIDI - Creating Electronic Music with ChucK"
    youtube_id: "sjCkzYgpQwc"
    source: "BachelorMachinesTV (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "Free Real-Time Audio Programming Environment For Mac, Windows, Linux"
    url: https://www.synthtopia.com/content/2009/05/31/free-real-time-audio-programming-environment-for-mac-windows-linux/
    date: "2009-06"
    note: "On miniAudicle, the editor for ChucK."
  - outlet: "Synthtopia"
    title: "ChucK: A Computer Music Programming Language"
    url: https://www.synthtopia.com/content/2008/05/22/chuck-a-computer-music-programming-language/
    date: "2008-05"
    note: "Early introduction to the language."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/Np5Z7ReesD
      note: "Invite from chuck.stanford.edu (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/ccrma/chuck/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/@chuck2now
used_by: []
used_by_note: "Institutional use (Princeton and Stanford laptop orchestras; Smule's early iPhone apps used it as their audio engine, per the README). No notable artist credits found."
---

## Summary
A programming language for real-time sound where time is part of the code: you say exactly when things happen, run many processes side by side and change code while it plays. It grew out of laptop orchestras and teaching at Princeton and Stanford, and now runs in the browser, in Unity and in TouchDesigner, with add-ons for graphics and interactive AI.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- strongly-timed → suggest: real-time (already used)

## Missing / to check
- Images: only the logo; the site has no UI screenshot.
- Mentions are old (Synthtopia 2008/09). Newer coverage not found.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: the developer calls it "a programming language for real-time sound synthesis and music creation".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
