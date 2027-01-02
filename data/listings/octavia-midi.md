---
schema_version: 14
name: "Octavia"
slug: octavia-midi
developer: "Lightingale Community"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "Browsers and Deno; Node.js needs a small helper script"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (LGPL-3.0)"
licence: "LGPL-3.0"
difficulty: expert
difficulty_reason: "A code library; you need JavaScript and some knowledge of MIDI standards."
first_release: "2022-08"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "0.5.2, 10 October 2026 (GitHub releases)"
added: 2026-12-30
keywords:
  - k: low-level
    why: "Gives you the raw MIDI data and lets you choose how much help to add."
  - k: detailed
    why: "Follows 16 ports, 256 channels and the makers’ own MIDI messages."
  - k: vintage
    why: "Knows sound modules such as the MT-32, Yamaha MU and Roland SC-8850."
differentiators:
  - text: "Acts like a MIDI sound module with no sound: it tracks every channel, voice and setting for you to display."
  - text: "Knows the MT-32, GM, GM2, Yamaha XG and Roland GS standards, and less common modules too."
  - text: "Reads and writes MIDI files as a stream, and warns about mistakes in them."
  - text: "Comes with ready-made visualisers that copy the screens of old sound modules."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/ltgcgo/octavia
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/ltgcgo/octavia
  - label: "Documentation"
    url: https://kb.ltgc.cc/octavia/
  - label: "Package (JSR)"
    url: https://jsr.io/@ltgc/octavia
images: []
demos: []
mentions: []
community: {"places": [{"type": "Telegram", "status": "official", "url": "https://t.me/+0I30mcOPTSQ0ZGIx"}], "channels": [{"label": "Mastodon", "url": "https://fosstodon.org/@lightingale"}]}
used_by: []
peers_checked: 2027-01-02
---

## Summary
A JavaScript library for reading, following and writing MIDI. It works out what an old sound module would be doing at each moment of a song, so you can build players, visualisers and converters on top. It makes no sound itself. For web developers working with MIDI files.
