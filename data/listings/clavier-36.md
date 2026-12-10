---
schema_version: 13
name: "CLAVIER-36"
slug: clavier-36
developer: River Dillon
developer_note: "Solo developer; started the project at the Recurse Center, written in C and compiled to WebAssembly for the browser"
category: code/live-coding
platforms: [Web]
platforms_note: "Free limited version in the browser now (no MIDI output, samples up to 1 MB) · full desktop version for Windows and macOS listed on Steam as coming in 2026"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Browser version free at clavier36.com; Steam desktop version (Windows, macOS) not yet released, price not announced (9 Dec 2026)"
difficulty: advanced
difficulty_reason: "An esoteric grid language of single-character operators with a short tutorial; the developer warns the language will still change."
first_release: "2025-09"
first_release_confidence: medium
last_update: "2025-09"
last_update_note: "Browser build files dated 13 Sep 2025, the day of its Show HN launch; Steam page lists the desktop release for 2026"
added: 2026-12-09
differentiators:
  - text: "Programs on a 2D grid evolve by local rules like a cellular automaton, and can rewrite themselves while running."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, musico-3]
  - text: "Started as a rewrite of Orca but adds its own sampler and sine synth, so it makes sound by itself with sample-accurate timing."
    vs: *peers
  - text: "Plays in the browser today; the desktop build adds MIDI output to drive external synths."
    vs: *peers
keywords:
  - k: generative
    why: "Patterns emerge from programs that evolve over time on their own."
  - k: experimental
    why: "An esoteric language inspired by cellular automata."
  - k: live
    why: "You edit the grid while it runs."
  - k: minimal
    why: "Monochrome character grid, a primitive sampler and a sine synth."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://clavier36.com/
stores:
  - label: "Steam (coming soon)"
    url: https://store.steampowered.com/app/3614060/CLAVIER36/
links:
  - label: "Browser version"
    url: https://clavier36.com/
  - label: "About and tutorial"
    url: https://clavier36.com/about
  - label: "Devlog (Handmade Network)"
    url: https://handmade.network/p/664/clavier-36/
images:
  - src: /images/tools/clavier-36/ui-1.webp
    alt: "CLAVIER-36: clusters of letter operators on a black grid, some highlighted as they fire"
    source: "Image: River Dillon"
    permission: "official store page, https://store.steampowered.com/app/3614060/CLAVIER36/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/clavier-36/ui-2.webp
    alt: "CLAVIER-36 with a list of loaded samples, repeated sampler-and-delay programs on the grid and the operator reference card"
    source: "Image: River Dillon"
    permission: "official store page, https://store.steampowered.com/app/3614060/CLAVIER36/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/clavier-36/ui-3.webp
    alt: "CLAVIER-36: a dense grid of operators beside the sample list and reference card"
    source: "Image: River Dillon"
    permission: "official store page, https://store.steampowered.com/app/3614060/CLAVIER36/ (screenshot), downloaded 2026-12-09"
demos:
  - title: "CLAVIER-36 Tutorial"
    youtube_id: "rIpQmJVMjCA"
    source: "River Dillon (YouTube)"
    official: true
mentions:
  - outlet: Hacker News
    title: "Show HN: CLAVIER-36 – A programming environment for generative music"
    url: https://news.ycombinator.com/item?id=45232299
    date: "2025-09"
    note: "Launch thread; the developer explains the Orca roots, the C/WebAssembly build and the name (A–Z plus 0–9)."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/jSY2PCurWF
      note: "Linked from clavier36.com/about (9 Dec 2026)"
    - type: Forum
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@river_dillon
    - label: "Handmade Network"
      url: https://handmade.network/p/664/clavier-36/
used_by: []
---

## Summary
A live programming language for generative music, laid out on a two-dimensional grid of letters and digits. Each character is an operator or a value, and the program evolves step by step under mostly local rules, like a cellular automaton, so patterns grow, interact and rewrite themselves while you edit. A built-in sampler with pitch and envelope controls and a sine synth play the result, and the desktop version also sends MIDI. It's for people who enjoy Orca-style esoteric sequencing and want something that sounds on its own.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- cellular automata → suggest: generative (used)

## Missing / to check
- Steam desktop version is "coming soon" (2026); only the limited browser version is usable now. Update platforms (Windows, macOS), price and formats when it ships.
- Developer says patches made before version 1 will likely not load in later versions.
- Licence of the code not stated (not open source as far as found).
- Mentions: only Hacker News found; outlet searches returned nothing. Reddit not searchable here.
- Used by: none found; not expected.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Code › Live coding next to Orca: the developer calls it "a live programming language for generative music". Listed although the Steam build isn't out because the free browser version is live. Facts from clavier36.com, the Steam API, Handmade Network, Hacker News search results and YouTube oEmbed.
- 2026-12-10 audit: removed a stray `</content>` line left in the file when it was written; it showed as text on the page (mechanical, Claude).
