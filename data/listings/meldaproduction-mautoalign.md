---
schema_version: 14
name: "MAutoAlign"
slug: meldaproduction-mautoalign
developer: "MeldaProduction"
category: utilities/metering-analysis
platforms: [macOS, Windows]
platforms_note: "macOS 10.14 or later · Windows 10 or 11, 64-bit, with native Windows on ARM · also VST2 · CLAP is in beta · no dongle, no internet needed to activate"
formats: [VST3, AU, AAX, CLAP]
price_eur: 49
price_model: paid
price_note: "Regular price €49 on MeldaProduction’s site (€20 in its end-of-year sale), 2 Jan 2027 · 15-day trial · also in the MeldaProduction subscription"
difficulty: beginner
difficulty_reason: "Put it on each track, play, and press Analyse."
first_release: "2010-11"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Version 18 of the whole MeldaProduction range, 8 December 2026 (MeldaProduction news)"
added: 2027-01-02
keywords:
  - k: automatic
    why: "Finds the delays and polarity by itself."
  - k: transparent
    why: "By default it only delays tracks or flips their polarity; no filtering."
  - k: minimal
    why: "One Analyse button does most of the job."
differentiators:
  - text: "Copies of the plug-in find each other, so there is no reference track to choose and no sidechain to route."
  - text: "Tries polarity flips as well as delays, and picks the combination that cancels least across all the tracks."
  - text: "Spectral phase compensation goes further and turns the phase of each frequency separately, which a delay alone can’t do."
  - text: "Shows each track’s offset in samples, milliseconds, centimetres and inches."
tags: []
industry_use: "used by notable artists"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2027-01-02
url: https://www.meldaproduction.com/MAutoAlign
stores: []
links:
  - label: "Developer"
    url: https://www.meldaproduction.com/MAutoAlign
images:
  - src: /images/tools/meldaproduction-mautoalign/ui.webp
    alt: "MAutoAlign: a dark window with analysis settings, spectral phase compensation switched on, and large Analyse and Bypass all buttons"
    source: "Image: MeldaProduction"
    permission: "official site, https://www.meldaproduction.com/MAutoAlign (https://www.meldaproduction.com/webtemp/imagecache/screenshots/MAutoAlign00.v1.jpg), downloaded 2027-01-02"
demos:
  - title: "MAutoAlign, the automatic audio phase alignment solution"
    youtube_id: "Vvj0zI-rNf4"
    source: "MeldaProduction (YouTube)"
    official: true
  - title: "MMTV: MeldaProduction - Fixing Alignment with MAutoAlign | Eric Burgess"
    youtube_id: "nq5NjGpaZbw"
    source: "Music Marketing TV (YouTube)"
    official: false
  - title: "MAutoalign walkthrough"
    youtube_id: "QQ2msIWL9G0"
    source: "Chandler guitar (YouTube)"
    official: false
  - title: "Best automatic phase alignment Plugin! MAutoAlign by MeldaProduction Tutorial"
    youtube_id: "xEvjqL_Wa5c"
    source: "Guitar Sound Lab (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Making Multi-mic Recordings Work"
    url: https://www.soundonsound.com/techniques/making-multi-mic-recordings-work
    note: "Technique article on phase between microphones; names it among the automatic tools."
used_by:
  - who: "Marc Urselli, engineer and producer"
    what: "Settled on it for checking drum mics, in a quote on the maker’s page."
    source_url: https://www.meldaproduction.com/MAutoAlign
---

## Summary
Lines up tracks recorded with several microphones, so they stop cancelling each other out. Put a copy on every drum mic, or on a DI and an amp, press Analyse, and it sets the delay and polarity for each one. For anyone mixing multi-mic recordings who doesn’t want to nudge tracks by hand.
