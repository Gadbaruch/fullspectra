---
schema_version: 13
name: "Ardour"
slug: ardour
developer: Ardour community
developer_note: "Open-source project led by Paul Davis; also the base of Harrison Mixbus"
category: workstations/full-daws
platforms: [macOS, Windows, Linux]
platforms_note: "Linux, macOS (10.13+ Intel, 11+ Apple Silicon) and Windows · hosts LV2, VST2, VST3, LADSPA and (macOS) AU plug-ins"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Source code is free (GPLv2) · ready-to-run builds from ardour.org are paid (pay-what-you-want or subscription; amount not checked) · many Linux distributions package it free"
difficulty: advanced
difficulty_reason: "A deep, traditional recording and mixing DAW with flexible routing; setup and its many options take time, especially on Linux."
first_release: "2005"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Ardour 9.11 (3 Dec 2026, ardour.org news)"
added: 2026-12-07
keywords:
  - k: linear
    why: "Built around a classic multitrack timeline for recording, editing and mixing."
  - k: loop-based
    why: "Since Ardour 7 it has a cue grid for launching clips, alongside the timeline."
  - k: modular
    why: "Any-to-any routing between tracks, busses, plug-ins and hardware, plus Lua scripting."
differentiators:
  - text: "Free and open source, and the main full DAW on Linux."
    vs: &peers [ableton-live, acoustica-mixcraft, apple-garageband, apple-logic-pro, avid-pro-tools, bandlab-cakewalk-sonar, bitwig-studio, boris-fx-music-studio, cockos-reaper, extreamsd-audio-evolution-mobile, fender-studio-pro, harrison-mixbus, hyperion-daw, image-line-fl-studio, lmms, motu-digital-performer, mutools-mulab, n-track-studio, nch-software-mixpad, reason-studios-reason, serato-studio, steinberg-cubase, steinberg-cubasis, steinberg-nuendo, trackcrafter, tracktion-waveform, universal-audio-luna]
  - text: "Routes anything to anything; build it yourself or pay a little for installers."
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
url: https://ardour.org/
licence: "GPLv2"
stores: []
links:
  - label: Developer
    url: https://ardour.org/
  - label: Download
    url: https://community.ardour.org/download
  - label: Manual
    url: https://manual.ardour.org/
  - label: Source code
    url: https://github.com/Ardour/ardour
images:
  - src: /images/tools/ardour/editing.webp
    alt: "Ardour editor window with audio and MIDI regions"
    source: "Image: Ardour"
    permission: "official site, https://ardour.org/ (features images, editing.webp), downloaded 2026-12-07"
  - src: /images/tools/ardour/mixing.webp
    alt: "Ardour mixer window"
    source: "Image: Ardour"
    permission: "official site, https://ardour.org/ (features images, mixing.webp), downloaded 2026-12-07"
  - src: /images/tools/ardour/recording.webp
    alt: "Ardour cue grid with clips"
    source: "Image: Ardour"
    permission: "official site, https://ardour.org/ (features images, recording.webp), downloaded 2026-12-07"
demos:
  - title: "What's New in Ardour 9.0"
    youtube_id: "DEFFplnYbxA"
    source: "Ardour (YouTube)"
    official: true
  - title: "What's new in Ardour 9.5"
    youtube_id: "rKN1o_zM3_U"
    source: "Ardour (YouTube)"
    official: true
  - title: "Ardour MIDI Masterclass"
    youtube_id: "ACJ1suTVouw"
    source: "unfa (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Scales among updates to the free Ardour DAW - with tuning on the way"
    url: https://cdm.link/ardour-9-8-scales-and-tuning/
    note: "News on Ardour 9.8: scale-aware MIDI editing, clip recording and controller support."
  - outlet: "CDM"
    title: "Ardour 9.2, free and open DAW, grants user wishes - Region FX, anyone?"
    url: https://cdm.link/ardour-9-2-free-and-open-daw/
    note: "Looks at region effects and the new piano roll window in 9.2."
  - outlet: "MusicRadar"
    title: "5 underrated DAWs that aren't Logic, Ableton or Pro Tools, and why you should consider switching"
    url: https://www.musicradar.com/news/5-underrated-daws-that-arent-logic-ableton-or-pro-tools-and-why-you-should-consider-switching
    note: "Lists Ardour among the overlooked DAWs worth trying."
community:
  places:
    - type: Forum
      status: official
      url: https://discourse.ardour.org/
      note: "Ardour Discourse forum"
    - type: Chat
      status: official
      url: https://matrix.to/#/#ardour:catircservices.org
      note: "Matrix/IRC channel linked from ardour.org"
  channels:
    - label: YouTube
      url: https://www.youtube.com/@ardourdaw
    - label: X
      url: https://x.com/ardourdaw
used_by: []
---

## Summary
A free, open-source DAW for recording, editing and mixing audio and MIDI, with a cue grid for clip launching next to a classic timeline. It runs on Linux, macOS and Windows, routes anything to anything and hosts most plug-in formats. It's the main full DAW on Linux; you can build it yourself for free or pay a small amount for ready-made installers.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Workstations feels set)

## Missing / to check
- Price of the pre-built installers (ardour.org's purchase page not read); the download page confirms builds are paid and source builds are free.
- first_release: Ardour's first public versions date to the mid-2000s; exact 1.0 date not verified.
- Used by: no cited source found in this pass.
- Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under Full DAWs: ardour.org describes it as a complete record, edit and mix application
- 2026-12-07 images from ardour.org; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 22 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (audacity); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (serato-studio, steinberg-wavelab-pro); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nch-software-mixpad, boris-fx-music-studio, hyperion-daw, trackcrafter); still hold, `vs` updated (Claude).
