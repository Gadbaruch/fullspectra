---
schema_version: 14
name: "Omnitone"
slug: "omnitone"
developer: "Google (Chrome team)"
category: "code/web-audio-libraries"
platforms:
  - "Web"
platforms_note: "JavaScript library for browsers with the Web Audio API · ES module and UMD builds"
formats:
  - "Library"
price_usd: 0
price_model: "open-source"
price_note: "Free and open source (Apache-2.0)"
licence: "Apache-2.0"
difficulty: "expert"
difficulty_reason: "You write JavaScript and need ambisonic recordings to feed it."
first_release: "2016-07"
first_release_confidence: "high"
last_update: "2026-09"
last_update_note: "Version 2.0.0, 30 Sep 2026 (npm)"
added: 2027-01-02
keywords:
  - k: "immersive"
    why: "Puts a full sphere of sound around the listener on headphones."
  - k: "real-time"
    why: "The whole sound field turns as the listener or camera moves."
  - k: "low-level"
    why: "A decoder you wire into your own Web Audio graph."
differentiators:
  - text: "Decodes ambisonic recordings, first to third order, into binaural sound for headphones in the browser."
  - text: "Rotates the whole sound field from a matrix, so it can follow a phone’s sensor or a Three.js camera."
  - text: "Takes in finished ambisonic audio; it doesn’t place single sounds itself, which its page leaves to Resonance Audio."
  - text: "Can switch to bypass for mono or stereo, or turn off to save processing."
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by:
  - "claude"
approved_on: 2027-01-02
url: "https://github.com/GoogleChrome/omnitone"
stores: []
links:
  - label: "Source code (GitHub)"
    url: "https://github.com/GoogleChrome/omnitone"
  - label: "Demo"
    url: "https://googlechrome.github.io/omnitone/"
  - label: "Examples"
    url: "https://github.com/GoogleChrome/omnitone/tree/master/examples"
images:
  - src: "/images/tools/omnitone/ui.webp"
    alt: "Omnitone’s page: the name over a dark header with a one-line description of the ambisonic decoder"
    source: "Image: Google"
    permission: "official site, https://googlechrome.github.io/omnitone/, screenshot, 2027-01-02"
demos: []
mentions:
  - outlet: "Google Open Source Blog"
    title: "Omnitone: Spatial audio on the web"
    url: "https://opensource.googleblog.com/2016/07/omnitone-spatial-audio-on-web.html"
    date: "2016-07"
    note: "Launch post that explains the eight virtual speakers behind the headphone sound."
community:
  places:
    - type: "GitHub Issues"
      status: "official"
      url: "https://github.com/GoogleChrome/omnitone/issues"
  channels: []
used_by: []
---

## Summary
A JavaScript library that plays ambisonic (full-sphere) recordings in a web page and renders them for headphones. It runs on the browser’s own Web Audio nodes and lets you turn the sound field with the view. For developers of 360° video, VR pages and spatial listening pieces.
