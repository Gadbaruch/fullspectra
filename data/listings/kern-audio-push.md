---
schema_version: 14
name: PUSH
slug: kern-audio-push
developer: KERN Audio
category: effects/dynamics
platforms:
  - macOS
  - Windows
platforms_note: One licence covers Mac and Windows · no iLok, offline licence
formats:
  - VST3
  - AU
  - AAX
  - Standalone
price_usd: 29
price_model: paid
price_note: $29 on the maker's page (19 Dec 2026) · free demo with no time limit fades the audio out every 45 seconds · also in the five-plugin KERN bundle ($79)
difficulty: intermediate
difficulty_reason: Four knobs and three characters; knowing when per-band compression helps takes some mixing experience.
first_release: 2026-05
first_release_confidence: high
last_update: 2026-12
last_update_note: v1.3.0, 7 Dec 2026, from the maker's changelog
added: 2026-12-19
keywords:
  - k: transparent
    why: Gain is applied to the spectrum's magnitude only, so phase is left alone.
  - k: detailed
    why: The DRIFT character lifts room tone, tails and air band by band.
  - k: minimal
    why: Four knobs, two toggles and a character switch.
differentiators:
  - text: "The most bands in this category: compresses 40 bands spaced on the ERB scale of human hearing, changing only magnitude, not phase."
  - text: "Three characters with different gain computers: SETTLE for bus glue, TIGHT for transients and DRIFT for upward compression."
  - text: "Meant to sit before your usual compressor, as a per-band stage your broadband compressor can't reach."
  - text: "Drag dots on the spectrum to set where it compresses hardest; an external sidechain is analysed across all 40 bands."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-19
url: https://kernaudio.io/push
stores:
  - label: Plugin Boutique
    url: https://www.pluginboutique.com/products/17610-PUSH
links:
  - label: Developer
    url: https://kernaudio.io/push
  - label: Changelog
    url: https://kernaudio.io/changelog
  - label: KERN bundle
    url: https://kernaudio.io/bundle
images:
  - src: /images/tools/kern-audio-push/ui-2.webp
    alt: PUSH on a master bus preset, showing the Live button next to the three character buttons
    source: "Image: KERN Audio"
    permission: official product page, https://kernaudio.io/push, downloaded 2026-12-19
  - src: /images/tools/kern-audio-push/ui-1.webp
    alt: PUSH in SETTLE mode, with the 40-band gain-reduction display, sensitivity dots, and Amount, Speed, Focus and Mix knobs (an earlier build marked beta)
    source: "Image: KERN Audio"
    permission: official product page, https://kernaudio.io/push, downloaded 2026-12-19
demos: []
mentions:
  - outlet: Rekkerd.org
    title: Kern Audio releases Push compressor effect plugin (VST3/AU)
    url: https://rekkerd.org/kern-audio-releases-push-compressor-effect-plugin-vst3-au/
    date: 2026-05
    note: Launch news on the three characters and the 40-band design.
community:
  channels:
    - label: YouTube
      url: https://www.youtube.com/@kernaudioio
used_by: []
peers_checked: 2026-12-22
---

## Summary
PUSH is a spectral compressor plug-in. It splits the sound into 40 bands that follow how the ear hears and compresses each one on its own, in one of three characters: gentle bus glue, transient control or upward lift of quiet detail. It's for mixers who want per-band dynamics before their regular compressor.
