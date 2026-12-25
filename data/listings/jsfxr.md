---
schema_version: 14
name: "jsfxr"
slug: jsfxr
developer: "Chris McCormick"
developer_note: "Maintains jsfxr, the JavaScript port of DrPetter's sfxr first made by Eric Fredricksen, and its paid Pro version"
category: instruments/experimental
platforms: [Web]
platforms_note: "Runs in the browser at sfxr.me; nothing to install. Also a JavaScript library on npm (jsfxr) for web games and Node.js"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free in the browser at sfxr.me, no account; public domain (Unlicense) on GitHub. A separate Jsfxr Pro at pro.sfxr.me adds mp3/ogg export, sound packs and cloud sync; its price wasn't shown (checked 14 Dec 2026)"
difficulty: beginner
difficulty_reason: "Click a preset such as Jump or Explosion for a random sound, then nudge sliders or press Mutate."
first_release: "2011-08"
first_release_confidence: medium
last_update: "2026-05"
last_update_note: "npm version 1.4.1, published 5 May 2026; last GitHub commit the same day"
added: 2026-12-14
peers_checked: 2026-12-25
keywords:
  - k: chiptune
    why: "Square, saw, sine and noise blips in the 8-bit game tradition."
  - k: playful
    why: "Random and Mutate buttons make a new sound at every click."
  - k: lightweight
    why: "A single web page; 8-bit, 8 kHz exports of a few kilobytes."
  - k: lo-fi
    why: "Sample rate down to 8 kHz and 8-bit sample size."
differentiators:
  - text: "A web page with no desktop version or install: pick a preset, tweak sliders and download a WAV or a JSON file of the settings."
  - text: "Each sound gets a permalink that rebuilds it from its settings, so a sound can be shared or saved as a link."
  - text: "Also a JavaScript library on npm that plays saved sounds from their settings inside a web game, released into the public domain."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://sfxr.me/
stores: []
links:
  - label: "jsfxr (free)"
    url: https://sfxr.me/
  - label: "Source code (GitHub)"
    url: https://github.com/chr15m/jsfxr
  - label: "npm package"
    url: https://www.npmjs.com/package/jsfxr
  - label: "Jsfxr Pro (paid)"
    url: https://pro.sfxr.me/
images:
  - src: /images/tools/jsfxr/ui-1.webp
    alt: "jsfxr in the browser: preset buttons (Random, Pickup/coin, Laser/shoot, Explosion, Jump and more) on the left, waveform tabs and columns of envelope, frequency, vibrato and filter sliders in the middle, and Play, WAV download, sample rate, sample size, permalink and a waveform view on the right"
    source: "Image: jsfxr (screenshot by Fullspectra)"
    permission: "screenshot of the live web app, https://sfxr.me/, taken 2026-12-14"
demos:
  - title: "Jsfxr Pro retro 8-bit sound FX generator"
    youtube_id: "X7nGlvEeL24"
    source: "mccormix (YouTube)"
    official: true
  - title: "Crea effetti sonori 8-bit completamente online con jsfxr!"
    youtube_id: "v-UOZ4bEKWc"
    source: "Samuele Sciacca (YouTube)"
    official: false
  - title: "Crea tus Propios Efectos de Sonido Gratis"
    youtube_id: "E-whZN5dl10"
    source: "Xan Tips (YouTube)"
    official: false
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
    - type: GitHub Issues
      status: official
      url: https://github.com/chr15m/jsfxr/issues
  channels:
    - label: "YouTube (mccormix)"
      url: https://www.youtube.com/@mccormix
used_by: []
used_by_note: "None found."
---

## Summary
A free sound-effect maker for retro games that runs in the browser. Click a preset such as Pickup/coin, Laser/shoot, Explosion or Jump for a random sound in that style, then shape it with sliders for the envelope, pitch slide, vibrato, arpeggio, duty cycle and filters, or press Mutate for a variation. Download the result as a WAV at 8 to 44 kHz, save its settings as JSON or share it as a link. It's a JavaScript port of DrPetter's sfxr, and the same code is a library game developers can load to play sounds in a web game. For game makers and anyone after quick bleeps and zaps.
