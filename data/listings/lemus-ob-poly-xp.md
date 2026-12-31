---
schema_version: 14
name: ob-poly-xp
slug: lemus-ob-poly-xp
developer: Lemus
category: instruments/synths/analog-style
platforms:
- macOS
- Windows
- Linux
platforms_note: 'macOS 11+ (Universal) · Windows 10+ · Linux x64, also LV2 · beta · unsigned: macOS and Windows warn at install'
formats:
- VST3
- AU
- LV2
- Standalone
price_usd: 0
price_model: open-source
price_note: Free download, no account · needs six ROM files from the original unit, which are not included · source code under GNU AGPLv3
difficulty: advanced
difficulty_reason: You supply the ROM files yourself, and patches are edited through the Xpander’s menu pages.
first_release: 2026-11
first_release_confidence: high
last_update: 2026-12
last_update_note: Version 0.1.6, 28 December 2026 (GitHub)
added: 2026-12-28
keywords:
- k: vintage
  why: Models the 1984 Oberheim Xpander.
- k: modular
  why: Many modulation sources can be routed to many places, set from its own page.
- k: hardware-like
  why: Keeps the original panel, displays and page buttons.
differentiators:
- text: Runs both of the Xpander’s original programs, so its pages, patches and MIDI behave as on the hardware.
- text: Models the 15 filter modes and the FM paths of the Xpander’s voice boards part by part.
- text: Six voices, each with its own output next to the main outputs.
- text: Silent until you add the Xpander’s six ROM files; the factory patches are a separate, optional file.
tags:
- emulation
- open-source
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-28
url: https://lemusdev.org/ob-poly-xp/
stores: []
links:
- label: Developer
  url: https://lemusdev.org/ob-poly-xp/
- label: User guide
  url: https://lemusdev.org/ob-poly-xp/guide/
- label: Source code (GitHub)
  url: https://github.com/lemus-dev/lemus
images:
- src: /images/tools/lemus-ob-poly-xp/ui.webp
  alt: 'ob-poly-xp: a dark grey panel with green displays, six knobs and a printed signal-flow diagram'
  source: 'Image: Lemus'
  permission: official site, https://lemusdev.org/ob-poly-xp/, downloaded 2026-12-28
demos: []
mentions: []
community:
  places:
  - type: Forum
    status: official
    url: https://lemus.discourse.group
    note: Lemus forum, linked from lemusdev.org
used_by: []
peers_checked: 2026-12-31
---

## Summary
A free emulation of the Oberheim Xpander, a six-voice analogue synth module from 1984. The original firmware runs on emulated processors and drives circuit models of the six voices. For sound designers who want the Xpander’s filter modes and deep modulation, and can supply its ROM files.
