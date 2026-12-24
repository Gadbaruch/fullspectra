---
schema_version: 14
name: "Mido"
slug: mido
developer: Ole Martin Bjørndalen and contributors
developer_note: "Open-source project (mido on GitHub); docs copyright Ole Martin Bjørndalen and Raphaël Doursenaud"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python library (pip install mido) · live MIDI ports need a backend, RtMidi by default; PortMidi, Pygame and others also supported"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: advanced
difficulty_reason: "Needs Python and a working knowledge of MIDI messages; the docs are short and example-driven."
first_release: "2013-07"
first_release_confidence: high
last_update: "2024-10"
last_update_note: "1.3.3 (25 Oct 2024, Version Changes page of the latest docs; adds Python 3.13 support)"
added: 2026-12-10
differentiators:
  - text: "Sends and receives live MIDI through hardware and virtual ports, as well as reading and writing MIDI files."
  - text: "Works at the level of single MIDI messages and meta messages, as Python objects you create, copy, edit and turn into raw bytes."
  - text: "Can pass MIDI between computers over a network, with the bundled mido-serve and mido-connect programs."
peers_checked: 2026-12-24
keywords:
  - k: low-level
    why: "Deals in raw MIDI messages (note_on, control_change, sysex) rather than notes, chords or audio."
  - k: real-time
    why: "Opens input and output ports to talk to synths and controllers as you play."
  - k: minimal
    why: "A small library whose core idea is \"MIDI objects\": messages, ports and files."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://mido.readthedocs.io/
stores: []
links:
  - label: "Documentation"
    url: https://mido.readthedocs.io/
  - label: "Version changes"
    url: https://mido.readthedocs.io/en/latest/changes.html
  - label: "Source code (GitHub)"
    url: https://github.com/mido/mido
  - label: "PyPI"
    url: https://pypi.org/project/mido/
images:
  - src: /images/tools/mido/logo.webp
    alt: "Mido logo"
    source: "Image: Mido"
    permission: "official documentation, https://mido.readthedocs.io/en/stable/_static/mido.svg (docs logo, converted to WebP), downloaded 2026-12-10"
demos:
  - title: "Python Music Production #4 - Reading MIDI Tracks with MIDO"
    youtube_id: "MUFNS5sNICI"
    source: "Python Insider (YouTube)"
    official: false
  - title: "Funciones y Generador de Archivos MIDI en Python"
    youtube_id: "mye6yExH73Q"
    source: "Al Andrade (YouTube)"
    official: false
  - title: "Jazz Piano Trainer written in Python (mido and rtmidi for reading midi data)"
    youtube_id: "WCQai649s_Q"
    source: "CoderOK (YouTube)"
    official: false
  - title: "Microtonal MIDI Mangler!"
    youtube_id: "MVGfYsazX7w"
    source: "Sanger Studios (YouTube)"
    official: false
  - title: "MIDO timing challenge"
    youtube_id: "0fF8EYgkCYw"
    source: "Michelle Thompson (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/mido/mido/issues
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Python library for working with MIDI: messages, ports and files. You create and edit MIDI messages as Python objects, send and receive them through hardware or virtual ports, and read, write or play back standard MIDI files. It's for Python developers and musicians who script MIDI controllers, build generative tools or process MIDI files.
