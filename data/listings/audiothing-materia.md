---
schema_version: 14
name: "Materia"
slug: "audiothing-materia"
developer: "AudioThing"
category: "instruments/synths/fm-additive"
platforms:
  - "macOS"
  - "Windows"
  - "Linux"
  - "iOS"
platforms_note: "macOS 10.13+ (Universal 2) · Windows 7+ · Ubuntu 20.04+ (VST2, VST3, CLAP) · 64-bit · also VST2 · iPad app needs iPadOS 15+ · no iLok, up to 3 computers"
formats:
  - "VST3"
  - "AU"
  - "AAX"
  - "CLAP"
  - "AUv3"
prices:
  - label: "Desktop"
    platforms:
      - "macOS"
      - "Windows"
      - "Linux"
    usd: 69
    note: "plug-in"
  - label: "iPad"
    platforms:
      - "iOS"
    usd: 19.99
    note: "App Store"
price_model: "paid"
price_note: "$69 regular desktop price (KVR, October 2026); AudioThing’s page showed us no price (holiday sale) · App Store price read 2 Jan 2027 · free demo (3 seconds of silence every 45, no saving)"
difficulty: "intermediate"
difficulty_reason: "Loading a sample is enough to play; redrawing partials needs some idea of harmonics."
first_release: "2026-10"
first_release_confidence: "high"
last_update: "2026-10"
last_update_note: "Version 1.0, 12 Oct 2026 (changelog)"
added: 2027-01-02
peers_checked: 2027-01-02
keywords:
  - k: "detailed"
    why: "Each partial has its own level, pitch, phase and envelope."
  - k: "visual"
    why: "Partials are bars, and their envelopes a landscape you redraw."
  - k: "evolving"
    why: "Every harmonic can move on its own path, with loops."
  - k: "experimental"
    why: "Takes a sample apart and rebuilds it as something else."
differentiators:
  - text: "Turns any sample into up to 96 partials, each with a 128-point envelope you can redraw and loop."
  - text: "A resonator imitates pipes, plates, glass, wood, stone, gongs, membranes and springs."
  - text: "Projects and presets keep the analysed sound, so they reopen without the sample file."
  - text: "Can also start from an empty spectrum, with silent partials to draw in."
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by:
  - "claude"
approved_on: 2027-01-02
url: "https://www.audiothing.net/instruments/materia/"
stores:
  - label: "App Store (iPhone and iPad)"
    url: "https://apps.apple.com/us/app/materia-additive-synth/id6795996573"
  - label: "Plugin Boutique"
    url: "https://www.pluginboutique.com/product/1-Instruments/4-Synth/18058-Materia"
links:
  - label: "Developer"
    url: "https://www.audiothing.net/instruments/materia/"
  - label: "User guide (PDF)"
    url: "https://www.audiothing.net/docs/AudioThing_Materia.pdf"
images:
  - src: "/images/tools/audiothing-materia/ui.webp"
    alt: "Materia: a bar chart of partials above their envelopes, with filter, effects and modulation panels and a keyboard"
    source: "Image: AudioThing"
    permission: "official site, https://www.audiothing.net/instruments/materia/, downloaded 2027-01-02"
demos:
  - title: "AudioThing Materia - Additive Re-synthesizer Plugin"
    youtube_id: "caD4WFYIwNE"
    source: "AudioThing (YouTube)"
    official: true
  - title: "I like this NEW 💥 RE-Synth! AudioThing Materia - Additive AUv3 - Tutorial / Demo (iOS)"
    youtube_id: "SgSNIzgo_JM"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
mentions:
  - outlet: "Synth Anatomy"
    title: "AudioThing Materia resynthesizes any sample into an additive synth patch - now for iOS"
    url: "https://synthanatomy.com/2026/10/audiothing-materia-resynthesizes-any-sample-into-an-additive-synth-patch.html"
    date: "2026-10"
    note: "Walks through the analysis, filter and effects, and notes the later iOS release."
  - outlet: "KVR Audio"
    title: "AudioThing releases Materia - Additive Re-Synthesizer Plugin for macOS, Linux and Windows"
    url: "https://www.kvraudio.com/news/audiothing-releases-materia---additive-re-synthesizer-plugin-for-macos-linux-and-window-69069"
    date: "2026-10"
    note: "Launch news with the regular price."
used_by: []
---

## Summary
An additive synth that starts from a sample. It analyses the sound into partials, which you can retune, redraw and loop, then play as chords through a filter, a resonator, echo, phaser and waveshaper. For sound designers who want to get inside a recording and play the result.
