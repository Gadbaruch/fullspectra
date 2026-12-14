---
schema_version: 14
name: "PaulXStretch"
slug: paulxstretch
developer: Sonosaurus
developer_note: "Sonosaurus LLC (also makes SonoBus) took over maintenance from Xenakios in 2022; based on Nasca Octavian Paul's PaulStretch algorithm"
category: effects/spectral-granular
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "macOS 10.10+, 64-bit Intel and Apple Silicon · Windows 7+, 64-bit · Linux x86-64 and ARM (JACK/ALSA; build from source or distro packages) · iOS 11+ per the developer page (App Store lists 9.3+) · plugin formats on desktop: AU, VST3, AAX, CLAP (Linux: VST3, CLAP)"
formats: [AU, VST3, AAX, CLAP, AUv3, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv3 source on GitHub) · donations via PayPal on the developer page · the AAX and iOS builds are distributed under JUCE's commercial licence (README)"
licence: "GPL-3.0"
tags: [open-source]
difficulty: intermediate
difficulty_reason: "Load a file and it stretches straight away; the spectral stages and FFT settings take longer to learn."
first_release: "2018-02"
first_release_confidence: high
last_update: "2022-11"
last_update_note: "Desktop v1.6.0 (2022-06-16, developer changelog and GitHub release); iOS v1.6.1 (2022-11-28, App Store). No later release found (8 Dec 2026)."
added: 2026-12-08
differentiators:
  - text: "The only open-source tool in this category, and the only one that runs on both Linux and iPhone or iPad."
  - text: "Built for extreme time-stretching: a few seconds of loaded or captured audio can become hours of slowly shifting sound."
  - text: "After the stretch, a chain of spectral stages (harmonics, tonal vs noise, frequency and pitch shift, a pitch-ratio mixer, filters) reshapes the result."
peers_checked: 2026-12-14
keywords:
  - k: evolving
    why: "Smears any source into long, slowly changing textures."
  - k: meditative
    why: "The developer pitches it for ambient soundscapes lasting hours."
  - k: experimental
    why: "Made for radical transformation, not subtle time or pitch correction."
  - k: spacey
    why: "Drones and washes rather than recognisable sources."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://sonosaurus.com/paulxstretch/
stores:
  - label: App Store
    url: https://apps.apple.com/us/app/paulxstretch/id1619014008
links:
  - label: "Developer"
    url: https://sonosaurus.com/paulxstretch/
  - label: "Change history"
    url: https://sonosaurus.com/paulxstretch/changes.html
  - label: "Source code (GitHub)"
    url: https://github.com/essej/paulxstretch
images:
  - src: /images/tools/paulxstretch/ui-1.webp
    alt: "PaulXStretch: stretch and FFT controls, the chain of spectral stages and the waveform with a selected range"
    source: "Image: Sonosaurus"
    permission: "official product page, https://sonosaurus.com/paulxstretch/, downloaded 2026-12-08"
demos:
  - title: "Making An Ambient Track With PaulXStretch Only"
    youtube_id: "78iA6qlhRmY"
    source: "Tony Tyson (YouTube)"
    official: false
  - title: "Want A Neat FREE Plugin For Sound Design? Meet PaulStretch"
    youtube_id: "oLvAbLEremk"
    source: "Venus Theory (YouTube)"
    official: false
  - title: "Create ambient drones using this FREE plugin (PaulXStretch)"
    youtube_id: "VwOhAGTI1Qg"
    source: "the garden of music (YouTube)"
    official: false
  - title: "Talking Rackheads - A Quick Word #2 - PaulXStretch VST"
    youtube_id: "LbWZ0geFuc0"
    source: "The Art Of Sound (YouTube)"
    official: false
  - title: "Textural Ambient (Feat: PaulXStretch)"
    youtube_id: "ZCevIeItZrU"
    source: "S1gns Of L1fe (YouTube)"
    official: false
  - title: "FL Studio TUTORIAL | How to make PADS with PaulXStretch"
    youtube_id: "fTlaLLsCStU"
    source: "TOavn (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Free Time-Stretching VST Plugin - PaulXStretch!"
    url: https://bedroomproducersblog.com/2018/02/12/time-stretching-vst-plugin/
    date: "2018-02"
    note: "Launch news for Xenakios' plugin version of PaulStretch."
  - outlet: "Rekkerd.org"
    title: "Xenakios releases PaulXStretch free extreme time stretch plugin (VST/AU)"
    url: https://rekkerd.org/xenakios-releases-paulxstretch-free-extreme-time-stretch-plugin-vst-au/
    date: "2018-02"
    note: "Launch news."
  - outlet: "Attack Magazine"
    title: "Bonobo-Style Haunting Ambience with PaulStretch"
    url: https://www.attackmagazine.com/technique/synth-secrets/bonobo-style-haunting-ambience-with-paulstretch/
    date: "2020-07"
    note: "Tutorial: layering a Rhodes loop over a PaulXStretch drone of itself in Ableton Live."
  - outlet: "Bedroom Producers Blog"
    title: "Sonosaurus Updates FREE PaulXStretch Time-Stretching VST Plugin"
    url: https://bedroomproducersblog.com/2022/05/10/paulxstretch/
    date: "2022-05"
    note: "News: Sonosaurus takes over, with a new interface and CLAP support."
  - outlet: "Bedroom Producers Blog"
    title: "FREE PaulXStretch Time-Stretching Is Now An iOS App"
    url: https://bedroomproducersblog.com/2022/11/30/paulxstretch-ios/
    date: "2022-11"
    note: "News: iPhone and iPad release as an app and AUv3 plugin."
community:
  places:
    - type: Forum
      status: official
      url: https://groups.google.com/g/paulxstretch-users
      note: "PaulXStretch Users Google group, linked from the developer page"
    - type: GitHub
      status: official
      url: https://github.com/essej/paulxstretch
      note: "Source code and issue tracker"
    - type: Discord
      status: none-found
      note: "No Discord or subreddit linked on the developer page (8 Dec 2026)"
  channels: []
used_by:
  - who: "Tutara Peak (Harvey Carter, producer)"
    what: "Puts bounced reverb tails into PaulStretch 'in plugin form' and uses its Ratio pitch-shifting for ambient textures, MusicRadar Future Music, 21 Oct 2021"
    source_url: https://www.musicradar.com/news/tutara-peak-top-5-creative-production-tips
---

## Summary
A free, open-source time-stretcher for extreme stretching. Load a file or capture incoming audio, pick a range, and it stretches it many times over, then a chain of spectral stages reshapes the result. It runs as a standalone app or a plugin on desktop and iPhone or iPad. For ambient musicians and sound designers making drones, pads and long textures from any source.
