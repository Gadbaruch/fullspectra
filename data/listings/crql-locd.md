---
schema_version: 13
name: "LOCD"
slug: crql-locd
developer: CRQL
developer_note: "Two-person plugin team: Ewan Bristow (DSP) and Will (plugin core and backend); LOCD was CRQL's first plugin"
category: effects/spectral-granular
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit VST3 and CLAP on Windows and Linux, plus AU on macOS · Apple Silicon supported; Intel Macs up to macOS 15 · Linux needs glibc 2.34 or newer"
formats: [VST3, AU, CLAP]
price_usd: 0
price_model: free
price_note: "Free download from crql.works (no account); optional donation from £5"
difficulty: intermediate
difficulty_reason: "One big dial and a few controls, but getting useful results depends on feeding it the right material (monophonic, bass-heavy) and choosing block sizes."
first_release: "2025-09"
first_release_confidence: medium
last_update: "2025-09"
last_update_note: "Version 1.0.5 on CRQL's downloads page (checked 9 Dec 2026); its release date isn't shown."
added: 2026-12-09
keywords:
  - k: gritty
    why: "Phase-locking crushes the signal into a crunchy, buzzing tone; CRQL tags it '#crunchy' and aims it at neuro basses."
  - k: aggressive
    why: "Made for heavy bass sound design, where it adds bite and distortion-like harmonics."
  - k: experimental
    why: "Distorts by locking spectral phases rather than by waveshaping or clipping, with a phase-smearing mode for reverbs and drums."
differentiators:
  - text: "Distorts by locking the phases of the spectrum to a saw or square shape, rather than by granulating or filtering it."
    vs: &peers [arturia-efx-fragments, baby-audio-hyperwarp, crql-resynth, minimal-audio-lucid, output-portal, paulxstretch, soundtoys-crystallizer, unfiltered-audio-specops, waves-x-click, waves-x-crackle, waves-x-noise, waves-z-noise, zplane-peel, bleass-granulizer, imaginando-grfx, daniel-gergely-emergence, hvoya-audio-ribs, the-seeker-resonate]
  - text: "A free download with no account, with Linux VST3 and CLAP builds as well as Mac and Windows."
    vs: *peers
  - text: "Its main dial also has a diffusion mode that smears phases, for softening reverbs and drums."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://crql.works/locd/
stores: []
links:
  - label: "Developer (free download)"
    url: https://crql.works/locd/
  - label: "Downloads"
    url: https://crql.works/downloads
  - label: "Help and FAQ"
    url: https://crql.works/help
images:
  - src: /images/tools/crql-locd/ui-1.webp
    alt: "LOCD window: a large central dial ringed by blue dots, a saw/square selector and two smaller knobs, with block size and mode menus at the top"
    source: "Image: CRQL"
    permission: "official site, https://crql.works/locd/ (frame from the product video LOCD_MAINPAGE_COMP.mp4), downloaded 2026-12-09"
demos:
  - title: "LOCD - A free spectral phase-locking tool"
    youtube_id: "ahxWZ54iXy8"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "LOCD, free phase locking distortion/spectral effect from Ewan Bristow"
    youtube_id: "YZw2XQIdxAY"
    source: "Peter Kirn (YouTube)"
    official: false
  - title: "Free Phase Lock  FX - LOCD by Ewan Bristow (No Talking)"
    youtube_id: "U4pBa8AeAXU"
    source: "Elektronick Musick (YouTube)"
    official: false
  - title: "【New Free VST!】New Cool Waveshaping FX & Phase-Lock VST for EDM by Ewan Bristow! LOCD by CRQL"
    youtube_id: "dPpBC-DQa-Q"
    source: "Plugin Librarian (YouTube)"
    official: false
mentions:
  - outlet: CDM
    title: "LOCD is the free phase lock effect you didn't know you needed"
    url: https://cdm.link/locd-free-phase-locking/
    note: "Peter Kirn's write-up of the free release, with his own short demos."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/XHTRyUkj3G
      note: "CRQL server, linked from crql.works"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/@ewanbristow
    - label: Instagram
      url: https://instagram.com/circlecrql
    - label: Bluesky
      url: https://bsky.app/profile/crql.works
---

## Summary
A free spectral phase-locking effect. It works on the audio's spectrum and locks its phases to a saw or square shape, which turns basses and leads crunchy and buzzy; another mode on the main dial smears phases instead, for reverbs and drums. It suits bass-music producers and sound designers, and works best on monophonic, bass-heavy material.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- phase-locking → suggest: new (method, not a Feel)

## Missing / to check
- Research limits: crql.works LOCD, downloads and help pages read on 2026-12-09. Coverage known from search results only: CDM (listed) and Bedroom Producers Blog (https://bedroomproducersblog.com/2025/09/01/ewan-bristow-locd/, headline not seen, so not listed); both sites block this session.
- First release from the Bedroom Producers Blog URL date (1 Sep 2025) and CRQL's page ("our first plugin as CRQL"); 1.0.5's date not shown.
- Reddit not searchable from this session.
- Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Spectral & granular: CRQL calls it "a spectral device" for "spectral phase-locking". Saturation & distortion is the alternative (several reviewers call it distortion). Image is a frame from the official product video on crql.works.
- 2026-12-09 differentiators re-checked against new shelf peer `bleass-granulizer` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (imaginando-grfx); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (daniel-gergely-emergence, hvoya-audio-ribs, the-seeker-resonate); still hold, `vs` updated (Claude).
