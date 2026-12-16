---
schema_version: 14
name: "DX7 Synth JS"
slug: dx7-synth-js
developer: Matt Montag
developer_note: "An independent developer who builds music projects for the browser, including Chip Player JS; DX7 Synth JS is his open-source DX7 emulation"
category: instruments/synths/fm-additive
platforms: [Web]
platforms_note: "Runs in the browser at mmontag.github.io/dx7-synth-js; the README names Chrome and Firefox. Uses Web MIDI for a hardware keyboard, or plays from the computer keyboard. Polyphony is 12 voices, 8 on phones and tablets (config.js)"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free in the browser; source on GitHub under the MIT licence"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Playing the 32 factory sounds takes seconds; making your own means learning FM operators, algorithms and the DX7's rate/level envelopes."
first_release: "2015-01"
first_release_confidence: medium
last_update: "2025-05"
last_update_note: "Last commits 18 May 2025 on GitHub (build fixes, Space bar also stops MIDI and demo playback); no tagged releases"
added: 2026-12-13
keywords:
  - k: vintage
    why: "Recreates the 1983 Yamaha DX7 and loads its original factory voice bank."
  - k: hardware-like
    why: "The page is laid out like the DX7: LCD patch display, membrane-style buttons, envelope sliders and algorithm diagram."
  - k: detailed
    why: "Every operator's level, pan, frequency, envelope rates and levels sit on one page, with no hidden menus."
  - k: lightweight
    why: "A single web page; nothing to install."
differentiators:
  - text: "The only synth in this category that runs in a web browser, played from the computer keyboard or a MIDI keyboard via Web MIDI."
  - text: "Free and open source under the MIT licence, with the JavaScript source on GitHub."
  - text: "Plays bundled MIDI files (jazz standards, Chopin, Rachmaninoff) through the current patch, so you can hear a sound in a full piece."
  - text: "Edited patches are saved in the browser's own storage over the 32 factory voices; there is no SysEx file import."
peers_checked: 2026-12-17
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-13
url: https://mmontag.github.io/dx7-synth-js/
stores: []
links:
  - label: "Developer"
    url: https://mmontag.github.io/dx7-synth-js/
  - label: "GitHub (source, MIT)"
    url: https://github.com/mmontag/dx7-synth-js
  - label: "Yamaha DX7 and MIDI in JavaScript (developer post)"
    url: https://mattmontag.com/?p=1705
images:
  - src: /images/tools/dx7-synth-js/ui-1.webp
    alt: "DX7 Synth JS in the browser: a dark DX7-style panel with an LCD showing E.PIANO 1, the algorithm diagram and six rows of operator knobs and envelope sliders"
    source: "Image: Matt Montag (screenshot of the live tool)"
    permission: "official site, https://mmontag.github.io/dx7-synth-js/ (screenshot of the live page, cropped to the panel), taken 2026-12-13"
demos: []
mentions:
  - outlet: Playtronica
    title: "DX7 Synth JS (Web Synths Collection)"
    url: https://synth.playtronica.com/dx7/
    note: "Listed in Playtronica's collection of browser synths as an online emulator of the DX7."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/mmontag/dx7-synth-js/issues
      note: "Bug reports on the official repository"
    - type: Discord
      status: none-found
      note: "No Discord, forum or subreddit linked from the tool page or README (13 Dec 2026)"
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Yamaha DX7 rebuilt as a web page with the Web Audio and Web MIDI APIs. It opens with the DX7's 32 factory voices; you play from the computer keyboard or a MIDI keyboard and edit the six operators, 32 algorithms, envelopes and LFO on a DX7-style panel. The developer calls it a high-level emulation, close enough for most DX7 patches; keyboard scaling isn't implemented. For anyone who wants to hear or learn DX7-style FM without installing anything.
