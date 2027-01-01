---
schema_version: 14
name: "Box4"
slug: box4
developer: "60cycle"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 10.15 or later · Windows 10 or 11 · Linux x86-64 · not signed, so macOS needs one Terminal command · needs firmware read from your own pedal"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0 code, builds under AGPL-3.0) on GitHub · you supply the pedal’s firmware yourself"
difficulty: advanced
difficulty_reason: "The controls are a pedal’s, but first you need the firmware read from your pedal’s chip."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.5.4, 30 December 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2027-01-01
keywords:
  - k: hardware-like
    why: "Same knobs, footswitches and presets as the pedals."
  - k: vintage
    why: "Runs the code of classic 4-button stompboxes."
  - k: hands-on
    why: "One selector, a few knobs and an on-screen expression pedal."
differentiators:
  - text: "Runs the original firmware of three Line 6 pedals: the DL4 delay, MM4 modulation and FM4 filter."
  - text: "Includes the DL4’s Loop Sampler, with overdub, half speed and reverse."
  - text: "An expression pedal blends between two settings of every knob, by mouse, MIDI or automation."
  - text: "Contains no firmware: it accepts only exact copies read from the chip of each pedal."
tags: [emulation]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/60cycle/box4
stores: []
links:
  - label: "Developer"
    url: https://github.com/60cycle/box4
  - label: "Releases"
    url: https://github.com/60cycle/box4/releases
images:
  - src: /images/tools/box4/ui.webp
    alt: "Box4 showing the green delay pedal: model selector, five knobs, four footswitches and an expression pedal"
    source: "Image: 60cycle"
    permission: "official GitHub repository, https://github.com/60cycle/box4, 2026-12-30"
  - src: /images/tools/box4/filter.webp
    alt: "Box4 showing the purple filter pedal"
    source: "Image: 60cycle"
    permission: "official GitHub repository, https://github.com/60cycle/box4, 2026-12-30"
demos: []
mentions: []
community: {"places": [], "channels": []}
used_by: []
---

## Summary
A plug-in that behaves as three classic Line 6 stompboxes: a delay, a modulation and a filter pedal. It runs the pedals’ own program on emulated chips instead of modelling the sound, so you need the firmware from a pedal you own. For guitarists and producers who want those pedals inside a project.
