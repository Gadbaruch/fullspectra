---
schema_version: 14
name: "Omniclock"
slug: rapid-flow-omniclock
developer: "Rapid Flow"
category: utilities/routing
platforms: [macOS, Windows]
platforms_note: "macOS 10.14+ · Windows 10+ · internet needed to activate, then up to 60 days offline · no iLok · on Windows, the DAW and Omniclock can’t share a MIDI port · doesn’t follow Song Position Pointer yet"
formats: [VST3, AU, AAX]
price_usd: 69
price_model: paid
price_note: "$69 list price; $41 in the year-end sale (developer’s site, 25 Dec 2026) · free 45-day trial"
difficulty: intermediate
difficulty_reason: "Two main knobs, but you need to know your MIDI ports and turn off the DAW’s own clock."
first_release: "2026-05"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.2, around November 2026 (developer’s site, page undated)"
added: 2026-12-25
peers_checked: 2026-12-30
keywords:
  - k: "hands-on"
    why: "Two large knobs, Shift and Shuffle, cover most of it."
  - k: "hardware-like"
    why: "Shuffle modelled on old drum machines and samplers."
  - k: "live"
    why: "Move the clock while the machines are playing."
differentiators:
  - text: "Sends MIDI clock rather than notes or audio: it keeps drum machines, synths and sequencers in time with the DAW."
  - text: "Moves the clock earlier or later in 0.25 ms steps, to make up for hardware that reacts late."
  - text: "Adds swing to the clock itself, so a machine’s own patterns shuffle without being edited."
  - text: "Each instance drives one port with its own shift and shuffle, all saved in the DAW project."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-25
url: https://www.rapidflow.shop/products/omniclock
stores: []
links:
  - label: "Developer"
    url: "https://www.rapidflow.shop/products/omniclock"
  - label: "Help and manual"
    url: "https://rapid-flow-help.gorgias.help/en-US/articles/omniclock-457279"
images:
  - src: "/images/tools/rapid-flow-omniclock/ui.webp"
    alt: "Omniclock: a light grey panel with two large knobs, shift and shuffle, under a black display showing +19 ms and 50%"
    source: "Image: Rapid Flow"
    permission: "official site, https://www.rapidflow.shop/products/omniclock, 2026-12-25"
demos:
  - title: "Classic Grooves on Any Hardware: Meet omniCLOCK"
    youtube_id: "WKvINPK2xSw"
    source: "Rapid Flow (YouTube)"
    official: true
  - title: "World’s first MIDI clock & vintage shuffle plugin is here - Omniclock"
    youtube_id: "Ki2CIekXfAQ"
    source: "Rapid Flow (YouTube)"
    official: true
  - title: "Omniclock setup with Elektron Moog Roland Korg Arturia Behringer Torso AKAI Nord"
    youtube_id: "UEqcc22HlYw"
    source: "Rapid Flow (YouTube)"
    official: true
  - title: "Advanced Omniclock MIDI Clock Plugin Tips"
    youtube_id: "XPFiW3wntRc"
    source: "Rapid Flow (YouTube)"
    official: true
mentions:
  - outlet: "Sound On Sound"
    title: "Rapid Flow Omniclock"
    url: "https://www.soundonsound.com/reviews/rapid-flow-omniclock"
    date: "2026-07"
    note: "Review with timing tests: very steady over 5-pin MIDI, looser over USB, and no more accurate than Bitwig’s own clock. Tested before version 1.2."
  - outlet: "Gearnews"
    title: "Finally Clean MIDI Sync: Can the Rapid Flow Omniclock Plugin Replace Expensive Hardware Clock Boxes?"
    url: "https://www.gearnews.com/rapid-flow-omniclock-plugin-synths/"
    date: "2026-06"
    note: "News comparing it with hardware clock boxes and explaining the Shift control."
  - outlet: "Sound On Sound"
    title: "Rapid Flow launch Omniclock"
    url: "https://www.soundonsound.com/news/rapid-flow-launch-omniclock"
    date: "2026-05"
    note: "Launch news with the full list of shuffle profiles."
community:
  places:
    - {type: "Discord", status: official, url: "https://discord.com/invite/zCP3KAvwZM"}
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@RapidFlow_Shop"}
    - {label: "Instagram", url: "https://www.instagram.com/rapidflow_shop/"}
    - {label: "TikTok", url: "https://www.tiktok.com/@rapidflow_shop"}
    - {label: "Patreon", url: "https://www.patreon.com/rapidflow"}
used_by: []
---

## Summary
Omniclock sends a steady MIDI clock from your DAW to external gear. You put one instance on a track per machine, pick its port, then use Shift to line it up and Shuffle to make it swing. It doesn’t touch notes or audio. It’s for producers who mix software with drum machines, synths and hardware sequencers.
