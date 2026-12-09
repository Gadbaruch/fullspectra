---
schema_version: 13
name: "smplr"
slug: smplr
developer: danigb
developer_note: "GitHub user danigb, who also created the Tonal music-theory library"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "Runs in any browser with the Web Audio API; install from npm or import straight from a CDN such as unpkg · works with standardized-audio-context"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); samples are loaded from public sample repositories, so there's nothing to host"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "A few lines of JavaScript load an instrument and play notes; sequencing, presets and custom instruments need more reading of the long README."
first_release: "2015-12"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "1.3.0 on npm (30 Nov 2026): note handles with fadeTo and glideTo, velocity curves, more SFZ import options"
added: 2026-12-09
keywords:
  - k: realistic
    why: "Plays multisampled recordings of real instruments, such as a Steinway grand with four velocity layers and a double bass."
  - k: high-level
    why: "Load an instrument by name and call start() with a note; sample loading and voice handling are done for you."
  - k: lightweight
    why: "No server or setup: the samples stream from online repositories when an instrument loads."
differentiators:
  - text: "Ships ready-to-play sampled instruments: a Steinway grand, electric pianos, drum machines, Mellotron, mallets, a double bass and General MIDI soundfonts."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, tone-js, wavesurfer-js, web-audio-modules, webmidi-js, webpd]
  - text: "Loads samples from public online repositories when an instrument starts, so an app needs no sample files of its own."
    vs: *peers
  - text: "Reads SoundFont2 (.sf2) files and SFZ-style presets directly in the browser."
    vs: *peers
  - text: "Includes a sequencer with tracks, patterns and a song mode, and renders offline to a WAV file."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/danigb/smplr
stores: []
links:
  - label: "GitHub"
    url: https://github.com/danigb/smplr
  - label: "Demo"
    url: https://danigb.github.io/smplr/
  - label: "npm"
    url: https://www.npmjs.com/package/smplr
images: []
demos: []
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/danigb/smplr/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
---

## Summary
A JavaScript library of sampled instruments for the Web Audio API. You create an instrument, such as a grand piano, a drum machine or a General MIDI soundfont, and play or schedule notes on it, with volume, pan, reverb, MIDI CC and a built-in sequencer; the samples are fetched from public online repositories, so there's no sample hosting to set up. It's for web developers building music apps, games and teaching tools that need real instrument sounds.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- sampler → suggest: new (function; not a Feel)

## Missing / to check
- Research limits: github.com and npmjs.com (Cloudflare) not readable; README, CHANGELOG and package.json read through raw.githubusercontent.com and the npm registry JSON on 2026-12-09. The demo site (danigb.github.io/smplr) is a JavaScript app with no readable text.
- first_release: npm shows 0.1.0 on 9 Dec 2015, then nothing until 0.3.0 in March 2023; the 2015 package may have been an early version of a different design, so confidence medium.
- Images: the demo site renders in the browser only, and no screenshot or video was found. No image.
- Demos: no video about smplr found.
- Mentions: no articles or forum threads found.
- Famous use: none found.
- developer_note: "created the Tonal library" comes from the Tonal listing (GitHub user danigb); full name not confirmed.

## History
- 2026-12-09 created and published by agent (batch 13A), requested by Gad; filed under Web audio libraries: README calls it "a collection of sampled instruments for Web Audio API ready to be used with no setup required". Facts from the repo (via raw) and the npm registry.
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
