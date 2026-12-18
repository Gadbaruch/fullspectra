---
schema_version: 14
name: "KnobKraft Orm"
slug: knobkraft-orm
developer: "Christof Ruch"
category: utilities/midi-tools
platforms: [macOS, Windows, Linux]
platforms_note: "Linux also through Nixpkgs · needs a supported hardware synth and a MIDI connection to send or fetch sounds; files can be imported and sorted without one"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub; open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "Browsing and tagging is simple, but you need to set up MIDI both ways and know which sends can overwrite a stored sound."
first_release: "2020-04"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "Version 2.10.2, 15 Sep 2026 (GitHub releases)"
added: 2026-12-17
keywords:
  - k: vintage
    why: "Covers synths from the 1980s on, such as the DX7, Korg DW-8000, Roland D-50 and Oberheim Matrix 1000."
  - k: educational
    why: "Its manual explains edit buffers, banks and hardware memory, and a guide teaches you to add a synth."
  - k: detailed
    why: "Compares patches side by side and spots duplicates by their data, not their names."
peers_checked: 2026-12-19
differentiators:
  - text: "Makes no music itself: it fetches, stores and sends back the sounds inside hardware synths, over MIDI SysEx."
  - text: "One searchable library for about 90 synths and synth families from 27 makers, each marked working, beta or alpha."
  - text: "Spots duplicates by fingerprinting the sound data, so a renamed copy is still recognised."
  - text: "Support for a synth it lacks can be added as a Python script, with a public guide and test suite."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://knobkraft.com/
stores: []
links:
  - label: "Developer"
    url: https://knobkraft.com/
  - label: "Download"
    url: https://knobkraft.com/docs/download/
  - label: "Supported synths"
    url: https://knobkraft.com/docs/supported-synths/
  - label: "Manual"
    url: https://knobkraft.com/docs/
  - label: "GitHub"
    url: https://github.com/christofmuc/KnobKraft-orm
images:
  - src: /images/tools/knobkraft-orm/ui.webp
    alt: "KnobKraft Orm’s library: a grid of named Prophet Rev2 patches coloured by category, with category filters above and import buttons below"
    source: "Image: KnobKraft"
    permission: "official docs, https://knobkraft.com/docs/learn/overview/ (docs/youtube-screenshot.PNG, cropped to the app window), downloaded 2026-12-17"
demos:
  - title: "KnobKraft Orm (Video #1) - The Basics"
    youtube_id: "lPoFOVpTANM"
    source: "KnobKraft (YouTube)"
    official: true
community:
  places:
    - type: "GitHub Discussions"
      status: official
      url: https://github.com/christofmuc/KnobKraft-orm/discussions
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@knobkraft
used_by: []
---

## Summary
KnobKraft Orm is a free librarian for the sounds in your hardware synths. It pulls banks and patches over MIDI or from SysEx files into one database on your computer, where you can search, tag, mark favourites and build lists, then send sounds back to the synth. It’s for owners of one or many MIDI synths who want their patches backed up and findable.
