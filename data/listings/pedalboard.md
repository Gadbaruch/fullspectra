---
schema_version: 14
name: Pedalboard
slug: pedalboard
developer: Spotify (Audio Intelligence Lab)
developer_note: "Built by Spotify's Audio Intelligence Lab (main contributor Peter Sobot); on top of JUCE"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python library (pip install pedalboard) · loads third-party VST3 and Audio Unit plugins · Apple silicon supported"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: expert
difficulty_reason: "A Python library: you need to write code, though the API for chaining effects is short."
first_release: "2021-09"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "v0.9.26 (GitHub release, 7 Oct 2026)"
added: 2026-12-07
differentiators:
  - text: "Processes audio with effect chains, including your own VST3 and AU plugins."
  - text: "Built by Spotify on JUCE for batch and research work."
peers_checked: 2026-12-10
keywords:
  - k: high-level
    why: "Chain built-in effects or your own VST3/AU plugins in a few lines of Python."
  - k: automatic
    why: "Made for batch processing: render thousands of files or augment training data without a DAW."
  - k: real-time
    why: "Can also stream live audio through a plugin chain."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://spotify.github.io/pedalboard/
stores: []
links:
  - label: Developer (docs)
    url: https://spotify.github.io/pedalboard/
  - label: Source code (GitHub)
    url: https://github.com/spotify/pedalboard
  - label: Launch post (Spotify Engineering)
    url: https://engineering.atspotify.com/2021/09/introducing-pedalboard-spotifys-audio-effects-library-for-python
images:
  - src: /images/tools/pedalboard/logo.webp
    alt: "Pedalboard logo"
    source: "Image: Spotify"
    permission: "official repo, https://github.com/spotify/pedalboard (README logo image), downloaded 2026-12-07"
demos:
  - title: "Working with Audio in Python feat. Pedalboard (Peter Sobot) - PyTexas 2024"
    youtube_id: "fI8cbEsxz8I"
    source: "PyTexas (YouTube)"
    official: false
  - title: "Working with Audio in Python (feat. Pedalboard) - presented by Peter Sobot"
    youtube_id: "NYhkqXpFAlg"
    source: "EuroPython Conference (YouTube)"
    official: false
  - title: "[Pythonプログラミング]Spotifyの音声エフェクトライブラリ「Pedalboard」を試してみる"
    youtube_id: "jbQYO8BYXcw"
    source: "乙py先生のプログラミング教室 (YouTube)"
    official: false
mentions:
  - outlet: "Spotify Engineering"
    title: "Introducing Pedalboard: Spotify's Audio Effects Library for Python"
    url: https://engineering.atspotify.com/2021/09/introducing-pedalboard-spotifys-audio-effects-library-for-python
    date: "2021-09"
    note: "The developer's launch post: uses in machine learning, scripted content and creative work."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/spotify/pedalboard/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Python library for processing audio with effects: load a file, run it through a chain of built-in effects (compressor, reverb, distortion, pitch shift and more) or your own VST3 and Audio Unit plugins, and save the result. Spotify built it on JUCE for research and batch work, such as preparing data for machine learning, but it's equally handy for scripting your own processing.
