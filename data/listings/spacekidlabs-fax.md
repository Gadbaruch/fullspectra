---
schema_version: 14
name: "FAX"
slug: spacekidlabs-fax
developer: "SpaceKidLabs"
category: effects/lo-fi-degrade
platforms: [macOS, Windows]
platforms_note: "macOS 11 or later, Apple Silicon and Intel (signed, notarised installer) · Windows build offered as a beta · also a VCV Rack module in the VCV Library"
formats: [VST3, CLAP, AU]
price_usd: 0
price_model: open-source
price_note: "Free download on the developer page, read 18 Dec 2026; GPL-3.0-or-later; tips on Ko-fi"
difficulty: beginner
difficulty_reason: "Fourteen presets and a handful of knobs (dither, resolution, line noise, dropouts) give results straight away."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.2.1, 15 Dec 2026 (developer page)"
added: 2026-12-18
keywords:
  - k: lo-fi
    why: "Sound is reduced to 1-bit dots and sent down a simulated phone line."
  - k: glitchy
    why: "Dropouts, skew and paper feed break up the printed signal."
  - k: experimental
    why: "Turns audio into fax pictures and plays back what prints."
  - k: visual
    why: "Each channel prints its own paper strip as the sound plays."
differentiators:
  - text: "Turns every few milliseconds of audio into one line of a 1-bit fax picture, sends it as simulated fax tones and plays back what prints."
  - text: "A PHONE mode squeezes the sound through an 8 kHz phone line first, crossfaded with the fax line."
  - text: "Left and right each get their own line and printed paper strip, shown live in the plugin window."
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
url: https://spacekidlabs.com/tools/fax
stores: []
links:
  - label: "Developer"
    url: https://spacekidlabs.com/tools/fax
  - label: "Manual"
    url: https://spacekidlabs.com/tools/fax/manual
  - label: "Source code (GitHub)"
    url: https://github.com/SpacekidLabs/fax
  - label: "KVR Audio"
    url: https://www.kvraudio.com/product/fax-by-spacekidlabs
images:
  - src: /images/tools/spacekidlabs-fax/ui.webp
    alt: "FAX plugin window: two black-and-white printed fax strips for the left and right lines above Scanner, Line and Out knobs"
    source: "Image: SpaceKidLabs"
    permission: "official developer site, https://spacekidlabs.com/tools/fax, downloaded 2026-12-18"
demos: []
mentions:
  - outlet: "Synthtopia"
    title: "SpaceKidLabs Releases ALIAS Synth And FAX Audio Effect As Free Open-Source Plugins"
    url: https://www.synthtopia.com/content/2026/12/17/spacekidlabs-releases-alias-synth-and-fax-audio-effect-as-free-open-source-plugins/
    date: "2026-12"
    note: "Launch news for FAX and its sister synth ALIAS."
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
peers_checked: 2026-12-19
---

## Summary
FAX is a free, open-source effect plugin by SpaceKidLabs that sends your sound as a fax: each few milliseconds of the waveform becomes one line of a black-and-white picture, travels down a simulated phone line as fax tones, prints on virtual thermal paper and is played back. Dither, resolution, line noise, dropouts, skew and paper feed control how much survives, and a PHONE mode adds an 8 kHz phone line. It's for producers who want broken, 1-bit lo-fi textures.
