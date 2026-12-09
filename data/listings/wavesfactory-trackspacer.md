---
schema_version: 13
name: "Trackspacer"
slug: wavesfactory-trackspacer
developer: Wavesfactory
developer_note: "Spanish maker of mixing plugins and Kontakt libraries"
category: effects/eq-filter
platforms: [macOS, Windows]
platforms_note: "macOS (native Apple Silicon since v2.5.9) and Windows"
formats: [VST3, AU, AAX]
price_usd: 65
price_model: paid
price_note: "€59 on Wavesfactory's site · demo available"
difficulty: beginner
difficulty_reason: "One Amount knob; the advanced panel adds filters, attack and release."
first_release: "2013"
first_release_confidence: low
last_update: "2023-04"
last_update_note: "Version 2.5.10 (Apr 2023) added native AAX on Apple Silicon"
added: 2026-12-09
differentiators:
  - text: "Sidechain ducking by frequency: it carves out only the parts of one track that clash with another."
    vs: &peers [arturia-bus-exciter-104, arturia-eq-sitral-295, arturia-filter-m12, arturia-filter-mini, arturia-filter-ms-20, arturia-filter-sem, arturia-pre-trida, baby-audio-smooth-operator-pro, baby-audio-subculture, brainworx-bx-digital, brainworx-bx-dyneq, brainworx-bx-refinement, crql-anina, eventide-spliteq-2, fabfilter-micro, fabfilter-pro-q, fabfilter-simplon, fabfilter-volcano, maag-eq4, manley-ecliptic, minimal-audio-morph-eq, native-instruments-solid-eq, polyverse-filterverse, polyverse-supermodal, pulsar-audio-8200, pulsar-audio-w495, sinevibes-cluster, soundtoys-filterfreak, soundtoys-sie-q, spl-passeq, spl-vitalizer-mk3-t, u-he-filterscape, unfiltered-audio-bass-mint, uvi-shade, waves-abbey-road-kings-microphones, waves-abbey-road-redd, waves-abbey-road-rs56, waves-api-550, waves-api-560, waves-curves-aq, waves-curves-equator, waves-curves-resolve, waves-emo-f2-filter, waves-emo-q4-equalizer, waves-f6-floating-band-dynamic-eq, waves-feedback-hunter, waves-geq-graphic-equalizer, waves-h-eq-hybrid-equalizer, waves-inphase, waves-inphase-lt, waves-linear-phase-eq, waves-manny-marroquin-eq, waves-metafilter, waves-oneknob-brighter, waves-oneknob-filter, waves-oneknob-phatter, waves-puigtec-eqs, waves-q-clone, waves-q10-equalizer, waves-renaissance-equalizer, waves-scheps-73, waves-silk-vocal, waves-ssl-g-equalizer, waves-v-eq3, waves-v-eq4, waves-x-fdbk, waves-x-hum, xfer-djmfilter, filterkasten, earware]
  - text: "32 bands follow the sidechain signal, so a vocal pushes the guitars down only where they overlap."
    vs: *peers
  - text: "Advanced panel with attack, release, stereo or mid/side and low and high cut on the sidechain."
    vs: *peers
keywords:
  - k: transparent
    why: "Makes room without obvious pumping."
  - k: minimal
    why: "One main knob."
  - k: real-time
    why: "Reacts to the sidechain as it plays."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.wavesfactory.com/audio-plugins/trackspacer/
links:
  - label: Developer
    url: https://www.wavesfactory.com/audio-plugins/trackspacer/
images:
  - src: /images/tools/wavesfactory-trackspacer/interface.webp
    alt: "Trackspacer interface: a spectrum display above a large Amount knob with low-cut and high-cut knobs and a freeze switch"
    source: "Image: Wavesfactory"
    permission: "official site, https://www.wavesfactory.com/audio-plugins/trackspacer/, downloaded 2026-12-09"
  - src: /images/tools/wavesfactory-trackspacer/advanced.webp
    alt: "Trackspacer with the advanced panel open"
    source: "Image: Wavesfactory"
    permission: "official site, https://www.wavesfactory.com/audio-plugins/trackspacer/, downloaded 2026-12-09"
mentions:
  - outlet: "Attack Magazine"
    title: "Wavesfactory TrackSpacer 2.0"
    url: https://www.attackmagazine.com/reviews/gear-software/wavesfactory-trackspacer-2-0/
    date: "2013-08"
    note: "Review."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A smarter sidechain. Instead of turning a whole track down when another plays, Trackspacer lowers only the frequencies where the two clash, so a vocal can sit over guitars or a kick over a bass without pumping. One knob sets the amount; an advanced panel adds timing and filters.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- No official demo video embedded (the page shows third-party tutorials).
- First release year from the 2013 review of version 2.0.

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under EQ & filter: frequency-dependent sidechain EQ.
- 2026-12-09 differentiators re-checked against new shelf peers (filterkasten, earware); still hold, `vs` updated (Claude).
