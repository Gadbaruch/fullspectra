---
schema_version: 13
name: "MegaMod"
slug: sync-audio-megamod
developer: Sync Audio
developer_note: "Plugin maker behind Fractiv and MegaMod"
category: effects/modulation
platforms: [macOS, Windows]
platforms_note: "macOS 10.15 or later (Intel and Apple Silicon) · Windows 10 or later · standalone version included"
formats: [VST3, AU, AAX, Standalone]
price_usd: 0
price_model: free
price_note: "Free on syncaudio.io · paid Pro extensions sold separately"
difficulty: intermediate
difficulty_reason: "Load a plugin inside, then route LFOs, envelopes and macros to its parameters."
first_release: "2026-02"
first_release_confidence: high
last_update: "2026"
last_update_note: "Version 1.0 released in 2026 after 0.8 (envelope follower) and 0.9.1 (randomiser, MIDI control)"
added: 2026-12-09
differentiators:
  - text: "Hosts any other plugin and gives it LFOs, envelopes, an envelope follower and macros."
    vs: &peers [arturia-chorus-dimension-d, arturia-chorus-jun-6, arturia-efx-motions, arturia-efx-refract, arturia-flanger-bl-20, arturia-phaser-bi-tron, arturia-rotary-cls-222, baby-audio-magic-switch, baby-audio-pitch-drift, bleass-dragonfly, cableguys-timeshaper, crql-uzu, eventide-instant-flanger-mk-ii, eventide-instant-phaser-mk-ii, eventide-tricerachorus, eventide-undulator, minimal-audio-flex-chorus, minimal-audio-ripple-phaser, native-instruments-choral, native-instruments-flair, native-instruments-freak, native-instruments-phasis, output-movement, roland-juno-60-chorus, sinevibes-switch, soundtoys-panman, soundtoys-phasemistress, soundtoys-tremolator, valhalla-space-modulator, waves-doppler, waves-enigma, waves-kaleidoscopes, waves-metaflanger, waves-mondomod, waves-rogue-dimension, xfer-lfo-tool]
  - text: "Macros can morph whole EQ curves or blend between presets of the hosted plugin."
    vs: *peers
  - text: "The window resizes to fit the plugin it wraps."
    vs: *peers
keywords:
  - k: modular
    why: "Route modulators to any parameter."
  - k: evolving
    why: "Adds movement to static plugins."
  - k: cheap-but-special
    why: "Free, and adds modulation to any plugin."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://syncaudio.io/megamod/
links:
  - label: Developer
    url: https://syncaudio.io/megamod/
images:
  - src: /images/tools/sync-audio-megamod/interface.webp
    alt: "MegaMod hosting a tape and tube effect, with LFO, envelope, random and macro modulators along the bottom"
    source: "Image: Sync Audio"
    permission: "official site, https://syncaudio.io/megamod/, downloaded 2026-12-09"
demos:
  - title: "MegaMod | Add modulation to any VST AU AAX plugin!"
    youtube_id: "3fJ597RNng0"
    source: "Sync Audio (YouTube)"
    official: true
mentions:
  - outlet: "Sound On Sound"
    title: "Sync Audio release MegaMod plug-in"
    url: https://www.soundonsound.com/news/sync-audio-release-megamod-plug
    date: "2026-02"
    note: "Launch news."
  - outlet: "Gearnews"
    title: "Sync Audio MegaMod: Add Modulation to Any Plugin - for Free!"
    url: https://www.gearnews.com/sync-audio-megamod-studio/
    date: "2026-04"
    note: "News."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free wrapper that adds modulation to any plugin. Load an EQ, synth or effect inside MegaMod and assign LFOs, envelopes, an envelope follower, randomisers or macros to its controls, so static plugins move over time or morph between settings.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Nothing outstanding.

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Modulation: a modulation host for other plugins.
