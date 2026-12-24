---
schema_version: 14
name: "linuxwave"
slug: linuxwave
developer: "Orhun Parmaksız"
category: toys/generative-pieces
platforms: [macOS, Windows, Linux]
platforms_note: "Command-line program · in the Arch and Void Linux package repositories · Docker image available"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub releases; open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "One command makes a file, but you work in a terminal and set scales as numbers."
first_release: "2023-04"
first_release_confidence: high
last_update: "2026-04"
last_update_note: "Version 0.4.0, 21 Apr 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-24
keywords:
  - k: generative
    why: "Random data picks the notes, so each default run comes out different."
  - k: chiptune
    why: "Its presets include a raw 8-bit setting for chip-style sound."
  - k: minimal
    why: "One tone playing notes from one scale, with no interface beyond the command line."
differentiators:
  - text: "Turns data into notes: the system’s random numbers by default, or any file you give it."
  - text: "A command-line program: you type the scale, base note, sample rate and length as options, and it writes a WAV file."
  - text: "Can send its sound straight to a media player or another program instead of saving a file."
  - text: "Free and open source (MIT), written in Zig, and usable as a package in other Zig projects."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-17
url: https://github.com/orhun/linuxwave
stores: []
links:
  - label: "GitHub"
    url: https://github.com/orhun/linuxwave
  - label: "Download (releases)"
    url: https://github.com/orhun/linuxwave/releases
  - label: "Project page"
    url: https://orhun.dev/linuxwave/
images:
  - src: /images/tools/linuxwave/terminal.webp
    alt: "linuxwave in a terminal: its list of options, then a command that saves music.wav"
    source: "Image: Orhun Parmaksız"
    permission: "developer's GitHub repository, https://github.com/orhun/linuxwave (frame of assets/demo.gif), downloaded 2026-12-17"
demos:
  - title: "Generate music from the entropy of Linux 🐧🎵 【ｌｉｎｕｘｗａｖｅ】"
    youtube_id: "SLiEuvDmo8M"
    source: "Terminal Chef (YouTube)"
    official: true
mentions:
  - outlet: "LinuxLinks"
    title: "Linux Candy: linuxwave - generate music from the entropy of Linux"
    url: https://www.linuxlinks.com/linux-candy-linuxwave-generate-music-entropy/
    date: "2023-04"
    note: "Explains the idea of entropy, then installs and runs it."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/orhun/linuxwave/discussions
used_by: []
---

## Summary
linuxwave is a small terminal program that makes music out of random data. It reads bytes from the system, or from a file you choose, maps them to notes in a scale and saves the result as a WAV file. It’s for people at home in a terminal who like happy accidents.
