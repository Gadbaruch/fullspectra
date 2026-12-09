---
schema_version: 13
name: "GridSound"
slug: gridsound
developer: GridSound
developer_note: "Thomas Tortorini and Melanie Ducani, France; supported on Patreon"
category: workstations/browser-daws
platforms: [Web]
platforms_note: "Runs in the browser at daw.gridsound.com; Chromium browsers work best, Firefox support improved in 2.59 · free account to save compositions online"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source on GitHub (AGPL-3.0) · Patreon support"
difficulty: intermediate
difficulty_reason: "Pattern-based like a desktop DAW, with a wavetable synth, piano roll, drums, slicer, mixer and automation to learn."
first_release: "2016"
first_release_confidence: low
last_update: "2026-10"
last_update_note: "2.60.0 on 4 Oct 2026 (changelog); GitHub commits to 31 Oct 2026"
added: 2026-12-07
keywords:
  - k: linear
    why: "Patterns arranged on a timeline with a piano roll, drum rows, mixer and automation."
  - k: lightweight
    why: "Built on the Web Audio API with almost no dependencies; opens straight in the browser."
  - k: detailed
    why: "The synth exposes wavetable editing, envelopes and LFOs with fine control."
differentiators:
  - text: "Built directly on the Web Audio API by a two-person team, developed in the open since 2016."
    vs: &peers [amped-studio, audiotool, bandlab, beepbox, fl-studio-web, jummbox, opendaw, riffle, sesh, signal-midi-sequencer, soundation, soundtrap, ultrabox, draum-1040, loopdaw]
  - text: "A wavetable synth, slicer and automation on a pattern timeline."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://gridsound.com/
licence: "AGPL-3.0"
stores: []
links:
  - label: "Developer"
    url: https://gridsound.com/
  - label: "Open the DAW"
    url: https://daw.gridsound.com/
  - label: "Source code"
    url: https://github.com/gridsound/daw
  - label: "Changelog"
    url: https://github.com/gridsound/daw/wiki/changelog
images:
  - src: /images/tools/gridsound/ui-1.webp
    alt: "GridSound DAW with mixer, composition, drums, piano roll and synth windows"
    source: "Image: GridSound"
    permission: "official screenshot of version 1.54.4, https://gridsound.com/assets/screenshots/daw-1.54.4.jpg (linked from the official GitHub README), downloaded 2026-12-07"
demos:
  - title: "GridSound : A free HTML5 Digital Audio Workstation (DAW) Pushing the boundaries of the Web Audio API"
    youtube_id: "WROZiW5zmUA"
    source: "FOSDEM (YouTube)"
    official: true
  - title: "Gridsound: a Web Audio API DAW - Melanie Ducani and Thomas Tortorni - ADC21"
    youtube_id: "ejTtENwRxnA"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: true
  - title: "GridSound Example Music Projects"
    youtube_id: "yiwJ3MHJetM"
    source: "qubodup (YouTube)"
    official: false
  - title: "Making SFX without downloading installing software - GridSound Sound Effect Tutorial"
    youtube_id: "Kj_akoNj0uo"
    source: "qubodup (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/NUYxHAg
      note: "Linked from gridsound.com"
    - type: GitHub
      status: official
      url: https://github.com/gridsound/daw
  channels:
    - label: "YouTube"
      url: https://youtube.com/@gridsound
    - label: "Bluesky"
      url: https://bsky.app/profile/gridsound.com
    - label: "Facebook"
      url: https://facebook.com/gridsound
used_by: []
---

## Summary
A free browser DAW made by a two-person team in France, built directly on the Web Audio API. It has a wavetable synth with envelopes and LFOs, a piano roll, drum rows, a slicer, a mixer with effects and automation, arranged as patterns on a timeline. A free account saves compositions online and shares them on gridsound.com. It has been developed in the open since 2016 and still gets regular releases.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Licence: GitHub reports AGPL-3.0 for gridsound/daw, but the README calls it "half open-source". Check what isn't open before approval.
- Image is version 1.54.4 (the newest official screenshot); the current version is 2.60. Look for a newer official screenshot.
- first_release: GitHub repository created Apr 2016; FOSDEM talk 2017. Exact first public version not dated.
- Demos marked official are the developers' own conference talks (FOSDEM, ADC21), uploaded by the conferences.
- Mentions: none found in MusicRadar, CDM, Synthtopia, BPB, KVR, Rekkerd, Gearnews searches.
- Used by: none found. Reddit not checked.

## History
- 2026-12-07 draft created by agent (browser DAWs batch), requested by Gad; filed under Browser DAWs: GitHub README: "a free, work-in-progress … digital audio workstation written with HTML5 … the WebAudio API."
- 2026-12-07 team from the wiki's about page; version and dates from the changelog; image from gridsound.com; demos oEmbed-checked.
- 2026-12-07 approved by Gad (batch approval of the browser DAW drafts)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (draum-1040, loopdaw); still hold, `vs` updated (Claude).
