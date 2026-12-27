---
schema_version: 14
name: "slippery chicken"
slug: slippery-chicken
developer: "Michael Edwards"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Common Lisp package, developed with SBCL and installed with Quicklisp or ASDF · needs Common Music; LilyPond and Common Lisp Music are optional"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source; the code is on GitHub"
licence: "GPL-3.0-or-later"
difficulty: expert
difficulty_reason: "You describe pieces in Common Lisp, and there is no graphical interface."
first_release: "2012-05"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Code changes up to 25 Dec 2026 (GitHub); system version 1.1.0"
added: 2026-12-27
peers_checked: 2026-12-28
keywords:
  - k: generative
    why: "Builds whole pieces from rules, rhythm phrases and pitch sets."
  - k: ensemble
    why: "Writes parts for a group of named players and keeps each within its range."
  - k: experimental
    why: "Made for new-music composing, with microtones and nested tuplets."
differentiators:
  - text: "Works from the top down: you define players, rhythm phrases, harmony and a map of the piece, and it writes out the full score."
  - text: "One piece of code can become a printed score, MusicXML, MIDI, a REAPER project or a sound file made from samples."
  - text: "Written in Common Lisp, where most libraries here use Python or C and C++."
  - text: "Made by a composer for his own pieces since 2000, with tools such as Fibonacci transitions, L-systems and rhythm chains."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://michael-edwards.org/sc/
stores: []
links:
  - label: "Developer"
    url: https://michael-edwards.org/sc/
  - label: "Overview"
    url: https://michael-edwards.org/sc/overview.html
  - label: "Source code (GitHub)"
    url: https://github.com/mdedwards/slippery-chicken
  - label: "Install guide"
    url: https://github.com/mdedwards/slippery-chicken/blob/master/install.md
  - label: "Wiki"
    url: https://github.com/mdedwards/slippery-chicken/wiki
images:
  - src: /images/tools/slippery-chicken/ui-1.webp
    alt: "Score made by slippery chicken's 'hello' example: violin, vibraphone and bassoon in 5/8"
    source: "Image: Michael Edwards"
    permission: "official GitHub repository, https://github.com/mdedwards/slippery-chicken (doc/media/sc-noodles.png, rendered example output), downloaded 2026-12-27"
demos:
  - title: "15. What slippery chicken does and how it does it."
    youtube_id: "Zd97aAq0g4A"
    source: "slipperychickenvids (YouTube)"
    official: true
mentions:
  - outlet: "CM mailing list (Stanford)"
    title: "slippery chicken release"
    url: https://cm-mail.stanford.edu/pipermail/cmdist/2012-May/006570.html
    date: "2012-05"
    note: "Michael Edwards' announcement of the open-source release and its first workshops."
community:
  places:
    - type: "GitHub Discussions"
      status: official
      url: https://github.com/mdedwards/slippery-chicken/discussions
used_by: []
---

## Summary
slippery chicken is a free, open-source system for composing with algorithms, written in Common Lisp. You describe the players, rhythms, harmony and shape of a piece in code, and it generates the notes as a score, MIDI or audio. It is for composers comfortable with programming, especially those mixing instruments and electronics.
