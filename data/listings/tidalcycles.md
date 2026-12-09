---
schema_version: 13
name: TidalCycles
slug: tidalcycles
developer: Alex McLean and TidalCycles contributors
developer_note: "Created by Alex McLean (yaxu) out of his research into rhythm and pattern; now a community project hosted on Codeberg"
category: code/live-coding
platforms: [macOS, Windows, Linux]
platforms_note: "Haskell library; needs GHC plus SuperCollider with the SuperDirt sound engine · usually played from an editor such as Pulsar, VS Code, Vim or Emacs"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "The pattern language is compact once learned, but installing Haskell, SuperCollider and SuperDirt is a known hurdle and the docs assume some coding."
first_release: "2010"
first_release_confidence: low
last_update: "2026-07"
last_update_note: "v1.10.3 (Codeberg release, 2 Jul 2026)"
added: 2026-12-07
differentiators:
  - text: "The Haskell pattern language much of the algorave scene grew up on."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, musico-3, clavier-36]
  - text: "The model Strudel and other 'Uzu' languages copy."
    vs: *peers
keywords:
  - k: live
    why: "Patterns are rewritten mid-performance; a staple of algorave sets."
  - k: generative
    why: "Functions for polyrhythm, randomness and transformation of patterns over time."
  - k: minimal
    why: "A terse mini-notation: a whole drum pattern fits in one line."
  - k: experimental
    why: "Grew out of research into algorithmic pattern; also used beyond music, e.g. weaving."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://tidalcycles.org/
stores: []
links:
  - label: Developer
    url: https://tidalcycles.org/
  - label: Documentation
    url: https://tidalcycles.org/docs/
  - label: Source code (Codeberg)
    url: https://codeberg.org/uzu/tidal
images:
  - src: /images/tools/tidalcycles/nutshell.webp
    alt: "TidalCycles code projected behind a live performer"
    source: "Image: TidalCycles"
    permission: "official docs, https://tidalcycles.org/docs/ (tidalnutshell image), downloaded 2026-12-07"
demos:
  - title: "[TidalClub] Tidal interaction - starting and stopping patterns"
    youtube_id: "i9Rsn8-BAY4"
    source: "Alex McLean (YouTube)"
    official: true
  - title: "Dan Gorelick | Longest Night TidalCycles performance – Piano Phase"
    youtube_id: "Hc-lcAajQxo"
    source: "Dan Gorelick (YouTube)"
    official: false
  - title: "Video 3: Getting Started with Tidal Cycles"
    youtube_id: "vMT4Ux-yVdU"
    source: "Michael Bratt (YouTube)"
    official: false
  - title: "Joint Breakcore Live Coding | Tidal Cycles"
    youtube_id: "XYe8AKYPUYc"
    source: "25midi (YouTube)"
    official: false
  - title: "Making chillstep music with code | Tidal Cycles live coding performance"
    youtube_id: "nBUNGgoQyHg"
    source: "SleepyAstroboi (YouTube)"
    official: false
  - title: "My NeoVim TidalCycles setup explained: installation and showcase"
    youtube_id: "DVYm-c1AV-8"
    source: "MrReason (YouTube)"
    official: false
  - title: "Tidal Cycles Free-Jazz Live Coding"
    youtube_id: "VEGs9Y1JcPw"
    source: "Rangga Purnama Aji (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "CDM"
    title: "TidalCycles, free live coding environment for music, turns 1.0"
    url: https://cdm.link/2018/12/tidalcycles-free-live-coding-environment-for-music-turns-1-0/
    date: "2018-12"
    note: "Release news for 1.0, adding MIDI and OSC input."
  - outlet: "CDM"
    title: "Inside the livecoding algorave movement, and what it says about music"
    url: https://cdm.link/inside-the-livecoding-algorave-movement-and-what-it-says-about-music/
    date: "2018-05"
    note: "Feature on algorave, with Tidal's roots in McLean's rhythm research."
  - outlet: "FACT"
    title: "Artist DIY: Digital Selves"
    url: https://www.factmag.com/2020/06/09/artist-diy-digital-selves/
    date: "2020-06"
    note: "An artist's step-by-step tutorial on live coding with TidalCycles."
  - outlet: "CDM"
    title: "Get lost in stupidly ace sounds and imagery of the algorave, then get smarter and make your own"
    url: https://cdm.link/get-lost-in-stupidly-ace-sounds-and-imagery-of-the-algorave-then-get-smarter-and-make-your-own/
    date: "2020-05"
    note: "Performance roundup plus pointers to Tidal learning resources."
community:
  places:
    - type: Forum (Tidal Club)
      status: official
      url: https://club.tidalcycles.org
    - type: Discord
      status: official
      url: https://discord.gg/ugFq7KfGnB
      note: "Invite from the tidalcycles.org footer (7 Dec 2026)"
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/tidalcycles
    - label: X
      url: https://twitter.com/tidalcycles
used_by:
  - who: "Lil Data (Jack Armitage), live coder"
    what: "Live-coded a version of Aphex Twin's \"Avril 14th\" in TidalCycles (April 2020)"
    source_url: https://disquiet.com/2020/04/14/lil-data-tidal-aphex-avril-14th/
used_by_note: "Disquiet reports the piece and links Lil Data's own post and code. A Tiny Mix Tapes interview with A. G. Cook (Lil Data's PC Music release) appeared in search results but did not load; not used."
---

## Summary
A pattern language for live coding music, written in Haskell. You describe rhythms, melodies and parameters as short patterns, then transform them (speed them up, reverse them, layer them, add randomness) while they play; sound comes from SuperCollider or anything that takes MIDI or OSC. It's the language much of the algorave scene grew up on, and the model that Strudel and other "Uzu" languages copy.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- algorave → suggest: new (scene term; maybe a tag)

## Missing / to check
- First release: the GitHub repo dates from Sep 2010; the project's own start date (often given as 2009) not confirmed from a primary source.
- Moved from GitHub to Codeberg in 2025 (GitHub repos archived).
- industry_use: one sourced use (Lil Data). Other well-known users (Kindohm, DJ_Dave, Heavy Lifting) appear in search results but weren't read at source.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the developer calls it "a free/open source live coding environment for algorithmic patterns".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
