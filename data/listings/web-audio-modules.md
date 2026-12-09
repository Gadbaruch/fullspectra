---
schema_version: 13
name: Web Audio Modules (WAM 2.0)
slug: web-audio-modules
developer: Web Audio Modules community
developer_note: "Standard first proposed in 2015 by Jari Kleimola and Oli Larkin; WAM 2.0 (2021) is a group effort including Michel Buffa's team at Université Côte d'Azur"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "Runs in all major browsers including iOS Safari · SDK and API for plain JavaScript, React or C/C++ compiled to WebAssembly · iPlug2 and other frameworks can export WAMs"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (examples MIT; SDK and API repos state no licence on GitHub)"
licence: "MIT (examples); SDK/API licence not stated"
difficulty: expert
difficulty_reason: "A plugin standard and SDK for developers; you need web audio and plugin-architecture knowledge."
first_release: "2015"
first_release_confidence: medium
last_update: "2025-11"
last_update_note: "wam-examples repo last pushed Nov 2025; SDK last pushed Jul 2024 (GitHub)"
added: 2026-12-07
differentiators:
  - text: "A plugin standard for the web, often called 'VSTs for the web'."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, tone-js, wavesurfer-js, webmidi-js, webpd]
  - text: "Over 40 community plugins; write in JS or compile C/C++."
    vs: *peers
keywords:
  - k: low-level
    why: "A plugin API: audio, MIDI and parameter plumbing for web plugins and hosts."
  - k: real-time
    why: "Plugins process audio live in the browser via AudioWorklet and WebAssembly."
  - k: experimental
    why: "'VSTs for the web': hosts and plugins that load each other across websites."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.webaudiomodules.com/
stores: []
links:
  - label: Developer
    url: https://www.webaudiomodules.com/
  - label: Docs
    url: https://www.webaudiomodules.com/docs/intro
  - label: Source code (GitHub)
    url: https://github.com/webaudiomodules
images:
  - src: /images/tools/web-audio-modules/logo.webp
    alt: "Web Audio Modules (WAM) logo"
    source: "Image: Web Audio Modules"
    permission: "official GitHub organisation avatar, https://github.com/webaudiomodules, downloaded 2026-12-07"
demos:
  - title: "WebAudio Modules 2.0: Audio Plugins for the Web Platform - Michel Buffa - ADC22"
    youtube_id: "w7a_Kbx7nA8"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "Presentation And Tutorial On WebAudio Modules 2.0, A Standard For Interoperable WebAudio Plug-Ins"
    youtube_id: "8G3we8dikq8"
    source: "Web Audio Conf (YouTube)"
    official: false
  - title: "WAM Jam Party: Using Web Audio Modules in the Musical Metaverse"
    youtube_id: "kaSCqTlbm3A"
    source: "Job Fletox (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Slack (Web Audio Slack)
      status: official
      url: https://web-audio-slackin.herokuapp.com/
      note: "Linked from webaudiomodules.com"
    - type: GitHub
      status: official
      url: https://github.com/webaudiomodules
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A standard for audio plugins on the web, often described as "VSTs for the web". WAM 2.0 defines how plugins and host apps exchange audio, MIDI and parameters in the browser, with an SDK, examples and over 40 community plugins; developers can write in JavaScript or compile C/C++ to WebAssembly.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- Licence: SDK and API repos show no licence on GitHub; examples are MIT. Check before approving.
- Activity slowing (SDK last push Jul 2024); site copyright 2024. reality_confidence medium.
- It's a standard plus SDK rather than a single library; shelf fits loosely.
- No press mentions found (only an old KVR forum thread).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the site says "Audio plugins for the modern web"; listed in the taxonomy sample for this shelf.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
