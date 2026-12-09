---
schema_version: 13
name: "ANINA"
slug: crql-anina
developer: CRQL
developer_note: "Two-person plugin team: Ewan Bristow (DSP) and Will (plugin core and backend); also makes RESYNTH, UZU, CRUMPETS and LOCD"
category: effects/eq-filter
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit VST3 and CLAP on Windows and Linux, plus AU on macOS · Apple Silicon supported; Intel Macs up to macOS 15 · Linux needs glibc 2.34 or newer"
formats: [VST3, AU, CLAP]
price_usd: 0
price_model: free
price_note: "Free download from crql.works (no account); optional donation from £5"
difficulty: intermediate
difficulty_reason: "Amount, attack, release and a frequency range are quick to set; using Delta, the gate and sidechain for isolation or vocoding needs some mixing knowledge."
first_release: "2026-02"
first_release_confidence: high
last_update: "2026-02"
last_update_note: "1.1.0 update video posted 25 Feb 2026; the downloads page lists 1.1.1 (date not shown)."
added: 2026-12-09
keywords:
  - k: transparent
    why: "Made to clean up muddy or resonant audio and make room in a mix without an obvious effect."
  - k: real-time
    why: "Reacts to the signal as it plays, with a frequency-aware sidechain that ducks only the clashing parts."
  - k: experimental
    why: "Its Delta mode keeps only what it removes, so the same plugin isolates resonances and can be used for vocoding."
differentiators:
  - text: "A spectral resonance suppressor whose Delta mode plays only what it removes, so it also isolates resonances and, with sidechain input, vocodes."
    vs: &peers [arturia-bus-exciter-104, arturia-eq-sitral-295, arturia-filter-m12, arturia-filter-mini, arturia-filter-ms-20, arturia-filter-sem, arturia-pre-trida, baby-audio-smooth-operator-pro, baby-audio-subculture, brainworx-bx-digital, brainworx-bx-dyneq, brainworx-bx-refinement, eventide-spliteq-2, fabfilter-micro, fabfilter-pro-q, fabfilter-simplon, fabfilter-volcano, maag-eq4, manley-ecliptic, minimal-audio-morph-eq, native-instruments-solid-eq, polyverse-filterverse, pulsar-audio-8200, pulsar-audio-w495, soundtoys-filterfreak, soundtoys-sie-q, spl-passeq, spl-vitalizer-mk3-t, u-he-filterscape, unfiltered-audio-bass-mint, waves-abbey-road-kings-microphones, waves-abbey-road-redd, waves-abbey-road-rs56, waves-api-550, waves-api-560, waves-curves-aq, waves-curves-equator, waves-curves-resolve, waves-emo-f2-filter, waves-emo-q4-equalizer, waves-f6-floating-band-dynamic-eq, waves-feedback-hunter, waves-geq-graphic-equalizer, waves-h-eq-hybrid-equalizer, waves-inphase-lt, waves-inphase, waves-linear-phase-eq, waves-manny-marroquin-eq, waves-metafilter, waves-oneknob-brighter, waves-oneknob-filter, waves-oneknob-phatter, waves-puigtec-eqs, waves-q-clone, waves-q10-equalizer, waves-renaissance-equalizer, waves-scheps-73, waves-silk-vocal, waves-ssl-g-equalizer, waves-v-eq3, waves-v-eq4, waves-x-fdbk, waves-x-hum, xfer-djmfilter, polyverse-supermodal, sinevibes-cluster, uvi-shade, wavesfactory-trackspacer, filterkasten, earware]
  - text: "One of two free plugins on this shelf, and one of two that run on Linux, as VST3 and CLAP."
    vs: *peers
  - text: "Freeze holds the current suppression curve in place, so you can hear exactly what is being taken out."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://crql.works/anina/
stores: []
links:
  - label: "Developer (free download)"
    url: https://crql.works/anina/
  - label: "Downloads"
    url: https://crql.works/downloads
  - label: "Help and FAQ"
    url: https://crql.works/help
images:
  - src: /images/tools/crql-anina/ui-1.webp
    alt: "ANINA window: S/C, Lo, Hi and Gate controls with a cutoff range, and large Attack, Amount and Release dials, with an FFT size menu at the top"
    source: "Image: CRQL"
    permission: "official site, https://crql.works/anina/ (frame from the product video ANINAmainpagecompressed.mp4, host title bar cropped off), downloaded 2026-12-09"
demos:
  - title: "ANINA - Free spectral shaping plugin [VST3/CLAP/AU]"
    youtube_id: "w2e7xFEJ4UI"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "ANINA - V1.1.0 update"
    youtube_id: "WrFBhBJQSMU"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "FREE “Soothe-Style” Resonance Killer + Vocoder?! (ANINA)"
    youtube_id: "mXHEtftfdWs"
    source: "Au5 (YouTube)"
    official: false
  - title: "This FREE Plugin Destroys Soothe 2"
    youtube_id: "ji4Bf-CPEFI"
    source: "Weaver Beats (YouTube)"
    official: false
  - title: "Spectral Resonance Suppression - Anina Plugin in REAPER"
    youtube_id: "YEdvHNpsx_A"
    source: "REAPER Mania (YouTube)"
    official: false
  - title: "New Free Plugin! CRQL Anina"
    youtube_id: "NjsPJnTbhBM"
    source: "astroboy (YouTube)"
    official: false
mentions:
  - outlet: Rekkerd.org
    title: "CRQL releases Anina free spectral shaper effect plugin"
    url: https://rekkerd.org/crql-releases-anina-free-spectral-shaper-effect-plugin/
    date: "2026-02"
    note: "Release news: a free spectral resonance suppressor for macOS, Windows and Linux, with spectrum freeze."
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
  sentiment: "Free-plugin coverage and video reviews compare it with paid resonance suppressors and sidechain tools; a KVR forum user rates it highly among free options (from search results)."
---

## Summary
A free spectral shaping plugin. It suppresses resonances and cleans up muddy audio by compressing hundreds of frequency bands at once, with attack, release, a frequency range and a gate; a sidechain input lets it carve room for a vocal or kick only where they clash. Delta plays back only what is removed, and Freeze holds the curve still. It's for mixing engineers and producers, and for sound designers who use the removed part as material.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- resonance suppression → suggest: new (function, not a Feel)

## Missing / to check
- Research limits: crql.works ANINA, downloads and help pages and Rekkerd's release post read on 2026-12-09. Other coverage (Bedroom Producers Blog 20 Feb 2026 and 4 Mar 2026 Trackspacer-alternatives round-up, Gearnews, KVR forum) seen only in search results without headlines, so not listed.
- ANINA's page quotes AU5, Weaver Beats and Bedroom Producers Blog; testimonials, not "used by".
- Release date of 1.1.1 not shown.
- Filed under EQ & filter next to Smooth Operator and Curves Equator (resonance suppressors); Dynamics is the alternative.
- Reddit not searchable from this session. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under EQ & filter: CRQL describes "spectral resonance suppression" and "spectral shaping", the same job as the resonance suppressors already on this shelf. Image is a frame from the official product video on crql.works.
- 2026-12-09 differentiators re-checked against new shelf peers `polyverse-supermodal`, `sinevibes-cluster`, `uvi-shade` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (wavesfactory-trackspacer); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (filterkasten, earware); still hold, `vs` updated (Claude).
