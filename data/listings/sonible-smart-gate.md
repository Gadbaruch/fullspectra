---
schema_version: 14
name: "smart:gate"
slug: sonible-smart-gate
developer: sonible
category: effects/dynamics/gates-de-essers-shapers
platforms:
  - macOS
  - Windows
platforms_note: "macOS 10.13 or later (Apple Silicon native) · Windows 10 (64-bit) · also VST2 · machine or iLok authorisation · about 80 ms latency, so not for live use"
formats:
  - VST3
  - AU
  - AAX
price_usd: 129
price_eur: 129
price_model: paid
price_note: "€129 on sonible.com (€79 on sale, 29 Dec 2026), $129 per Mix · 30-day trial"
difficulty: beginner
difficulty_reason: "Choose what to keep from a menu, then adjust."
first_release: "2023-07"
first_release_confidence: high
last_update: "2024-02"
last_update_note: "Version 1.0.1, 7 Feb 2024 (sonible changelog)"
added: 2026-12-29
peers_checked: 2027-01-01
keywords:
  - k: automatic
    why: "Recognises the chosen source by itself."
  - k: visual
    why: "Shows when it hears the source and when the gate opens."
  - k: transparent
    why: "Cuts bleed without colouring the sound."
differentiators:
  - text: "Opens when it recognises a chosen source, such as a voice or snare, not just when the level rises."
  - text: "Works even when another instrument in the recording is louder than the one you want to keep."
  - text: "A Level Bias knob sets how much loudness counts, from almost nothing to a normal gate."
  - text: "Lows, mids and highs can each be cut by a different amount, and it can duck instead of gate."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-29
url: https://www.sonible.com/products/smartgate/
stores:
  - label: Plugin Boutique
    url: https://www.pluginboutique.com/product/2-Effects/20-Gate/10898-smart-gate
links:
  - label: Developer
    url: https://www.sonible.com/products/smartgate/
images:
  - src: /images/tools/sonible-smart-gate/ui.webp
    alt: "sonible smart:gate: a dark display with green peaks where the kick is detected, gate curves above and band controls below"
    source: "Image: sonible"
    permission: "official site, https://www.sonible.com/products/smartgate/, downloaded 2026-12-29, cropped to the interface"
demos:
  - title: "Gating a vocal track | smart:gate"
    youtube_id: "kPNFzMM95S4"
    source: "sonible (YouTube)"
    official: true
  - title: "Working on a drum loop | smart:gate"
    youtube_id: "h1PYNe5D-fc"
    source: "sonible (YouTube)"
    official: true
  - title: "Sonible smart:gate – Demo & Review"
    youtube_id: "XbKz6TLhtwg"
    source: "Markus Junnikkala (YouTube)"
    official: false
  - title: "How Well Does Sonible's Smart Gate Work for Podcast Editors?"
    youtube_id: "F2NeNtXuB8I"
    source: "Tansy Aster Academy (YouTube)"
    official: false
  - title: "Sonible's smart:gate , a smart idea ?"
    youtube_id: "O4vBxlF0OtQ"
    source: "Benedikt Brydern (YouTube)"
    official: false
mentions:
  - outlet: Sound on Sound
    title: "Sonible smart:gate"
    url: https://www.soundonsound.com/reviews/sonible-smartgate
    date: "2023-12"
    note: "Review; explains Level Bias and the three-band controls."
  - outlet: Mix
    title: "Sonible Smart:Gate – A Mix Real-World Review"
    url: https://www.mixonline.com/technology/reviews/plug-ins/sonible-smartgate-a-mix-real-world-review
    date: "2023-10"
    note: "Tested on drum bleed, a drum loop and a humming guitar."
  - outlet: MusicRadar
    title: "Sonible’s AI-powered smart:gate plugin promises to trump its rivals by being ‘content-aware’"
    url: https://www.musicradar.com/news/sonible-smart-gate-plugin
    date: "2023-07"
    note: "Launch news."
used_by: []
---

## Summary
A noise gate that listens for a kind of sound. You pick a source, such as voice, kick or electric guitar, and a neural network opens the gate only when it hears it. For cleaning drum bleed, podcasts and noisy takes.
