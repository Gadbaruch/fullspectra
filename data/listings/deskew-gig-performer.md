---
schema_version: 13
name: "Gig Performer"
slug: deskew-gig-performer
developer: Deskew Technologies
category: workstations/plugin-hosts
platforms: [macOS, Windows]
platforms_note: "macOS and Windows · hosts AU, VST and VST3 plug-ins"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Essentials", usd: 59, note: "Mac + Windows" }
  - { label: "Pro, one platform", usd: 169 }
  - { label: "Pro, Mac + Windows", usd: 199 }
price_note: "gigperformer.com, 8 Dec 2026 · 14-day free trial"
difficulty: intermediate
difficulty_reason: "You wire plugins together in a patch view rather than channel strips; flexible, but it takes some planning to build a live rig."
first_release: "2016"
first_release_confidence: low
last_update: "2026-04"
last_update_note: "Gig Performer 5.4.2 (community announcement, around April 2026); Gig Performer 5.0 released August 2024"
added: 2026-12-07
differentiators:
  - text: "Wire instruments, effects and hardware with virtual cables, then switch songs without gaps."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Pro and Essentials editions for bigger and simpler rigs."
    vs: *peers
keywords:
  - k: modular
    why: "Plugins and hardware are connected with virtual wires instead of fixed channel strips."
  - k: live
    why: "Built to switch sounds and songs reliably on stage."
  - k: hardware-like
    why: "Mixes hardware synths and plugins in the same rig, controlled from MIDI gear."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://gigperformer.com/
stores: []
links:
  - label: "Developer"
    url: https://gigperformer.com/
  - label: "Compare versions"
    url: https://gigperformer.com/gig-performer-vs-gig-performer-essentials
  - label: "Store"
    url: https://gigperformer.com/store
images:
  - src: /images/tools/deskew-gig-performer/ui-1.webp
    alt: "Gig Performer rackspace panel with amp-style knobs for a guitar sound"
    source: "Image: Deskew Technologies"
    permission: "official site, https://gigperformer.com/getting-started-with-gig-performer (Guitar-Rackspace-file.jpg), downloaded 2026-12-07"
  - src: /images/tools/deskew-gig-performer/ui-2.webp
    alt: "Gig Performer built-in rackspace templates for keyboards, guitar and vocals"
    source: "Image: Deskew Technologies"
    permission: "official site, https://gigperformer.com/getting-started-with-gig-performer (buil-in-templates-gig-performer.png), downloaded 2026-12-07"
  - src: /images/tools/deskew-gig-performer/ui-3.webp
    alt: "Gig Performer built-in tuner"
    source: "Image: Deskew Technologies"
    permission: "official site, https://gigperformer.com/features-full (thetuner.png), downloaded 2026-12-07"
demos:
  - title: "Gig Performer 5 – Audio Plugin Host for Live Performance"
    youtube_id: "TTDY4II8sm8"
    source: "Gig Performer (YouTube)"
    official: true
  - title: "Dave Schulz of Wang Chung Takes a Killer Organ Solo Using Gig Performer"
    youtube_id: "RUmi73V9uYw"
    source: "Gig Performer (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Forum
      status: official
      url: https://community.gigperformer.com/
      note: "Gig Performer community forum"
  channels:
    - label: YouTube
      url: https://www.youtube.com/@GigPerformer
    - label: Instagram
      url: https://www.instagram.com/gigperformer/
    - label: Facebook
      url: https://www.facebook.com/GigPerformer/
used_by: []
---

## Summary
A plugin host for playing live: you connect instruments, effects and hardware with virtual wires, then switch between songs and sounds without gaps. It runs on Mac and Windows, works with any AU or VST plugin and pairs well with MIDI controllers and hardware synths. Pro and Essentials editions cover bigger and simpler rigs.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new; not in the Workstations feels set.

## Missing / to check
- Prices: the buy section showed $169 and $199 without clear edition labels; confirm Pro vs Essentials prices.
- Images: three screenshots from gigperformer.com (getting-started guide and features page), saved through a browser. The templates screenshot dates from 2022; check it still matches GP5.
- first_release: not verified.
- Used by: gigperformer.com has an Artists page (not read); a Gig Performer video shows Wang Chung's Dave Schulz using it.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: gigperformer.com calls it a "live audio plugin host"
- 2026-12-07 demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 images added from official pages (saved through a browser where the site blocks downloads)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 prices moved into `prices` (one row per edition/platform; the site shows a price table, "From <cheapest>", and the platform price when filtering by Runs on), requested by Gad. Essentials $59 read on gigperformer.com/gig-performer-essentials 8 Dec 2026.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
