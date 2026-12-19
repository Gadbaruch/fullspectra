---
schema_version: 14
name: "Seq66"
slug: seq66
developer: "Chris Ahlstrom"
category: workstations/live-looping
platforms: [Linux, Windows]
platforms_note: "Linux (ALSA or JACK, built from source or from distribution packages) and 64-bit Windows (installer on GitHub releases); early FreeBSD support. A headless command-line version, seq66cli, runs without a window, e.g. on a Raspberry Pi. MIDI only: it needs synths or sound modules to make sound."
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source on GitHub under the GPL v3, Windows installer on the releases page (checked 18 Dec 2026)."
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "A dense, keyboard-driven interface with many tabs and configuration files; the PDF manual and tutorial are long but thorough."
first_release: "2019-09"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "0.99.28, 9 Oct 2026 (GitHub releases and NEWS); code updated Dec 2026"
added: 2026-12-18
keywords:
  - k: loop-based
    why: "Songs are built from a grid of MIDI patterns that loop and are switched on and off."
  - k: live
    why: "Mute groups, sets and playlists switch patterns during a performance."
  - k: hardware-like
    why: "Laid out like a hardware sampler's pad grid, and drives grid controllers such as the Launchpad Mini."
  - k: lightweight
    why: "Can run headless on a small computer like the Raspberry Pi."
differentiators:
  - text: "MIDI only, with no audio tracks or built-in sounds: each slot of its grid loops a sequence for an external or software synth."
  - text: "Has a full piano-roll, event editor and song layout as well as the live grid, so a set can be arranged as a song and exported as a standard MIDI file."
  - text: "Mute groups, pattern sets and playlists can be switched from the keyboard or a MIDI grid controller, set up with MIDI Learn."
  - text: "Can run headless from the command line, and works with the Non/New Session Manager."
tags: []
peers_checked: 2026-12-19
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://github.com/ahlstromcj/seq66
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/ahlstromcj/seq66
  - label: "Downloads (GitHub releases)"
    url: https://github.com/ahlstromcj/seq66/releases
  - label: "Tutorial"
    url: https://ahlstromcj.github.io/docs/seq66/tutorial/tutorial_main.html
  - label: "Support site"
    url: https://ahlstromcj.github.io/
images:
  - src: /images/tools/seq66/ui.webp
    alt: "Seq66 main window on the Live tab: a grid of coloured MIDI pattern slots for drums, bass, arps and melodies, with tabs for Song, Editor, Events, Playlists, Sets, Mutes and Session and transport controls below"
    source: "Image: Chris Ahlstrom (GitHub)"
    permission: "official repository screenshot, https://github.com/ahlstromcj/seq66 (doc/latex/images/main-window/main-windows-perstfic.png), downloaded 2026-12-18; cropped to the main window"
demos:
  - title: "Yamaha TG100 with seq66"
    youtube_id: "LjHPtlvjgnM"
    source: "AndrewsVintageKeyboards (YouTube)"
    official: false
  - title: "Quick: Carla LV2 modular kick drum + seq66 + jack_mixer"
    youtube_id: "HY94dvZQ0Ik"
    source: "Milkii B (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/ahlstromcj/seq66/issues
      note: "Bug reports and questions, answered by the developer"
    - type: Discord
      status: none-found
used_by: []
---

## Summary
Seq66 is a free MIDI sequencer and live looper for Linux and Windows. Patterns sit in a grid like a hardware sampler's pads; you switch them on and off live, group them into mute groups and sets, or arrange them on a song timeline, and the MIDI goes out to your synths. It's for people playing hardware or software synths live from a computer, and for Linux musicians who want a pattern sequencer that can run headless.
