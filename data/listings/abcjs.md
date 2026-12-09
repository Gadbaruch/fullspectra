---
schema_version: 13
name: "abcjs"
slug: abcjs
developer: Paul Rosen
developer_note: "Open-source project led by Paul Rosen, with Gregory Dyke and other contributors"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript library for web pages, installed from npm or a script tag; the visual part works in all modern browsers"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "One function call renders a tune, but you write ABC notation and some JavaScript; the synth API is the fiddliest part."
first_release: "2009"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "6.7.3 on npm (18 Nov 2026)"
added: 2026-12-08
differentiators:
  - text: "Turns ABC text notation into engraved sheet music on a web page, with options for guitar tablature and chord grids."
    vs: &peers [audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "Plays the notation back in the browser with its own synth and chord accompaniment, and can export MIDI files."
    vs: *peers
  - text: "The only library on this shelf built around standard music notation rather than audio processing, playback or MIDI messages."
    vs: *peers
  - text: "Can transpose a tune and return new ABC text in another key."
    vs: *peers
keywords:
  - k: visual
    why: "Its main output is readable sheet music drawn as SVG."
  - k: high-level
    why: "You write tunes in ABC text; the library handles layout, playback and MIDI."
  - k: lightweight
    why: "A plain text format and one JavaScript file put playable notation on any page."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/paulrosen/abcjs
links:
  - label: "Source code (GitHub)"
    url: https://github.com/paulrosen/abcjs
  - label: "Documentation"
    url: https://docs.abcjs.net/
  - label: "Examples"
    url: https://examples.abcjs.net/
  - label: "npm package"
    url: https://www.npmjs.com/package/abcjs
images: []
demos:
  - title: "ラズパイ活用講座 第1回 abcjs 楽譜作成・演奏スクリプト"
    youtube_id: "KcODhxDFz7I"
    source: "ゆっくりラズパイ活用講座 (YouTube)"
    official: false
mentions:
  - outlet: "JavaScript Weekly"
    title: "abcjs"
    url: https://javascriptweekly.com/link/66845/web
    note: "Listed in the JavaScript Weekly newsletter as a library for rendering music notation in the browser."
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/paulrosen/abcjs
      note: "issues and discussions on the repository; the README asks people to contact the author through it"
    - type: Other
      status: official
      url: https://github.com/abcjs-music
      note: "abcjs-music GitHub organisation for related projects, linked from the README"
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Little public discussion found beyond the repository; older notes warned that MIDI playback had broken in newer browsers; current versions play through their own synth."
used_by: []
---

## Summary
A JavaScript library that turns tunes written in ABC, a plain-text music notation, into sheet music on a web page. It can also play the music in the browser with a built-in synth, generate MIDI files, transpose tunes and show guitar tablature or chord grids. It is for web developers building song collections, teaching sites and notation editors.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- notation / sheet music → suggest: new (could become a Feel for notation tools)

## Missing / to check
- Replacement: chosen instead of the Superpowered Web Audio SDK, whose site says "Superpowered is sunsetting" (checked 2026-12-08). abcjs wasn't in data/listings, origin/main or agent/queue.json.
- Images: none. The official site, docs and examples (abcjs.net, docs.abcjs.net, examples.abcjs.net, paulrosen.github.io) are blocked from this session, and the README only has a logo. Add a screenshot of rendered notation from the official examples when reachable.
- Demos: only one video found that shows abcjs itself (a Japanese tutorial); Michael Eskin's ABC Transcription Tools videos use abcjs inside another app and were left out.
- First release 2009 from the licence copyright ("2009-2026 Paul Rosen and Gregory Dyke"); npm package since April 2017.
- JavaScript Weekly mention not opened (from search results).
- Famous use: none found.

## History
- 2026-12-08 created and published by agent (batch 11, thin shelves), requested by Gad, as the replacement for the sunsetting Superpowered Web Audio SDK; filed under Web audio libraries: the README calls it a "Javascript library for rendering standard music notation in a browser" that can also "generate MIDI files or play them directly in your browser".
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
