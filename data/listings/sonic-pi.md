---
schema_version: 13
name: Sonic Pi
slug: sonic-pi
developer: Sam Aaron and contributors
developer_note: "Started as a Cambridge University Computer Lab project with Raspberry Pi in 2012; now independent, open source and community funded"
category: code/live-coding
platforms: [macOS, Windows, Linux, Web]
platforms_note: "App: Windows 10/11 (x64, Arm64), macOS 13+ (Apple silicon, Intel), Linux AppImage (x64, Arm64 incl. Raspberry Pi, x86) · Web version in Chrome, Safari, Edge or Firefox · Paid plugin version for DAWs (VST3 macOS/Windows, AUv2 macOS)"
formats: [Standalone, VST3, AU]
price_usd: 0
price_model: open-source
price_note: "App and web version free and open source (MIT) · Sonic Pi Plugin for DAWs $99 list (on sale for $59 until 6 Dec 2026)"
licence: "MIT (app); see LICENSE.md for the web version"
difficulty: beginner
difficulty_reason: "Built for classrooms: a built-in tutorial and simple Ruby-style code make sound in minutes, though live performance takes practice."
first_release: "2012"
first_release_confidence: medium
last_update: "2026-08"
last_update_note: "App v5.0.0 (GitHub release, 7 Aug 2026); the web version shows v5.1 on sonic-pi.net (7 Dec 2026)"
added: 2026-12-07
differentiators:
  - text: "The only tool here that also runs as a plugin inside a DAW."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Ships a full tutorial from its origins as a school project."
    vs: *peers
keywords:
  - k: live
    why: "Made to be played on stage: live loops change while the music runs."
  - k: playful
    why: "Learn-by-making design used in schools; code reads like melodies and riffs."
  - k: high-level
    why: "One line plays a synth, sample or effect; the SuperCollider engine stays hidden."
  - k: generative
    why: "Scales, rings and seeded randomness for algorithmic patterns that repeat exactly."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://sonic-pi.net/
stores:
  - label: Sonic Pi Plugin (official checkout)
    url: https://sonic-pi.net/plugin.html
links:
  - label: Developer
    url: https://sonic-pi.net/
  - label: Tutorial
    url: https://sonic-pi.net/tutorial.html
  - label: Source code (GitHub)
    url: https://github.com/sonic-pi-net/sonic-pi
  - label: Releases
    url: https://github.com/sonic-pi-net/sonic-pi/releases
images:
  - src: /images/tools/sonic-pi/ui.webp
    alt: "Sonic Pi code editor running Sam Aaron's piece Tilburg 2"
    source: "Image: Sonic Pi"
    permission: "official site, https://sonic-pi.net/ (site/media/home/tilburg-2-light.webp), downloaded 2026-12-07"
demos:
  - title: "New Tutorial Series: Learn how to Code Music with Sonic Pi"
    youtube_id: "hyQZzqCOVJ4"
    source: "Sam Aaron (YouTube)"
    official: true
  - title: "Sam Aaron live coding an ambient electro set w/ Sonic Pi"
    youtube_id: "G1m0aX9Lpts"
    source: "Sam Aaron (YouTube)"
    official: true
  - title: "Sonic Pi: How to Live Code an Orchestra • Sam Aaron • GOTO 2023"
    youtube_id: "TXvaa26UUZU"
    source: "GOTO Conferences (YouTube)"
    official: false
  - title: "Live coding dub techno in Sonic Pi"
    youtube_id: "a1RxpJkvqpY"
    source: "Jindřich Mynarz (YouTube)"
    official: false
  - title: "How To Make Beats With CODE | Sonic Pi Tutorial"
    youtube_id: "GU9RqHgLH3k"
    source: "Johnytiger (YouTube)"
    official: false
  - title: "Sonic Pi: Programming As An Expressive Instrument (with Sam Aaron)"
    youtube_id: "r2HbwRj7_w0"
    source: "Developer Voices (YouTube)"
    official: false
  - title: "Learning how to code Music on Sonic Pi"
    youtube_id: "Akcg7ieUM5I"
    source: "Johnytiger (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "Gearnews"
    title: "Sonic Pi Self-Test: Powerful Insights from Coding Beats Instead of Turning Knobs"
    url: https://www.gearnews.com/sonic-pi-programming-music-tech/
    date: "2025-12"
    note: "Hands-on first-person test of making beats in code."
  - outlet: "CDM"
    title: "SuperSonic: SuperCollider synth is fun, playful, colorful, free, in any Web page"
    url: https://cdm.link/supersonic-supercollider-for-web/
    date: "2025-11"
    note: "Sam Aaron's browser port of the SuperCollider engine, which now powers Sonic Pi on the web."
  - outlet: "CDM"
    title: "Tau5 will be a hub for live coding music, visuals, and art with friends - or bots"
    url: https://cdm.link/tau5-hub-for-live-coding/
    date: "2025-08"
    note: "Sam Aaron's next project, with background on Sonic Pi."
  - outlet: "Rolling Stone"
    title: "Moogfest 2016: Was It Actually the Future of Music?"
    url: https://www.rollingstone.com/music/music-live-reviews/moogfest-2016-was-it-actually-the-future-of-music-58300/
    date: "2016-05"
    note: "Festival report that singles out Sam Aaron's live-coded Sonic Pi set."
community:
  places:
    - type: Forum (in_thread)
      status: official
      url: https://in-thread.sonic-pi.net/
    - type: GitHub Issues
      status: official
      url: https://github.com/sonic-pi-net/sonic-pi/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: Patreon (Sam Aaron)
      url: https://patreon.com/samaaron
    - label: GitHub
      url: https://github.com/sonic-pi-net
used_by:
  - who: "DJ_Dave (live coder)"
    what: "Live-coded performance \"Array\", featured in the official Sonic Pi showcase"
    source_url: https://sonic-pi.net/
used_by_note: "From the developer's own showcase. Sam Aaron (creator) also performs with it, e.g. Moogfest 2016 (Rolling Stone). No SOS / MusicRadar / MusicTech credits found."
---

## Summary
A free code-based instrument: you write short Ruby-style programs and change them while they play, so composing, performing and learning to code happen in the same window. It began as a school project with Raspberry Pi and still ships a full tutorial, but people also use it for club sets and ambient performances. It now runs as a desktop app, in the browser with nothing to install, and as a paid plugin inside a DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- educational → suggest: new (central to the product; maybe a tag rather than a keyword)

## Missing / to check
- First release: the site says "in development since 2012"; the GitHub repo starts April 2013. Exact v1.0 date not checked.
- Formats: the free app is Standalone; VST3/AU only in the paid plugin. price_model kept as open-source because the main app is free.
- Web version licence is separate (LICENSE.md "Sonic Pi for the Web" section, not read in full).
- industry_use "used by notable artists" rests on one official showcase entry (DJ_Dave); judgement call.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the developer calls it "a free instrument that you play by writing code" and a "live coding music studio".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
