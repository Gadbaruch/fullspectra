---
schema_version: 13
name: librosa
slug: librosa
developer: librosa contributors
developer_note: "Started by Brian McFee (then at Columbia's LabROSA, now NYU); community-maintained"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python library (pip or conda) · used in notebooks and scripts"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (ISC)"
licence: "ISC"
difficulty: expert
difficulty_reason: "Python and some signal-processing knowledge (spectrograms, MFCCs) are needed to use it well."
first_release: "2012"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "1.0.1 (GitHub release, 12 Nov 2026)"
added: 2026-12-07
differentiators:
  - text: "The Python library widely taught in music information retrieval."
    vs: &peers [aubio, crepe, essentia, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Tempo, beats, chroma and ML features from a track."
    vs: *peers
keywords:
  - k: detailed
    why: "Tempo, beats, pitch, chroma, onsets and spectral features from any recording."
  - k: high-level
    why: "One function call per analysis, with plotting helpers for spectrograms."
  - k: educational
    why: "The standard library in music information retrieval courses and tutorials."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://librosa.org/
stores: []
links:
  - label: Developer
    url: https://librosa.org/
  - label: Documentation
    url: https://librosa.org/doc/latest/
  - label: Source code (GitHub)
    url: https://github.com/librosa/librosa
images:
  - src: /images/tools/librosa/logo.webp
    alt: "librosa logo"
    source: "Image: librosa"
    permission: "official repo, https://github.com/librosa/librosa (docs/img/librosa_logo_text.png), downloaded 2026-12-07"
demos:
  - title: "How to Extract Spectrograms from Audio with Python"
    youtube_id: "3gzI4Z2OFgY"
    source: "Valerio Velardo - The Sound of AI (YouTube)"
    official: false
  - title: "Introduction to Librosa: Audio Waveforms & Spectrograms in Python"
    youtube_id: "mUeRxXwtZAs"
    source: "Code Meowstro (YouTube)"
    official: false
  - title: "How to calculate MFCCs with Librosa Python module"
    youtube_id: "U5xC__HZxM8"
    source: "EKB PhD (YouTube)"
    official: false
mentions:
  - outlet: "Real Python"
    title: "Episode #96: Manipulating and Analyzing Audio in Python"
    url: https://realpython.com/podcasts/rpp/96/
    note: "Podcast episode on Python audio tools that covers librosa for music analysis."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/librosa/librosa/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
The go-to Python library for analysing music and audio: load a track and get its tempo and beats, pitch and chroma, onsets, spectrograms and the features machine-learning models use. It's widely taught in music information retrieval and audio ML courses. A tool for coders and researchers, not a sound maker, though it also does time-stretching and pitch-shifting.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Image is the logo (code-tool exception). The docs gallery has example plots it generates; not used as they show output, not the tool.
- Music press mentions: none found in the review outlets.
- First release: repository from Oct 2012; medium confidence.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Plugin & app frameworks (closest shelf): GitHub "Python library for audio and music analysis".
- 2026-12-07 moved to Code › Audio & analysis libraries (new shelf), decided by Gad.
- 2026-12-07 approved by Gad ("approve librosa, Essentia and Pedalboard")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 3 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
