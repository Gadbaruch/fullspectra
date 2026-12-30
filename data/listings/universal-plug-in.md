---
schema_version: 14
name: "Universal Plug-In"
slug: universal-plug-in
developer: "Ink & Switch"
category: code/live-coding
platforms: [macOS]
platforms_note: "macOS 12 or later, Apple silicon and Intel · Audio Unit (AUv3), made for Logic Pro and Ableton Live · signed and notarized"
formats: [AU]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT) · the optional Claude assistant needs your own Anthropic API key"
difficulty: expert
difficulty_reason: "You write the instrument or effect yourself in JavaScript, one audio sample at a time or from ready-made blocks."
first_release: "2026-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v0.1.9, 18 Dec 2026 (GitHub releases)"
added: 2026-12-26
peers_checked: 2026-12-30
keywords:
  - k: real-time
    why: "Save the code and the sound changes while it plays."
  - k: low-level
    why: "A patch can compute every audio sample itself."
  - k: experimental
    why: "One plug-in whose behaviour is whatever you write."
differentiators:
  - text: "An Audio Unit whose window is a code editor, so the coding happens on a track in Logic Pro or Ableton Live."
  - text: "Knobs you declare in code become parameters the DAW can automate."
  - text: "Works as an instrument, an audio effect or a MIDI-triggered effect with audio input, from the same code."
  - text: "A save with an error leaves the last working version playing, and a watchdog stops endless loops from freezing the DAW."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-26
url: https://github.com/inkandswitch/universal-plugin
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://github.com/inkandswitch/universal-plugin
  - label: "Ink & Switch"
    url: https://www.inkandswitch.com
  - label: "Video playlist"
    url: https://www.youtube.com/playlist?list=PLHS3YU9cj4kE
images:
  - src: /images/tools/universal-plug-in/window.webp
    alt: "Universal Plug-In: knobs, an on-screen keyboard and a scope above a JavaScript editor with a TB-303 patch"
    source: "Image: Ink & Switch"
    permission: "official GitHub repository (MIT), https://github.com/inkandswitch/universal-plugin/blob/main/docs/images/window.png, downloaded 2026-12-26"
demos:
  - title: "Live-code any synth or effect inside Logic and Ableton Live"
    youtube_id: "jFbHuvnodFk"
    source: "Alessandro Warth (YouTube)"
    official: true
mentions: []
used_by: []
---

## Summary
A Mac plug-in you program from inside your DAW. Write JavaScript in its window, save, and the oscillator, synth, sampler or effect changes while the track plays; a library of oscillators, filters and envelopes is included. For musicians who code and want to build their own sounds without compiling a plug-in.
