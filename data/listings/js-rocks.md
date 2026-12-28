---
schema_version: 14
name: "JS Rocks"
slug: js-rocks
developer: "Vitalii Bobrov"
category: effects/amp-sims
platforms: [Web]
platforms_note: "Runs in Chrome, Firefox and Safari · needs an audio input for your guitar"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free to use in the browser, no account; open source"
licence: "MIT"
difficulty: beginner
difficulty_reason: "Pick an amp, add pedals and turn the knobs; connecting the guitar is the only setup."
first_release: "2019-06"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "No version numbers; code changes up to 25 Dec 2026 (GitHub), including a fix for the amp controls on phones"
added: 2026-12-27
peers_checked: 2026-12-29
keywords:
  - k: hardware-like
    why: "Drawn as an amp head and stompboxes modelled on familiar ones."
  - k: playful
    why: "Pedal names are jokes on real brands: JOSS, Friender, Ernesto-Saxophonist."
  - k: real-time
    why: "Processes your guitar live in the browser tab."
differentiators:
  - text: "Runs in a browser tab, with nothing to install and no account."
  - text: "Thirteen pedals, from a tuner and compressor to fuzz, phaser and reverb, that you add to a board and reorder by dragging."
  - text: "Nine amp and cabinet choices, each with bass, mid and treble controls, and cabinets that use impulse responses."
  - text: "Saves your own presets and puts the first nine on the number keys, for switching sounds while you play."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://js-rocks.web.app/
stores: []
links:
  - label: "Open JS Rocks"
    url: https://js-rocks.web.app/
  - label: "Source code (GitHub)"
    url: https://github.com/vitaliy-bobrov/js-rocks
  - label: "How to connect your guitar (by the developer)"
    url: https://dev.to/bobrov1989/web-audio-for-electric-guitar-how-to-connect-instrument-2m9
images:
  - src: /images/tools/js-rocks/ui-1.webp
    alt: "JS Rocks: a Bassman-style amp head above a board of thirteen coloured stompboxes"
    source: "Image: Vitalii Bobrov"
    permission: "official GitHub repository, https://github.com/vitaliy-bobrov/js-rocks (README screenshot, updated Dec 2026), downloaded 2026-12-27"
demos:
  - title: "The Man Who Sold the Amp or How to Process Music with JS | Vitalii Bobrov"
    youtube_id: "tNKw681mUjo"
    source: "JS Poland Conf (YouTube)"
    official: false
mentions:
  - outlet: "DEV Community"
    title: "Web Audio for Electric Guitar: Cabinet Emulation"
    url: https://dev.to/bobrov1989/web-audio-for-electric-guitar-cabinet-emulation-1d2d
    date: "2019-06"
    note: "The developer's own article on how browser cabinet emulation works, using JS Rocks' impulse responses as the example."
used_by: []
---

## Summary
JS Rocks is a free guitar rig that runs in a web page. You connect a guitar, pick an amp and cabinet, and build a pedalboard from stompboxes modelled on well-known ones. It suits guitarists who want to play through effects without installing anything, and developers curious about Web Audio.
