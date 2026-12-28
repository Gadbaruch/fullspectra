---
schema_version: 14
name: "Retromulator"
slug: discodsp-retromulator
developer: "discoDSP"
category: instruments/synths/analog-style
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "macOS 12+, Windows 10+, Debian 10+, with a processor from about 2013 or later (AVX2) · iPhone and iPad: iOS 16+; some cores need an M1 iPad or iPhone 15 Pro"
formats: [VST3, AU, AAX, AUv3, Standalone]
prices:
  - { label: "Desktop, unregistered", platforms: [macOS, Windows, Linux], usd: 0, note: "some features locked" }
  - { label: "Desktop licence", platforms: [macOS, Windows, Linux], usd: 199 }
  - { label: "iPhone and iPad", platforms: [iOS], usd: 49.99, note: "App Store" }
price_model: freemium
price_note: "The download on the product page runs without a licence; Freeze, higher oversampling and MPE need one · launch price $99 until 31 Dec 2026 (Synthtopia) · read 22 Dec 2026"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Presets play at once, but six of the instruments need firmware files that you supply."
first_release: "2026-03"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 2.5.2 (discoDSP changelog, undated; 2.5.1 reached the App Store on 6 Dec 2026)"
added: 2026-12-22
peers_checked: 2026-12-28
keywords:
  - k: "vintage"
    why: "Synths, samplers and sound chips from the 1980s to the early 2000s."
  - k: "hardware-like"
    why: "Several instruments run the original machine’s own software."
  - k: "chiptune"
    why: "Includes the Commodore 64, AdLib and Atari ST sound chips."
differentiators:
  - text: "Twenty instruments in one plug-in, from Virus, Nord Lead and JP-8000 synths to a DX7, a Hammond organ, a sampler and a tracker player."
  - text: "Stack up to eight in a rack, with key and velocity splits, and run them through your own VST3 effects."
  - text: "Virus, Waldorf, JP-8000 and Sound Canvas run original firmware, which isn’t included: you must own the hardware. The rest work without it."
  - text: "Panel moves can go out as MIDI, so it can also edit the real synth."
tags: [emulation, open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-22
url: https://www.discodsp.com/retromulator/
stores:
  - label: "App Store"
    url: https://apps.apple.com/app/retromulator/id6764767449
links:
  - label: "Developer"
    url: https://www.discodsp.com/retromulator/
  - label: "GitHub"
    url: https://github.com/reales/retromulator
images:
  - src: "/images/tools/discodsp-retromulator/ui.webp"
    alt: "Retromulator with its Nordic 2 instrument open: a dark rack strip above a red and blue synth panel"
    source: "Image: discoDSP"
    permission: "official site, https://www.discodsp.com/retromulator/, downloaded 2026-12-22"
  - src: "/images/tools/discodsp-retromulator/racks.webp"
    alt: "Four Retromulator rack strips stacked, each with its own instrument, preset and volume"
    source: "Image: discoDSP"
    permission: "official site, https://www.discodsp.com/retromulator/, downloaded 2026-12-22"
  - src: "/images/tools/discodsp-retromulator/board.webp"
    alt: "Retromulator’s control panel for the Virus: oscillator, noise and unison knobs with green values"
    source: "Image: discoDSP"
    permission: "official site, https://www.discodsp.com/retromulator/, downloaded 2026-12-22"
demos:
  - title: "Retromulator 2.4 - What's New (Nordic 2, MiniD, Racks)"
    youtube_id: "VeLi-vr471k"
    source: "discoDSP (YouTube)"
    official: true
  - title: "Retromulator 2.4 - MiniD Moog Core Audio Demo"
    youtube_id: "fEoYKuTWymE"
    source: "discoDSP (YouTube)"
    official: true
  - title: "Retromulator 2.4 - Nordic 2 Nord Lead 2X Factory Audio Demo"
    youtube_id: "ERu0-v6F3Dk"
    source: "discoDSP (YouTube)"
    official: true
  - title: "Retromulator Now Emulates the Commodore 64 SID Chip"
    youtube_id: "CwU_tqT03hs"
    source: "Autodafe (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "discoDSP Updates OB-Xd and Retromulator With New Hardware-Inspired Features"
    url: https://www.synthtopia.com/content/2026/11/16/discodsp-updates-ob-xd-and-retromulator-with-new-hardware-inspired-features/
    date: "2026-11"
    note: "News of version 2.4, with the Nord Lead 2 and analogue monosynth recreations and racks."
  - outlet: "MATRIXSYNTH"
    title: "DiscoDSP Releases Retromulator Based on The Usual Suspects dsp56300 Engine"
    url: https://www.matrixsynth.com/2026/03/discodsp-releases-retromulator-based-on.html
    date: "2026-03"
    note: "Launch news; adds a forum comment objecting to paid licences built on another team’s open-source engine."
used_by: []
community:
  channels:
    - label: YouTube
      url: https://www.youtube.com/discodsp/
    - label: Instagram
      url: https://www.instagram.com/discodsp/
    - label: Facebook
      url: https://www.facebook.com/discodsp/
    - label: X
      url: https://www.x.com/discodsp/
---

## Summary
Retromulator plays recreations of classic digital and analogue synths, plus a sampler, organ, electric piano and old computer sound chips. Some imitate the original circuits and some run the machine’s own firmware, partly on Gearmulator, an open-source engine by the dsp56300 team. It’s for players who want many vintage instruments in one place.
