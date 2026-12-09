---
schema_version: 13
name: "Oktopus Synthesizer"
slug: tatreal-oktopus
developer: Tatreal
developer_note: "Tatreal is producer and audio developer Vyacheslav Koristov"
category: instruments/hybrid
platforms: [macOS, Windows, iOS]
platforms_note: "macOS (Apple Silicon only) and Windows x64; iPhone and iPad app"
formats: [VST3, AUv3, Standalone]
price_model: freemium
prices:
  - { label: "Standalone Player", platforms: [macOS, Windows], usd: 0, note: "free; loads all presets; Steam, Mac App Store, Microsoft Store or tatreal.pro" }
  - { label: "iPhone & iPad app", platforms: [iOS], usd: 4.99, note: "App Store, includes AUv3" }
  - { label: "VST2/VST3 plugin licence", platforms: [macOS, Windows], usd: 90, note: "30-day full trial" }
price_note: "tatreal.pro, App Store and Steam, 9 Dec 2026. The free Standalone Player plays and records but isn't a plugin."
difficulty: intermediate
difficulty_reason: "Presets play straight away, but eight engines, a modulation matrix, per-block sequencers and a pedalboard take time to learn."
first_release: "2026-08"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.0.63 (Steam news 18 Nov 2026; App Store 16–18 Nov 2026). Standalone on Mac App Store 3 Aug 2026, Steam 18 Aug 2026."
added: 2026-12-09
differentiators:
  - text: "Eight independent synth blocks, each with its own arpeggiator and step sequencer, that layer, split and cross-modulate."
    vs: &peers [arturia-analog-lab, arturia-augmented-brass, arturia-augmented-grand-piano, arturia-augmented-mallets, arturia-augmented-persia, arturia-augmented-strings, arturia-augmented-voices, arturia-augmented-woodwinds, arturia-augmented-yangtze, arturia-minifreak-v, arturia-pigments, arturia-pure-lofi, eastwest-forbidden-planet, future-audio-workshop-sublab, gothic-instruments-dronar, kilohearts-phase-plant, klevgrand-tomofon, korg-m1, korg-trinity, kv331-audio-synthmaster-2, kv331-audio-synthmaster-3, lunacy-cube, nakst-apricot, native-instruments-form, roland-d-50, roland-jd-800, softube-parallels, spitfire-audio-albion-colossus, spitfire-audio-aperture-cassette-symphony, spitfire-audio-bbc-radiophonic-workshop, spitfire-audio-bt-phobos, spitfire-audio-eric-whitacre-contrast, spitfire-audio-eric-whitacre-eternity, spitfire-audio-fractured-strings, spitfire-audio-fragile-string-evolutions, spitfire-audio-hans-zimmer-strings, spitfire-audio-impressionism, spitfire-audio-jupiter, spitfire-audio-olafur-arnalds-cells, spitfire-audio-orbis, spitfire-audio-phoenix, spitfire-audio-polaris, spitfire-audio-symphonic-motions, spitfire-audio-woodwind-evolutions, surge-xt, the-usual-suspects-jade, tracktion-biotek-3, tracktion-dawesome-myth, uvi-falcon, uvi-rumble, waves-ovox-vocal-resynthesis, xfer-serum-2]
  - text: "A free standalone player on Steam, Mac App Store and Microsoft Store loads every preset; the plugin is a separate paid licence."
    vs: *peers
  - text: "Drag a video file in to pull its audio into the sample slicer."
    vs: *peers
  - text: "The iPhone and iPad version takes microphone input for live vocoding and AM/FM sidechaining."
    vs: *peers
keywords:
  - k: evolving
    why: "Continuous blend morphing and a deep modulation matrix keep sounds moving."
  - k: experimental
    why: "Billed as an 'omnipotential instrument' for sound design, with a vector waveform editor and per-voice crushers."
  - k: live
    why: "The standalone is pitched at live rigs, with macros, sequencers and built-in recording."
  - k: hands-on
    why: "Eight macros and touch gesture knobs on iPad, plus MIDI controller and MPE input."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://tatreal.pro/oktopus/
stores:
  - label: "Steam (Standalone, free)"
    url: https://store.steampowered.com/app/5024220/
  - label: "App Store (iPhone & iPad)"
    url: https://apps.apple.com/us/app/oktopus-synthesizer/id6790597981
  - label: "Mac App Store (Standalone, free)"
    url: https://apps.apple.com/us/app/oktopus-synthesizer-standalone/id6790821324
  - label: "Microsoft Store (Standalone, free)"
    url: https://apps.microsoft.com/store/detail/9MSSWPXD2SSJ
links:
  - label: "Developer"
    url: https://tatreal.pro/oktopus/
  - label: "User manual"
    url: https://tatreal.pro/oktopus/user-manual
images:
  - src: /images/tools/tatreal-oktopus/ui-1.webp
    alt: "Oktopus: oscillator, filter and LFO controls for three of its synth blocks, with macros and a keyboard"
    source: "Image: Tatreal"
    permission: "official site, https://tatreal.pro/oktopus/ (synth_screen.png), downloaded 2026-12-09"
  - src: /images/tools/tatreal-oktopus/ui-2.webp
    alt: "Oktopus: the effects pedalboard with compressor, EQ, distortion, filter, chorus, phaser, delay, reverb and bitcrusher"
    source: "Image: Tatreal"
    permission: "official site, https://tatreal.pro/oktopus/ (fx_pedals.png), downloaded 2026-12-09"
  - src: /images/tools/tatreal-oktopus/ui-3.webp
    alt: "Oktopus: the vector wave editor drawing an oscillator shape"
    source: "Image: Tatreal"
    permission: "official store page, https://store.steampowered.com/app/5024220/ (screenshot), downloaded 2026-12-09"
demos:
  - title: "Oktopus Synthesizer VSTi Tutorial"
    youtube_id: "ain6K7XXgxo"
    source: "Vyacheslav “Tatreal” Koristov (YouTube)"
    official: true
mentions:
  - outlet: MATRIXSYNTH
    title: "Introducing Oktopus Synthesizer for Win / Mac / iOS"
    url: https://www.matrixsynth.com/2026/08/introducing-oktopus-synthesizer-for-win.html
    date: "2026-08"
    note: "Launch post with the developer's feature list and videos."
  - outlet: MATRIXSYNTH
    title: "Live Preview Oktopus Synthesizer VSTi"
    url: https://www.matrixsynth.com/2026/08/live-preview-oktopus-synthesizer-vsti.html
    date: "2026-08"
    note: "The developer's live preview of the plugin."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@tatreal
    - label: "Instagram"
      url: https://www.instagram.com/tatreal
  sentiment: "App Store rating 4.75 from 12 ratings (9 Dec 2026); no independent reviews found yet."
used_by: []
---

## Summary
A polyphonic synth built from eight independent blocks, each mixing morphing oscillators (with a vector editor for drawing waveforms) and your own sliced samples, then running through its own filter, LFOs, arpeggiator and step sequencer. A modulation matrix, eight macros and a drag-and-drop effects pedalboard sit on top, and the standalone records straight to WAV. It runs as a VST plugin on Mac and Windows, an AUv3 app on iPhone and iPad, and a free standalone player for anyone who wants to play the presets.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Plugin formats: VST2 and VST3 on desktop (VST2 isn't a filter value); no AU or AAX on Mac per the developer page.
- KVR lists it as "Synth (Hybrid)"; filed in Hybrid because it combines synth oscillators with a sample engine. Alternative: Synths › Wavetable (vector waveforms) if Gad prefers.
- Euro price: none published.
- Reddit, Equipboard and TikTok not checked. Used by: none found; not expected for a 2026 release.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Steam sells only the free "Oktopus Synthesizer Standalone"; listed as the whole product with the plugin and iOS app from tatreal.pro. Filed under Hybrid: the developer describes "a multi-engine polyphonic synthesizer" combining oscillators "with custom samples" and a sample slicer, and KVR files it as Synth (Hybrid). Facts from tatreal.pro, the Steam API and news, the App Store lookup API, KVR and MatrixSynth.
