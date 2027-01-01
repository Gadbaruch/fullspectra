---
schema_version: 14
name: "EEGsynth"
slug: eegsynth
developer: "EEGsynth"
category: workstations/modular-patching
platforms: [macOS, Windows, Linux]
platforms_note: "Python, started from a terminal · smoothest on Linux and macOS, per its makers; Windows works with extra steps · needs the free Redis database · also aimed at the Raspberry Pi"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0). Live body signals need your own sensors, such as an OpenBCI board"
difficulty: expert
difficulty_reason: "You edit text files and run modules from a command line; its makers say it isn’t friendly to newcomers."
first_release: "2015-04"
first_release_confidence: medium
last_update: "2026-02"
last_update_note: "0.8.1, 22 February 2026 (GitHub releases); the code was still being changed in December 2026"
added: 2027-01-01
keywords:
  - k: experimental
    why: "Turns brain, muscle and heart signals into control for music."
  - k: modular
    why: "Small modules are linked into patches."
  - k: real-time
    why: "Analyses the signals live, for performances."
  - k: live
    why: "Grown out of dance, theatre and music shows."
differentiators:
  - text: "Patches the body: brain waves, muscle tension, heartbeat and eye blinks become controls for sound or light."
  - text: "Sends MIDI, OSC, CV/gate and stage-light signals (DMX, Art-Net) to gear and other software."
  - text: "A patch is a folder of text files, one for each module, and not cables on a screen."
  - text: "Works without sensors too: play back a recording or generate a test signal to build a patch."
tags: [open-source, experimental]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2027-01-01
url: https://github.com/eegsynth/eegsynth
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/eegsynth/eegsynth
  - label: "Documentation"
    url: https://github.com/eegsynth/eegsynth/tree/master/doc
  - label: "Patches from past shows"
    url: https://github.com/eegsynth/eegsynth/tree/master/patches
images:
  - src: /images/tools/eegsynth/ui.webp
    alt: "EEGsynth’s input control window: six sliders and six coloured buttons on black"
    source: "Image: EEGsynth"
    permission: "official source, https://github.com/eegsynth/eegsynth, downloaded 2027-01-01"
demos:
  - title: "EEGsynth & Body Music demonstration by Oneplusoneisthree +guests"
    youtube_id: "GlHlBzR5xeo"
    source: "Aural Ataraxia (YouTube)"
    official: false
mentions:
  - outlet: "IRCAM"
    title: "The EEGsynth: an exploration of brain-controlled sound synthesis and performance"
    url: https://medias.ircam.fr/x95aa84
    date: "2017-07"
    note: "Talk by Stephen Whitmarsh in Paris about the project."
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/eegsynth/eegsynth/issues
  channels:
    - label: "Facebook"
      url: https://www.facebook.com/EEGsynth/
    - label: "X"
      url: https://twitter.com/eegsynth
used_by: []
---

## Summary
Software that lets a body play instruments. It reads sensors for brain waves, muscles or heartbeat, picks out what changes, and sends that on as MIDI, CV or light control. You build a setup from many small modules. For artists, researchers and coders making performances together.
