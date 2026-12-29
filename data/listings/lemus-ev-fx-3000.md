---
schema_version: 14
name: "ev-fx-3000"
slug: lemus-ev-fx-3000
developer: "Lemus"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 11+ (Universal) · Windows 10+ · Linux x64, also LV2 · beta · unsigned: macOS and Windows warn at install"
formats: [VST3, AU, LV2]
price_usd: 0
price_model: open-source
price_note: "Free download, no account · needs ROM files from the original unit, which are not included · source code under GNU AGPLv3"
difficulty: advanced
difficulty_reason: "You supply the ROM files yourself, then work the unit’s own menus with a keypad, soft keys and one knob."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 0.1.2, 28 December 2026 (GitHub)"
added: 2026-12-28
peers_checked: 2026-12-29
keywords:
  - k: vintage
    why: "Models the 1989 Eventide H3000."
  - k: hardware-like
    why: "Keeps the front panel, keypad, soft keys and text display."
  - k: detailed
    why: "Hundreds of numbered programs, each with pages of parameters."
differentiators:
  - text: "Runs the Eventide H3000-SE’s own operating system and algorithms on emulated chips, so the original manual applies."
  - text: "Programs load by number from a keypad, from pitch shifts such as 100 Diatonic Shift to rooms, flanges and long delays."
  - text: "Passes the sound straight through until you add the unit’s ROM files, because its programs and algorithms live in them."
  - text: "The maker measured it against recordings of a real H3000 D/SE and lists nine places where it still differs."
tags: [emulation, open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-28
url: https://lemusdev.org/ev-fx-3000/
stores: []
links:
  - label: "Developer"
    url: https://lemusdev.org/ev-fx-3000/
  - label: "User guide"
    url: https://lemusdev.org/ev-fx-3000/guide/
  - label: "Source code (GitHub)"
    url: https://github.com/lemus-dev/lemus
images:
  - src: /images/tools/lemus-ev-fx-3000/ui.webp
    alt: "ev-fx-3000: a grey rack unit with a green text display, four soft keys, a large knob and a number keypad"
    source: "Image: Lemus"
    permission: "official site, https://lemusdev.org/ev-fx-3000/, downloaded 2026-12-28"
demos: []
mentions: []
community:
  places:
    - type: Forum
      status: official
      url: https://lemus.discourse.group
      note: "Lemus forum, linked from lemusdev.org"
used_by: []
---

## Summary
A free emulation of the Eventide H3000-SE, a studio effects unit from 1989 known for pitch shifting, delays and reverbs. The original software runs on emulated processors, behind models of the converters and analogue stages. For producers and engineers who can supply its ROM files.
