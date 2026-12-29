---
schema_version: 14
name: "FM-1 emulator"
slug: fm-1-emulator
developer: "Joakim Eriksson"
category: instruments/synths/fm-additive
platforms: [Web, macOS, Windows, Linux]
platforms_note: "Plug-in for macOS and Windows · standalone app for macOS, Windows and Linux · downloads aren’t signed, so the system warns on first opening"
formats: [VST3, AU, CLAP, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT) · plays in the browser with no account"
difficulty: intermediate
difficulty_reason: "Starting one in the browser takes a click, but every firmware has its own controls to learn."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.6.1, 21 Dec 2026 (GitHub releases)"
added: 2026-12-26
peers_checked: 2026-12-29
keywords:
  - k: hardware-like
    why: "The FM-1’s panel, screen, knobs and keys are on screen and work as on the device."
  - k: experimental
    why: "Runs community firmwares, from ambient generators to trackers."
  - k: playful
    why: "Switch firmware and the same little synth becomes something else."
differentiators:
  - text: "Emulates the chip of a real pocket synth, the M-VAVE FM-1, so the synth’s own firmware files run unchanged."
  - text: "Changes instrument with the firmware: FM synths, drum machines, grooveboxes, trackers and ambient generators, over 500 on its page."
  - text: "The same emulator runs in a browser tab, as a desktop app and as a plug-in, and a saved setup moves between them."
  - text: "A DAW project stores the firmware and its patches, so a song reopens with the same sounds."
tags: [open-source, emulation]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-26
url: https://joakimeriksson.github.io/fm1-emu/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://joakimeriksson.github.io/fm1-emu/
  - label: "Source code"
    url: https://github.com/joakimeriksson/fm1-emu
  - label: "Firmware list"
    url: https://github.com/joakimeriksson/fm1-emu/blob/master/docs/FIRMWARES.md
images:
  - src: /images/tools/fm-1-emulator/panel.webp
    alt: "FM-1 emulator: a grey pocket synth with knobs, buttons and two rows of keys, its screen showing a waveform"
    source: "Image: Joakim Eriksson"
    permission: "official GitHub repository (MIT), https://github.com/joakimeriksson/fm1-emu/blob/master/docs/media/firmwares.gif, first frame, caption bar cropped, downloaded 2026-12-26"
demos:
  - title: "FM-1 emulator 0.4.0: the M-VAVE FM-1 and its firmwares in a browser, on a computer, in a DAW"
    youtube_id: "FR7Pta6y7S0"
    source: "Joakim Eriksson (YouTube)"
    official: true
  - title: "I emulated the M-VAVE FM-1 so you can play it in a browser"
    youtube_id: "d_LiwzvXMGM"
    source: "Joakim Eriksson (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "Preview M-Vave FM-1 Alternate Firmware Options In Your Web Browser"
    url: https://www.synthtopia.com/content/2026/10/16/preview-m-vave-fm-1-alternate-firmware-options-in-your-web-browser/
    date: "2026-10"
    note: "News on trying the synth’s firmwares in a browser before installing them."
community:
  places:
    - { type: GitHub Discussions, status: official, url: https://github.com/joakimeriksson/fm1-emu/discussions }
used_by: []
---

## Summary
A software version of the M-VAVE FM-1, a pocket FM synth whose owners write their own firmware for it. You pick a firmware, press Start and play it from the computer keyboard, a touch screen or MIDI, in the browser or as a plug-in. For FM-1 owners testing firmware and for anyone curious about small, odd synths.
