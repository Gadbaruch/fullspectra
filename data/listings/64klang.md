---
schema_version: 14
name: "64klang"
slug: 64klang
developer: "Dominik Ries (gopher / Alcatraz)"
category: instruments/synths/modular-synths
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit on all three, plus 32-bit on Windows; the Mac build is for Apple silicon · the sampler, GM.DLS and text-to-speech nodes are silent outside Windows"
formats: [VST3]
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub; open source (MIT). Version 3 is a release candidate"
licence: "MIT"
difficulty: expert
difficulty_reason: "Every sound is wired from nodes, and exporting to an intro means compiling C++."
first_release: "2018-03"
first_release_confidence: low
last_update: "2026-06"
last_update_note: "Version 3.0.0-rc.6, 11 Jun 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-18
keywords:
  - k: modular
    why: "Sounds are graphs of more than 60 kinds of node, with no fixed signal path."
  - k: low-level
    why: "The graph runs sample by sample and exports to C headers."
  - k: experimental
    why: "Feedback loops between any nodes let you build physical models from delays."
  - k: lightweight
    why: "Made so that a whole song and its synth fit inside a 64 KB program."
differentiators:
  - text: "Exports the patch and song as C code or data files, so a small program can play the music without the plug-in."
  - text: "The whole graph is computed one sample at a time, so feedback loops are exact and strings or pipes can be modelled from delays."
  - text: "Made for the demoscene: intros of 64 KB and executable music of 32 KB, where sound and player share the size limit."
  - text: "Several copies of the plug-in in a project share one synth engine, and only the first one makes the sound."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://github.com/gopher-atz/64klang
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/gopher-atz/64klang
  - label: "Downloads"
    url: https://github.com/gopher-atz/64klang/releases
  - label: "Usage guide"
    url: https://github.com/gopher-atz/64klang/blob/master/64klang3-usage.md
images:
  - src: /images/tools/64klang/ui.webp
    alt: "64klang3: a dark canvas of oscillator, envelope, filter and voice nodes joined by wires, with open panels for an oscillator, a spectrum display and an arpeggiator"
    source: "Image: Dominik Ries"
    permission: "official GitHub repo, https://github.com/gopher-atz/64klang (64klang3.png, window frame cropped), downloaded 2026-12-17"
demos:
  - title: "64klang overview"
    youtube_id: "T_qdqdmUBYY"
    source: "Jochen Feldkötter (YouTube)"
  - title: "64Klang: Simple physical modeling of orchestral strings"
    youtube_id: "AgElMhPZQm0"
    source: "Jochen Feldkötter (YouTube)"
  - title: "64klang: modal synthesis of a church organ"
    youtube_id: "OFXfmSLSDEM"
    source: "Jochen Feldkötter (YouTube)"
  - title: "64Klang: physical modeling of symphonic choirs."
    youtube_id: "mEfy7H35gi0"
    source: "Jochen Feldkötter (YouTube)"
community:
  places:
    - type: "Discord"
      status: official
      url: https://discord.gg/bH7QBxq4Ts
used_by: []
---

## Summary
64klang is a free modular synth plug-in from the demoscene, where programmers fit music and visuals into tiny files. You wire oscillators, filters, envelopes, delays and spectral tools into a graph on a canvas, play it from your DAW, then export the result as code. It’s for demo and game programmers, and for sound designers who like to build from nothing.
