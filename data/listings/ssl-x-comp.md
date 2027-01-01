---
schema_version: 14
name: "SSL Native X-Comp"
slug: ssl-x-comp
developer: "Solid State Logic"
category: effects/dynamics/compressors
platforms: [macOS, Windows]
platforms_note: "Universal binary with native Apple silicon support (SSL) · also VST2"
formats: [VST3, AU, AAX]
price_usd: 99
price_model: paid
price_note: "$99 on SSL’s store, before tax (22 Dec 2026) · rent-to-own, or part of SSL’s plug-in subscription from $14.99 a month"
difficulty: intermediate
difficulty_reason: "Presets help, but the knee, gain limit and bleed controls expect you to know how compression works."
first_release: "2008"
first_release_confidence: high
last_update: "2026"
last_update_note: "Still sold on SSL’s store in December 2026; version and date not found; year = when it was confirmed on sale"
added: 2026-12-22
peers_checked: 2027-01-02
keywords:
  - k: "transparent"
    why: "Can hold levels without being heard, with a very soft knee."
  - k: "visual"
    why: "A compression curve and a histogram show what changes."
  - k: "aggressive"
    why: "High ratios and up to 60 dB of gain reduction can flatten a sound."
differentiators:
  - text: "Bleed controls let lows and highs pass around the compressor, and a Listen button plays only what gets through."
  - text: "A Max GR control caps the gain reduction between 20 and 60 dB, the way older optical compressors run out of range."
  - text: "A histogram compares how often loud and quiet moments occur before and after compression."
  - text: "The knee softens both ends of the compression curve, up to 40 dB wide, which helps imitate opto, FET or vari-mu units."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-22
url: https://store.solidstatelogic.com/plug-ins/ssl-native-x-comp
stores: []
links:
  - label: "Developer"
    url: https://store.solidstatelogic.com/plug-ins/ssl-native-x-comp
  - label: "User guide (PDF)"
    url: https://www.solidstatelogic.com/assets/uploads/downloads/Brochures/X-Comp%20User%20Guide.pdf
images:
  - src: "/images/tools/ssl-x-comp/ui.webp"
    alt: "SSL Native X-Comp: level meters on both sides, compression knobs, a teal compression curve with a histogram beside it, and red and blue bleed controls"
    source: "Image: Solid State Logic"
    permission: "official site, https://store.solidstatelogic.com/plug-ins/ssl-native-x-comp, downloaded 2026-12-22; cropped to the interface"
demos:
  - title: "SSL Native X Comp"
    youtube_id: "tF412FJEBY8"
    source: "Solid State Logic (YouTube)"
    official: true
  - title: "SSL Native X-Comp - Audio Examples"
    youtube_id: "PMB0_DnCbKI"
    source: "Solid State Logic (YouTube)"
    official: true
  - title: "SSL Native X-Comp Compressor Plugin Demo | VST Plugins"
    youtube_id: "6_dcZKnGBQE"
    source: "Hasan Delen Home Studio (YouTube)"
    official: false
  - title: "SSL X-Comp, Mastering grade compression"
    youtube_id: "KkvQZ-cboKY"
    source: "Soundkandy Studio (YouTube)"
    official: false
  - title: "SSL X-Comp & X-Echo Demo"
    youtube_id: "Ha0pDV_sIgU"
    source: "Liquid Studio Productions (YouTube)"
    official: false
mentions:
  - outlet: "Mix"
    title: "Field Test: Solid State Logic X-Comp Compressor Plug-In"
    url: https://www.mixonline.com/technology/field-test-solid-state-logic-x-comp-compressor-plug-369816
    date: "2008-07"
    note: "Review of the first version, which needed SSL’s Duende hardware: liked extreme settings and letting highs bypass on a mix."
  - outlet: "MusicRadar"
    title: "Solid State Logic X-Comp review"
    url: https://www.musicradar.com/reviews/tech/solid-state-logic-x-comp-149649
    date: "2008-06"
    note: "Review of the first version: useful metering and flexible knee, but takes time to learn."
used_by: []
---

## Summary
X-Comp is a stereo compressor that lets you design how it behaves instead of copying one unit. You drag points on a curve to set threshold and ratio, limit how much it can turn down, and choose which frequencies skip it. It’s for mixing and mastering engineers who want one compressor for gentle and extreme jobs.
