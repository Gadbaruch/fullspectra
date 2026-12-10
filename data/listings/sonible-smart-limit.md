---
schema_version: 13
name: "smart:limit"
slug: sonible-smart-limit
developer: sonible
developer_note: "sonible, maker of the smart: range of AI-assisted mixing plug-ins"
category: utilities/mastering-assistants
platforms: [macOS, Windows]
platforms_note: "macOS 10.14 or later (Apple Silicon native; VST, VST3, AU, AAX) · Windows 10 64-bit (VST, VST3, AAX) · 4 GB RAM, OpenGL 3.2+ · machine-based or iLok authorisation · 44.1 to 192 kHz"
formats: [VST3, AU, AAX]
price_usd: 129
price_eur: 129
price_model: paid
price_note: "€129 / $129 on the official site (9 Dec 2026, USD via the site's currency switch) · also in sonible's Dynamics Bundle (€179) and smart:bundle (€399) · free trial"
difficulty: beginner
difficulty_reason: "Pick a genre profile or reference, let it learn and check the hints; the style, saturation and balance controls are optional."
first_release: "2021-12"
first_release_confidence: high
last_update: "2023"
last_update_note: "Latest version 1.2.0 (official changelog, undated); the earlier 1.1.5 fixed a macOS Sonoma issue, so 1.2.0 dates from late 2023 or later; release reported by KVR on 13 Dec 2021 (search result)"
added: 2026-12-09
differentiators:
  - text: "A single AI-assisted limiter rather than a full mastering chain: it learns limiter settings from a genre profile or a reference track."
    vs: &peers [bandlab-mastering, brainworx-bx-mastering-studio, emastered, future-moments-audiomaster, ik-multimedia-master-match, izotope-ozone, landr-mastering-plugin, masterchannel, mastering-the-mix-faster-master, matchering, musik-hack-master-plan-2, waves-online-mastering]
  - text: "Instant Impact Prediction updates the loudness readings when you change a setting, without replaying the whole track."
    vs: *peers
  - text: "Interactive Quality Check hints point out when a track misses the loudness and dynamics targets of streaming platforms or broadcast standards."
    vs: *peers
keywords:
  - k: automatic
    why: "It analyses the signal and sets the limiter's parameters itself in a few seconds."
  - k: transparent
    why: "sonible aims it at 'transparent loudness' that keeps the mix's dynamics."
  - k: detailed
    why: "Meters show LUFS (integrated, short-term, momentary), loudness range, dynamics, true peak and gain reduction."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.sonible.com/products/smartlimit/
stores: []
links:
  - label: "Developer"
    url: https://www.sonible.com/products/smartlimit/
images:
  - src: /images/tools/sonible-smart-limit/ui-1.webp
    alt: "smart:limit window: a gain-reduction waveform display with the limit line, a loudness monitoring panel set to a -14 LUFS Spotify target, meters on the right and Style, Saturation, Balance and Bass Control dials"
    source: "Image: sonible"
    permission: "official site, https://www.sonible.com/products/smartlimit/ (smartLimit_product-image.png), downloaded 2026-12-09; cropped to the interface"
demos:
  - title: "Publishing-ready songs with the content-aware limiter | smart:limit"
    youtube_id: "Lrm0suBNqm0"
    source: "sonible (YouTube)"
    official: true
  - title: "Sonible smart:limit - Can An AI Limiter Ever Deliver?"
    youtube_id: "7LD97AsNcE4"
    source: "Production Expert (YouTube)"
    official: false
  - title: "BETTER than FABFILTER? || Sonible Smart:Limit"
    youtube_id: "1u99ZzvBYqg"
    source: "White Sea Studio (YouTube)"
    official: false
  - title: "Sonible - smart:limit - Mixing With Mike Plugin of the Week"
    youtube_id: "JUE_ssJ9Rlk"
    source: "Mixing With Mike (YouTube)"
    official: false
  - title: "The New King Of Mastering Limiters? How To Master Your Song With Sonible Smart:Limit"
    youtube_id: "qWEK6Du6vHg"
    source: "MixbusTv (YouTube)"
    official: false
  - title: "Can smart:limit DESTROY landr and others??? | SPLmixing.com"
    youtube_id: "aOHiepwH0u4"
    source: "Mix Artistry Official (YouTube)"
    official: false
mentions:
  - outlet: KVR Audio
    title: "sonible releases smart:limit intelligent true-peak limiter with intro offer"
    url: https://www.kvraudio.com/news/sonible-releases-smart-limit-intelligent-true-peak-limiter-with-intro-offer-53637
    date: "2021-12-13"
    note: "Release news with the introductory price."
  - outlet: MusicRadar
    title: "Sonible’s smart:limit plugin promises instant, automatic loudness - without sacrificing dynamics"
    url: https://www.musicradar.com/news/sonible-smart-limit-loudness-plugin
    date: "2021-12-14"
    note: "Release news."
  - outlet: Mix
    title: "Sonible smart:limit: A Real-World Review"
    url: https://www.mixonline.com/technology/reviews/plug-ins/sonible-smartlimit-a-real-world-review
    note: "Mike Levine's hands-on review; notes the meters follow parameter changes in real time."
community:
  places:
    - type: Forum
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@SonibleCom
used_by: []
---

## Summary
A limiter plug-in for the end of a mix or master that sets itself up. You choose a genre profile or load a reference track, let it listen to the track, and it picks limiter settings that reach loudness while keeping dynamics; you can then adjust style (soft to hard), saturation, spectral balance and bass. Detailed meters show loudness, loudness range, dynamics and true peak against publishing targets such as streaming platforms, with Quality Check hints when something is off. It suits producers and mix engineers who want a fast, guided final limiter and loudness check.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- loudness (not in the Feels list)

## Missing / to check
- Date of version 1.2.0 not shown on the changelog.
- Could also fit under Effects › Dynamics; filed here because sonible sells it on AI-guided loudness targets for publishing.
- Mix title from search results; a Production Expert article couldn't be confirmed (the Production Expert video is in demos). Resolution magazine (Mar-Apr 2022) also reviewed it; not read.
- The product video and some frames show a person; not used as images.
- No sourced famous use found.

## History
- 2026-12-09 created and published by agent (batch 15B), requested by Gad; filed under Utilities › Mastering assistants: sonible describes "AI-powered parametrization for confident limiting" that "guides you towards hitting the safe zone requirements of streaming platforms or loudness standards". Facts from sonible.com (product page, specs, changelog, currency-switched price), search results and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peer `landr-mastering-plugin-pro` after merging main: still hold, `vs` updated (Claude).
- 2026-12-10 audit: `landr-mastering-plugin-pro` removed from `vs` (duplicate of `landr-mastering-plugin`, merged) (Claude).
