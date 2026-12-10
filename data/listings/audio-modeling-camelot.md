---
schema_version: 13
name: "Camelot"
slug: audio-modeling-camelot
developer: Audio Modeling
developer_note: "Italy; also makes the SWAM instruments"
category: workstations/plugin-hosts
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.14–27 (hosts AU, VST, VST3) · Windows 10/11 (hosts VST, VST3) · iPad, iOS 11+ (hosts AUv3), sold on the App Store as Camelot Pro"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Mac and Windows", platforms: [macOS, Windows], usd: 149, eur: 149, note: "taxes included" }
  - { label: "iPad", platforms: [iOS], usd: 29.99, note: "US App Store" }
price_note: "15-day desktop trial (audiomodeling.com, 7 Dec 2026)"
difficulty: intermediate
difficulty_reason: "An all-in-one live workstation; set lists and layers are approachable, but there's a lot to configure."
first_release: "2018"
first_release_confidence: low
last_update: "2026-10"
last_update_note: "V 2.5.4 (release notes page modified 1 Oct 2026); 2.5.3 on 31 Jul 2026"
added: 2026-12-07
differentiators:
  - text: "Combines a host with a set-list manager, score reader, backing-track player and MIDI router."
    vs: &peers [apple-mainstage, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "Runs on iPad as well as Mac and Windows."
    vs: *peers
keywords:
  - k: live
    why: "Set lists, scenes and score display for running a whole show."
  - k: hardware-like
    why: "Routes and controls hardware instruments alongside plugins."
  - k: loop-based
    why: "Plays multitrack backing tracks in sync with live parts."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://audiomodeling.com/products/camelot
stores:
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/camelot-pro/id1326331127
links:
  - label: "Developer"
    url: https://audiomodeling.com/products/camelot
  - label: "Release notes"
    url: https://kb.audiomodeling.com/support/solutions/articles/206000050994-camelot-pro-release-notes
images:
  - src: /images/tools/audio-modeling-camelot/ui-1.webp
    alt: "Camelot on iPad: setlists and song list"
    source: "Image: Audio Modeling"
    permission: "official App Store page, https://apps.apple.com/us/app/camelot-pro/id1326331127, downloaded 2026-12-07"
  - src: /images/tools/audio-modeling-camelot/ui-2.webp
    alt: "Camelot scene layers with hosted instruments and effects"
    source: "Image: Audio Modeling"
    permission: "official App Store page, https://apps.apple.com/us/app/camelot-pro/id1326331127, downloaded 2026-12-07"
  - src: /images/tools/audio-modeling-camelot/ui-3.webp
    alt: "Camelot mixer with backing-track channels"
    source: "Image: Audio Modeling"
    permission: "official App Store page, https://apps.apple.com/us/app/camelot-pro/id1326331127, downloaded 2026-12-07"
demos:
  - title: "Camelot - using hardware and software instruments for live performance"
    youtube_id: "Iukm2_gQElU"
    source: "Audio Modeling (YouTube)"
    official: true
  - title: "Camelot Pro for Live Performance"
    youtube_id: "c_vscWGAAmU"
    source: "Seljoy (YouTube)"
    official: false
mentions: []
community:
  places: []
  channels: []
used_by: []
---

## Summary
A live-performance workstation that combines a plugin host, mixer, set-list manager, score reader, multitrack backing-track player and MIDI router. It runs on Mac, Windows and iPad, and handles hardware and software instruments together so a whole show can be run from one app.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- Name and price from the official product page (https://audiomodeling.com/products/camelot, read in a browser 7 Dec 2026): it calls the product "Camelot" and shows $149 / €149 with a 15-day trial. Earlier drafts used "Camelot Pro" and $139 from retailers. The iPad app is still called "Camelot Pro" on the App Store ($29.99 US, seller Audio Modeling Srl, lookup API).
- Removed the earlier claim of a free version limited to 10 items: not on the official page.
- Release-notes link still says "camelot-pro"; feature list now matches the official page.
- Images: three iPad screenshots (v2.1) from the App Store listing. The official product page only has icons and an illustration.
- first_release not verified. Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: retailers describe it as "Live Performance Workstation Software" with a plug-in host
- 2026-12-07 demos oEmbed-checked; no images
- 2026-12-07 images added from official pages (saved through a browser where the site blocks downloads)
- 2026-12-07 name changed to Camelot and price set to $149 / €149 from the official product page; App Store added as the iPad store
- 2026-12-07 slug renamed from audio-modeling-camelot-pro to audio-modeling-camelot
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 prices moved into `prices` (one row per edition/platform; the site shows a price table, "From <cheapest>", and the platform price when filtering by Runs on), requested by Gad.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
