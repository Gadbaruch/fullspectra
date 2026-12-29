---
schema_version: 14
name: "Wavenerd"
slug: wavenerd
developer: "0b5vr"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser; needs WebGL 2"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT), runs from the developer’s site, 24 Dec 2026"
licence: "MIT"
difficulty: expert
difficulty_reason: "You write the sound itself as GLSL shader code, so you need programming and some DSP."
first_release: "2020"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Repository changes on 13 Dec 2026 (GitHub)"
added: 2026-12-24
peers_checked: 2026-12-29
keywords:
  - k: "live"
    why: "Edits are compiled while the music plays and switched in on the next bar."
  - k: "low-level"
    why: "You write the audio signal itself, from sine waves up."
  - k: "hands-on"
    why: "MIDI controllers can move the mixer and the knobs your code reads."
differentiators:
  - text: "Two code decks and a DJ mixer: you write a shader on each side, then blend them with EQs, filters and a crossfader."
  - text: "Sound is written in GLSL, the graphics shader language, as a function that returns stereo samples."
  - text: "New code waits for the next bar before it takes over, so changes stay on the beat."
  - text: "Shaders can read your own samples, wavetables and even images."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://0b5vr.com/wavenerd/
stores: []
links:
  - label: "Developer"
    url: "https://0b5vr.com/wavenerd/"
  - label: "GitHub"
    url: "https://github.com/0b5vr/wavenerd"
  - label: "Help"
    url: "https://github.com/0b5vr/wavenerd/blob/dev/guides/help.md"
  - label: "Example shaders"
    url: "https://github.com/0b5vr/wavenerd-dubplates"
images:
  - src: "/images/tools/wavenerd/ui.webp"
    alt: "Wavenerd: two GLSL code editors side by side with a DJ mixer and sample lists between them"
    source: "Image: 0b5vr"
    permission: "official web app, https://0b5vr.com/wavenerd/, our screenshot, 2026-12-24"
demos: []
mentions: []
used_by: []
---

## Summary
Wavenerd is a browser app for playing music by writing shader code. It works like a two-deck DJ setup, with a code editor in place of each turntable and a mixer in the middle. It’s for live coders and shader programmers who want to perform with sound built from scratch.
