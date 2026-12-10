---
schema_version: 13
name: "Cantabile"
slug: cantabile
developer: Topten Software
category: workstations/plugin-hosts
platforms: [Windows]
platforms_note: "Windows 10/11, 64-bit · hosts VST plug-ins · a macOS version was started but is on hold"
formats: [Standalone]
price_usd: 0
price_model: freemium
price_note: "Three editions: Lite (free), Solo and Performer (paid; 30-day free trial) · paid prices not read"
difficulty: intermediate
difficulty_reason: "Lite is simple; Performer's song and set-list management, routing and racks need setup time."
first_release: "2006"
first_release_confidence: low
last_update: "2026"
last_update_note: "Cantabile 4 is current; the download page gives no build date (not verified)"
added: 2026-12-07
differentiators:
  - text: "A Windows-only live host with set lists, fast song switching and shared racks."
    vs: &peers [apple-mainstage, audio-modeling-camelot, blue-cat-patchwork, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, arctone-studio, audiogridder, rackliv-free]
  - text: "A free Lite version."
    vs: *peers
keywords:
  - k: live
    why: "Song and set-list management with fast song switching for the stage."
  - k: modular
    why: "Shared racks and free routing between plugins and MIDI devices."
  - k: hardware-like
    why: "Integrates and controls external MIDI gear alongside plugins."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.cantabilesoftware.com/
stores: []
links:
  - label: "Developer"
    url: https://www.cantabilesoftware.com/
  - label: "Compare editions"
    url: https://www.cantabilesoftware.com/compare
  - label: "Download"
    url: https://www.cantabilesoftware.com/download
images:
  - src: /images/tools/cantabile/ui-1.webp
    alt: "Cantabile Performer routing view with on-screen keyboard"
    source: "Image: Cantabile"
    permission: "official site, https://www.cantabilesoftware.com/ (Files/Cantabile4300.png), downloaded 2026-12-07"
demos:
  - title: "Cantabile 3 Walkthrough - Getting Started"
    youtube_id: "FvUL2rte-YY"
    source: "Cantabile (YouTube)"
    official: true
  - title: "Tutorial: One-finger chords using Cantabile VST Host / Live DAW"
    youtube_id: "lJPdwLQHVwo"
    source: "Home Studio Improvement (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Forum
      status: official
      url: http://community.cantabilesoftware.com/
      note: "Linked from the site menu"
  channels: []
used_by: []
---

## Summary
A Windows plugin host for live musicians, from a free Lite version to Performer with set lists, fast song switching, shared racks and control of external gear. You load VST instruments and effects, route them freely and recall whole setups per song. It's made by a small independent developer.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- live-performance: new (see Gig Performer).

## Missing / to check
- Paid edition prices not read (no price on the compare page).
- Developer details (person, country) not checked.
- last_update unknown; first_release not verified.
- Demos: the official walkthrough is for Cantabile 3.
- Used by: none found.
- Mentions: none added in this pass; look for independent reviews (SOS, MusicRadar, KVR).
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Plugin hosts: cantabilesoftware.com: "Software for Performing Musicians"
- 2026-12-07 image from cantabilesoftware.com; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (arctone-studio); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `audiogridder` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (offscript-plugin-viewer); still hold, `vs` updated (Claude).
- 2026-12-09 offscript-plugin-viewer removed from `vs` (moved to utilities/routing) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
- 2026-12-10 audit: keyword `live-performance` (not on the Feels list) → `live`, the shared Feel with the same meaning (mechanical)
