---
schema_version: 14
name: JS80P
slug: js80p
developer: Attila M. Magyar
category: instruments/synths/analog-style
platforms:
- macOS
- Windows
- Linux
platforms_note: Windows 7+, macOS 10.12+ (Intel) or 11+ (Apple silicon), Linux (32- and 64-bit) · also as FST, which loads in VST2 hosts
formats:
- VST3
price_usd: 0
price_model: open-source
price_note: Free and open source (GPL-3.0)
difficulty: advanced
difficulty_reason: Many pages of knobs, and nearly every one can be modulated.
first_release: 2023-04
first_release_confidence: high
last_update: 2026-07
last_update_note: v4.1.1, 5 July 2026 (GitHub releases)
added: &id001 2027-01-01
peers_checked: 2027-01-02
keywords:
- k: warm
  why: Oscillators, filters and envelopes can drift slightly, like old circuits.
- k: evolving
  why: 12 envelopes and 8 LFOs can move almost any setting.
- k: hands-on
  why: Made to be shaped while playing, with aftertouch and MIDI controllers.
differentiators:
- text: Runs the first oscillator into the second for FM, phase or amplitude modulation, next to ordinary subtractive sounds.
- text: Imitates polyphonic aftertouch on keyboards without it, by following the last, oldest, lowest or highest key.
- text: The echo can play backwards, and the tape effect can slow to a stop.
- text: Sends outside audio through its effects, in hosts that allow it.
tags:
- open-source
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://attilammagyar.github.io/js80p/
stores: []
links:
- label: Developer
  url: https://attilammagyar.github.io/js80p/
- label: Source code (GitHub)
  url: https://github.com/attilammagyar/js80p
- label: Downloads
  url: https://github.com/attilammagyar/js80p/releases
images:
- src: /images/tools/js80p/ui-1.webp
  alt: 'JS80P: a dark panel with two rows of oscillator knobs, harmonic controls and two filters each, and coloured tags showing what moves each knob'
  source: 'Image: Attila M. Magyar'
  permission: official source, https://github.com/attilammagyar/js80p, downloaded 2027-01-01
demos:
- title: JS80P v3.0.0 Demo (unedited)
  youtube_id: dWGlbyWCIPg
  source: Attila M. Magyar (YouTube)
  official: true
- title: JS80P Dystopiano - A Preset With Reverse Delay (v3.2.1, unedited)
  youtube_id: JNoxuaQ3UIw
  source: Attila M. Magyar (YouTube)
  official: true
- title: JS80P Demo 1 (v1.0, unedited)
  youtube_id: u47Pvlp89yI
  source: Attila M. Magyar (YouTube)
  official: true
- title: Free Synth - JS80P - No Talking
  youtube_id: NgRyBAkbs8A
  source: Elektronick Musick (YouTube)
  official: false
- title: Free VST Plugin Yamaha CS80 Emulation - JS80P - Attila M Magyar
  youtube_id: h9as6hQbiMw
  source: soundchasers (YouTube)
  official: false
mentions:
- outlet: Gearnews
  title: 'JS80P, Magnus Lite, Fuzzy: Free Plugins of the Week'
  url: https://www.gearnews.com/js80p-magnus-lite-fuzzy-free-plugins-of-the-week/
  date: 2023-05
  note: Compares its layout to the Yamaha CS-80, while noting it isn’t an exact emulation.
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/attilammagyar/js80p/issues
used_by: []
---

## Summary
JS80P is a two-oscillator synth plug-in with four filters per voice, a wavefolder, and its own tape, chorus, echo and reverb. Velocity, aftertouch and knobs can drive almost everything, so sounds react to how you play. It suits players who like to build patches by hand.
