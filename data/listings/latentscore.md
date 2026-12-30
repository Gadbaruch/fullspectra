---
schema_version: 14
name: "LatentScore"
slug: latentscore
developer: "Prabal Gupta"
category: code/ai-music-models
platforms: [macOS, Windows, Linux, Web]
platforms_note: "Browser demo; Python on Mac and Linux (Windows through Docker), plus JavaScript, TypeScript and Rust packages"
formats: [Library, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (Apache-2.0)"
licence: "Apache-2.0 (code and mood map)"
difficulty: intermediate
difficulty_reason: "The browser demo needs no skill; using it in an app takes some code."
first_release: "2026-01"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.1.9, 28 December 2026 (GitHub releases)"
added: 2026-12-30
keywords:
  - k: meditative
    why: "Makes calm ambient music."
  - k: generative
    why: "Keeps playing and drifts between moods."
  - k: real-time
    why: "Glides to a new mood while it plays."
differentiators:
  - text: "Matches your words to one of 14,035 stored moods, then plays it with a synthesizer instead of generating audio directly."
  - text: "Needs no graphics card, and also runs inside a web page."
  - text: "Made for apps: the music can glide to a new mood as someone types."
  - text: "You can set key, mode, tempo, bass, pad and echo yourself."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://latentscore.com/
stores: []
links:
  - label: "Developer"
    url: https://latentscore.com/
  - label: "Try it in the browser"
    url: https://latentscore.com/demo
  - label: "Source code (GitHub)"
    url: https://github.com/prabal-rje/latentscore
images:
  - src: /images/tools/latentscore/ui.webp
    alt: "LatentScore: a box to describe a mood, with presets such as Neon City"
    source: "Image: LatentScore (screenshot of the app)"
    permission: "screenshot of the official browser demo at https://latentscore.com/demo, taken 2026-12-30, cropped"
demos: []
mentions: []
used_by: []
---

## Summary
A small engine that turns a short description, such as a rainy café at night, into ambient music. It finds the closest stored mood and plays it with its own synthesizer, on your own machine. For developers adding music to apps and games; anyone can try it in the browser.
