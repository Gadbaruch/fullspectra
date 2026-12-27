---
schema_version: 14
name: pattrns
slug: renoise-pattrns
developer: Renoise
category: code/live-coding
platforms:
  - Web
platforms_note: The playground runs in the browser · the engine is a Rust library with Lua scripting and C++ bindings · built into Renoise 3.5’s phrase editor
formats:
  - Library
price_usd: 0
price_model: open-source
price_note: Free and open source (AGPL-3.0)
licence: AGPL-3.0
difficulty: expert
difficulty_reason: Patterns are Lua or Rust code; the quickstart scripts help, but some programming is needed.
first_release: 2025-07
first_release_confidence: high
last_update: 2026-11
last_update_note: 0.9.4, 30 Nov 2026 (changelog)
added: 2026-12-27
peers_checked: 2026-12-28
keywords:
  - k: live
    why: Scripts can be changed while they play.
  - k: generative
    why: Rules, randomness and state produce the notes.
  - k: modular
    why: Rhythm, gate and notes are separate parts you can swap and combine.
  - k: experimental
    why: The developer calls it an experimental sequence engine.
differentiators:
  - text: "Patterns are Lua scripts with a clear split: a pulse sets the rhythm, a gate filters it, and an emitter plays the notes."
  - text: Also reads TidalCycles’ mini-notation, so short cycle strings can sit inside a longer script.
  - text: The same engine runs inside Renoise’s phrase editor, so a script can drive instruments in a tracker.
  - text: "Makes notes and events only, no sound: the browser playground adds a small sample player to hear them."
tags:
  - open-source
  - experimental
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-27
url: https://pattrns.renoise.com/
links:
  - label: Playground
    url: https://pattrns.renoise.com/
  - label: Scripting book
    url: https://renoise.github.io/pattrns/
  - label: Source code (GitHub)
    url: https://github.com/renoise/pattrns
images:
  - src: /images/tools/renoise-pattrns/playground.webp
    alt: "pattrns playground: a Lua script in a dark code editor, tempo and arpeggio settings above, quickstart scripts listed on the right"
    source: "Image: screenshot of the app"
    permission: screenshot of the official web app at https://pattrns.renoise.com/, taken 2026-12-27; no official image found
demos: []
mentions:
  - outlet: CDM
    title: "Renoise 3.5 is huge: phrase scripting, tuning support, splitter effect, more"
    url: https://cdm.link/renoise-3-5-phrase-scripting/
    date: 2025-07
    note: Introduces the engine alongside Renoise 3.5 and points out that it can be used without Renoise.
used_by: []
---

## Summary
pattrns is an open-source engine for writing musical patterns as code, from the makers of Renoise. You describe a rhythm, which pulses to keep and which notes to play, in Lua or Rust, and can change the script while it runs. It’s for live coders and Renoise users, and for developers who want a pattern engine in their own software; the browser playground lets anyone try it.
