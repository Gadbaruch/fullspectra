---
schema_version: 13
name: Basic Pitch
slug: basic-pitch
developer: Spotify (Audio Intelligence Lab)
developer_note: "Open-sourced by Spotify's audio research team"
category: code/ai-music-models
platforms: [Web, Linux, macOS, Windows]
platforms_note: "Free browser demo at basicpitch.io · Python library and command line (pip install basic-pitch) · TypeScript version for the web"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (Apache 2.0)"
licence: "Code and bundled model weights: Apache-2.0"
difficulty: beginner
difficulty_reason: "Drop a file into the browser demo; the Python library is for developers."
first_release: "2022-06"
first_release_confidence: high
last_update: "2024-08"
last_update_note: "v0.4.0 (GitHub release, Aug 2024)"
added: 2026-12-07
differentiators:
  - text: "Converts audio to MIDI, including chords and pitch bends."
    vs: &peers [ace-step, audioldm-2, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, rave, spleeter, stable-audio-open, yue]
  - text: "Try it in the browser, or use the Python library."
    vs: *peers
keywords:
  - k: minimal
    why: "A tiny model (under 17K parameters) that runs fast on an ordinary computer."
  - k: high-level
    why: "Audio in, MIDI out: polyphonic notes and pitch bends from any instrument or voice."
  - k: playful
    why: "Sing or play into the browser demo and get a MIDI file back."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://basicpitch.spotify.com/
stores: []
links:
  - label: Developer (web demo)
    url: https://basicpitch.spotify.com/
  - label: Source code (GitHub)
    url: https://github.com/spotify/basic-pitch
  - label: Spotify Engineering announcement
    url: https://engineering.atspotify.com/2022/6/meet-basic-pitch
images:
  - src: /images/tools/basic-pitch/ui-1.webp
    alt: "Basic Pitch web app with its audio drop zone and record button"
    source: "Image: screenshot of the app"
    permission: "screenshot of the official web app at https://basicpitch.spotify.com/, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "Basic Pitch demo: Convert audio into MIDI using ML"
    youtube_id: "DhlvfgS73ZQ"
    source: "Spotify R&D (YouTube)"
    official: true
  - title: "Spotify Made an Audio to MIDI Converter (?!?) - Basic Pitch Overview"
    youtube_id: "M7LQYW6DCb0"
    source: "bad snacks (YouTube)"
    official: false
  - title: "Finally, a Free Audio to MIDI Converter That Actually Works"
    youtube_id: "c5CIV0tFlMA"
    source: "Polarity Music (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/spotify/basic-pitch/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
Spotify's free, open-source audio-to-MIDI converter. It listens to a recording of almost any instrument or voice and writes out the notes as MIDI, including chords and pitch bends like vibrato and slides. Try it in the browser, or use the Python library in your own tools.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- audio-to-midi → suggest: new

## Missing / to check
- Images: one screenshot of the official web app (no official image exists); replace if the developer publishes one.
- URL: basicpitch.io (linked in the README) redirects to basicpitch.spotify.com (checked 7 Dec 2026).
- Licence: README says Apache 2.0; Hugging Face model tag apache-2.0. Weights ship inside the package.
- No independent press found by search (only Spotify's own engineering blog, used as a link).
- Last release Aug 2024.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models (transcription model); Spotify calls it an "open source audio-to-MIDI converter".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 screenshot of the official web app added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).
