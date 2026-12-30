---
schema_version: 14
name: "CHECK"
slug: kern-audio-check
developer: "KERN Audio"
category: utilities/metering-analysis
platforms: [macOS, Windows]
platforms_note: "macOS 10.13 or later (Intel) or 11 or later (Apple silicon) · Windows 10 or later, 64-bit"
formats: [VST3, AU, AAX, Standalone]
price_usd: 0
price_model: free
price_note: "Free on the maker’s page, no account needed (29 Dec 2026)"
difficulty: beginner
difficulty_reason: "Green is safe, red cancels; one score sums it up."
first_release: "2026-03"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v1.5.0, 27 Dec 2026, from the maker’s changelog"
added: 2026-12-29
peers_checked: 2026-12-31
keywords:
  - k: visual
    why: "A coloured curve shows where the mix survives in mono."
  - k: educational
    why: "Names the problem frequency and a common cause."
  - k: real-time
    why: "The curve and score move as the track plays."
differentiators:
  - text: "Shows mono compatibility as a curve across 40 frequency bands, where a normal correlation meter gives one number."
  - text: "Gives a single score that can count the bass more heavily, since that is where mono playback loses most."
  - text: "Names the frequency that cancels and suggests a likely cause, such as a kick and bass out of phase."
  - text: "Free, with Mono and Side buttons that let you hear what is lost; otherwise the audio passes through unchanged."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-29
url: https://kernaudio.io/check
stores:
  - label: "Plugin Boutique"
    url: https://www.pluginboutique.com/product/3-Studio-Tools/95-Referencing-Tools/17325-CHECK
links:
  - label: "Developer"
    url: https://kernaudio.io/check
  - label: "Documentation"
    url: https://kernaudio.io/check/docs
  - label: "Changelog"
    url: https://kernaudio.io/changelog
images:
  - src: /images/tools/kern-audio-check/ui.webp
    alt: "CHECK: a green correlation curve across the spectrum over green, amber and red zones, with a 94% mono safe score and four knobs below"
    source: "Image: KERN Audio"
    permission: "official site, https://kernaudio.io/check, downloaded 2026-12-29"
demos:
  - title: "This FREE Plugin Fixes Your Mix Instantly (Most Producers Ignore This)"
    youtube_id: "DvMP_rGMBgw"
    source: "CoinxDaProducer (YouTube)"
    official: false
  - title: "This Mono Compatibility Analyzer Is FREE 🎛️ Check by KERN"
    youtube_id: "jGucB-gJfdc"
    source: "Free VST Plugins (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Get Check, a spectral mono-compatibility analyzer by KERN, for FREE!"
    url: https://bedroomproducersblog.com/2026/03/16/kern-check/
    date: "2026-03"
    note: "Launch news."
  - outlet: "Rekkerd.org"
    title: "Kern Audio releases Smooth, Warm & Wide effect plugins (+ FREE Check)"
    url: https://rekkerd.org/kern-audio-releases-smooth-warm-wide-free-check/
    date: "2026-03"
    note: "News on the maker’s first plug-ins, with CHECK as the free one."
community:
  channels:
    - label: YouTube
      url: https://www.youtube.com/@kernaudioio
used_by: []
---

## Summary
A free meter for checking how a stereo mix holds up in mono. It draws how well left and right agree at each frequency, colours the parts that will cancel, and gives an overall score. For anyone making music that will be heard in clubs, on phones or on Bluetooth speakers.
