---
schema_version: 13
name: "PatchWork"
slug: blue-cat-patchwork
developer: Blue Cat Audio
developer_note: "France"
category: workstations/plugin-hosts
platforms: [macOS, Windows]
platforms_note: "Mac and Windows · runs standalone or as a plugin inside another DAW (VST, VST3, AU, AAX) · loads VST, VST3 and AU plugins"
formats: [Standalone, VST3, AU, AAX]
price_usd: 99
price_eur: 99
price_model: paid
price_note: "$99 / €99 (tax incl.) · free demo with limitations"
difficulty: intermediate
difficulty_reason: "Easy as a plugin chainer; parallel chains, multichannel routing and custom strips take longer."
first_release: "2013"
first_release_confidence: low
last_update: "2026-05"
last_update_note: "PatchWork 2.78 (KVR news, 21 May 2026: plugin management and AUv3 support); site assets reference 2.79"
added: 2026-12-07
differentiators:
  - text: "Builds serial and parallel plugin chains with macros, standalone or inside a DAW."
    vs: &peers [apple-mainstage, audio-modeling-camelot, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Loads VST or AU plugins in hosts that don't support them, such as Pro Tools."
    vs: *peers
keywords:
  - k: modular
    why: "Up to 16 parallel chains of plugins with pre and post slots."
  - k: minimal
    why: "A single window that turns any set of plugins into one custom strip."
  - k: live
    why: "Runs standalone as a host or multi-effects processor."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.bluecataudio.com/Products/Product_PatchWork/
stores: []
links:
  - label: "Developer"
    url: https://www.bluecataudio.com/Products/Product_PatchWork/
images:
  - src: /images/tools/blue-cat-patchwork/ui-1.webp
    alt: "PatchWork with parallel plugin chains and macro knobs"
    source: "Image: Blue Cat Audio"
    permission: "official site, https://www.bluecataudio.com/Products/Product_PatchWork/ (Screenshots/main.png), downloaded 2026-12-07"
demos:
  - title: "Blue Cat's Patchwork V2 Overview"
    youtube_id: "AvFbD_889z4"
    source: "Blue Cat Audio (YouTube)"
    official: true
  - title: "Load VSTs in Pro Tools Easily (Blue Cat's PatchWork Tutorial)"
    youtube_id: "njP33CyziW4"
    source: "Neil Keys (YouTube)"
    official: false
mentions: []
community:
  places: []
  channels: []
used_by: []
---

## Summary
A plugin chainer and host that runs on its own or inside your DAW: you build serial and parallel chains of plugins, add macro controls and save them as custom channel strips or multi-effects. It also lets you load VST or AU plugins inside hosts that don't support them, such as AAX in Pro Tools.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- AUv3 support (KVR headline, May 2026) not confirmed on bluecataudio.com; AUv3 not added to formats.
- first_release: PatchWork 2.0 was announced on KVR (date not read); version 1 date not verified.
- Community and socials not recorded. Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: bluecataudio.com lists "Plug-ins host" and "effects chainer" among typical uses
- 2026-12-07 image from bluecataudio.com; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
