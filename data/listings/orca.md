---
schema_version: 13
name: Orca
slug: orca
developer: Hundred Rabbits
developer_note: "Two-person studio (Rek Bell and Devine Lu Linvega) that lives and works on a sailboat; makes small, low-power open-source tools"
category: code/live-coding
platforms: [macOS, Windows, Linux, Android, Web]
platforms_note: "Desktop builds on itch.io (Windows, macOS, Linux, Android) · browser version (needs WebMIDI) · terminal version in C · versions for Uxn and the monome norns"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); free download on itch.io"
licence: "MIT"
difficulty: advanced
difficulty_reason: "Every letter is an operator on a 2D grid; the docs are short and it makes no sound on its own, so you also need a synth, DAW or SuperCollider."
first_release: "2018"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "itch.io page shows 'Updated 10 days ago' on 7 Dec 2026; GitHub repo last pushed Nov 2025"
added: 2026-12-07
differentiators:
  - text: "Every letter on a grid is an operator, forming sequencers you rewire while they run."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Makes no sound itself: it sends MIDI, OSC or UDP; runs even on Android and norns."
    vs: *peers
keywords:
  - k: experimental
    why: "An esoteric programming language: sequencers are built from letters on a grid."
  - k: minimal
    why: "Tiny, low-power tool with a monochrome text grid and no built-in sound engine."
  - k: live
    why: "The grid runs while you type, so patterns are built and broken in real time."
  - k: generative
    why: "Random, clock and Euclidean operators make self-running procedural sequences."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://100r.co/site/orca.html
stores:
  - label: itch.io (official)
    url: https://hundredrabbits.itch.io/orca
links:
  - label: Developer
    url: https://100r.co/site/orca.html
  - label: Browser version
    url: https://hundredrabbits.github.io/Orca/
  - label: Source code (GitHub)
    url: https://github.com/hundredrabbits/Orca
  - label: Terminal version (C)
    url: https://git.sr.ht/~rabbits/orca
images:
  - src: /images/tools/orca/ui.webp
    alt: "Orca's grid of operators running a sequencer"
    source: "Image: Hundred Rabbits"
    permission: "official repo, https://github.com/hundredrabbits/Orca (resources/preview.jpg), downloaded 2026-12-07"
demos:
  - title: "Orca Livecoding Demos"
    youtube_id: "olKYEzrrbas"
    source: "Hundred Rabbits (YouTube)"
    official: true
  - title: "ORCA Sequencer Intro (Experimental Livecoding!)"
    youtube_id: "RaI_TuISSJE"
    source: "Allieway Audio (YouTube)"
    official: false
  - title: "Learn ORCΛ Livecoding ~ IN DEPTH TUTORIAL (Pt. 1)"
    youtube_id: "ktcWOLeWP-g"
    source: "EZBOT (YouTube)"
    official: false
  - title: "ABC's of Hundred Rabbits' ORCA esoteric programming language"
    youtube_id: "ojiFrms2Hn8"
    source: "Rob Duarte (YouTube)"
    official: false
  - title: "Orca Midi Sequencer In Depth Tutorial and Demo"
    youtube_id: "-tAAsolMG-M"
    source: "Femi Shonuga-Fleming (YouTube)"
    official: false
  - title: "ORCA beat with ORCA eye candy"
    youtube_id: "7M6gcAVVAKQ"
    source: "tasmansea (YouTube)"
    official: false
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/F7W98pXKd7
      note: "Chatroom link from the official GitHub README (7 Dec 2026)"
    - type: Forum (lines)
      status: unofficial
      url: https://llllllll.co/t/orca-live-coding-tool/17689
      note: "Long-running thread on the lines community forum, linked from the README"
    - type: Mailing list
      status: official
      url: https://lists.sr.ht/~rabbits/orca
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@hundredrabbits
    - label: itch.io
      url: https://hundredrabbits.itch.io/
used_by: []
used_by_note: "None found."
---

## Summary
A tiny programming language where every letter on a grid is an operator: some count, some add, some trigger notes, and together they form sequencers you build and rewire while they run. It makes no sound itself; it sends MIDI, OSC or UDP to your synths, DAW or SuperCollider. Free, very low-power, and available on desktop, in the browser, in a terminal and on the norns.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- esoteric → suggest: experimental (already used)

## Missing / to check
- Mentions: no independent press write-up found in CDM / Synthtopia / MusicRadar / FACT searches; plenty of tutorials and a forum thread. Worth a second search.
- YouTube channel URL (@hundredrabbits) inferred from the official channel name in oEmbed, not read from their site.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the developer calls it "a flexible livecoding environment" and "not a synthesiser".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
