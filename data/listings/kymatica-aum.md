---
schema_version: 13
name: "AUM"
slug: kymatica-aum
developer: Kymatica
developer_note: "Jonatan Liljedahl, Kymatica AB, Sweden"
category: workstations/plugin-hosts
platforms: [iOS]
platforms_note: "iPhone and iPad · hosts AUv3, Inter-App Audio and Audiobus · Ableton Link"
formats: [Standalone]
price_usd: 24.99
price_model: paid
price_note: "$24.99 on the App Store (US)"
difficulty: intermediate
difficulty_reason: "A mixer-style host that's easy to start, with deep routing once you build bigger setups."
first_release: "2016-02"
first_release_confidence: high
last_update: "2025-11"
last_update_note: "1.4.8 (23 Nov 2025, App Store)"
added: 2026-12-07
differentiators:
  - text: "The only iPad-only host on this shelf, for AUv3 instruments and effects."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "A mixer-style hub with Ableton Link sync and multitrack recording."
    vs: *peers
keywords:
  - k: modular
    why: "Route anything to anywhere with busses, sends and multichannel interfaces."
  - k: hardware-like
    why: "Laid out like a mixing desk, with channels, inserts and sends."
  - k: live
    why: "Play hosted synths from controllers and sync with other apps via Ableton Link."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://kymatica.com/apps/aum
stores:
  - label: "App Store"
    url: https://apps.apple.com/us/app/aum-audio-mixer/id1055636344
links:
  - label: "Developer"
    url: https://kymatica.com/apps/aum
images:
  - src: /images/tools/kymatica-aum/ui-1.webp
    alt: "AUM channel strips on iPhone"
    source: "Image: Kymatica"
    permission: "official store page, https://apps.apple.com/us/app/aum-audio-mixer/id1055636344 (screenshot 1), downloaded 2026-12-07"
  - src: /images/tools/kymatica-aum/ui-2.webp
    alt: "AUM routing menu on iPhone"
    source: "Image: Kymatica"
    permission: "official store page, https://apps.apple.com/us/app/aum-audio-mixer/id1055636344 (screenshot 2), downloaded 2026-12-07"
demos:
  - title: "(Almost!) Everything You Need to Know about AUM iOS Music Production: Detailed Walkthrough Tutorial"
    youtube_id: "lHMFYZy-VP0"
    source: "Gavinski's Tutorials (YouTube)"
    official: false
  - title: "AUM - Audio Mixer - Connect, Route, Mix, Record - NEW Update - Looking at Some of the New Features"
    youtube_id: "ikrj1iAFAG0"
    source: "The Sound Test Room (YouTube)"
    official: false
mentions: []
community:
  places: []
  channels: []
used_by: []
---

## Summary
The central hub of many iPad music setups: a mixer-style host where you load AUv3 instruments and effects, route audio and MIDI anywhere, and record mixes or individual tracks. It syncs with other apps and devices through Ableton Link and works with external audio interfaces and controllers.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- "Central hub of many iPad music setups" is the agent's summary of user reviews quoted on kymatica.com; soften if needed.
- Reviews listed on kymatica.com (Electronic Musician, Computer Music, Gearnews) not read; add as mentions after reading.
- Images are iPhone screenshots; iPad ones would show more.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: kymatica.com: connect AUv3, Inter-App Audio and Audiobus "in any configuration you want"
- 2026-12-07 images from the App Store listing; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
