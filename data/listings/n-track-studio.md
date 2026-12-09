---
schema_version: 13
name: "n-Track Studio"
slug: n-track-studio
developer: n-Track Software
developer_note: "n-Track S.r.l., Italy"
category: workstations/full-daws
platforms: [Windows, macOS, Linux, iOS, Android]
platforms_note: "Desktop (Windows, macOS, Linux) and mobile apps (iOS, Android) share the same project format"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Standard", platforms: [Windows, macOS, Linux], usd: 69, eur: 69 }
  - { label: "Extended", platforms: [Windows, macOS, Linux], usd: 139, eur: 139 }
  - { label: "Suite", platforms: [Windows, macOS, Linux], usd: 229, eur: 229, note: "adds 400+ sample instruments and loops" }
price_note: "Desktop list prices (ntrack.com; US prices from n-Track's press page) · Suite+ subscription covers all platforms from €14.95/month · mobile apps are free to download with in-app upgrades · free trial"
difficulty: intermediate
difficulty_reason: "A conventional recording DAW with a friendly layout; the many editions and add-ons take some sorting out."
first_release: "1996"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "n-Track Studio 11.0.0 released 19 Nov 2026 (ntrack.com changelog); iOS app 11.0.50 on 3 Dec 2026 (App Store)"
added: 2026-12-07
keywords:
  - k: linear
    why: "A traditional multitrack timeline for recording, editing and mixing."
  - k: collaborative
    why: "Songtree lets users publish songs online and add their own parts to others' tracks."
  - k: ai-assisted
    why: "Version 11 adds an AI agent sidebar that edits the current song from chat."
differentiators:
  - text: "The only DAW on this shelf that runs on Windows, Mac, Linux, iOS and Android with one project format."
    vs: &peers [ableton-live, acoustica-mixcraft, apple-garageband, apple-logic-pro, ardour, avid-pro-tools, bandlab-cakewalk-sonar, bitwig-studio, boris-fx-music-studio, cockos-reaper, extreamsd-audio-evolution-mobile, fender-studio-pro, harrison-mixbus, hyperion-daw, image-line-fl-studio, lmms, motu-digital-performer, mutools-mulab, nch-software-mixpad, reason-studios-reason, serato-studio, steinberg-cubase, steinberg-cubasis, steinberg-nuendo, trackcrafter, tracktion-waveform, universal-audio-luna]
  - text: "Songtree, an online space for building songs with other users."
    vs: *peers
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://ntrack.com/
stores:
  - label: App Store (iPhone/iPad)
    url: https://apps.apple.com/us/app/n-track-studio-daw-make-music/id1130289718
links:
  - label: Developer
    url: https://ntrack.com/
  - label: Buy
    url: https://ntrack.com/buy.php
  - label: Changelog
    url: https://www.ntrack.com/changelog.php
images:
  - src: /images/tools/n-track-studio/ui-1.webp
    alt: "n-Track Studio piano roll"
    source: "Image: n-Track Software"
    permission: "official site, https://ntrack.com/ (n-Track8_piano-roll.png), downloaded 2026-12-07"
  - src: /images/tools/n-track-studio/ui-3.webp
    alt: "n-Track Studio step sequencer"
    source: "Image: n-Track Software"
    permission: "official site, https://ntrack.com/ (n-Track8_step-sequencer.png), downloaded 2026-12-07"
  - src: /images/tools/n-track-studio/ui-2.webp
    alt: "n-Track Studio built-in effects"
    source: "Image: n-Track Software"
    permission: "official site, https://ntrack.com/ (nTrack9_builtinfx.jpg), downloaded 2026-12-07"
demos:
  - title: "Write a Song in under 15 mins | n-Track Studio"
    youtube_id: "mDjDFwxbcio"
    source: "n-Track (YouTube)"
    official: true
  - title: "Using the Step Sequencer & Creating Beat Tracks | n-Track Studio"
    youtube_id: "NtY24YangVs"
    source: "n-Track (YouTube)"
    official: true
mentions:
  - outlet: "Sound On Sound"
    title: "n-Track Studio 10 DAW now available"
    url: https://www.soundonsound.com/news/n-track-studio-10-daw-now-available
    note: "Launch news for the previous version."
  - outlet: "CDM"
    title: "Cross-platform DAW n-Track updates for desktop; we wait for mobile"
    url: https://cdm.link/newswires/cross-platform-daw-n-track-updates-for-desktop-we-wait-for-mobile/
    note: "News item on a desktop update."
community:
  places:
    - type: Forum
      status: official
      note: "n-Track Users Forum linked from ntrack.com; URL not recorded"
  channels: []
used_by: []
---

## Summary
A long-running multitrack DAW from Italy that runs on Windows, Mac, Linux, iPhone, iPad and Android with the same project format everywhere. It covers recording, MIDI, built-in amps and effects, a step sequencer and Songtree, an online space for building songs with other users. Version 11 adds an AI agent, spectral editing and hybrid buffering for lower live latency.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- ai-assisted: new (also proposed for Waveform).

## Missing / to check
- price_usd: ntrack.com showed EUR from Europe; USD set equal to EUR as a placeholder. Confirm the US price.
- first_release: n-Track's press page mentions a 30th anniversary; 1996 is inferred, not confirmed.
- Images are from the v8/v9 era on the current homepage; v11 screenshots would be better.
- Forum URL and social channels not recorded. Reddit not checked. Used by: none found.
- Android: Google Play page not checked.

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Full DAWs: ntrack.com describes "multitrack recording, editing & mixing software"
- 2026-12-07 images from ntrack.com; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 22 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (audacity); still hold, `vs` updated (Claude).
- 2026-12-08 `price_from: true` (Gad: "anytime there are various prices on same product say From"); price_usd is already the cheapest edition/option in price_note, so the site now shows "From …".
- 2026-12-08 prices moved into `prices` (one row per edition/platform; the site shows a price table, "From <cheapest>", and the platform price when filtering by Runs on), requested by Gad. US desktop prices $69 / $139 / $229 from ntrack.com/press.php (search result, 8 Dec 2026).
- 2026-12-08 differentiators re-checked against new shelf peers (serato-studio, steinberg-wavelab-pro); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nch-software-mixpad, boris-fx-music-studio, hyperion-daw, trackcrafter); still hold, `vs` updated (Claude).
