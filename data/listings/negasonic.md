---
schema_version: 14
name: "Negasonic"
slug: negasonic
developer: "merongivian"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser with nothing to install · alpha, tried only in Chrome by its maker · can be served from your own machine"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free in the browser, no account"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Commands are short and the editor suggests them, but you write Ruby."
first_release: "2018"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Rewritten in December 2026, with commits up to 28 December (GitHub)"
added: 2026-12-28
peers_checked: 2027-01-01
keywords:
  - k: live
    why: "Change the code while the song plays."
  - k: loop-based
    why: "Songs are built from cycles, bars that repeat."
  - k: lightweight
    why: "Opens as a web page."
  - k: playful
    why: "A few lines give you a beat."
differentiators:
  - text: "You write real Ruby: CRuby itself runs inside the page, so its loops and lists work in a song."
  - text: "Sound comes from the SunVox engine, with seven synths and sixteen effects."
  - text: "The code behind each note is underlined as it plays."
  - text: "The whole song is kept in the page’s address, so copying the link shares it."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-28
url: https://merongivian.github.io/negasonic/
stores: []
links:
  - label: "Open in the browser"
    url: https://merongivian.github.io/negasonic/
  - label: "Source code and guide (GitHub)"
    url: https://github.com/merongivian/negasonic
images:
  - src: /images/tools/negasonic/ui.webp
    alt: "Negasonic: Ruby code for drums, bass and a scale on a dark editor, with a yellow play button"
    source: "Image: screenshot of the app"
    permission: "screenshot of the official web app, https://merongivian.github.io/negasonic/browser/, taken 2026-12-28"
demos: []
mentions: []
used_by: []
---

## Summary
A live-coding page for the browser. You write a song in Ruby with commands modelled on Sonic Pi, press a key to play it, and change it while it runs. For people who know a little Ruby, or are happy to learn it by making beats.
