---
schema_version: 13
name: Overtone
slug: overtone
developer: Overtone contributors
developer_note: "Started by Jeff Rose and Sam Aaron (who later made Sonic Pi); community-maintained"
category: code/live-coding
platforms: [macOS, Windows, Linux]
platforms_note: "Clojure library on the Java VM · drives the SuperCollider synthesis server (bundled or external) · you code from a Clojure editor/REPL"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: expert
difficulty_reason: "Needs Clojure, a REPL-based editor setup and some synthesis knowledge."
first_release: "2010"
first_release_confidence: medium
last_update: "2025-10"
last_update_note: "Last commit Oct 2025; latest tagged release v0.16.3331 (Nov 2024)"
added: 2026-12-07
differentiators:
  - text: "A Clojure library driving SuperCollider from a REPL."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "The project Sam Aaron worked on before Sonic Pi."
    vs: *peers
keywords:
  - k: live
    why: "Made for live coding: you redefine synths and patterns from the REPL while they play."
  - k: high-level
    why: "Musical functions for scales, chords and rhythms sit on top of SuperCollider's engine."
  - k: modular
    why: "Synths are built from SuperCollider unit generators you patch together in code."
  - k: experimental
    why: "A Lisp playground for algorithmic music and interactive instruments."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://overtone.github.io/
stores: []
links:
  - label: Developer
    url: https://overtone.github.io/
  - label: Source code (GitHub)
    url: https://github.com/overtone/overtone
images:
  - src: /images/tools/overtone/logo.webp
    alt: "Overtone logo"
    source: "Image: Overtone"
    permission: "official site, https://overtone.github.io/ (media/overtone-logo.png), downloaded 2026-12-07"
demos:
  - title: "Music with Clojure and Overtone"
    youtube_id: "w7ARayiKBrE"
    source: "Code & Supply (YouTube)"
    official: false
  - title: "Introduction To Livecoding With Overtone and Clojure w/ Sean Brewer"
    youtube_id: "2jhbL1vxbeg"
    source: "Chadev (YouTube)"
    official: false
  - title: "\"Shape Of You\" live coded with Overtone"
    youtube_id: "r8YKC7Qugm8"
    source: "Piotr Jagielski (YouTube)"
    official: false
  - title: "Leipzig from scratch"
    youtube_id: "Lp_kQh34EWA"
    source: "ctfordmusic (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Music from Code: In Simple Text, Live Coding Steve Reich-ian Rhythms with Free Overtone"
    url: https://cdm.link/music-from-code-in-simple-text-live-coding-steve-reich-ian-rhythms-with-free-overtone/
    note: "Explains Overtone as a Clojure front end to SuperCollider, with a Sam Aaron demo."
community:
  places:
    - type: Mailing list
      status: official
      url: http://groups.google.com/group/overtone
      note: "Google group linked from the README"
    - type: GitHub Issues
      status: official
      url: https://github.com/overtone/overtone/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Clojure library for making music with code: it talks to the SuperCollider sound engine and adds musical building blocks (scales, chords, a metronome, MIDI and OSC). You define synths and sequences from a REPL and change them while they play. It's the project Sam Aaron worked on before Sonic Pi, aimed at programmers who like Lisp.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Image is the logo (code-tool exception): the official site's other images are performance photos, not the tool. No official editor screenshot found.
- Activity is slow: last release Nov 2024, last commit Oct 2025. Still usable; check again at next refresh.
- CDM article date not captured (2013–2014 era).
- Recent independent mentions: none found; YouTube demos are mostly 2014–2019 talks.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Live coding: GitHub description "Collaborative Programmable Music"; the site and CDM present it as a live-coding toolkit.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
