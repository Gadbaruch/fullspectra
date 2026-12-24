---
schema_version: 14
name: "Patchies"
slug: patchies
developer: "Phoomparin Mano"
category: workstations/modular-patching
platforms: [Web]
platforms_note: "Runs in a web browser with nothing to install. Can also be self-hosted: a published Docker image, or a single server binary built with Bun, Go and just (the server is built on PocketBase and stores data in one SQLite file)."
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free to use at patchies.app; source on GitHub under the AGPL-3.0 (checked 18 Dec 2026)."
licence: "AGPL-3.0"
difficulty: advanced
difficulty_reason: "Each object is a small program, so you need some JavaScript or one of the supported languages; the demos and docs help you start."
first_release: "2025-07"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "No tagged releases; the GitHub repository was last updated 27 Nov 2026"
added: 2026-12-18
peers_checked: 2026-12-24
keywords:
  - k: modular
    why: "Small objects connected by cables into a larger program, in the style of Pure Data and Max."
  - k: audiovisual
    why: "Sound, shaders and graphics objects run and connect on the same canvas."
  - k: experimental
    why: "Mixes music languages, shader tools and oddities like the Uxn virtual machine in one patch."
  - k: visual
    why: "Programs are built by visually patching objects together."
differentiators:
  - text: "Each object is a small program written with a library or language you already know, from Strudel, ChucK, Csound and Tone.js to P5.js, Hydra and Python, and the objects are patched together."
  - text: "Audio, video and message connections share one canvas, so a synth, a shader and a sensor input can drive each other."
  - text: "Runs in a browser with nothing to install, and can also be self-hosted from a Docker image or a single server binary."
  - text: "Talks to the outside world through MIDI, MQTT, WebRTC and iframes, and can load any JavaScript library from esm.sh."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://patchies.app
stores: []
links:
  - label: "Open Patchies (free, in the browser)"
    url: https://patchies.app
  - label: "Source (GitHub)"
    url: https://github.com/heypoom/patchies
  - label: "Docs"
    url: https://patchies.app/docs/manage-collections
  - label: "Demos"
    url: https://patchies.app/?startup=demos
images:
  - src: /images/tools/patchies/ui.webp
    alt: "Patchies canvas: a play button, message boxes and a js object patched into a p5 sketch that feeds a Hydra shader and a background output, over a pink full-screen shader"
    source: "Image: Phoomparin Mano (GitHub)"
    permission: "official repository screenshot, https://github.com/heypoom/patchies (docs/images/patchies-random-walker.png), downloaded 2026-12-18"
demos:
  - title: "Creative Coding With Tiny Programs - Patchies"
    youtube_id: "jxFXNnmcOAs"
    source: "Phoomparin Mano (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/PpccRb2XjE
      note: "Linked from the README: share patches and ask for help"
    - type: GitHub issues
      status: official
      url: https://github.com/heypoom/patchies/issues
  channels:
    - label: "Instagram"
      url: https://www.instagram.com/patchiesapp
    - label: "YouTube"
      url: https://www.youtube.com/@heypoom
used_by: []
---

## Summary
Patchies is a free, open-source creative-coding patcher that runs in the browser. You write small programs as objects, using tools such as Strudel, ChucK, Csound, Tone.js, P5.js or Hydra, then wire their audio, video and messages together on a canvas, in the spirit of Pure Data and Max. It's for musicians and visual artists who code a little and want sound and visuals to play off each other without installing anything.
