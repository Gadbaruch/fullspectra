---
schema_version: 14
name: "OpenStudio"
slug: openstudio
developer: "OpenStudio project"
category: workstations/full-daws
platforms: [macOS, Windows, Linux]
platforms_note: "Mac (.dmg), Windows and Linux (AppImage, .deb) · hosts VST3, with newer CLAP and LV2 support"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (AGPL-3.0); the AI models are optional downloads with their own licences"
licence: "AGPL-3.0"
difficulty: advanced
difficulty_reason: "A full recording and mixing setup, with AI tools that need their own downloads."
first_release: "2026-04"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v0.1.10, 30 December 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2026-12-30
keywords:
  - k: detailed
    why: "Razor edits, takes, routing matrix and a scripting language."
  - k: automatic
    why: "Optional models make clips, split stems and turn audio into MIDI."
  - k: visual
    why: "Sung notes show as blobs you can drag."
differentiators:
  - text: "Has a guitar and bass rack for Neural Amp Modeler captures, with pedals, cabinets and effects around them."
  - text: "Makes and extends clips on the timeline with optional local models, such as ACE-Step and Stable Audio 3."
  - text: "Draws sung notes as blobs you can move, with separate tools for drift and vibrato."
  - text: "Scripted in Lua, and runs JSFX script effects."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://openstudio.org.in/
stores: []
links:
  - label: "Developer"
    url: https://openstudio.org.in/
  - label: "Source code (GitHub)"
    url: https://github.com/sdevil7th/OpenStudio
images:
  - src: /images/tools/openstudio/ui.webp
    alt: "OpenStudio: drum, bass and MIDI tracks on a timeline with the mixer below"
    source: "Image: OpenStudio project"
    permission: "official GitHub repository, https://github.com/sdevil7th/OpenStudio (store gallery picture), 2026-12-30"
demos: []
mentions: []
used_by: []
---

## Summary
A multitrack DAW for recording, MIDI, mixing and export. It hosts plug-ins and adds built-in effects, a guitar rack, pitch editing and optional AI tools that run on your own computer. For people who want recording and AI helpers in one open project.
