---
schema_version: 14
name: "XSound"
slug: xsound
developer: "Korilakkuma"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript/TypeScript library for Chrome, Edge, Firefox, Opera and Safari (npm package 'xsound' or CDN)"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source; install from npm or load from a CDN"
licence: "MIT"
difficulty: expert
difficulty_reason: "You write JavaScript, though short chained calls hide much of the Web Audio API."
first_release: "2015-03"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v4.3.41, 22 Dec 2026 (GitHub Releases)"
added: 2026-12-27
keywords:
  - k: high-level
    why: "One chained line sets up, starts and stops an oscillator."
  - k: real-time
    why: "Synthesis, effects and analysis run live in the browser."
  - k: visual
    why: "Draws waveforms and spectra as sound plays."
differentiators:
  - text: "More than 25 effects in one package, including noise gate, harmonizer, vocal canceler and pitch shifter."
  - text: "Includes guitar amp simulation, with 18 preamp models such as JCM800, AC30 and Rectifier, and matching speaker cabinets."
  - text: "Plays tunes written in MML, the text notation used for early computer and game music."
  - text: "Use the whole library through one X() function, or take single effects and connect them to your own Web Audio nodes."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://xsound.jp/
stores: []
links:
  - label: "Developer"
    url: https://xsound.jp/
  - label: "Playground"
    url: https://xsound.jp/playground/
  - label: "API documentation"
    url: https://xsound.jp/docs/
  - label: "XSound.app (synth built with it)"
    url: https://xsound.app/
  - label: "Source code (GitHub)"
    url: https://github.com/Korilakkuma/XSound
  - label: "npm"
    url: https://www.npmjs.com/package/xsound
images:
  - src: /images/tools/xsound/ui-1.webp
    alt: "XSound Playground: a code editor with an MML example loaded, and Run and Clear buttons"
    source: "Image: Korilakkuma"
    permission: "screenshot of the official playground, https://xsound.jp/playground/, taken 2026-12-27; cropped to the editor"
  - src: /images/tools/xsound/ui-2.webp
    alt: "XSound.app, a web synth built with XSound: oscillators, envelope, recorder and audio panels above a piano keyboard"
    source: "Image: Korilakkuma"
    permission: "screenshot of the developer's own demo app, https://xsound.app/, taken 2026-12-27"
demos:
  - title: "XSound (Web Audio Library) Playground"
    youtube_id: "QBe7FkidrUc"
    source: "rilakkuma3xjapan (YouTube)"
    official: true
mentions: []
used_by: []
peers_checked: 2027-01-02
---

## Summary
XSound is a free JavaScript library for making, playing and processing sound in web pages. It covers oscillators, samples, audio files, MIDI, recording, effects and visualisation, with no other libraries needed. It is for web developers building synths, players or effects who want ready-made parts on top of the Web Audio API.
