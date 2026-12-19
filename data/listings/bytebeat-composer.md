---
schema_version: 14
name: "Bytebeat Composer"
slug: bytebeat-composer
developer: "SthephanShi"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in a web browser, on desktop and mobile. The source can also be built with Node.js; the song library's server side needs PHP 8 and MySQL."
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free to use at dollchan.net/bytebeat; source on GitHub under the MIT licence (checked 18 Dec 2026)."
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Playing the library takes no skill, but writing songs means writing one-line formulas with bitwise and arithmetic operators."
first_release: "2019-01"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "No tagged releases; the GitHub repository was last updated 20 Nov 2026"
added: 2026-12-18
peers_checked: 2026-12-19
keywords:
  - k: low-level
    why: "A song is a formula that computes every audio sample from a time counter."
  - k: glitchy
    why: "Bitwise maths and 8-bit wrap-around give harsh, buzzing, stepped tones."
  - k: lo-fi
    why: "Classic bytebeat runs at 8 kHz and 8 bits; the sample rate can go as low as 4 kHz."
  - k: minimal
    why: "Whole pieces fit in 256 bytes or 1 KB of code, and a byte counter keeps score."
differentiators:
  - text: "A whole piece is one expression of the time variable t, run once per sample, with bytebeat, signed bytebeat, floatbeat and funcbeat modes."
  - text: "Comes with a searchable library of community songs, filtered by code size and mode, with remix trees showing which song came from which."
  - text: "A scope draws the output as points, a waveform, a 2D diagram or an FFT spectrum, so many formulas also make pictures."
  - text: "A song's code, sample rate and mode are saved in its link, so sharing a piece is sharing a URL, and output can be recorded to an OGG file."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://dollchan.net/bytebeat/
stores: []
links:
  - label: "Open Bytebeat Composer (free, in the browser)"
    url: https://dollchan.net/bytebeat/
  - label: "Source (GitHub)"
    url: https://github.com/SthephanShinkufag/bytebeat-composer
images:
  - src: /images/tools/bytebeat-composer/ui.webp
    alt: "Bytebeat Composer control bar with time counter, transport, zoom, Combined scope mode, Bytebeat mode and an 8000 Hz sample rate, above a scope drawing repeating Sierpinski-like triangle patterns"
    source: "Image: SthephanShi (GitHub)"
    permission: "official README screenshot, https://github.com/SthephanShinkufag/bytebeat-composer, downloaded 2026-12-18"
demos: []
mentions: []
community:
  places:
    - type: Forum
      status: official
      url: https://dollchan.net/btb/
      note: "Discussion threads linked from the README"
    - type: GitHub issues
      status: official
      url: https://github.com/SthephanShinkufag/bytebeat-composer/issues
used_by: []
---

## Summary
Bytebeat Composer is a free browser player and editor for bytebeat, music written as a single formula that calculates every audio sample from a time counter. You type or edit the formula, hear it change as you go, and watch the waveform on a scope; a large library of songs gathered from the bytebeat community is there to play, study and remix. It's for code-curious musicians, demoscene fans and anyone who likes harsh, tiny, mathematical sounds.
