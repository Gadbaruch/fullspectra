---
schema_version: 14
name: Walzer
slug: walzer
developer: Dominik Scholz
category: code/live-coding
platforms:
  - Web
platforms_note: The editor runs in the browser · songs also play in native apps through a Rust crate or C library
formats:
  - Standalone
  - Library
price_usd: 0
price_model: open-source
price_note: Free and open source
licence: MIT (bundled sounds and third-party code keep their own licences)
difficulty: intermediate
difficulty_reason: Examples play straight away, but writing a song means learning its functions and notation.
first_release: 2026-12
first_release_confidence: high
last_update: 2026-12
last_update_note: walzerjs 0.2.0 (8 Dec 2026, npm)
keywords:
  - k: high-level
    why: Whole-word functions for notes, chords and sounds, not signal code.
  - k: loop-based
    why: A song is one loop of bars that repeats without a gap.
  - k: real-time
    why: Edits take over at the next bar while the music plays.
  - k: visual
    why: A timeline with draggable clips sits beside the code.
differentiators:
  - text: "Made for putting music inside apps and games: a finished song is a short text file played by a small engine on the web or natively."
  - text: An intensity value from 0 to 1 fades layers in and out, so the music can follow what happens in a game.
  - text: Dragging clips and gain sliders on the timeline rewrites the code for you.
  - text: "Designed with AI agents in mind: errors name the line, and one command renders a song to WAV without a browser."
tags:
  - open-source
industry_use: none found
url: https://dominikscholz.github.io/walzer/
stores: []
links:
  - label: Browser editor
    url: https://dominikscholz.github.io/walzer/
  - label: GitHub
    url: https://github.com/DominikScholz/walzer
  - label: Language reference
    url: https://github.com/DominikScholz/walzer/blob/main/docs/API.md
images:
  - src: /images/tools/walzer/editor.webp
    alt: Walzer editor with song code on the left and a timeline of tracks on the right
    source: "Image: Dominik Scholz"
    permission: official GitHub repository, https://github.com/DominikScholz/walzer, 2026-12-15
demos: []
mentions: []
used_by: []
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-15
added: 2026-12-15
peers_checked: 2026-12-18
---

## Summary
A way to write songs in a few lines of JavaScript, with a browser editor that plays every change. You describe notes, chords and sounds in short strings, then play the result in the editor or ship it inside an app. For developers and live coders who want music as code instead of audio files.
