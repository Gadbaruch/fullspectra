---
schema_version: 13
name: Stochas
slug: stochas
developer: Surge Synth Team
developer_note: "Made by Audio Vitamins (UK), open-sourced in 2020 and now maintained by the Surge Synth Team"
category: utilities/midi-tools
platforms: [macOS, Windows, Linux]
platforms_note: "Release builds for macOS, Windows and Linux x86-64 (GitHub)"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "A step grid anyone can click; layers, chains and per-step probabilities take some exploring, and routing differs by DAW."
first_release: "2020-08"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v1.4.0 (GitHub, 19 Nov 2026): chain dialog, mono-mode weights, MIDI clock in standalone"
added: 2026-12-07
differentiators:
  - text: "Every note has a probability for whether, when and how it plays."
    vs: &peers [audiomodern-riffer, dystopian-waves-krusis, feelyoursound-chordpotion, fugue-machine-rubato, landr-composer, mixed-in-key-captain-plugins, omg-instruments-bluearp, scaler-music-scaler-3, trackbout-ripchord, w-a-production-instachord-2, xfer-cthulhu, pitch-innovations-fluid-chords-2, almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls, tranczmeq-melody-explorer, oz-chord-player, mpe-keys, koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music]
  - text: "Free and open source, with four layers for polyrhythms."
    vs: *peers
keywords:
  - k: generative
    why: "Per-step probability for trigger, timing, velocity and length; patterns never repeat exactly."
  - k: experimental
    why: "Polyrhythms and polymeters across four layers, note chaining."
  - k: playful
    why: "Click in notes and let chance vary them."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://stochas.org/
stores: []
links:
  - label: Developer
    url: https://stochas.org/
  - label: Surge Synth Team page
    url: https://surge-synth-team.org/stochas/
  - label: Source code (GitHub)
    url: https://github.com/surge-synthesizer/stochas
images:
  - src: /images/tools/stochas/ui.webp
    alt: "Stochas step grid with chained notes and settings panel"
    source: "Image: Surge Synth Team"
    permission: "official site, https://surge-synth-team.org/, downloaded 2026-12-07"
demos:
  - title: "Using Stochas to control pattern switching in itself"
    youtube_id: "qF3ufmcBEGI"
    source: "Audio Vitamins (YouTube)"
    official: true
  - title: "Stochas - Free Open Source Probabilistic Polyrhythmic Sequencer VST"
    youtube_id: "IXPCQKZmd6A"
    source: "Mungo Darkmatter (YouTube)"
    official: false
  - title: "Stochas Sequencer - Free VST - Generate Unique Musical Ideas Using Probabilistic Sequencing"
    youtube_id: "cguk4HcMYkQ"
    source: "Matthew B. Carter (YouTube)"
    official: false
  - title: "Stochas VST Sequencer in REAPER"
    youtube_id: "YUYL3jesf7w"
    source: "REAPER Mania (YouTube)"
    official: false
  - title: "DAW Helfer: Stochas Sequencer - Generatives Chaos"
    youtube_id: "4cN2otEMZzQ"
    source: "LXNDR (BE) - LX Audiolabs (YouTube)"
    official: false
mentions:
  - outlet: "rekkerd.org"
    title: "Stochas step sequencer by Audio Vitamins goes open-source"
    url: https://rekkerd.org/stochas-step-sequencer-by-audio-vitamins-goes-open-source/
    date: "2020-08"
    note: "Open-source release news."
  - outlet: "Bedroom Producers Blog"
    title: "Audio Vitamins Stochas Step Sequencer Is Now Open-Source"
    url: https://bedroomproducersblog.com/2020/08/23/stochas-open-source/
    date: "2020-08"
    note: "Open-source release news."
  - outlet: "KVR Audio"
    title: "Audio Vitamins releases Stochas Step Sequencer Plugin as Open-Source"
    url: https://www.kvraudio.com/news/audio-vitamins-releases-stochas-step-sequencer-plugin-as-open-source-49335
    note: "Release news."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/aFQDdMV
      note: "Surge Synth Team Discord"
    - type: GitHub Issues
      status: official
      url: https://github.com/surge-synthesizer/stochas/issues
  channels:
    - label: GitHub
      url: https://github.com/surge-synthesizer
used_by: []
---

## Summary
A free, open-source step sequencer where every note can have a probability: whether it plays, how early or late, how loud and how long. Four layers can run at different speeds and lengths for polyrhythms, notes can be chained so one triggers another, and scales and chords keep things in key. Sends MIDI to any instrument. For generative melodies and drums that keep changing.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- generative is a Workstations/Toys/Code feel; suggest allowing it for Effects › MIDI tools.

## Missing / to check
- Developer: listed as Surge Synth Team (current maintainer). Original commercial release date by Audio Vitamins not found; first_release is the open-source release (Aug 2020).
- Formats: macOS DMG and Windows installer contents not inspected; README mentions AU and standalone. KVR's title also lists CLAP (unverified, left out).
- Linux format (VST3?) not checked.

## History
- 2026-12-07 draft created by agent (maker crawl: Surge Synth Team), requested by Gad. Filed under MIDI tools: official description "probabilistic polyrhythmic sequencer plugin".
- 2026-12-07 approved by Gad ("approve all")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 2 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (scaler-music-scaler-3); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peer `w-a-production-instachord-2` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (dystopian-waves-krusis); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `landr-composer` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (pitch-innovations-fluid-chords-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) mpe-keys, oz-chord-player, tranczmeq-melody-explorer (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music (Steam round): still hold, `vs` updated (Claude).
