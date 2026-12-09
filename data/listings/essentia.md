---
schema_version: 13
name: Essentia
slug: essentia
developer: Music Technology Group (UPF)
developer_note: "Research lab at Universitat Pompeu Fabra, Barcelona"
category: code/audio-analysis-libraries
platforms: [macOS, Linux, Web]
platforms_note: "C++ library with Python bindings (pip install essentia) · also a Vamp plugin for Sonic Visualiser and a JavaScript/WebAssembly port (Essentia.js) · Python wheels for macOS and Linux only (no Windows wheel on PyPI)"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: expert
difficulty_reason: "C++ or Python plus music information retrieval concepts; aimed at researchers and developers."
first_release: "2013"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "Repository pushed Nov 2026; latest PyPI build 2.1b6.dev1438 (May 2026)"
added: 2026-12-07
differentiators:
  - text: "Hundreds of analysis algorithms plus pretrained models for mood and genre."
    vs: &peers [aubio, crepe, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "C++ with Python bindings, and runs in the browser via Essentia.js."
    vs: *peers
keywords:
  - k: detailed
    why: "A large set of algorithms for spectral, rhythmic, tonal and high-level music descriptors."
  - k: low-level
    why: "A C++ library you can build into your own apps, with Python on top."
  - k: real-time
    why: "Optimised algorithms that run on live input, e.g. real-time classification demos."
  - k: experimental
    why: "Ships research models (TensorFlow) for tagging, genre and mood."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://essentia.upf.edu/
stores: []
links:
  - label: Developer
    url: https://essentia.upf.edu/
  - label: Source code (GitHub)
    url: https://github.com/MTG/essentia
images:
  - src: /images/tools/essentia/logo.webp
    alt: "Essentia logo"
    source: "Image: Music Technology Group (UPF)"
    permission: "official repo, https://github.com/MTG/essentia (doc/sphinxdoc/_static/essentia_logo.png), downloaded 2026-12-07"
demos:
  - title: "Real-time audio classification with Essentia and TensorFlow"
    youtube_id: "yssBE6oafLs"
    source: "MusicTechnologyGroup (YouTube)"
    official: true
  - title: "Tensorflow Audio Models in Essentia"
    youtube_id: "25YPvwIC-aE"
    source: "MusicTechnologyGroup (YouTube)"
    official: true
  - title: "Essentia Tutorial by Nicolas Wack (1 of 2)"
    youtube_id: "6e1_6_UCzRw"
    source: "CompMusic (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/MTG/essentia/discussions
    - type: GitHub Issues
      status: official
      url: https://github.com/MTG/essentia/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found. (The official site lists companies using it, e.g. Freesound; product use isn't 'used by'.)"
---

## Summary
A research-grade library for analysing audio and music, from Barcelona's Music Technology Group: hundreds of algorithms for spectrum, rhythm, key, loudness and higher-level tags like mood and genre, plus pretrained models. It's written in C++ with Python bindings and also runs in the browser via Essentia.js. For developers and researchers building analysis into apps.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- music-information-retrieval → suggest: none (covered by `detailed`)

## Missing / to check
- Image is the logo (code-tool exception); no editor or interface screenshot exists.
- No independent press mentions found (KVR forum only).
- Versioning is odd: last stable GitHub release 2.0.1 (2014); current releases are 2.1 beta builds on PyPI. No Windows wheel on PyPI; Windows left out of platforms. Web = Essentia.js (separate repo, last checked stale in batch 1).
- First release: GitHub repo from Jun 2013 (open-sourced then); low confidence.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Plugin & app frameworks (closest shelf): GitHub "C++ library for audio and music analysis, description and synthesis".
- 2026-12-07 moved to Code › Audio & analysis libraries (new shelf), decided by Gad.
- 2026-12-07 approved by Gad ("approve librosa, Essentia and Pedalboard")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 3 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
