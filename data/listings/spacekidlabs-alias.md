---
schema_version: 14
name: "ALIAS"
slug: spacekidlabs-alias
developer: "SpaceKidLabs"
category: instruments/synths/fm-additive
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 11 or later, Apple Silicon and Intel (signed, notarised installer) · Windows and Linux builds are offered as betas · also a VCV Rack module in the VCV Library"
formats: [VST3, CLAP, AU]
price_usd: 0
price_model: open-source
price_note: "Free download on the developer page, read 18 Dec 2026; GPL-3.0-or-later; tips on Ko-fi"
difficulty: intermediate
difficulty_reason: "Presets and Random get sounds at once, but shaping the fold-back needs a feel for harmonics and sample rate."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.3.0, 18 Dec 2026 (developer page and GitHub releases)"
added: 2026-12-18
peers_checked: 2026-12-25
keywords:
  - k: experimental
    why: "Built on aliasing, which most synths try to avoid."
  - k: glassy
    why: "Tracked mode gives metallic, bell-like tones between whole-number ratios."
  - k: cold
    why: "Digital fold-back tones rather than analog warmth."
  - k: evolving
    why: "Moving the rate makes harmonics slide and cross each other."
differentiators:
  - text: "Makes its sound by aliasing on purpose: harmonics above half a low virtual sample rate fold back down and slide as that rate moves."
  - text: "The rate is either fixed in Hz, so every note folds differently, or tracked as a multiple of the note, so every key keeps the same colour."
  - text: "A strip of bars shows where each of its 40 harmonics lands, and you can draw your own harmonic recipe for the oscillator."
  - text: "Free and open source under GPL-3.0, with CLAP alongside VST3 and AU, and also released as a VCV Rack module."
tags: []
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://spacekidlabs.com/tools/alias
stores: []
links:
  - label: "Developer"
    url: https://spacekidlabs.com/tools/alias
  - label: "Manual"
    url: https://spacekidlabs.com/tools/alias/manual
  - label: "Source code (GitHub)"
    url: https://github.com/SpacekidLabs/alias
  - label: "KVR Audio"
    url: https://www.kvraudio.com/product/alias-by-spacekidlabs
images:
  - src: /images/tools/spacekidlabs-alias/ui.webp
    alt: "ALIAS plugin window: a preset bar, a strip of red and blue harmonic bars, and Rate, Tone and Play sections with red knobs"
    source: "Image: SpaceKidLabs"
    permission: "official developer site, https://spacekidlabs.com/tools/alias, downloaded 2026-12-18"
demos:
  - title: "ALIAS: a synth that folds its harmonics (free plugin)"
    youtube_id: "rN2PGx1vpRM"
    source: "SpaceKidLabs (YouTube)"
    official: true
  - title: "How ALIAS works: harmonics that bounce back"
    youtube_id: "MY4WmiHfvaM"
    source: "SpaceKidLabs (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "SpaceKidLabs Releases ALIAS Synth And FAX Audio Effect As Free Open-Source Plugins"
    url: https://www.synthtopia.com/content/2026/12/17/spacekidlabs-releases-alias-synth-and-fax-audio-effect-as-free-open-source-plugins/
    date: "2026-12"
    note: "Launch news for ALIAS and its sister effect FAX."
community:
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@SpaceKidLabs
    - label: "Instagram"
      url: https://www.instagram.com/spacekidlabs/
    - label: "GitHub"
      url: https://github.com/SpacekidLabs
    - label: "SoundCloud"
      url: https://soundcloud.com/cpolxnoscha
used_by: []
---

## Summary
ALIAS is a free, open-source synth plugin by SpaceKidLabs that builds each note from a stack of harmonics played as if through a sampler at a low virtual sample rate, so harmonics above half that rate fold back and move as the rate changes. Around that engine sit eight waves or a hand-drawn one, a filter, an effects tab, a modulation tab with LFO, envelope and step sources, and MTS-ESP tuning. It suits sound designers and producers after metallic, digital and shifting tones.
