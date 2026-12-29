---
schema_version: 14
name: "Verdandi"
slug: verdandi
developer: "Eugen Schott"
category: workstations/modular-patching
platforms: [macOS]
platforms_note: "macOS 15 or later on Apple Silicon · not notarized, so macOS blocks the first start until you allow it"
formats: [Standalone, AUv3]
price_usd: 0
price_model: open-source
price_note: "Free download on the project page (GPL-3.0); donations welcome"
difficulty: intermediate
difficulty_reason: "Running a ready-made script is easy; making your own takes the block builder or some Lua."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.1.15, 29 Dec 2026 (GitHub)"
added: 2026-12-29
peers_checked: 2026-12-29
keywords:
  - k: experimental
    why: "Runs the norns community’s catalogue of unusual instruments and sequencers."
  - k: hands-on
    why: "The window is the device: three knobs, three keys and a small screen."
  - k: modular
    why: "Its sound builder patches modules together with cables."
differentiators:
  - text: "Runs scripts written for norns, the small sound computer by monome, unchanged on a Mac."
  - text: "As a plug-in it puts norns on a DAW track, with the track’s audio and MIDI going in and out."
  - text: "A builder in the browser makes new scripts from blocks, cables and screen elements, with no code."
  - text: "Can take the sound of any other app on the Mac straight into a script."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-29
url: https://eugenschott.de/verdandi/
stores: []
links:
  - label: "Developer (free download)"
    url: https://eugenschott.de/verdandi/
  - label: "Manual"
    url: https://eugenschott.de/verdandi/manual/
  - label: "Source code"
    url: https://github.com/ha1dcre/verdandi
  - label: "norns documentation"
    url: https://monome.org/docs/norns/
images:
  - src: /images/tools/verdandi/ui.webp
    alt: "Verdandi’s window: a silver box with three encoders, three keys, a small dark screen and an output fader"
    source: "Image: Eugen Schott"
    permission: "official site, https://eugenschott.de/verdandi/, 2026-12-29"
  - src: /images/tools/verdandi/builder.webp
    alt: "Verdandi’s sound builder: oscillator, filter and envelope modules joined by cables, with the script on the right"
    source: "Image: Eugen Schott"
    permission: "official site, https://eugenschott.de/verdandi/, 2026-12-29"
demos:
  - title: "Script Builder for norns: make scripts without writing Lua"
    youtube_id: "7kSXGooJRIg"
    source: "haid.creative (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: "GitHub Issues"
      status: official
      url: https://github.com/ha1dcre/verdandi/issues
used_by: []
---

## Summary
Turns a Mac into norns, a small music computer by monome that runs scripts: loopers, sequencers, synths and stranger things written by its community. It works as an app or inside a DAW, with on-screen versions of the grid and arc controllers. An unofficial port, for people curious about norns or already writing for it.
