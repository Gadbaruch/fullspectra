---
schema_version: 14
name: Integer
slug: sinevibes-integer
developer: Sinevibes
category: effects/delay
platforms:
  - macOS
  - Windows
  - Linux
formats:
  - VST3
  - AU
  - AAX
price_usd: 29
price_model: paid
price_note: $29 on Sinevibes' product page (15 Dec 2026) · free demo version · versions for KORG synths are sold separately
difficulty: intermediate
difficulty_reason: One screen of knobs, but buffer size, clock speed and feedback affect each other.
first_release: 2024-03
first_release_confidence: high
last_update: 2026-01
last_update_note: v1.0.2, 15 Jan 2026 (Sinevibes' updates page)
differentiators:
  - text: Changes delay time by speeding up or slowing down its sample clock, so longer delays get rougher and lower in resolution.
  - text: You choose the buffer size and one of four output qualities, which takes the same delay from clean to crushed.
  - text: Feedback runs up to 200%, positive or negative, into a limiter, so loops can sustain as drones without overloading.
  - text: Short times turn it into a chorus, flanger or sample-rate crusher, with a sine modulator that can drift at random and spread in stereo.
keywords:
  - k: gritty
    why: Low clock speeds audibly reduce the sample rate.
  - k: lo-fi
    why: The Vintage quality mode and small buffers degrade the repeats.
  - k: experimental
    why: It follows the idea of analog delay chips without copying a unit.
  - k: evolving
    why: Endless feedback and drifting modulation keep loops changing.
tags: []
industry_use: none found
url: https://www.sinevibes.com/integer/
stores: []
links:
  - label: Developer
    url: https://www.sinevibes.com/integer/
images:
  - src: /images/tools/sinevibes-integer/interface.webp
    alt: "Integer: a field of blue dots showing the buffer above knobs for time, buffer size, filters, quality, feedback, modulation and mix"
    source: "Image: Sinevibes"
    permission: official site, https://www.sinevibes.com/integer/, 2026-12-15
demos:
  - title: Sinevibes Integer – acoustic drums (Elektron Digitakt)
    youtube_id: DAILsAPq480
    source: Sinevibes (YouTube)
    official: true
  - title: Extreme drum loop manipulation with Cache, Cluster and Integer plugins by Sinevibes
    youtube_id: QtzhOu1CwVo
    source: Sinevibes (YouTube)
    official: true
  - title: Sinevibes Integer - demos with CDM preset pack
    youtube_id: 058QwAOWqWQ
    source: cdmtv (YouTube)
    official: false
  - title: Integer Digital Analog Buffer Device by Sinevibes (No Talking)
    youtube_id: bqRriufC5dg
    source: Elektronick Musick (YouTube)
    official: false
  - title: Sinevibes Integer (official review in Spanish)
    youtube_id: URdOMEU3QYI
    source: Alonso Ararat (YouTube)
    official: false
mentions:
  - outlet: CDM
    title: "Digital-analog delay, unchained: Sinevibes Integer (and free presets)"
    url: https://cdm.link/2024/03/sinevibes-integer-and-free-presets
    date: 2024-03
    note: Hands-on look at launch, with a free set of CDM presets.
  - outlet: CDM
    title: Sinevibes’ “digital-analog” buffer delay Integer is now on KORG hardware
    url: https://cdm.link/sinevibes-integer-for-korg/
    date: 2025-03
    note: On the separate version for KORG synths, with the maker explaining how the delay works.
community:
  sentiment: On KVR's forum, users like its sample-rate reduction and chorus sounds; one found it less exact than the BBD emulation they were after.
used_by: []
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-15
added: 2026-12-15
peers_checked: 2026-12-19
---

## Summary
A delay built on the idea behind analog bucket-brigade chips: a fixed buffer whose clock speeds up and slows down to set the delay time. Because the clock also sets the resolution, the same controls reach clean echoes, choruses, crushed repeats and endless loops. It is for sound designers and producers who want a delay that changes the sound, not just repeats it.
