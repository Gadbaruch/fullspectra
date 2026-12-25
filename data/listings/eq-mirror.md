---
schema_version: 14
name: "EQ Mirror"
slug: eq-mirror
developer: "tokyomeltdown"
category: utilities/metering-analysis
platforms: [macOS]
platforms_note: "macOS 12 or later, Apple silicon and Intel · signed and notarized · the Dock loads AU and VST3 EQs"
formats: [VST3, AU, AAX]
price_usd: 29
price_model: paid
price_note: "One-time licence for up to 5 Macs, covering EQ Mirror and EQ Mirror Dock, from the developer's site, 24 Dec 2026 · 14-day trial with no account"
difficulty: beginner
difficulty_reason: "One plug-in before your EQ and one after, then you read the curve."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 2.2.1, 12 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-25
keywords:
  - k: "visual"
    why: "Draws the EQ curve over the sound going through it."
  - k: "transparent"
    why: "The before-and-after pair never changes the audio."
  - k: "minimal"
    why: "One graph, with the level and frequency marked on the curve."
differentiators:
  - text: "Shows the curve an EQ is really applying, measured from the sound before and after it, rather than the spectrum of your mix."
  - text: "When left and right, or mid and side, are treated differently, the curve opens into a band and says which."
  - text: "EQ Mirror Dock, on the same licence, loads an AU or VST3 EQ inside itself and follows its knobs even with the transport stopped."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://tokyomeltdown.github.io/eq-mirror/
stores:
  - label: "Gumroad"
    url: "https://tokyomeltdown.gumroad.com/l/eqmirror"
links:
  - label: "Developer"
    url: "https://tokyomeltdown.github.io/eq-mirror/"
  - label: "Release notes"
    url: "https://github.com/tokyomeltdown/eq-mirror/releases"
images:
  - src: "/images/tools/eq-mirror/ui.webp"
    alt: "EQ Mirror: a measured EQ curve with a 3.5 dB boost near 1 kHz, over the spectrum of the sound"
    source: "Image: tokyomeltdown"
    permission: "official site, https://tokyomeltdown.github.io/eq-mirror/, downloaded 2026-12-24"
  - src: "/images/tools/eq-mirror/dock.webp"
    alt: "EQ Mirror Dock: the measured curve above an analog-style EQ with low, mid and high knobs"
    source: "Image: tokyomeltdown"
    permission: "official site, https://tokyomeltdown.github.io/eq-mirror/, downloaded 2026-12-24"
demos:
  - title: "EQ Mirror Dock — load your EQ, watch its curve (EQ Mirror 2.0)"
    youtube_id: "iZ2mZ0I5YVU"
    source: "tokyomeltdown (YouTube)"
    official: true
mentions: []
used_by: []
---

## Summary
EQ Mirror measures what an equalizer does to your sound. Put one copy before your EQ and one after, and it draws the curve being applied, which is useful with analog-style EQs whose knobs show no curve. It’s for people who mix on a Mac and want to learn how their EQs behave.
