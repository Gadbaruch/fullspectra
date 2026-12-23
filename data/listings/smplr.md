---
schema_version: 14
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
  - text: "Loads samples from public online repositories when an instrument starts, so an app needs no sample files of its own."
  - text: "Reads SoundFont2 (.sf2) files and SFZ-style presets directly in the browser."
  - text: "Includes a sequencer with tracks, patterns and a song mode, and renders offline to a WAV file."
peers_checked: 2026-12-10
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
images:
  - src: /images/tools/smplr/demo-mallet.webp
    alt: "smplr demo page: a sampled balafon loaded and ready, with volume and reverb sliders and an on-screen piano keyboard"
    source: "Image: smplr (screenshot by Fullspectra)"
    permission: "screenshot of the official demo site, https://danigb.github.io/smplr/, taken 2026-12-23 (cropped to one instrument)"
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
