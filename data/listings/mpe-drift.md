---
schema_version: 14
name: MPE Drift
slug: mpe-drift
developer: Christophe Kalkau
category: utilities/midi-tools
platforms:
  - macOS
  - Windows
platforms_note: "Windows (64-bit): CLAP and VST3 · macOS (Intel and Apple silicon): CLAP, VST3 and AU, or an app with the AUv3 from the Mac App Store (macOS 13+) · needs an instrument that understands MPE"
formats:
  - VST3
  - AU
  - AUv3
  - CLAP
prices:
  - label: Direct from the maker
    eur: 24.99
    note: Windows and macOS, one key for both
  - label: Mac App Store
    platforms:
      - macOS
    usd: 22.99
    note: app with the AUv3 inside
price_model: paid
price_note: One-time prices read 31 Dec 2026; the direct price includes VAT · free seven-day trial from the maker’s site
difficulty: intermediate
difficulty_reason: Presets work straight away, but you need an MPE instrument and must route all MIDI channels in your DAW.
first_release: 2026-09
first_release_confidence: high
last_update: 2026-11
last_update_note: Version 1.2.1, November 2026 (Mac App Store and the maker’s release notes)
added: 2026-12-31
peers_checked: 2027-01-02
keywords:
  - k: evolving
    why: Every held note keeps moving in pitch, pressure, tone and pan.
  - k: visual
    why: A live display draws each voice as it moves.
  - k: scale-locked
    why: Added notes and glides can be held to a scale.
differentiators:
  - text: "Turns any MIDI keyboard into an MPE source: each note gets its own moving pitch, pressure, tone and pan."
  - text: "Four modes decide how the notes of a chord move against each other: Chaos, Parallel, Orbit or Split."
  - text: Connect makes each new chord slide in from the last one, voice by voice.
  - text: You can draw the movement as a curve of up to 32 points, and a seed repeats the same random take.
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-31
url: https://www.christophek.de/MPEDrift/
stores:
  - label: Mac App Store
    url: https://apps.apple.com/app/mpe-drift/id6818784473?mt=12
links:
  - label: Developer
    url: https://www.christophek.de/MPEDrift/
  - label: Manual
    url: https://www.christophek.de/MPEDrift/docs.html
images:
  - src: /images/tools/mpe-drift/ui.webp
    alt: "MPE Drift: a dark window with coloured curves for every voice above five rows of movement settings"
    source: "Image: Christophe Kalkau"
    permission: official site, https://www.christophek.de/MPEDrift/, downloaded 2026-12-31
demos:
  - title: "MPE Drift | Trailer #MPEDrift"
    youtube_id: VaeVP4rYn54
    source: Audiofin (YouTube)
    official: true
  - title: "MPE Drift Walkthrough in Cubase (VST3, CLAP, AU) #MPEDrift"
    youtube_id: F0Onp5JxEjs
    source: Audiofin (YouTube)
    official: true
  - title: "MPE Drift 1.1.0 | Draw Your Own Modulation Shapes #MPEDrift"
    youtube_id: dVIrjyyZ-Og
    source: Audiofin (YouTube)
    official: true
  - title: "Polyphonic Portamento: Glide Between Chords | MPE Drift 1.2.1"
    youtube_id: rqZD4ADOOig
    source: Audiofin (YouTube)
    official: true
mentions:
  - outlet: AMAZONA.de
    title: Christophe Kalkau MPE Drift V1.1.0, MIDI-Effekt-Plugin für Windows
    url: https://www.amazona.de/christophe-kalkau-mpe-drift-midi-plugin-windows/
    date: 2026-10
    lang: de
    note: "News in German on version 1.1: drawable curves and the first macOS version."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@audiofintools
    - label: TikTok
      url: https://www.tiktok.com/@mpeinsight
used_by: []
---

## Summary
A MIDI effect that sits between your keyboard and a synth that understands MPE. Hold a chord and every note starts to move on its own in pitch, pressure, tone and pan. It can also add chord notes or an arpeggio. For players who own MPE synths but not an MPE keyboard.
