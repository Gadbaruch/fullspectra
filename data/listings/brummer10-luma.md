---
schema_version: 14
name: "Luma"
slug: brummer10-luma
developer: "brummer10"
category: workstations/plugin-hosts
platforms: [Linux]
platforms_note: "Linux x86-64 · the app needs JACK; the plug-in version does not"
formats: [VST3, CLAP, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD-3-Clause) on GitHub"
difficulty: advanced
difficulty_reason: "You need to know JACK and wire the signal path yourself."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.3.0, 28 December 2026 (GitHub releases)"
added: 2026-12-30
keywords:
  - k: modular
    why: "Plug-ins are wired together in a patchbay."
  - k: lightweight
    why: "Small code base with few dependencies."
  - k: low-level
    why: "Has a terminal mode, a debug mode and a reusable host library."
differentiators:
  - text: "Loads REAPER-style JSFX effects as well as LV2, CLAP, VST3, VST2 and LADSPA plug-ins."
  - text: "Its patchbay also connects other JACK programs, not just the plug-ins inside it."
  - text: "Can run without any window, from the terminal."
  - text: "The hosting code is a small library of its own that other programs can use."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/brummer10/Luma
stores: []
links:
  - label: "Developer"
    url: https://github.com/brummer10/Luma
  - label: "Releases"
    url: https://github.com/brummer10/Luma/releases
images:
  - src: /images/tools/brummer10-luma/ui.webp
    alt: "Luma’s main window: a searchable list of LV2 plug-ins with buttons for sessions and the patchbay"
    source: "Image: brummer10"
    permission: "official GitHub repository, https://github.com/brummer10/Luma, 2026-12-30, placed on a plain background"
demos: []
mentions: []
community: {"places": [], "channels": []}
used_by: []
---

## Summary
A small plug-in host for Linux. You load effects and instruments in most Linux formats, connect them in a patchbay and save the set-up as a session. It also runs as a plug-in itself, so a whole rack can sit on one track. For Linux musicians and developers who want something compact.
