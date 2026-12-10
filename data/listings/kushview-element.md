---
schema_version: 13
name: "Element"
slug: kushview-element
developer: Kushview
developer_note: "Small independent developer"
category: workstations/plugin-hosts
platforms: [macOS, Windows, Linux]
platforms_note: "macOS, Windows and Linux · hosts CLAP, LV2, VST, VST3 and AU plug-ins, including on Linux"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv3) · funded by users (paid services and donations)"
difficulty: intermediate
difficulty_reason: "A node-based patching view; easy for simple chains, deeper for complex MIDI and audio graphs."
first_release: "2018"
first_release_confidence: low
last_update: "2026-08"
last_update_note: "Element 1.2.0 (7 Aug 2026, GitHub release)"
added: 2026-12-07
keywords:
  - k: modular
    why: "Plugins, MIDI and audio are patched together as nodes in a graph."
  - k: minimal
    why: "A focused host without a timeline or extras."
  - k: live
    why: "Used to host instruments and amp/effects chains live, controlled by MIDI."
differentiators:
  - text: "Free and open source, with CLAP and LV2 support on Linux."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Patch plugins, MIDI and audio as nodes in a graph."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://kushview.net/element/
licence: "GPL-3.0"
stores: []
links:
  - label: "Developer"
    url: https://kushview.net/element/
  - label: "Source code"
    url: https://github.com/kushview/element
images:
  - src: /images/tools/kushview-element/ui-1.webp
    alt: "Element graph view with plugins and mixer"
    source: "Image: Kushview"
    permission: "official site, https://kushview.net/element/ (screenshot.png), downloaded 2026-12-07"
demos:
  - title: "Element | How To Add Plugins and Basic Routing"
    youtube_id: "vkBLZy-CgPc"
    source: "Kushview (YouTube)"
    official: true
  - title: "Element Plugin Manager | Audio Plugin Host by Kushview"
    youtube_id: "kvjLxl2-8GE"
    source: "Kushview (YouTube)"
    official: true
  - title: "How to use MIDI to control NAM and other plugins inside Element"
    youtube_id: "wAzksNo6iTU"
    source: "Obi-Juan Guitar (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/fAsQ5fMuHy
      note: "Linked from kushview.net"
    - type: Forum
      status: official
      url: https://github.com/orgs/kushview/discussions
      note: "GitHub Discussions"
  channels: []
used_by: []
---

## Summary
A free, open-source modular plugin host for Mac, Windows and Linux: you patch plugins, MIDI and audio together as nodes in a graph. It loads almost every plugin format, including CLAP and LV2 on Linux, where few commercial hosts run. Guitarists use it to run amp sims live; others use it as a patchable effects or instrument rack.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- Plugin version of Element (if any) not checked; formats lists Standalone.
- "Guitarists use it to run amp sims" rests on one independent tutorial; soften if needed.
- first_release not verified.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: kushview.net: "A modular plugin host for Mac, Windows, and Linux"
- 2026-12-07 image from kushview.net; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
