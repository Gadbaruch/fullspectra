---
schema_version: 14
name: Synth1X
slug: synth1x
developer: Yasuyuki Baba
category: instruments/synths/analog-style
platforms:
- macOS
- Windows
- Linux
platforms_note: Windows 64-bit, macOS 13+ on Apple silicon only, Linux x86-64 (experimental) · AU on Mac only
formats:
- VST3
- AU
- CLAP
- Standalone
price_usd: 0
price_model: open-source
price_note: Free and open source (GPL-3.0 or later)
difficulty: intermediate
difficulty_reason: 'A familiar two-oscillator layout, but it opens empty: bring your own patches.'
first_release: 2026-11
first_release_confidence: high
last_update: 2026-12
last_update_note: v0.2.8, 24 December 2026 (GitHub releases)
added: &id001 2027-01-01
peers_checked: 2027-01-02
keywords:
- k: vintage
  why: Rebuilds the sound of Synth1, an older freeware synth.
- k: bright
  why: Hard sync, ring modulation and FM give it a sharp digital edge.
- k: lightweight
  why: No samples and no bundled patches.
differentiators:
- text: Plays patches made for Synth1, and the maker publishes side-by-side recordings of 2,000 of them to show how close it gets.
- text: Patch banks load from disk or straight from a web link, and can be refreshed when the link changes.
- text: Oversampling goes up to 16×, which softens the harsh edge of high notes.
- text: Patches can be searched, tagged, marked as favourites and compared A/B.
tags:
- emulation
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
url: https://github.com/yasuyuki-baba/synth1x
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/yasuyuki-baba/synth1x
- label: Downloads
  url: https://github.com/yasuyuki-baba/synth1x/releases
- label: Installation guide
  url: https://github.com/yasuyuki-baba/synth1x/blob/main/INSTALL.md
images:
- src: /images/tools/synth1x/ui-1.webp
  alt: 'Synth1X: a dark panel with a red header, two oscillators, a large red filter section, LFOs, arpeggiator and effects'
  source: 'Image: Yasuyuki Baba'
  permission: official source, https://github.com/yasuyuki-baba/synth1x, downloaded 2027-01-01
demos: []
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/yasuyuki-baba/synth1x/issues
used_by: []
---

## Summary
Synth1X is a virtual analog synth built to play Synth1’s huge stock of patches with the same sound. It has two oscillators and a sub, a resonant filter, an arpeggiator and effects. For anyone with old Synth1 banks who needs a current plug-in, including on Apple silicon Macs.
