---
schema_version: 14
name: "LOWTENCY"
slug: null-audio-lowtency
developer: "null.audio"
category: workstations/plugin-hosts
platforms: [macOS, Windows]
platforms_note: "macOS 14 or later (tested on Apple Silicon only) · Windows 11 with your interface maker’s own ASIO driver · hosts VST3, CLAP and AU (Mac) plug-ins, not VST2 · two computers per licence"
formats: [Standalone]
price_usd: 69
price_eur: 69
price_model: paid
price_note: "$69 / €69 from 1 Jan 2027; launch price $49 / €49 until 31 Dec 2026 (null.audio, 29 Dec 2026) · 3-day trial that starts when it first plays a track"
difficulty: intermediate
difficulty_reason: "It follows your DAW by itself, but you set up the audio driver and choose what to monitor."
first_release: "2026-11"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.4.4, 23 Dec 2026 (changelog)"
added: 2026-12-29
peers_checked: 2026-12-30
keywords:
  - k: live
    why: "Built for hearing yourself while you record."
  - k: real-time
    why: "Plays the armed track’s plug-ins with very little delay."
  - k: transparent
    why: "The DAW still records the dry take."
differentiators:
  - text: "Copies the plug-ins from the track you arm in your DAW, so you don’t build a second chain by hand."
  - text: "Runs on its own small buffer, so the DAW can stay on a large one and the mix keeps playing."
  - text: "Follows eight DAWs on Mac and seven on Windows, among them Ableton Live, Logic Pro, Cubase and Pro Tools."
  - text: "Leaves out plug-ins that add more than 3 ms, and swaps stock DAW effects for close stand-ins."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-29
url: https://null.audio/lowtency/
stores: []
links:
  - label: "Developer"
    url: https://null.audio/lowtency/
  - label: "Requirements"
    url: https://null.audio/lowtency/requirements/
  - label: "Changelog"
    url: https://null.audio/lowtency/changelog/
images:
  - src: /images/tools/null-audio-lowtency/ui.webp
    alt: "LOWTENCY: a narrow black settings window with menus for the interface, outputs and buffer size"
    source: "Image: null.audio"
    permission: "official press page, https://null.audio/press/, downloaded 2026-12-29"
demos:
  - title: "LOWTENCY: Low latency monitoring in your DAW"
    youtube_id: "waKGnjKMRyk"
    source: "LOWTENCY (YouTube)"
    official: true
mentions:
  - outlet: "KVR Audio"
    title: "null.audio releases Lowtency - low latency monitoring for eight DAWs"
    url: https://www.kvraudio.com/news/null-audio-releases-lowtency---low-latency-monitoring-for-eight-daws-70310
    note: "Launch news."
community:
  channels:
    - label: Instagram
      url: https://www.instagram.com/null.audio/
used_by: []
---

## Summary
An app that lets you hear yourself through your own plug-ins while you record, without lowering the buffer in your DAW. It copies the effects from the track you arm and plays them on a faster buffer of its own. For recording vocals, guitar or bass late in a big project.
