---
schema_version: 13
name: "Metaplugin"
slug: ddmf-metaplugin
developer: DDMF
developer_note: "Small independent developer"
category: workstations/plugin-hosts
platforms: [macOS, Windows]
platforms_note: "Windows (VST/VST3/AAX) and macOS 10.13+ (VST/VST3/AU/AAX) · demo does not save settings"
formats: [VST3, AU, AAX]
price_usd: 59
price_model: paid
price_note: "About $59 at retailers (DDMF's own price not read) · free demo"
difficulty: intermediate
difficulty_reason: "A plugin that hosts plugins: simple for wrapping one plugin, more involved for multichannel routing graphs."
first_release: "2012"
first_release_confidence: low
last_update: "2026"
last_update_note: "Not verified; DDMF lists current Apple Silicon and Linux support across its range"
added: 2026-12-07
differentiators:
  - text: "Runs inside your DAW as a routing graph of plugins, with up to 16 instrument outputs."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Often used to run VST or AU plugins in Pro Tools, or VST in Logic."
    vs: *peers
keywords:
  - k: modular
    why: "Plugins are wired together in a routing graph inside one instance."
  - k: minimal
    why: "A small utility focused on hosting and wrapping plugins."
  - k: experimental
    why: "Lets you run VST or AU plugins in Pro Tools, and VST in Logic, by wrapping them."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://ddmf.eu/metaplugin-chainer-vst-au-rtas-aax-wrapper/
stores: []
links:
  - label: "Developer"
    url: https://ddmf.eu/metaplugin-chainer-vst-au-rtas-aax-wrapper/
images:
  - src: /images/tools/ddmf-metaplugin/ui-1.webp
    alt: "Metaplugin routing graph"
    source: "Image: DDMF"
    permission: "official site, https://ddmf.eu/metaplugin-chainer-vst-au-rtas-aax-wrapper/ (Metaplugin.webp), downloaded 2026-12-07"
demos:
  - title: "DDMF Metaplugin Review"
    youtube_id: "ytxjRIuffyg"
    source: "Production Expert (YouTube)"
    official: false
  - title: "Metaplugin! How to Use VST & AU Plugins in Pro Tools"
    youtube_id: "fzzEcu--ngY"
    source: "Producer Dan (YouTube)"
    official: false
mentions: []
community:
  places: []
  channels: []
used_by: []
---

## Summary
A plugin that hosts other plugins: inside your DAW you build a routing graph of effects or instruments, with up to eight channels for effects and 16 outputs for instruments. It's often used as a wrapper to run VST or AU plugins in Pro Tools, or VST plugins in Logic.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- experimental: used loosely here for its wrapper role; consider dropping for a better keyword.

## Missing / to check
- Price from a retailer listing (search snippet); read DDMF's shop.
- Version and last update not found.
- first_release not verified.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: ddmf.eu describes a plugin chainer and VST/AU to AAX wrapper
- 2026-12-07 image from ddmf.eu; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
