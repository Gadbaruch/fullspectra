---
schema_version: 14
name: "Fragmenta"
slug: fragmenta
developer: "Misagh Azimi"
category: instruments/experimental
platforms: [macOS, Windows, Linux]
platforms_note: "Apple silicon Macs only, macOS 14 or later · version 1.3 is set up from source with Python 3.14; the 2.0 test version has unsigned installers · downloads up to about 8 GB of packages, plus the models · Medium models need an NVIDIA card or Apple silicon"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source, on GitHub, 24 Dec 2026; one kind of model needs a free Hugging Face account"
licence: "App: AGPL-3.0 · Stable Audio 3 models: Stability AI Community License (free below $1M yearly revenue) · their text encoder: Gemma Terms of Use"
difficulty: advanced
difficulty_reason: "Generating a clip only takes a prompt; setup, building datasets and training take patience and a capable computer."
first_release: "2026-04"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Test version 2.0.0-rc.8, 23 Dec 2026; the latest finished release is 1.3.0, 2 Nov 2026 (GitHub releases)"
added: 2026-12-24
keywords:
  - k: "experimental"
    why: "Made for experimental music, with tools for bending a model."
  - k: "generative"
    why: "Writes audio from text prompts and your own trained styles."
  - k: "live"
    why: "Four channels generate, launch and mix clips on stage."
  - k: "hands-on"
    why: "Knobs for pitch, filter, delay and reverb can be mapped to a MIDI controller."
differentiators:
  - text: "Covers the whole path in one app: slice and label your recordings, train an add-on (LoRA) for Stable Audio 3, then generate with it."
  - text: "Performance Mode is a four-channel sampler: each channel has its own prompt, clips and effects, launched in time or synced by Ableton Link."
  - text: "Up to four trained add-ons can be stacked at once, each with its own strength."
  - text: "After the setup downloads it runs offline, and your recordings and training stay on your computer."
peers_checked: 2026-12-25
tags: [ai]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://misaghazimi.com/fragmenta
stores: []
links:
  - label: "Developer"
    url: "https://misaghazimi.com/fragmenta"
  - label: "GitHub"
    url: "https://github.com/MAz-Codes/Fragmenta"
  - label: "Releases"
    url: "https://github.com/MAz-Codes/Fragmenta/releases"
  - label: "Stability AI Community License"
    url: "https://stability.ai/community-license-agreement"
images:
  - src: "/images/tools/fragmenta/performance.webp"
    alt: "Fragmenta’s Performance Mode: four coloured channels with prompts, waveforms, clip lists and effect knobs"
    source: "Image: Misagh Azimi"
    permission: "official GitHub repo, https://github.com/MAz-Codes/Fragmenta (docs/Performance.png), downloaded 2026-12-24"
  - src: "/images/tools/fragmenta/generation.webp"
    alt: "Fragmenta’s Generation page: a text prompt on the left and a list of generated clips on the right"
    source: "Image: Misagh Azimi"
    permission: "official GitHub repo, https://github.com/MAz-Codes/Fragmenta (docs/Generation.png), downloaded 2026-12-24"
  - src: "/images/tools/fragmenta/dataset.webp"
    alt: "Fragmenta’s Dataset page, where recordings are sliced and labelled"
    source: "Image: Misagh Azimi"
    permission: "official GitHub repo, https://github.com/MAz-Codes/Fragmenta (docs/Dataset.png), downloaded 2026-12-24"
  - src: "/images/tools/fragmenta/training.webp"
    alt: "Fragmenta’s Training page, with the settings for training on a dataset"
    source: "Image: Misagh Azimi"
    permission: "official GitHub repo, https://github.com/MAz-Codes/Fragmenta (docs/Training.png), downloaded 2026-12-24"
demos:
  - title: "Fragmenta | Trailer"
    youtube_id: "lQgLaU8RujU"
    source: "Misagh Azimi (YouTube)"
    official: true
mentions: []
community:
  places:
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/MAz-Codes/Fragmenta/discussions"}
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@mmmisaaagh"}
    - {label: "Instagram", url: "https://www.instagram.com/misagh.azimi"}
    - {label: "SoundCloud", url: "https://soundcloud.com/misaghazimi"}
used_by: []
---

## Summary
Fragmenta is a desktop app that trains an AI audio model on your own recordings, generates sounds from text prompts and plays the results live. It is built on Stable Audio 3 and comes from Misagh Azimi’s PhD research. It’s for experimental musicians and sound artists who want AI shaped by their own material.
