---
schema_version: 14
name: "Mango"
slug: mango
developer: "FX-Mechanics"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 10.13 or later, Apple silicon and Intel · not signed with an Apple Developer ID, so macOS blocks it until you clear the warning (steps in the README)"
formats: [VST3, AU, CLAP, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source, downloads on GitHub, 24 Dec 2026"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "Drawing blocks is quick; bus routing, probabilities and typed overrides take some learning."
first_release: "2026-07"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 0.2.3, 19 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-25
keywords:
  - k: "glitchy"
    why: "Gates, grain loops, reversed slices and freezes switch on and off in time."
  - k: "evolving"
    why: "Seeds and weighted note lengths vary the rhythm from block to block."
  - k: "gritty"
    why: "Distortion, bit reduction and ring modulation are among the lane effects."
differentiators:
  - text: "Up to eight lanes, one effect each: draw a block on a lane and that effect runs only while the playhead is inside it."
  - text: "Rhythms are drawn from weighted note lengths, but one seed fixes every choice, so a pattern always plays back the same way."
  - text: "Type short overrides on a single block, such as a delay time taken from the last MIDI note, to tune effects to what you play."
  - text: "Lanes can be split into up to four buses with five routings, and two extra stereo outputs send parts to other tracks."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://fx-mechanics.com/plugins.html
stores: []
links:
  - label: "Developer"
    url: "https://fx-mechanics.com/plugins.html"
  - label: "GitHub"
    url: "https://github.com/odoare/Mango"
  - label: "Downloads"
    url: "https://github.com/odoare/Mango/releases/latest"
  - label: "Override language reference"
    url: "https://github.com/odoare/Mango/blob/main/doc/minilanguage.md"
images:
  - src: "/images/tools/mango/ui.webp"
    alt: "Mango: six coloured effect lanes with blocks drawn on a step grid, and the settings of the grain lane on the right"
    source: "Image: FX-Mechanics"
    permission: "official GitHub repo, https://github.com/odoare/Mango (doc/screenshot.png, version 0.2.0), downloaded 2026-12-24"
demos:
  - title: "🥭 Mango, the audio mangler 🥭"
    youtube_id: "Jsm9x_oHtCg"
    source: "Olivier Doaré (YouTube)"
    official: true
  - title: "Free Gitch Fx - Mango by FX Mechanics (No Talking)"
    youtube_id: "AdjKamlrQMo"
    source: "Elektronick Musick (YouTube)"
    official: false
  - title: "【無料】11種FXをシーケンサーで発動させるアレンジマルチエフェクトFX-Mechanics「Mango」無償配布！(Plugin Demo)"
    youtube_id: "rCwsa0MBwPo"
    source: "DTMer_info (YouTube)"
    official: false
mentions: []
community:
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@olivierdoare2679"}
    - {label: "Facebook", url: "https://www.facebook.com/profile.php?id=61591805556607"}
used_by: []
---

## Summary
Mango is a free effect that chops and mangles sound with a step sequencer. Each lane holds one effect, such as a gate, grain loop, delay, filter or reverser, and you draw blocks to say when it runs. It’s for producers who want rhythmic glitches they can place by hand.
