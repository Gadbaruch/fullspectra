---
schema_version: 14
name: Lens
slug: auburn-sounds-lens
developer: Auburn Sounds
category: effects/dynamics/multiband
platforms:
- macOS
- Windows
- Linux
platforms_note: macOS 10.15 or later, Windows 7 or later, Ubuntu 22.04 or later · also VST2 (not on Linux) and FL Studio format (Windows) · 54 ms latency
formats:
- VST3
- AU
- AAX
- CLAP
- LV2
prices:
  - { label: "Free Edition", usd: 0 }
  - { label: "Full Edition", usd: 65.34 }
price_model: freemium
price_note: Free Edition on the same page, without the expander · Full Edition $65.34 list price (on sale at $49 in Dec 2026)
difficulty: intermediate
difficulty_reason: Presets give a quick start, but threshold curves, two EQs and an expander take some mixing knowledge.
first_release: 2022-09
first_release_confidence: high
last_update: 2026-02
last_update_note: 'Version 1.4 (11 Feb 2026, Auburn Sounds blog): mouse wheel support, larger interface, fixes'
added: 2026-12-24
peers_checked: 2026-12-30
differentiators:
- text: Works in 18 to 64 bands, chosen with a Selectivity control, instead of a few bands split by crossovers.
- text: Two mirrored EQs, one feeding the detector and one on the output, can be moved together to shift between compression and plain EQ.
- text: The free edition keeps the whole compressor and both EQs; the paid one adds the expander.
- text: The expander has a relative mode that follows local energy instead of a fixed threshold, to clear quiet parts masked by louder ones.
keywords:
- k: transparent
  why: Compresses in the spectral domain, with no crossover filters between bands.
- k: detailed
  why: Up to 64 bands, plus sidechain and output EQ curves drawn point by point.
- k: automatic
  why: 'The maker calls it an automatic balancer: its default curve evens out the spectrum on its own.'
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-24
url: https://www.auburnsounds.com/products/Lens.html
stores:
- label: itch.io
  url: https://auburnsounds.itch.io/lens
links:
- label: Developer
  url: https://www.auburnsounds.com/products/Lens.html
- label: User's guide (PDF)
  url: https://www.auburnsounds.com/downloads/Lens%20User's%20Guide.pdf
- label: Release post
  url: https://www.auburnsounds.com/blog/Introducing-Lens.html
images:
- src: /images/tools/auburn-sounds-lens/interface.webp
  alt: 'Lens interface: compressor and expander knobs either side of a gain curve, with sidechain EQ and output EQ displays below'
  source: 'Image: Auburn Sounds'
  permission: official site, https://www.auburnsounds.com/products/Lens.html, downloaded 2026-12-24
demos:
- title: Introducing LENS
  youtube_id: z_F1uv_pzy8
  source: Auburn Sounds (YouTube)
  official: true
- title: Auburn Sounds releases Lens - Spectral Multi-band Compander (incl. Free Compressor)
  youtube_id: oQhFcozE97Q
  source: MusicGearz (YouTube)
  official: false
- title: Auburn Sounds Lens Compressor "FREE"
  youtube_id: rIaEsnAkbO8
  source: CROSSBEATS MUSIC PRODUCTION (YouTube)
  official: false
- title: '[Demo] Auburn Sounds - Lens'
  youtube_id: H-urA7nuGvg
  source: Chester Park (YouTube)
  official: false
mentions:
- outlet: Sonic State
  title: New Spectral Dynamics Processing Plug-In
  url: https://sonicstate.com/amped/2022/09/07/new-spectral-dynamics-processing-plug-in/
  date: 2022-09
  note: Launch news with the maker's account of how the design came about.
community:
  channels:
  - label: Facebook
    url: https://www.facebook.com/AuburnSounds/
  - label: Instagram
    url: https://www.instagram.com/auburnsounds/
used_by: []
---

## Summary
Lens is a multiband compressor and expander that splits the sound into as many as 64 narrow bands and controls each one, with a sidechain EQ and an output EQ drawn over the same spectrum. It was designed for the master bus and is also used on vocals and problem recordings. It suits mixers who want to even out a whole mix or a single track, at the cost of some CPU and 54 ms of latency.
