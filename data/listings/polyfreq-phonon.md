---
schema_version: 13
name: "Phonon"
slug: polyfreq-phonon
developer: PolyFreq
developer_note: "Boutique instrument maker in Bristol, UK, founded by audio technologist Nick Mariette; Phonon is its first product"
category: instruments/sample-based/granular
platforms: [macOS, Windows]
platforms_note: "macOS 10.13 or later (Intel and Apple Silicon) · Windows 10 or later · no AU or AAX yet"
formats: [VST3, Standalone]
price_usd: 89
price_model: paid
price_note: "$89 / €76 / £68 full price, with a 33% launch discount at release (KVR news, from search results); the product page shows no price · 30-day free trial · permanent licence covering all future versions · sold through polyfreq.moonbase.sh"
difficulty: intermediate
difficulty_reason: "Load a sample and play; the grain controls and drag-and-drop modulation of almost every parameter take some granular knowledge."
first_release: "2026-05"
first_release_confidence: high
last_update: "2026-05"
last_update_note: "v1.0.0 launched in May 2026 (MATRIXSYNTH 5 May 2026, Superbooth news post); the product page's screenshot is labelled v1.0.2, date not found"
added: 2026-12-08
differentiators:
  - text: Controls grain density separately from grain rate, and its grain window runs from soft curves to a rectangle for synchronous 'graintable' tones.
    vs: [apesoft-ipulsaret, audio-damage-quanta-2, baby-audio-grainferno, borderlands-granular, dowfi-audio-loam, ebbandflow-lanes, imaginando-frms, new-sonic-arts-granite, steinberg-padshop-2, steinberg-x-stream, tardigrain, tracktion-novum, granulera]
  - text: A Metadata modulator turns the sample's RMS level into a modulation source, one of nine modulator types in 12 slots that can run at audio or grain rate.
    vs: [apesoft-ipulsaret, audio-damage-quanta-2, baby-audio-grainferno, borderlands-granular, dowfi-audio-loam, ebbandflow-lanes, imaginando-frms, new-sonic-arts-granite, steinberg-padshop-2, steinberg-x-stream, tardigrain, tracktion-novum, granulera]
  - text: Presets embed their samples and hold eight snapshots, with undo and redo between them.
    vs: [apesoft-ipulsaret, audio-damage-quanta-2, baby-audio-grainferno, borderlands-granular, dowfi-audio-loam, ebbandflow-lanes, imaginando-frms, new-sonic-arts-granite, steinberg-padshop-2, steinberg-x-stream, tardigrain, tracktion-novum, granulera]
keywords:
  - k: detailed
    why: "Sub-sample grain scheduling and up to 256 grains per voice, built for precise rather than random control."
  - k: glitchy
    why: "PolyFreq pitches it for 'total sample destruction', beat retiming and 'sharp, machine-funk beats'."
  - k: modular
    why: "A drag-and-drop modulation matrix wires any of 12 modulators to almost every parameter."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://polyfreq.com/products
stores: []
links:
  - label: "Developer"
    url: https://polyfreq.com/products
  - label: "Download and account (Moonbase)"
    url: https://polyfreq.moonbase.sh/download/phonon
images:
  - src: /images/tools/polyfreq-phonon/ui-1.webp
    alt: "Phonon window: sample waveform with coloured grains, granular oscillator knobs, VCA, filter and reverb, modulator slots with envelope, LFO and spline editors, and a keyboard"
    source: "Image: PolyFreq"
    permission: "official site, https://polyfreq.com/products (phonon_screenshot_v1.0.2.jpeg), downloaded 2026-12-08; not cropped"
demos:
  - title: "Phonon Launch Reel"
    youtube_id: "UDoYCF6YwvE"
    source: "PolyFreq (YouTube)"
    official: true
  - title: "Messing about with a cowbell sample with Phonon granular synth plugin"
    youtube_id: "tGHFBi9yWmg"
    source: "PolyFreq (YouTube)"
    official: true
  - title: "PHONON by PolyFreq - Granular Synth Laboratory - Walkthrough and Demo - PC & Mac"
    youtube_id: "GeLuKKnDeVw"
    source: "The Sound Test Room (YouTube)"
    official: false
  - title: "The Most Creative Granular Plugin I've Tried This Year"
    youtube_id: "iiPfprYDIj8"
    source: "Autodafe (YouTube)"
    official: false
  - title: "Photon Granular Synthesizer by Polyfreq (No Talking)"
    youtube_id: "eoRiHBEv5x0"
    source: "Elektronick Musick (YouTube)"
    official: false
mentions:
  - outlet: Synth Anatomy
    title: "PolyFreq Phonon: a polyphonic granular Synthesizer plugin with deep modulation"
    url: https://synthanatomy.com/2026/06/polyfreq-phonon-a-polyphonic-granular-synthesizer-with-deep-modulation.html
    date: "2026-06"
    note: "Hands-on with the precise grain engine and the drag-and-drop modulation; notes no AU or AAX yet."
  - outlet: Rekkerd.org
    title: "PolyFreq releases Phonon granular instrument (VST3 and standalone)"
    url: https://rekkerd.org/polyfreq-releases-phonon-granular-instrument-vst3-and-standalone/
    date: "2026-05"
    note: "Release news with the launch discount."
  - outlet: 6strings24frames
    title: "PolyFreq Phonon – Präzisionslabor für Granularsynthese"
    url: https://6strings24frames.blogspot.com/2026/05/poylfreq-phonon-prazisionslabor-fur.html
    date: "2026-05"
    lang: de
    note: "German blog review that finds it plays like an instrument rather than only an ambient drone machine; linked from PolyFreq's page."
  - outlet: Magnetic Magazine
    title: "PolyFreq Phonon"
    url: https://magneticmag.com/2026/05/polyfreq-phonon/
    date: "2026-05"
    note: "Launch write-up."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?p=9239553
      note: "KVR thread 'Phonon Polyfreq (Reminds me of NI Skanner)', from search results; positive on CPU use"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@PolyFreq
used_by: []
---

## Summary
A granular synthesizer plug-in and standalone app that turns any loaded sample into a playable instrument. Its engine schedules grains with sub-sample precision (up to 256 per voice, eight voices), detects the sample's root note, and ranges from classic random grain clouds to tuned, synchronous tones, time-stretching and rhythmic, tempo-synced grain patterns. A drag-and-drop modulation matrix, drive, filter, reverb and a limiter finish the sound. It's for sound designers and producers who want close control over every grain.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- precise → suggest: detailed

## Missing / to check
- Price: the product page shows no price (the shop runs on polyfreq.moonbase.sh, not checked); $89 / €76 / £68 full price from KVR news via search results.
- Current version: page says v1.0.0 is available; the screenshot and guide are labelled v1.0.2. No changelog found.
- The developer's own page quotes Robin Fox (audio-visual artist) on Phonon; a developer-site testimonial, not "used by".
- The Autodafe video was sponsored by PolyFreq (per search results); kept as not official.
- KVR forum thread was found via search results, not read (kvraudio.com blocked).
- No sourced famous use found.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Sample-based › Granular: PolyFreq calls it a "precision granular laboratory" with a "granular engine" that turns "any sound into a playable, expressive synth". Facts from polyfreq.com (product, About and News pages), search results (price, release coverage) and YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peers (steinberg-padshop-2, steinberg-x-stream) after merging main; still hold (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (ebbandflow-lanes) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (dowfi-audio-loam); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peers (granulera); still hold, `vs` updated (Claude).
