---
schema_version: 14
name: "MFP (Music For Programmers)"
slug: mfp
developer: "Bill Gribble"
category: workstations/modular-patching
platforms: [Linux]
platforms_note: "Linux only; the installer is for 64-bit Intel/AMD, other machines build from source · uses JACK for audio"
formats: [Standalone, LV2]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-2.0)"
licence: "GPL-2.0"
difficulty: expert
difficulty_reason: "You patch and write Python, and the documentation is still being written."
first_release: "2013"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v0.8.6.1, 5 November 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2027-01-01
keywords:
  - k: modular
    why: "You connect boxes to build a program."
  - k: low-level
    why: "Down to messages, buffers and signal maths."
  - k: live
    why: "Code inside a running patch can be changed."
  - k: experimental
    why: "A long-running solo project, not yet at 1.0."
differentiators:
  - text: "Messages between boxes are Python data, and any box can carry your own Python code."
  - text: "Write Faust code inside a patch and it becomes a working audio processor."
  - text: "Patches can be built from the keyboard alone, with single-key commands."
  - text: "A patch can be saved as an LV2 plug-in and opened in another host."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/bgribble/mfp
stores: []
links:
  - label: "Developer"
    url: https://github.com/bgribble/mfp
  - label: "Releases"
    url: https://github.com/bgribble/mfp/releases
images:
  - src: /images/tools/mfp/ui.webp
    alt: "MFP with a MIDI patch on a grey grid, settings on the right and a log below"
    source: "Image: Bill Gribble"
    permission: "official GitHub repository, https://github.com/bgribble/mfp, 2026-12-30, placed on a plain background"
  - src: /images/tools/mfp/python.webp
    alt: "A small MFP patch beside its Python code editor"
    source: "Image: Bill Gribble"
    permission: "official GitHub repository, https://github.com/bgribble/mfp, 2026-12-30"
demos:
  - title: "MFP: Extending with Python and Faust"
    youtube_id: "1bIXcOFw4t0"
    source: "Bill Gribble (YouTube)"
    official: true
  - title: "MFP update: Dear Imgui UI (WIP)"
    youtube_id: "4Q14GiwKx6k"
    source: "Bill Gribble (YouTube)"
    official: true
mentions: []
used_by: []
---

## Summary
A visual patching environment in the spirit of Pure Data and Max, built around Python. You wire boxes together to make synths, loopers and tools, and drop into Python or Faust code when a box can’t do the job. For Linux users who already program.
