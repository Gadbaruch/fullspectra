---
schema_version: 14
name: "WebAssembly Music"
slug: webassembly-music
developer: "Peter Salomonsen"
category: code/live-coding
platforms:
- Web
platforms_note: "Runs in the browser · a plug-in that plays exported instruments in a DAW is available as source code only, with build steps for Apple silicon Macs"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free to use in the browser; open source (GPL-3.0). The songs and sounds you make are yours"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "Songs are short JavaScript and the guide is written for non-programmers, but making instruments means AssemblyScript or Faust code."
first_release: "2019"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Commits in December 2026 (GitHub)"
added: 2026-12-17
peers_checked: 2026-12-19
keywords:
- k: live
  why: "You change the code while the song keeps playing."
- k: low-level
  why: "Instruments are written as code and compiled to WebAssembly in the page."
- k: audiovisual
  why: "Shaders in the same project can react to the music."
- k: experimental
  why: "Its maker calls it an experiment and performs with an AI agent in it."
differentiators:
- text: "Songs are JavaScript, while instruments are written in AssemblyScript or Faust and compiled inside the page."
- text: "An optional AI agent, run on your own Claude subscription, can write the song, instruments and visuals as code you can edit."
- text: "Exports a song as a small WebAssembly file, and a companion Mac plug-in, which you build from source, plays exported instruments in a DAW."
- text: "Each project is a Git repository you can push to GitHub from the browser."
tags:
- ai
industry_use: none found
reality_confidence: medium
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://webassemblymusic.pages.dev/
stores: []
links:
- label: "Open in the browser"
  url: https://webassemblymusic.pages.dev/
- label: "Guides"
  url: https://github.com/petersalomonsen/javascriptmusic/blob/master/wasmaudioworklet/docs/README.md
- label: "GitHub"
  url: https://github.com/petersalomonsen/javascriptmusic
- label: "Developer"
  url: https://petersalomonsen.com/
images:
- src: /images/tools/webassembly-music/ui.webp
  alt: "WebAssembly Music in a browser: song code on the left, a Faust organ in the middle and the AI agent panel on the right"
  source: "Image: Peter Salomonsen"
  permission: "official GitHub docs, https://github.com/petersalomonsen/javascriptmusic (wasmaudioworklet/docs/agent-edit-song.jpg), downloaded 2026-12-17"
demos:
- title: "Live coding music without writing the code — full performance at IS² 2026, Cannes"
  youtube_id: IK7cCM4BCMU
  source: "psalomo (YouTube)"
  official: true
- title: "Highlights: composing a track live with an AI agent (IS² 2026, Cannes)"
  youtube_id: 9AaKQiPEc3U
  source: "psalomo (YouTube)"
  official: true
- title: "WebAssembly Music - Compressor and Stereo enhancer"
  youtube_id: 7WQd4_v6xYU
  source: "psalomo (YouTube)"
  official: true
- title: "WebAssembly Music in Garageband"
  youtube_id: eMaIROla9eI
  source: "psalomo (YouTube)"
  official: true
  kind: "short"
- title: "Peter Salomonsen — WebAssembly Music"
  youtube_id: C8j_ieOm4vE
  source: "WebAssembly Summit (YouTube)"
  official: false
mentions:
- outlet: "W3C"
  title: "WebAssembly Music - latency/stability across platforms"
  url: https://www.w3.org/2021/03/media-production-workshop/talks/peter-salomonsen-webassembly-music.html
  date: "2021-11"
  note: "A seven-minute talk by the maker at a W3C and SMPTE workshop on media production in the browser."
community:
  channels:
  - label: "YouTube"
    url: https://www.youtube.com/@psalomo
  - label: "SoundCloud"
    url: https://soundcloud.com/psalomo
used_by: []
---

## Summary
WebAssembly Music is a live-coding studio in a web page: you write a song in JavaScript, build its instruments in code, and hear changes while it plays. The sound engine is compiled inside the browser, and the same project can hold visuals. It’s for people who like to code their music, or who want to direct an AI agent that writes the code for them.
