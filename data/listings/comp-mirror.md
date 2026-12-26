---
schema_version: 14
name: "Comp Mirror"
slug: comp-mirror
developer: "tokyomeltdown"
category: utilities/metering-analysis
platforms: [macOS]
platforms_note: "macOS 12 or later, Apple silicon and Intel · signed and notarized"
formats: [VST3, AU, AAX]
price_usd: 29
price_model: paid
price_note: "One-time licence for up to 5 Macs, from the developer's site, 24 Dec 2026 · 14-day trial with no account"
difficulty: intermediate
difficulty_reason: "Setup is one plug-in before and one after, but reading the graphs takes some knowledge of compression."
first_release: "2026-11"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.1.1, 12 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-26
keywords:
  - k: "visual"
    why: "Draws gain reduction over time and the shape of a typical hit."
  - k: "transparent"
    why: "Passes the audio through as it came, with no added latency."
  - k: "detailed"
    why: "Lines up the last eight hits to show how the compressor grabs and lets go."
differentiators:
  - text: "Measures a compressor’s gain reduction from the sound before and after it, so compressors with no meter of their own show up the same way."
  - text: "Lines up the last eight hits and draws their typical shape: how fast the compressor grabs, how far it goes and how it lets go."
  - text: "Puts numbers on the compression, including average gain reduction, the change in crest and the reduction per hit."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://tokyomeltdown.github.io/comp-mirror/
stores:
  - label: "Gumroad"
    url: "https://tokyomeltdown.gumroad.com/l/compmirror"
links:
  - label: "Developer"
    url: "https://tokyomeltdown.github.io/comp-mirror/"
  - label: "Release notes"
    url: "https://github.com/tokyomeltdown/comp-mirror/releases"
images:
  - src: "/images/tools/comp-mirror/ui.webp"
    alt: "Comp Mirror: gain reduction over the last four seconds, before and after levels, and the typical shape of the last eight hits"
    source: "Image: tokyomeltdown"
    permission: "official site, https://tokyomeltdown.github.io/comp-mirror/, downloaded 2026-12-24"
demos: []
mentions: []
used_by: []
---

## Summary
Comp Mirror shows what a compressor does to each hit. One copy goes before the compressor and one after, and it draws the gain reduction it measures between them. It’s for people who mix on a Mac and want to see how attack, depth and release behave, whichever compressor they use.
