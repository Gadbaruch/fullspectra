---
schema_version: 14
name: PRO8
slug: mtzvfilm-pro8
developer: mtzvfilm
category: instruments/synths/analog-style
platforms:
- macOS
- Windows
platforms_note: macOS 11+ (Intel and Apple silicon), Windows 10 and 11 (64-bit) · the Mac installer isn’t signed, so macOS warns before opening it · AU on Mac only
formats:
- VST3
- AU
- CLAP
price_usd: 0
price_model: open-source
price_note: Free and open source (GPL-3.0)
difficulty: intermediate
difficulty_reason: One panel laid out like a classic polysynth, with a few extra effects.
first_release: 2026-11
first_release_confidence: high
last_update: 2026-12
last_update_note: v1.0.4, 4 December 2026 (GitHub releases)
added: &id001 2027-01-01
peers_checked: 2027-01-02
keywords:
- k: warm
  why: Each voice drifts and is tuned slightly differently, as measured on the hardware.
- k: vintage
  why: Modelled on a synth that descends from the Prophet-600.
- k: lush
  why: Up to eight voices per note, with chorus and a shimmer reverb.
differentiators:
- text: Models one unit of the Behringer PRO-800, an 8-voice synth descended from the Prophet-600.
- text: 'Swaps patches with the real synth: it loads PRO-800 .syx banks and saves files the hardware can read.'
- text: A VINTAGE knob goes from eight identical voices, through the measured unit, to a well-worn one.
- text: Poly unison gives every note of a chord its own stack of voices.
tags:
- emulation
- open-source
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://github.com/mtzvfilm/PRO8
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/mtzvfilm/PRO8
- label: Sound demos
  url: https://mtzvfilm.github.io/PRO8/
- label: Downloads
  url: https://github.com/mtzvfilm/PRO8/releases
images:
- src: /images/tools/mtzvfilm-pro8/ui-1.webp
  alt: 'PRO8: a black panel with thin white outlines around the oscillator, filter, LFO, amplifier and arpeggiator sections, and a red patch display'
  source: 'Image: mtzvfilm'
  permission: official source, https://github.com/mtzvfilm/PRO8, downloaded 2027-01-01
demos: []
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/mtzvfilm/PRO8/issues
  channels:
  - label: Instagram
    url: https://instagram.com/mtzv_film
used_by: []
---

## Summary
PRO8 is an 8-voice polysynth plug-in modelled on a Behringer PRO-800, measured part by part against a real one. It adds an arpeggiator, chorus, delay and reverb, and comes with 100 patches. Useful if you own the hardware and want it in your DAW, or just want that sound.
