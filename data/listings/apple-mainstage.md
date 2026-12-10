---
schema_version: 13
name: "MainStage"
slug: apple-mainstage
developer: Apple
category: workstations/plugin-hosts
platforms: [macOS]
platforms_note: "Mac only · hosts Audio Units · shares Logic Pro's instruments and effects"
formats: [Standalone]
price_usd: 29.99
price_model: paid
price_note: "$29.99 on the Mac App Store · also included in Apple Creator Studio (subscription)"
difficulty: intermediate
difficulty_reason: "Familiar if you know Logic; designing concerts, layouts and patches takes some time."
first_release: "2009"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "MainStage 5.0 (18 Nov 2026, Mac App Store)"
added: 2026-12-07
differentiators:
  - text: "Plays Logic's instruments and effects live, organised as concerts of patches."
    vs: &peers [audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Mac only and low-priced, with backing tracks."
    vs: *peers
keywords:
  - k: live
    why: "Turns a Mac into a live rig of instruments and effects, with set lists and patches."
  - k: hardware-like
    why: "Screen layouts map to the knobs, faders and keys of your controllers."
  - k: loop-based
    why: "Backing tracks can play alongside live parts (shown in the App Store screenshots)."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://apps.apple.com/us/app/mainstage/id634159523
stores:
  - label: "Mac App Store"
    url: https://apps.apple.com/us/app/mainstage/id634159523
links:
  - label: "Developer"
    url: https://apps.apple.com/us/app/mainstage/id634159523
images:
  - src: /images/tools/apple-mainstage/ui-1.webp
    alt: "MainStage performance view with patch list and backing tracks"
    source: "Image: Apple"
    permission: "official store page, https://apps.apple.com/us/app/mainstage/id634159523 (screenshot 1), downloaded 2026-12-07"
  - src: /images/tools/apple-mainstage/ui-2.webp
    alt: "MainStage edit view with a synth patch"
    source: "Image: Apple"
    permission: "official store page, https://apps.apple.com/us/app/mainstage/id634159523 (screenshot 2), downloaded 2026-12-07"
demos:
  - title: "MainStage 3 for Worship EXPLAINED IN UNDER 10 MINUTES! Beginner Setup Guide"
    youtube_id: "b2kGphcIp_g"
    source: "Sunday Sounds (YouTube)"
    official: false
mentions: []
community:
  places: []
  channels: []
used_by: []
---

## Summary
Apple's app for playing Logic's instruments and effects live on a Mac. You build concerts of patches, map them to your keyboard and controllers, and switch sounds during a set, with backing tracks. It's inexpensive and pairs naturally with Logic Pro.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- Apple's product page (apple.com/mainstage) redirected to Logic Pro on 7 Dec 2026; url points to the App Store.
- Backing tracks: seen in the App Store screenshots; confirm the feature set of MainStage 5.
- first_release: launched in 2009 with Logic Studio (not verified).
- Official demo videos not found; the independent demo covers MainStage 3.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: a live performance host for Audio Units
- 2026-12-07 images from the Mac App Store listing; demo oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
