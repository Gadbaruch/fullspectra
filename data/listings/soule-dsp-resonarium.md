---
schema_version: 14
name: "Resonarium"
slug: soule-dsp-resonarium
developer: Gabriel Soule
developer_note: "Independent developer whose Resonarium paper and sound samples are hosted at Stanford (CCRMA); press credits the plugin to Soule DSP"
category: instruments/synths/physical-modelling
platforms: [macOS, Windows]
platforms_note: "Prebuilt binaries for macOS (signed and notarized) and Windows (unsigned; the developer recommends building from source) · works in Ableton Live and Bitwig, with reported issues in Logic and FL Studio · Linux only by building from source (not confirmed)"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL); commercial use in closed-source software only by arrangement with the developer"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "There's no manual yet (only hover pop-ups), and waveguide patches can turn unstable or very loud."
first_release: "2025-06"
first_release_confidence: medium
last_update: "2026"
last_update_note: "Bug fixes and a refactor in summer 2026 (README); the release list on GitHub wasn't readable from this session"
added: 2026-12-08
keywords:
  - k: experimental
    why: "Designed 'to encourage abstract sound design, exploration, and open-ended play'."
  - k: chaotic
    why: "The developer warns that waveguide sounds 'can be unpredictable', with overflow protection that cuts runaway voices."
  - k: playful
    why: "Many presets are made for MPE controllers, responding to pressure and timbre as you play."
differentiators:
  - text: "Free and open source under the GPL."
  - text: "Built on coupled string waveguides: four model banks excited by impulses, noise, a step sequence or a sampler."
  - text: "Declared feature-complete: the developer fixes bugs but adds no new features."
peers_checked: 2026-12-09
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/gabrielsoule/resonarium
stores: []
links:
  - label: "Source code and releases (GitHub)"
    url: https://github.com/gabrielsoule/resonarium
  - label: "Audio samples"
    url: https://ccrma.stanford.edu/~gns/resonarium_samples.html
  - label: "Paper (PDF)"
    url: https://web.stanford.edu/~gns/resonarium.pdf
images:
  - src: /images/tools/soule-dsp-resonarium/ui-1.webp
    alt: "Resonarium interface: four waveguide model panels, impulse, noise and sequence exciters, sampler, envelopes, MSEG, LFOs and an effects chain"
    source: "Image: Gabriel Soule"
    permission: "official repository README, https://github.com/gabrielsoule/resonarium (image https://ccrma.stanford.edu/~gns/resonarium.png, version 0.0.12 alpha), downloaded 2026-12-08"
demos:
  - title: "Creating a Preset from Scratch in Resonarium"
    youtube_id: "X0Zsisyizyg"
    source: "eluoss (YouTube)"
    official: false
  - title: "Resonarium Presets: Lightning Round!"
    youtube_id: "SwqL1OHsCoc"
    source: "eluoss (YouTube)"
    official: false
  - title: "I Tried This new Free & Open Source Synth Plugin and WOW!"
    youtube_id: "RZFAHyCgO2w"
    source: "Polarity Music (YouTube)"
    official: false
  - title: "Free Synth - Resonarium by Gabrielsoule (No Talking)"
    youtube_id: "WBmI4-WkFrU"
    source: "Elektronick Musick (YouTube)"
    official: false
  - title: "【無料】物理モデリング/ウェーブガイド方式によるリアルで予測不能なシンセGabriel Soule「Resonarium」無償配布！"
    youtube_id: "VZKW2zZ0bBI"
    source: "DTMer_info (YouTube)"
    official: false
mentions:
  - outlet: "Synth Anatomy"
    title: "Soule DSP Resonarium: free open-source physical modeling synthesizer plugin"
    url: https://synthanatomy.com/2025/06/soule-dsp-resonarium-free-open-source-physical-modeling-synthesizer-plugin-mac-linux-win.html
    date: "2025-06"
    note: "Release news for the free waveguide synth."
  - outlet: "Bedroom Producers Blog"
    title: "Soule DSP Resonarium"
    url: https://bedroomproducersblog.com/2025/06/09/soule-dsp-resonarium/
    date: "2025-06-09"
    note: "Freeware news: an MPE physical-modelling synth based on string waveguides."
  - outlet: "gearnews"
    title: "Resonarium, LoQuest, HellsBass: free plugins"
    url: https://www.gearnews.com/resonarium-loquest-hellsbass-free-plugins/
    note: "Free-plugin roundup."
  - outlet: "MusicRadar"
    title: "This free synth plugin transforms physics into sound"
    url: https://musicradar.com/music-tech/soft-synths/one-of-the-most-fascinating-techniques-in-the-modern-synthesists-arsenal-this-free-synth-plugin-transforms-physics-into-sound
    note: "News on the free waveguide synth."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/gabrielsoule/resonarium/issues
      note: "Bug reports and the project's discussion threads"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free, open-source physical-modelling synthesizer built on coupled string waveguides. Exciters (impulses, noise, a step sequence or a sampler) feed four banks of waveguide models, then envelopes, LFOs, an MSEG and an effects chain shape the result, with MPE pressure and timbre often built into the presets. It comes as an instrument and as an effect for processing audio. It suits sound designers who enjoy exploring unpredictable, abstract resonances; the developer warns users to keep volumes safe.
