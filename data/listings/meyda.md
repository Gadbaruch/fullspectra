---
schema_version: 14
name: Meyda
slug: meyda
developer: Meyda core team
developer_note: "Hugh Rawlinson, Nevo Segal, Jakub Fiala and Sam Wray"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "JavaScript library for the browser (Web Audio API) and Node.js; also a command-line tool for offline extraction"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Simple API, but using features like spectral centroid or MFCC well needs some audio-analysis knowledge."
first_release: "2014"
first_release_confidence: medium
last_update: "2024-04"
last_update_note: "v5.6.3 (GitHub release, 21 Apr 2024)"
added: 2026-12-07
differentiators:
  - text: "Extracts audio features like loudness, spectral centroid and MFCCs."
  - text: "For audio-reactive visuals and installations."
peers_checked: 2026-12-09
keywords:
  - k: real-time
    why: "Extracts loudness, spectral and timbre features live from a microphone or stream."
  - k: high-level
    why: "Ask for a feature by name; the FFT and windowing are handled for you."
  - k: minimal
    why: "A small, focused library that does one job: audio feature extraction."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://meyda.js.org/
stores: []
links:
  - label: Developer (docs)
    url: https://meyda.js.org/
  - label: Source code (GitHub)
    url: https://github.com/meyda/meyda
images:
  - src: /images/tools/meyda/logo.webp
    alt: "Meyda logo"
    source: "Image: Meyda"
    permission: "official GitHub organisation avatar, https://github.com/meyda, downloaded 2026-12-07"
demos: []
mentions: []
community:
  places:
    - type: Slack (Web Audio Slack, #meyda)
      status: official
      note: "Linked from meyda.js.org; sign-up required"
    - type: GitHub Issues
      status: official
      url: https://github.com/meyda/meyda/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A JavaScript library for audio feature extraction: it reads sound live through the Web Audio API (or from arrays offline) and reports things like loudness, spectral centroid, rolloff and MFCCs. Useful for audio-reactive visuals, music analysis and interactive installations in the browser.
