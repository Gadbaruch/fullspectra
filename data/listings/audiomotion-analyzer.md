---
schema_version: 14
name: "audioMotion-analyzer"
slug: audiomotion-analyzer
developer: Henrique Vianna
developer_note: "Independent developer (GitHub: hvianna) who also makes the audioMotion music player the library came from"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript ES module for browsers using the Web Audio API and Canvas · install from npm or load from the jsDelivr CDN · no dependencies"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source under the GNU AGPL v3 or later (a copyleft licence that also applies to software offered over a network) · donations via Ko-fi"
licence: "AGPL-3.0-or-later"
difficulty: intermediate
difficulty_reason: "A few lines of JavaScript connect it to an audio element or microphone; the many options take reading the docs."
first_release: "2019-10"
first_release_confidence: high
last_update: "2026-01"
last_update_note: "npm 4.5.4 on 9 Jan 2026; 5.0.0 is in alpha and beta (registry.npmjs.org)"
added: 2026-12-09
keywords:
  - k: visual
    why: "It draws the spectrum as bars, LED meters, luminance bars or a radial graph, with colour gradients."
  - k: real-time
    why: "The display follows live audio from a media element, a stream or a microphone."
  - k: detailed
    why: "Up to 240 frequency bands, octave bands, Bark and Mel scales and standard weighting filters."
  - k: lightweight
    why: "A zero-dependency module of about 30 kB minified."
differentiators:
  - text: "Draws a ready-made spectrum analyzer on a canvas, from LED bars to a radial view, instead of only returning analysis data."
  - text: "Offers ANSI or equal-tempered octave bands, Bark and Mel scales, and A, B, C, D and ITU-R 468 weighting filters."
  - text: "Licensed AGPL-3.0-or-later, a copyleft licence that also covers web apps that use it and are offered to users over a network."
peers_checked: 2026-12-10
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://audiomotion.dev/
stores: []
links:
  - label: "Developer"
    url: https://audiomotion.dev/
  - label: "Online demo"
    url: https://audiomotion.dev/demo/
  - label: "Source code (GitHub)"
    url: https://github.com/hvianna/audioMotion-analyzer
  - label: "npm package"
    url: https://www.npmjs.com/package/audiomotion-analyzer
  - label: "Code examples (CodePen)"
    url: https://codepen.io/collection/ABbbKr
  - label: "audioMotion player"
    url: https://audiomotion.app
images:
  - src: /images/tools/audiomotion-analyzer/ui-1.webp
    alt: "audioMotion-analyzer demo: an LED-style octave-band spectrum next to a line graph and a luminance-bar view"
    source: "Image: Henrique Vianna (audioMotion-analyzer)"
    permission: "official docs, https://audiomotion.dev/ (img/demo.webp from the GitHub repository, one frame of the animation), downloaded 2026-12-09"
demos:
  - title: "audioMotion spectrum analyzer and music player - short trailer"
    youtube_id: "1xDastBbUh8"
    source: "audioMotion (YouTube)"
    official: false
  - title: "audioMotion plays: \"2nd Reality OST\" by Purple Motion"
    youtube_id: "_UKhl5exSSM"
    source: "audioMotion (YouTube)"
    official: false
  - title: "Starliner noise with audioMotion-analyzer"
    youtube_id: "CM4C0dBBgiA"
    source: "EmOne (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/hvianna/audioMotion-analyzer/discussions
    - type: GitHub Issues
      status: official
      url: https://github.com/hvianna/audioMotion-analyzer/issues
  channels: []
  sentiment: "Little discussion outside GitHub, where users share projects and custom gradients."
used_by: []
---

## Summary
A JavaScript library that draws a real-time audio spectrum analyzer in the browser. You connect it to an audio element, stream or microphone, and it renders bars, LED meters, a radial view and other styles on a canvas, with octave bands, perceptual scales, weighting filters and colour gradients you can configure. It's for web developers building music players, audio-reactive pages or measurement tools who want a ready-made visualiser rather than raw analysis data.
