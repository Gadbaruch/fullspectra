---
schema_version: 14
name: "LiveCodeLab"
slug: livecodelab
developer: Davide Della Casa
developer_note: "The site says it's maintained by Davide Della Casa and Guy John (rumblesan); the README credits other contributors for MIDI input, the lexer and the French version"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser at livecodelab.net/play, nothing to install · 3D graphics through Three.js, sound through the Web Audio API"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free to play in the browser; source on GitHub under the MIT licence (checked 2026-12-19)"
licence: "MIT"
difficulty: beginner
difficulty_reason: "Typing a single word such as box draws something at once, and the menus hold demos and tutorials; deeper pieces need loops and transforms."
first_release: "2012"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v2.6 commit on GitHub, 1 Dec 2026 (fixes animations freezing until the browser allows audio)"
added: 2026-12-19
peers_checked: 2026-12-24
differentiators:
  - text: "Visuals come first: a short line like box or ball draws 3D shapes as you type, and sound comes from a built-in sample bank played by x-and-dash patterns at a set bpm."
  - text: "Its own small language runs code as soon as it parses, and falls back to the last stable program when new code fails, so a typo mid-performance doesn't stop the show."
  - text: "An Autocode switch makes it rewrite your running code every second, randomly changing numbers, colours and commands for surprise variations."
keywords:
  - k: audiovisual
    why: "3D visuals and sample patterns are written in the same short program."
  - k: live
    why: "Code runs as you type, with no play button, for performing in front of an audience."
  - k: educational
    why: "The README describes using it to teach kids and adults loops and transforms."
  - k: playful
    why: "Describes itself as a place to play \"awesomely offbeat (literally) sounds\"."
  - k: visual
    why: "Most of each program draws shapes, colours and motion."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: http://livecodelab.net/
stores: []
links:
  - label: "Developer"
    url: http://livecodelab.net/
  - label: "Play (web app)"
    url: http://livecodelab.net/play/
  - label: "Source code (GitHub)"
    url: https://github.com/davidedc/livecodelab
images:
  - src: /images/tools/livecodelab/ui-1.webp
    alt: "LiveCodeLab in the browser: a few lines of code over a coloured 3D ball on a gradient background"
    source: "Image: LiveCodeLab"
    permission: "official site, http://livecodelab.net/images/screenshots/ScreenShot34.png (screenshots on the home page), downloaded 2026-12-19"
demos:
  - title: "LiveCodeLab Demo"
    youtube_id: "aSmWbG_Tmp4"
    source: "Nobuo Ryoki (YouTube)"
    official: false
  - title: "Livecodelab - Simple Patterns"
    youtube_id: "BKRuMavPltg"
    source: "Evgeniy Shirinyan (YouTube)"
    official: false
  - title: "LiveCodeLab tutorial with John"
    youtube_id: "TyiAIq_yJbs"
    source: "QUAD Participate (YouTube)"
    official: false
  - title: "65daysofstatic - Prisms (live coding w/ livecodelab)"
    youtube_id: "fl5-4xvDTbg"
    source: "Paolo Montesel (YouTube)"
    official: false
mentions:
  - outlet: "TOPLAP"
    title: "Livecodelab"
    url: https://toplap.org/livecodelab/
    note: "The live coding community's entry: a browser environment focused on live-coded video, with audio also possible."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/davidedc/livecodelab/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
used_by: []
used_by_note: "None found."
---

## Summary
A live-coding playground in the browser for 3D visuals and rhythmic sound. You type short lines in its own language (box, rotate, fill, play) over the running picture; each change takes effect as you type, and play triggers samples from a built-in bank in x-and-dash step patterns at the bpm you set. Made for performing, teaching code to beginners and quick visual sketches with a beat.
