---
schema_version: 14
name: "DW-303"
slug: "djw-audio-dw-303"
developer: "DJW Audio"
category: "instruments/synths/analog-style"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "macOS 11 or later (signed): VST3, AU, AAX, CLAP, LV2 · Windows 10/11 x64: VST3, CLAP; the installer is not signed yet · Linux x86-64: VST3, CLAP, LV2; the panel needs GTK 3 and WebKitGTK 4.1 · standalone on all three"
formats: ["VST3", "AU", "AAX", "CLAP", "LV2", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download on the maker’s page, no licence key (27 Dec 2026)"
licence: "GPL-3.0-or-later"
difficulty: "intermediate"
difficulty_reason: "The knobs are simple, but patterns are entered the 1981 way, pitches first and rhythm second."
first_release: "2026-11"
first_release_confidence: "medium"
last_update: "2026-11"
last_update_note: "Version 0.1.1, 11 Nov 2026 (GitHub commits)"
added: 2026-12-27
keywords:
  - {"k": "vintage", "why": "Models the 1981 Roland TB-303."}
  - {"k": "gritty", "why": "Resonant filter with the accent sweep of the original."}
  - {"k": "hardware-like", "why": "The whole front panel, step keys and mode switch included."}
differentiators:
  - {"text": "Programmed like the hardware: enter the notes in pitch mode, then their rhythm in time mode."}
  - {"text": "Keeps the original’s pattern memory, 64 patterns in four groups and seven tracks that chain them into songs."}
  - {"text": "Circuit model fitted against measurements of hardware, with a lighter Economy mode for slower computers."}
  - {"text": "Free and open source, written in Rust, with the circuit models documented in its repository."}
tags: ["emulation"]
industry_use: "none found"
risk_label: "use at your own risk"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://djwaudio.co/#dw-303"
stores: []
links:
  - {"label": "Developer", "url": "https://djwaudio.co/#dw-303"}
  - {"label": "GitHub", "url": "https://github.com/mo0kid/DW-303"}
images:
  - {"src": "/images/tools/djw-audio-dw-303/ui.webp", "alt": "DW-303’s silver panel: tuning, filter and accent knobs above the mode switches and a keyboard of step buttons", "source": "Image: DJW Audio", "permission": "official GitHub repo, https://github.com/mo0kid/DW-303 (docs/images/dw-303-standalone.png), cropped to the window, downloaded 2026-12-27"}
demos: []
mentions:
  - {"outlet": "Synthtopia", "title": "DJW Audio Intros DW-303, a Free Open-Source TB-303-Style Synthesizer", "url": "https://www.synthtopia.com/content/2026/11/13/djw-audio-intros-dw-303-a-free-open-source-tb-303-style-synthesizer/", "date": "2026-11", "note": "Launch news with the full feature list."}
used_by: []
peers_checked: 2027-01-02
---

## Summary
A free software TB-303 with the original’s front panel and step sequencer. It models the bass synth’s circuit stage by stage, and runs in a DAW, following its tempo, or on its own. For acid lines, and for anyone who wants to learn how the hardware was programmed.
