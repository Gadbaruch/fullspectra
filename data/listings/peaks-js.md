---
schema_version: 14
name: "Peaks.js"
slug: peaks-js
developer: Chris Needham
developer_note: "Started at BBC R&D (originally written by Chris Finch, Thomas Parisot and Chris Needham); now maintained by Chris Needham and contributors on Codeberg"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript component for web pages, installed from npm or a script tag · uses Konva and waveform-data as peer dependencies · waveform data can be computed in the browser with Web Audio or ahead of time with the BBC's audiowaveform tool"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (LGPL-3.0)"
licence: "LGPL-3.0"
difficulty: intermediate
difficulty_reason: "Needs JavaScript and a little setup (an audio element plus Konva and waveform-data); markers and custom views take more reading."
first_release: "2013-12"
first_release_confidence: high
last_update: "2025-08"
last_update_note: "4.0.0 on npm (30 Aug 2025); documentation edits on Codeberg in July 2026"
added: 2026-12-08
differentiators:
  - text: "Shows a zoomable, scrollable waveform and a fixed-width overview of the whole file together, with mouse, touch and keyboard control."
  - text: "Point and segment markers let users annotate audio, for example to mark music versus speech or clips to cut."
  - text: "Can load waveform data precomputed on a server with the BBC's audiowaveform tool, so long recordings needn't be decoded in the browser."
  - text: "Started at BBC R&D and now developed on Codeberg rather than GitHub."
peers_checked: 2026-12-09
keywords:
  - k: visual
    why: "Its whole job is drawing audio as interactive waveforms."
  - k: detailed
    why: "Zoom levels, multi-channel views and point and segment markers for precise annotation."
  - k: real-time
    why: "The playhead and views follow playback as the audio plays and as you scrub."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://codeberg.org/chrisn/peaks.js
links:
  - label: "Source code (Codeberg)"
    url: https://codeberg.org/chrisn/peaks.js
  - label: "npm package"
    url: https://www.npmjs.com/package/peaks.js
  - label: "Former BBC repository (archived pointer)"
    url: https://github.com/bbc/peaks.js
images:
  - src: /images/tools/peaks-js/ui-1.webp
    alt: "Peaks.js demo: a zoomed waveform with coloured segments above an overview waveform, a player bar and buttons to zoom and add segments or points"
    source: "Image: Peaks.js project"
    permission: "official repository, https://codeberg.org/chrisn/peaks.js (peaks.png shown in the README), downloaded 2026-12-08"
demos:
  - title: "Let's investigate the peaks.js library"
    youtube_id: "gpDOYDCU0TA"
    source: "Zolmok (YouTube)"
    official: false
mentions:
  - outlet: "Auphonic blog"
    title: "Rendering audio waveforms in the browser"
    url: https://auphonic.com/blog/2014/03/31/rendering-audio-waveforms-browser/
    date: "2014-03"
    note: "Compares ways to draw waveforms on the web, including Peaks.js with server-side data."
  - outlet: "Better Programming (Medium)"
    title: "Peaks.js: Interact With Audio Waveforms"
    url: https://medium.com/better-programming/peaks-js-interact-with-audio-waveforms-b7cb5bd3939a
    note: "Tutorial-style introduction to setting up Peaks.js views and markers."
community:
  places:
    - type: Codeberg issues
      status: official
      url: https://codeberg.org/chrisn/peaks.js
      note: "issues and pull requests moved here from GitHub in 2025"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  channels: []
used_by: []
---

## Summary
A JavaScript component for showing and interacting with audio waveforms in a web page. It draws a zoomable waveform view and an overview with the HTML canvas, follows playback, and lets users add point and segment markers to annotate or select parts of the audio. It is for developers building audio editors, archives, podcast and transcription tools in the browser.
