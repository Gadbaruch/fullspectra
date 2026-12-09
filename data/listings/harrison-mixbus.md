---
schema_version: 13
name: "Mixbus"
slug: harrison-mixbus
developer: Harrison Audio
developer_note: "US console maker, now part of Solid State Logic; Mixbus is built on Ardour"
category: workstations/full-daws
platforms: [macOS, Windows, Linux]
platforms_note: "macOS (Apple Silicon and Intel), Windows and Linux downloads listed on the Harrison store"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Mixbus 12", usd: 29.99 }
  - { label: "Mixbus 12 Pro", usd: 99.99, note: "adds SSL 9000 J channel strip and Dolby Atmos tools" }
price_note: "store.harrisonaudio.com, 7 Dec 2026"
difficulty: intermediate
difficulty_reason: "The console-style mixer is quick to read if you know analog desks; the Ardour-based editing side takes longer."
first_release: "2009"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Mixbus 12.1 (Harrison 'What's New in Mixbus 12.1' video, about Nov 2026); Mixbus 12 launched July 2026"
added: 2026-12-07
differentiators:
  - text: "Laid out like a Harrison analog console, with EQ, compression and sends on every channel."
    vs: &peers [ableton-live, acoustica-mixcraft, apple-garageband, apple-logic-pro, ardour, avid-pro-tools, bandlab-cakewalk-sonar, bitwig-studio, boris-fx-music-studio, cockos-reaper, extreamsd-audio-evolution-mobile, fender-studio-pro, hyperion-daw, image-line-fl-studio, lmms, motu-digital-performer, mutools-mulab, n-track-studio, nch-software-mixpad, reason-studios-reason, serato-studio, steinberg-cubase, steinberg-cubasis, steinberg-nuendo, trackcrafter, tracktion-waveform, universal-audio-luna]
  - text: "Built on Ardour and runs on Linux."
    vs: *peers
keywords:
  - k: hardware-like
    why: "Laid out like a Harrison analog console, with an EQ, compressor and knobs on every channel strip."
  - k: linear
    why: "A classic multitrack timeline for recording and editing, based on Ardour."
  - k: mixing-focused
    why: "Built-in console processing, bus summing and tape saturation aim it at mixing."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://store.harrisonaudio.com/all-products/mixbus-12
stores: []
links:
  - label: Developer
    url: https://store.harrisonaudio.com/all-products/mixbus-12
  - label: Support
    url: https://support.harrisonaudio.com/
images:
  - src: /images/tools/harrison-mixbus/ui-1.webp
    alt: "Mixbus mixer with knob-per-function channel strips"
    source: "Image: Harrison Audio"
    permission: "official site, https://store.harrisonaudio.com/all-products/mixbus-12 (image hosted on solidstatelogic.com, Mixbus 11 feature shot), downloaded 2026-12-07"
  - src: /images/tools/harrison-mixbus/ui-2.webp
    alt: "Mixbus focus channel strip with Harrison EQ"
    source: "Image: Harrison Audio"
    permission: "official site, https://store.harrisonaudio.com/all-products/mixbus-12 (image hosted on solidstatelogic.com, Mixbus 11 feature shot), downloaded 2026-12-07"
  - src: /images/tools/harrison-mixbus/ui-3.webp
    alt: "Mixbus MIDI editor"
    source: "Image: Harrison Audio"
    permission: "official site, https://store.harrisonaudio.com/all-products/mixbus-12 (image hosted on solidstatelogic.com, Mixbus 11 feature shot), downloaded 2026-12-07"
demos:
  - title: "What's New in Mixbus 12.1"
    youtube_id: "WpB_Ng6CMvI"
    source: "Harrison Audio (YouTube)"
    official: true
  - title: "Mixbus 12 Is Clean"
    youtube_id: "ojVAJd3u2PQ"
    source: "Dawn Shift Audio (YouTube)"
    official: false
  - title: "Taking Harrison Mixbus 12 PRO For a Spin"
    youtube_id: "7rRoffr4Dqc"
    source: "Vigilante Stylez (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Harrison Mixbus 11"
    url: https://www.soundonsound.com/reviews/harrison-mixbus-11
    note: "Full review of the previous version."
  - outlet: "Gearnews"
    title: "Harrison Mixbus"
    url: https://www.gearnews.com/harrison-audio-mixbus/
    note: "Overview of the DAW and its console-style approach."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://discourse.ardour.org/
      note: "Mixbus users post on the Ardour forum (e.g. Mixbus 12 threads)"
  channels: []
used_by: []
---

## Summary
A DAW laid out like a Harrison analog mixing console: every channel has its own EQ, compressor and bus sends, with tape-style saturation on the mix busses. Underneath it's built on Ardour, so recording, editing and MIDI work like a classic timeline DAW. The Pro edition adds SSL 9000 J channel processing and Dolby Atmos tools; both editions are low-priced and run on Mac, Windows and Linux.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- mixing-focused: new; not in the Workstations feels set.

## Missing / to check
- Price: the Harrison store showed $29.99 / $99.99 on 7 Dec 2026; retailer launch pages give regular prices of $49.99 / $149.99. Check whether the store price is a sale.
- last_update: 12.1 date approximated from Harrison's YouTube upload; check the release notes.
- Images: feature shots from the Mixbus 11 era used on the current store page.
- Official social channels and forum not confirmed; used-by not found.
- Reddit not checked.

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Full DAWs: Harrison sells it as "The Analog Console Inspired DAW"
- 2026-12-07 images from the Harrison store page; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 22 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (audacity); still hold, `vs` updated (Claude).
- 2026-12-08 `price_from: true` (Gad: "anytime there are various prices on same product say From"); price_usd is already the cheapest edition/option in price_note, so the site now shows "From …".
- 2026-12-08 prices moved into `prices` (one row per edition/platform; the site shows a price table, "From <cheapest>", and the platform price when filtering by Runs on), requested by Gad.
- 2026-12-08 differentiators re-checked against new shelf peers (serato-studio, steinberg-wavelab-pro); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nch-software-mixpad, boris-fx-music-studio, hyperion-daw, trackcrafter); still hold, `vs` updated (Claude).
