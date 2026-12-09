---
schema_version: 13
name: "Carla"
slug: carla
developer: falkTX (KXStudio)
developer_note: "Filipe Coelho; part of the KXStudio project"
category: workstations/plugin-hosts
platforms: [Linux, macOS, Windows]
platforms_note: "Linux, macOS and Windows as first-class platforms · hosts LADSPA, DSSI, LV2, VST2, VST3 and AU, plus SF2/SFZ files · also runs as a plugin (LV2 and VST2 at minimum)"
formats: [Standalone, LV2]
price_usd: 0
price_model: open-source
price_note: "Free and open source"
difficulty: advanced
difficulty_reason: "A powerful, very technical host with a patchbay; best for people comfortable with Linux audio."
first_release: "2012"
first_release_confidence: low
last_update: "2025-07"
last_update_note: "v2.5.10 (31 Jul 2025, GitHub)"
added: 2026-12-07
keywords:
  - k: modular
    why: "A patchbay where plugins and audio/MIDI ports are wired together."
  - k: minimal
    why: "A no-frills rack and patchbay without a timeline."
  - k: experimental
    why: "Plugin bridges load formats and types not native to the current platform."
differentiators:
  - text: "Free and open source, a key tool in Linux audio."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, cantabile, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Loads almost every plugin format, with a patchbay; also loads as an LV2 plugin."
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
url: https://kx.studio/Applications:Carla
licence: "GPL-2.0-or-later (to check)"
stores: []
links:
  - label: "Developer"
    url: https://kx.studio/Applications:Carla
  - label: "Source code"
    url: https://github.com/falkTX/Carla
images:
  - src: /images/tools/carla/ui-1.webp
    alt: "Carla rack view"
    source: "Image: KXStudio"
    permission: "official site, https://kx.studio/Applications:Carla (screenshots/carla.png), downloaded 2026-12-07"
  - src: /images/tools/carla/ui-2.webp
    alt: "Carla patchbay view"
    source: "Image: KXStudio"
    permission: "official site, https://kx.studio/Applications:Carla (screenshots/carla-patchbay.png), downloaded 2026-12-07"
demos:
  - title: "Sonoj 2017: Carla Plugin Host"
    youtube_id: "IPwO3NEwsMU"
    source: "Sonoj (YouTube)"
    official: false
  - title: "Carla (Audio) On Linux"
    youtube_id: "RaEdAaHiw_0"
    source: "Vensire Studios (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/falkTX/Carla
  channels: []
used_by: []
---

## Summary
A free, open-source plugin host that loads almost every plugin format, with a rack view and a patchbay for wiring plugins and ports together. It's a key tool in Linux audio, also runs on Mac and Windows, and can itself be loaded as a plugin to bring other formats into a DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Workstations feels set)

## Missing / to check
- Licence not checked in the repository.
- first_release not verified.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: kx.studio presents Carla as a fully featured audio plugin host
- 2026-12-07 images from kx.studio; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
