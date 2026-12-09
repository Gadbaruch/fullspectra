---
schema_version: 13
name: "arctone.studio"
slug: arctone-studio
developer: Arctone Systems
developer_note: "Software company behind the arctone.studio plugin host"
category: workstations/plugin-hosts
platforms: [macOS, Windows]
platforms_note: "macOS 11+ and Windows 10/11 · standalone app or as a VST3/AU plugin inside a DAW · hosts VST3, AU and VST2"
formats: [Standalone, VST3, AU]
price_usd: 249
price_model: paid
price_note: "$249 list · $199 introductory until 31 Jan 2027 · 14-day free trial (no email or card) · one-time payment, every feature included"
difficulty: intermediate
difficulty_reason: "The browser is instant; building layered patches with macros and modulators takes longer."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.0 released Dec 2026"
added: 2026-12-08
differentiators:
  - text: "Imports presets from most installed plugins into one searchable browser, including a map that groups sounds by how they sound."
    vs: &peers [apple-mainstage, audio-modeling-camelot, audiogridder, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, rackliv-free]
  - text: "Layers instruments and effects into patches with key and velocity zones, 32 macros and 41 modulators."
    vs: *peers
  - text: "Built for live use: set lists, gapless patch changes, crash recovery and retrospective audio and MIDI recording."
    vs: *peers
keywords:
  - k: live
    why: "Set lists and gapless patch changes for the stage."
  - k: detailed
    why: "Layers, zones, macros and modulators."
  - k: visual
    why: "A preset map that clusters your sounds."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://arctone.studio/
links:
  - label: Developer
    url: https://arctone.studio/
images:
  - src: /images/tools/arctone-studio/preset-map.webp
    alt: "arctone.studio preset map: coloured clusters of presets grouped by sound type"
    source: "Image: Arctone Systems"
    permission: "official site, https://arctone.studio/, downloaded 2026-12-08"
  - src: /images/tools/arctone-studio/browser.webp
    alt: "arctone.studio browser listing installed instruments by format with preset counts"
    source: "Image: Arctone Systems"
    permission: "official site, https://arctone.studio/, downloaded 2026-12-08"
  - src: /images/tools/arctone-studio/device-panel.webp
    alt: "arctone.studio device panel with macro, modulation and effect controls"
    source: "Image: Arctone Systems"
    permission: "official site, https://arctone.studio/, downloaded 2026-12-08"
demos:
  - title: "arctone.studio Product Tour"
    youtube_id: "tliH3tIq3a4"
    source: "arctone.studio (YouTube)"
    official: true
  - title: "Find any sound you own"
    youtube_id: "9uLkieDdZVA"
    source: "arctone.studio (YouTube)"
    official: true
  - title: "Layer any sounds together in arctone.studio"
    youtube_id: "MhB3Nsoip7E"
    source: "arctone.studio (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "Arctone.studio 1.0 Lets You Create Multi-Synth Patches, Splits & More"
    url: https://www.synthtopia.com/content/2026/12/07/arctone-studio-1-0-lets-you-create-multi-synth-patches-splits-more/
    date: "2026-12"
    note: "Release news."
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
A plugin host for layering and performing with the sounds you already own. It imports presets from most installed instruments and effects into one browser, with a map that groups them by sound, and lets you stack them into patches with zones, macros and modulators. Set lists, gapless patch changes and crash recovery aim it at the stage; it runs standalone or inside a DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Nothing outstanding.

## History
- 2026-12-08 created and published by Claude from the discovery queue (100-listing round requested by Gad); filed under Plugin hosts: a host for layering and playing plugins.
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
