---
schema_version: 14
name: "Noise Repellent"
slug: noise-repellent
developer: "Luciano Dato"
category: effects/spectral-granular
platforms:
- macOS
- Windows
- Linux
platforms_note: "AU on macOS only · the macOS installer isn’t cleared by Apple: you right-click it and choose Open"
formats:
- VST3
- AU
- LV2
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub releases; open source (GPL-3.0)"
licence: GPL-3.0-or-later
difficulty: intermediate
difficulty_reason: "Learning a noise profile takes a moment; the advanced panel has many settings to understand."
first_release: "2016-09"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 0.5.0, 13 Dec 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-22
keywords:
- k: transparent
  why: "It’s meant to take out noise and leave the recording alone."
- k: detailed
  why: "Separate controls for hiss and for steady tones, plus a reduction curve."
- k: visual
  why: "Shows input, noise profile and output spectra as it works."
- k: real-time
  why: "A low-latency mode is there for live use."
differentiators:
- text: "Reduces hiss and steady tones such as hum separately, with a curve for how much to take out at each frequency."
- text: "Works from a noise profile you capture, from automatic tracking of the noise, or from both together."
- text: "Four smoothing methods to choose between, from a light one for low CPU use to heavier ones for tonal or steady noise."
- text: "Open source, with Linux builds in VST3 and LV2 as well as Mac and Windows versions."
tags: []
industry_use: none found
reality_confidence: high
risk_label: "use at your own risk"
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://github.com/lucianodato/noise-repellent
stores: []
links:
- label: GitHub
  url: https://github.com/lucianodato/noise-repellent
- label: "Download (releases)"
  url: https://github.com/lucianodato/noise-repellent/releases
- label: "Usage guide (wiki)"
  url: https://github.com/lucianodato/noise-repellent/wiki
images:
- src: /images/tools/noise-repellent/ui.webp
  alt: "Noise Repellent window: input, learned noise profile and output spectra, with separate broadband and tonal reduction"
  source: "Image: Luciano Dato"
  permission: "developer’s GitHub repository, https://github.com/lucianodato/noise-repellent (Images/Screenshot 2.png), downloaded 2026-12-17"
- src: /images/tools/noise-repellent/ui-2.webp
  alt: "Noise Repellent’s reduction curve drawn over the live spectrum"
  source: "Image: Luciano Dato"
  permission: "developer’s GitHub repository, https://github.com/lucianodato/noise-repellent (Images/Screenshot 3.png), downloaded 2026-12-17"
demos:
- title: "Cleaning up the audio from old cassette tapes (older LV2 version)"
  youtube_id: azuWYYKYM4I
  source: "QRQcw (YouTube)"
  official: false
- title: "Getting rid of USB sound card hiss (older LV2 version)"
  youtube_id: CcS9aml6kOI
  source: "QRQcw (YouTube)"
  official: false
- title: "Reducing background room noise on a webcam microphone (older LV2 version)"
  youtube_id: iNVxCvgcnig
  source: "QRQcw (YouTube)"
  official: false
mentions:
- outlet: LinuxLinks
  title: "noise-repellent - spectral noise reduction audio plugin"
  url: https://www.linuxlinks.com/noise-repellent-suite-lv2-plugins/
  date: "2023-09"
  note: "An overview of its noise-reduction methods and controls."
community:
  places:
  - type: "Ardour forum thread"
    status: unofficial
    url: https://discourse.ardour.org/t/noise-repellent-juce-plugin-released/113532
    note: "The developer announces releases and answers questions here"
used_by: []
---

## Summary
Noise Repellent is a plug-in that takes steady background noise, such as hiss and hum, out of a recording. You play it a moment of noise to learn from, or let it track the noise by itself, then set how much to remove while watching the spectrum. It’s for anyone cleaning up dialogue, field recordings, tapes or home-recorded tracks.
