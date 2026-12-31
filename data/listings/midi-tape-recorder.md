---
schema_version: 14
name: "MIDI Tape Recorder"
slug: midi-tape-recorder
developer: "Uwyn"
category: utilities/midi-tools
platforms: [iOS, macOS]
platforms_note: "iPhone and iPad (iOS 15 or later) and Mac"
formats: [AUv3, Standalone]
price_usd: 9.99
price_model: paid
price_note: "$9.99 on the App Store, read 2026-12-30; the source code is public (CC BY 4.0)"
difficulty: beginner
difficulty_reason: "Works like a four-track recorder: arm, record, play."
first_release: "2021-12"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "v2.0.2, 20 September 2026 (App Store)"
added: 2026-12-30
peers_checked: 2026-12-31
keywords:
  - k: linear
    why: "Four tracks along a tape-like timeline."
  - k: minimal
    why: "No note editing or quantising by design."
  - k: live
    why: "Catches a performance as it was played."
differentiators:
  - text: "Records MIDI like audio, with sample-accurate timing and no snapping to a grid."
  - text: "Leaves out note editing and quantising on purpose: you record, overdub, punch in or loop, as on tape."
  - text: "Made for expressive MPE controllers, storing their dense streams on four tracks."
  - text: "As a standalone app it keeps recording in the background, even with the screen locked."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://uwyn.com/mtr
stores: []
links:
  - label: "Developer"
    url: https://uwyn.com/mtr
  - label: "Documentation"
    url: https://www.uwyn.com/mtr/docs/
  - label: "Source code (GitHub)"
    url: https://github.com/gbevin/MIDITapeRecorder
images:
  - src: /images/tools/midi-tape-recorder/ui.webp
    alt: "MIDI Tape Recorder: four tracks of recorded notes with transport buttons above"
    source: "Image: Uwyn"
    permission: "official product page, https://uwyn.com/mtr, 2026-12-30"
demos:
  - title: "MIDI Tape Recorder - Intro and Tutorial"
    youtube_id: "UfpEnpGqwn0"
    source: "Geert Bevin (YouTube)"
    official: true
  - title: "MIDI Tape Recorder plugin demo"
    youtube_id: "1Hzge7YtT5A"
    source: "Geert Bevin (YouTube)"
    official: true
mentions:
  - outlet: "Synth Anatomy"
    title: "Uwyn MIDI Tape Recorder (iOS/macOS): version 2.0 adds new standalone version and more"
    url: https://synthanatomy.com/2026/08/uwyn-releases-open-source-mpe-midi-tape-recorder-for-maos-and-ios.html
    date: "2026-08"
    note: "What version 2.0 adds, including the standalone app and continuous loop recording."
  - outlet: "CDM"
    title: "Free MIDI Tape Recorder captures all your expression, sample accurate, no quantization"
    url: https://cdm.link/free-midi-tape-recorder-captures-all-your-expression-sample-accurate-no-quantization/
    date: "2021-12"
    note: "On the launch, when the app was free."
  - outlet: "Synthtopia"
    title: "Free App Turns Your iPhone, iPad Or Mac Into A Sample-Accurate, MPE-Ready MIDI Tape Recorder"
    url: https://www.synthtopia.com/content/2021/12/28/free-app-turns-your-iphone-ipad-or-mac-into-a-sample-accurate-mpe-ready-midi-tape-recorder/
    date: "2021-12"
    note: "News of the first release."
community: {"places": [{"type": "Forum", "status": "official", "url": "https://forum.uwyn.com"}, {"type": "Discord", "status": "official", "url": "https://discord.gg/g5nddMbx2H"}]}
used_by: []
---

## Summary
A four-track recorder for MIDI that keeps your playing exactly as you performed it. It runs as an AUv3 plug-in inside a host or as its own app, and makes no sound itself: it plays back into your synths. For players of expressive controllers who find DAW recording too tidy.
