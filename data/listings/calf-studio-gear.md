---
schema_version: 14
name: "Calf Studio Gear"
slug: calf-studio-gear
developer: "Calf Studio Gear"
category: effects/multi-fx
platforms: [Linux]
platforms_note: "Installed from your Linux distribution’s package manager, or built from source · the standalone rack needs JACK"
formats: [LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; open source (LGPL-2.1)"
licence: "LGPL-2.1"
difficulty: intermediate
difficulty_reason: "Each plug-in shows what it does on a graph, but you need to know which effect a track calls for."
first_release: "2007"
first_release_confidence: medium
last_update: "2025-12"
last_update_note: "Version 0.90.9, 30 Dec 2025 (GitHub); small fixes continue, but new development has moved to calfNXT"
added: 2026-12-17
peers_checked: 2026-12-20
keywords:
  - k: hardware-like
    why: "Every plug-in is drawn as a rack unit with knobs, meters and lit displays."
  - k: visual
    why: "Compressors, EQs and filters draw their curves as you turn the knobs."
  - k: hands-on
    why: "Controls are all on one panel, with sidechain and multiband versions as separate units."
differentiators:
  - text: "More than 40 plug-ins in one Linux package, from compressors, EQs and delays to a vocoder, tape simulator and analyser."
  - text: "Also includes instruments: an organ, a mono synth, a wavetable synth and a SoundFont player."
  - text: "Comes with its own rack program, so the effects run without a DAW through the JACK audio system."
  - text: "In maintenance only: its makers call it end-of-life and point to calfNXT, a new VST3 suite for Linux."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-17
url: http://calf-studio-gear.org/
stores: []
links:
  - label: "Developer"
    url: http://calf-studio-gear.org/
  - label: "GitHub"
    url: https://github.com/calf-studio-gear/calf
  - label: "calfNXT (successor)"
    url: https://github.com/boomshop/calfnxt
images:
  - src: /images/tools/calf-studio-gear/eq8.webp
    alt: "Calf Equalizer 8 Band: a response curve with draggable points above rows of knobs"
    source: "Image: Calf Studio Gear"
    permission: "developer's GitHub repository, https://github.com/calf-studio-gear/calf (doc/manuals/images/Calf - Equalizer 8 Band.jpg), downloaded 2026-12-17"
  - src: /images/tools/calf-studio-gear/compressor.webp
    alt: "Calf Compressor: input and mix knobs, meters and a compression curve"
    source: "Image: Calf Studio Gear"
    permission: "developer's GitHub repository, https://github.com/calf-studio-gear/calf (doc/manuals/images/Calf - Compressor.jpg), downloaded 2026-12-17"
  - src: /images/tools/calf-studio-gear/organ.webp
    alt: "Calf Organ: nine drawbars with a waveform, tuning and pan control for each"
    source: "Image: Calf Studio Gear"
    permission: "developer's GitHub repository, https://github.com/calf-studio-gear/calf (doc/manuals/images/Calf - Organ - Tone Generator.jpg), downloaded 2026-12-17"
demos:
  - title: "Calf Studio Gear - Audio Plugins - Playing With Calf FX"
    youtube_id: "u_PR46u1T_s"
    source: "Markus Schmidt (YouTube)"
    official: true
  - title: "Calf Studio Gear - Audio Plugins - Gotcha!"
    youtube_id: "HtrVsC1gveA"
    source: "Markus Schmidt (YouTube)"
    official: true
  - title: "Calf Studio Gear - Audio Plugins - Analyzer"
    youtube_id: "TWfqcf-EyUE"
    source: "Markus Schmidt (YouTube)"
    official: true
  - title: "Calf Studio Gear - Vinyl"
    youtube_id: "hMUOp6YT04Q"
    source: "Markus Schmidt (YouTube)"
    official: true
  - title: "Ubuntu Studio 14.04 Calf Plug Ins Audio Mastering Setup (Dual Screen HD 2160p)"
    youtube_id: "gYcpSgljsMc"
    source: "Marco (YouTube)"
    official: false
mentions:
  - outlet: "Libre Music Production"
    title: "Calf Studio Gear 0.90.0 released"
    url: https://linuxaudio.github.io/libremusicproduction/html/node/572.html
    date: "2017-11"
    note: "Release news listing what was new in 0.90, including the Vinyl plug-in."
used_by: []
---

## Summary
Calf Studio Gear is a collection of effects and a few instruments for music making on Linux. The plug-ins load in any LV2 host, such as Ardour, or in their own rack program. It’s for Linux users who want mixing tools and creative effects that share one look.
