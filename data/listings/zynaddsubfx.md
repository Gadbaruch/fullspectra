---
schema_version: 14
name: "ZynAddSubFX"
slug: zynaddsubfx
developer: "ZynAddSubFX team"
category: instruments/synths/fm-additive
platforms: [Linux, Windows, macOS]
platforms_note: "The current 3.0 builds are 64-bit; Linux gets VST2, LV2 and standalone, Windows VST2 and standalone, macOS VST2 only · many Linux distributions package it"
formats: [LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Source code and older builds are free; ready-made builds of version 3 (Zyn-Fusion) are pay-what-you-want from $45, with a demo that goes silent after 10 minutes"
licence: "GPL-2.0-or-later"
difficulty: advanced
difficulty_reason: "Three engines with many pages of settings each, and documentation the project itself calls scattered."
first_release: "2002"
first_release_confidence: medium
last_update: "2022-01"
last_update_note: "Version 3.0.6, 22 Jan 2022 (GitHub tag); the code was still being changed in Dec 2026"
added: 2026-12-17
peers_checked: 2026-12-18
keywords:
  - k: lush
    why: "The PAD engine spreads each harmonic into a band, for wide, slow pads."
  - k: evolving
    why: "Free-form envelopes and several LFOs per voice keep held sounds moving."
  - k: detailed
    why: "Up to 128 harmonics per oscillator, each with its own level and phase."
  - k: warm
    why: "Randomness settings make each note slightly different."
differentiators:
  - text: "Three engines that can be layered in one sound: additive, subtractive filtering of noise, and PAD, which spreads each harmonic into a band."
  - text: "Sixteen parts at once, each able to hold a kit of layered or split instruments, so one copy can play a whole arrangement."
  - text: "Can run with no interface at all and be controlled over OSC, for example on a small computer without a screen."
  - text: "Microtonal tuning with scales of up to 128 notes per octave and custom key mapping."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://zynaddsubfx.sourceforge.io/download.html
stores:
  - {label: "Gumroad (ready-made builds)", url: "https://gumroad.com/l/zyn-fusion"}
links:
  - {label: "Downloads", url: "https://zynaddsubfx.sourceforge.io/download.html"}
  - {label: "Project site", url: "https://zynaddsubfx.sourceforge.io/"}
  - {label: "Zyn-Fusion (version 3)", url: "https://zynaddsubfx.sourceforge.io/zyn-fusion.html"}
  - {label: "Demo and FAQ", url: "https://zynaddsubfx.sourceforge.io/demo.html"}
  - {label: "Documentation and support", url: "https://zynaddsubfx.sourceforge.io/support.html"}
  - {label: "Source code (GitHub)", url: "https://github.com/zynaddsubfx/zynaddsubfx"}
images:
  - src: /images/tools/zynaddsubfx/screen-1.webp
    alt: "ZynAddSubFX 3: the additive engine's amplitude envelope, with part, effect and engine buttons on the left and a keyboard below"
    source: "Image: ZynAddSubFX"
    permission: "official site, https://zynaddsubfx.sourceforge.io/, downloaded 2026-12-17"
  - src: /images/tools/zynaddsubfx/screen-2.webp
    alt: "ZynAddSubFX 3: the PAD engine, showing the harmonic profile and its bandwidth settings"
    source: "Image: ZynAddSubFX"
    permission: "official site, https://zynaddsubfx.sourceforge.io/, downloaded 2026-12-17"
  - src: /images/tools/zynaddsubfx/screen-3.webp
    alt: "ZynAddSubFX 3: the oscillator editor, with a bar for each harmonic and the resulting waveform"
    source: "Image: ZynAddSubFX"
    permission: "official site, https://zynaddsubfx.sourceforge.io/, downloaded 2026-12-17"
demos:
  - {title: "ZynAddSubFX 3.0.0 - The Release Of Zyn-Fusion", youtube_id: "cAo5dX0K2mk", source: "Mark McCurry (YouTube)", official: true}
  - {title: "ZynAddSubFX 3.0: Zyn-Fusion Synthesizer (No Talking)", youtube_id: "H5q7w64DNqI", source: "Elektronick Musick (YouTube)", official: false}
  - {title: "UV#22 Track from scratch: Zyn-Fusion and Ardour", youtube_id: "cXCwH9n3M-c", source: "unfa (YouTube)", official: false}
  - {title: "UV#19 Synthesizing an FM Growl Bass with Zyn-Fusion and Ardour using multiband processing", youtube_id: "axtVERiqUIw", source: "unfa (YouTube)", official: false}
  - {title: "ZynAddSubFX Tutorial 4: Oscillator Design", youtube_id: "kGT9V6fJW5E", source: "Cubician (YouTube)", official: false}
  - {title: "How in the World do you Use ZynAddSubFX?!", youtube_id: "ewiWffRX3PY", source: "Geekygami (YouTube)", official: false}
mentions:
  - {outlet: "Linux Journal", title: "Linux Gets Loud", url: "https://www.linuxjournal.com/content/linux-gets-loud", date: "2018-06", note: "A survey of music software on Linux, with the maintainer on how the version 3 interface came about."}
community:
  places:
    - {type: Forum, status: official, url: "http://www.kvraudio.com/forum/viewtopic.php?t=268277", note: "the KVR Audio thread linked from the download page"}
    - {type: Mailing list, status: official, url: "http://lists.sourceforge.net/mailman/listinfo/zynaddsubfx-user"}
  channels: []
used_by: []
---

## Summary
An open-source synthesizer started by Paul Nasca in 2002, with three engines you can combine: additive, subtractive and PAD, which builds wide textures from drawn harmonics. Version 3, called Zyn-Fusion, puts the many old windows into one. It's for people who like to design sounds in depth, on Linux especially.
