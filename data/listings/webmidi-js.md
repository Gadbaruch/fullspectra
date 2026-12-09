---
schema_version: 13
name: WEBMIDI.js
slug: webmidi-js
developer: Jean-Philippe Côté
developer_note: "Montréal developer and teacher (Édouard-Montpetit College); member of the W3C Audio Working Group"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript library for browsers that support the Web MIDI API, and for Node.js"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (Apache-2.0)"
licence: "Apache-2.0"
difficulty: expert
difficulty_reason: "A small, friendly API, but you still write JavaScript."
first_release: "2015-10"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "v3.3.1 (GitHub release and npm, 15 Sep 2026)"
added: 2026-12-07
differentiators:
  - text: "Readable functions for sending and receiving MIDI in the browser."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webpd]
  - text: "Also works in Node.js."
    vs: *peers
keywords:
  - k: high-level
    why: "playNote, sendPitchBend and event listeners instead of raw MIDI bytes."
  - k: lightweight
    why: "A focused library for MIDI in and out, with no audio engine attached."
  - k: hands-on
    why: "Connects web pages to real keyboards, controllers and hardware synths."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://webmidijs.org/
stores: []
links:
  - label: Developer
    url: https://webmidijs.org/
  - label: Source code (GitHub)
    url: https://github.com/djipco/webmidi
images:
  - src: /images/tools/webmidi-js/logo.webp
    alt: "WEBMIDI.js logo card"
    source: "Image: WEBMIDI.js"
    permission: "official site, https://webmidijs.org/ (img/og-card.png), downloaded 2026-12-07"
demos:
  - title: "Turning a \"Surface Dial\" into a musical instrument using WebMidi and some synths (Yamaha EX5, PEAK)"
    youtube_id: "aZVHySn-2RY"
    source: "Floyd Steinberg (YouTube)"
    official: false
  - title: "WebMidi JavaScript: Turning a monophonic synthesizer into a 3 voice polysynth using Strymon BigSky"
    youtube_id: "C0u7MSGjHVc"
    source: "Floyd Steinberg (YouTube)"
    official: false
  - title: "DIY WebMIDI sequencer demo: improvising on Motor Synth, Reface DX and Orba"
    youtube_id: "rA1r_8PdR6s"
    source: "Floyd Steinberg (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "WEBMIDI.js v3 Now Available"
    url: https://www.synthtopia.com/content/2021/11/30/webmidi-js-v3-now-available/
    date: "2021-11"
    note: "Release news for version 3."
  - outlet: "MIDI Association"
    title: "WEBMIDI.js (MIDI Innovation Awards entry)"
    url: https://midi.org/innovation-award/webmidi-js
    note: "Entry in the MIDI Innovation Awards, non-commercial software category."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/djipco/webmidi/discussions
    - type: GitHub Issues
      status: official
      url: https://github.com/djipco/webmidi/issues
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A JavaScript library that makes MIDI in the browser easy: list connected devices, send notes, pitch bend and control changes with readable functions, and react to incoming MIDI with event listeners. It wraps the browser's Web MIDI API (and works in Node.js), so web apps can talk to real keyboards and synths. For developers building browser instruments, editors and controllers.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Image is the logo card (code-tool exception); no official screenshot (it has no interface).
- Demo videos by "Floyd Steinberg" (unrelated to Steinberg the company) say they use WebMidi.js in titles/descriptions.
- Developer bio from MIDI.org profile and Synthtopia; not checked against his own site.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Web audio libraries: GitHub "Tame the Web MIDI API"; a browser library for sound and music.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
