---
schema_version: 14
name: "UNFILTER"
slug: zynaptiq-unfilter
developer: "Zynaptiq"
category: effects/eq-filter
platforms: [macOS, Windows]
formats: [VST3, AU, AAX]
price_usd: 269
price_eur: 279
price_model: paid
price_note: "List price USD 269 / EUR 279 on zynaptiq.com, read 2026-12-26 (the page still shows a Black Friday offer that ended 30 Nov 2026) · fully working 30-day free trial, needs a free iLok.com account"
difficulty: intermediate
difficulty_reason: "One Intensity control does most of the work, but reviewers warn it is easy to overdo and can take character away."
first_release: "2013-06"
first_release_confidence: medium
last_update: "2022-12"
last_update_note: "Version 1.5.0, 15 Dec 2022 (native Apple Silicon, 64-bit only), per the change log on Zynaptiq's download page"
added: 2026-12-26
peers_checked: 2027-01-02
keywords:
  - k: automatic
    why: "Listens to the audio and works out the correction itself."
  - k: transparent
    why: "Meant to undo filtering and leave the rest of the signal alone."
  - k: detailed
    why: "A curve sets how strongly each part of the spectrum is corrected."
differentiators:
  - text: "Estimates the filtering a recording has been through, such as resonances, roll-offs or comb filtering, and builds the opposite filter."
  - text: "Can apply one recording’s measured response to another, for example to match re-recorded dialogue to the original."
  - text: "Saves the measured response as an impulse response WAV, linear or minimum phase, and loads them back."
  - text: "Also works as a plain EQ: free-form curve, seven-band graphic and a 96 dB per octave high-pass filter."
tags: []
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-26
url: https://www.zynaptiq.com/unfilter/
links:
  - label: "Developer"
    url: https://www.zynaptiq.com/unfilter/
  - label: "Features"
    url: https://www.zynaptiq.com/unfilter/unfilter-overview/
  - label: "Trial and change log"
    url: https://www.zynaptiq.com/unfilter/unfilter-downloads/
images:
  - src: /images/tools/zynaptiq-unfilter/interface.webp
    alt: "UNFILTER: original, output and transfer-function curves on a dark display, above Intensity, Resolution, Smoothing and Weighting controls"
    source: "Image: Zynaptiq"
    permission: "official site, https://www.zynaptiq.com/unfilter/unfilter-overview/, downloaded 2026-12-26"
demos:
  - title: "The Power of Zynaptiq's Unfilter Plug-in"
    youtube_id: "Icl_NrS427k"
    source: "David Das (YouTube)"
    official: false
  - title: "Mr. Bill Plugin Review: Zynaptiq - Unfilter"
    youtube_id: "XRJe_1v725U"
    source: "Mr. Bill (YouTube)"
    official: false
  - title: "Using Zynaptiq's UNFILTER Plug-in To Create Room Tone From Pink Noise"
    youtube_id: "ngQ_MF2fiYQ"
    source: "Production Expert (YouTube)"
    official: false
  - title: "Unfilter - Impulse Responses from Sounds"
    youtube_id: "T_sY59N7-rQ"
    source: "Polarity Music (YouTube)"
    official: false
  - title: "Zynaptiq Unfilter Tutorial: Resonanzeffekte | german/deutsch | Sound & Recording"
    youtube_id: "Lrkz9kiZGng"
    source: "Sound & Recording (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Zynaptiq Unfilter & Unchirp"
    url: https://www.soundonsound.com/reviews/zynaptiq-unfilter-unchirp
    date: "2015-02"
    note: "Review with difficult dialogue recordings, and notes on sound-design uses."
  - outlet: "MusicRadar"
    title: "Zynaptiq Unfilter review"
    url: https://www.musicradar.com/reviews/tech/zynaptiq-unfilter-584837
    date: "2013-10"
    note: "Review: evens out boxy and resonant recordings, but easy to overdo."
community:
  channels: []
used_by:
  - who: "Bill Gould (Faith No More)"
    what: "Used it on drum overhead mics to reduce room resonances when recording Sol Invictus (Sound On Sound, July 2015)."
    source_url: https://www.soundonsound.com/people/faith-no-more
  - who: "Michael Graves"
    what: "Restoration and mastering engineer of Blondie's Against The Odds 1974-1982; recommends it for removing comb filtering (Tape Op)."
    source_url: https://tapeop.com/interviews/153/making-box-set-blondie-against-odds-1974-1982
---

## Summary
An adaptive EQ that listens to a recording, works out what has coloured it and corrects it as it plays. One control sets how much is undone, and a curve limits the work to the frequencies that need it. For mixers, post-production and restoration engineers dealing with boxy rooms, resonances or comb filtering.
