---
schema_version: 14
name: Degrader
slug: klevgrand-degrader
developer: Klevgrand
category: effects/lo-fi-degrade
platforms:
- macOS
- Windows
- iOS
platforms_note: macOS 10.13 or later · Windows 7 SP1 or later, 64-bit · iPad (AUv3, needs a host app)
formats:
- VST3
- AU
- AAX
- AUv3
prices:
- label: Desktop
  platforms:
  - macOS
  - Windows
  usd: 39.99
  note: plug-in
- label: iPad
  platforms:
  - iOS
  usd: 5.99
  note: App Store
price_model: paid
price_note: Desktop on sale for $19.99 on Klevgrand's site, 22 Dec 2026 · the demo is the full version with occasional dropouts
difficulty: beginner
difficulty_reason: One window with a few large knobs, and presets for old gear.
first_release: 2018-09
first_release_confidence: high
last_update: 2021-03
last_update_note: iPad 1.0.3 (March 2021, App Store); desktop is at 1.0.6, undated
keywords:
- k: lo-fi
  why: Lowers the sample rate and bit depth on purpose.
- k: gritty
  why: Goes down to 3 bits, with saturation on top.
- k: vintage
  why: Presets imitate old digital gear.
peers_checked: 2026-12-24
differentiators:
- text: Resamples anywhere from 250 Hz to 96 kHz, with a jitter control that makes the rate unsteady.
- text: Separate low-pass filters before and after the resampler, each with three settings, decide how much aliasing gets through.
- text: Neighbouring knobs can be linked, so one move changes jitter, sample rate, bit depth and saturation together.
- text: Also sold as an iPad AUv3 plug-in.
url: https://klevgrand.com/products/degrader
stores:
- label: App Store (iPad)
  url: https://apps.apple.com/us/app/degrader/id1398817871
- label: Plugin Boutique
  url: https://www.pluginboutique.com/products/8700-Degrader
links:
- label: Developer
  url: https://klevgrand.com/products/degrader
images:
- src: /images/tools/klevgrand-degrader/ui.webp
  alt: 'Degrader interface: pre and post filter switches, a stepped waveform display, and knobs for jitter, sample rate, bit depth and saturation'
  source: 'Image: Klevgrand'
  permission: official site, https://klevgrand.com/products/degrader, downloaded 2026-12-22
demos:
- title: Degrader - Overview & Tutorial
  youtube_id: hVGk1fBtMIU
  source: Klevgrand (YouTube)
  official: true
- title: Destroying your drums with Degrader
  youtube_id: f2yfbz2XG0k
  source: Klevgrand (YouTube)
  official: true
- title: Klevgrand Degrader Review
  youtube_id: Q9kEjRcLXw0
  source: RealHomeRecording.com (YouTube)
  official: false
- title: Making Lofi Trap With Klevgrand Degrader Plugin
  youtube_id: KdmcFaJzjY8
  source: Ave Mcree (YouTube)
  official: false
mentions:
- outlet: MusicRadar
  title: Klevgrand’s new lo-fi effect plugin is positively degrading
  url: https://www.musicradar.com/news/klevgrands-new-lo-fi-effect-plugin-is-positively-degrading
  date: 2018-09
  note: Launch news with the resampling and bit-depth ranges.
community: {}
added: 2026-12-22
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-22
used_by: []
---

## Summary
Degrader lowers the quality of a sound on purpose. It combines a resampler, a bitcrusher and saturation, with filters on both sides of the resampler. It suits producers who want the sound of early samplers on drums or a mix, or sweeps that fall apart during a transition.
