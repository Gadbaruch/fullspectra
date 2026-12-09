---
schema_version: 13
name: "aubio"
slug: aubio
developer: Paul Brossier
developer_note: "Started by Paul Brossier during his PhD at the Centre for Digital Music, Queen Mary University of London; maintained with outside contributors as 'the aubio team'"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "C library with a Python module · README: compiles on Linux, macOS, Windows, Cygwin and iOS · Debian/Ubuntu packages and Homebrew · prebuilt Windows zips on aubio.org stop at 0.4.6"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0 or later); the site notes it is not MIT or BSD licensed and asks commercial users to contact the author"
licence: "GPL-3.0-or-later"
difficulty: expert
difficulty_reason: "You call it from C or Python, or run its command-line tools; using it well needs some signal-processing knowledge (onsets, pitch methods, hop sizes)."
first_release: "2004"
first_release_confidence: medium
last_update: "2019-02"
last_update_note: "0.4.9 on PyPI (8 Feb 2019; ChangeLog dated 19 Dec 2018). The master branch's VERSION file reads 0.5.0-alpha, but no newer release exists; commit activity couldn't be checked (GitHub blocked from this session)"
added: 2026-12-08
keywords:
  - k: low-level
    why: "Building blocks such as filters, phase vocoder, FFT and MFCC, which you combine in your own code."
  - k: real-time
    why: "Its algorithms are written to work causally with as little delay as possible, so they can run on live audio."
  - k: lightweight
    why: "Plain C with no required dependencies since version 0.4.0; ffmpeg, libsndfile and FFTW are optional."
differentiators:
  - text: "Written in C with no required dependencies, and its detectors work causally with low delay, so they can run inside live audio software."
    vs: [essentia, librosa, opensmile, pedalboard, tonal, madmom, crepe, music21, torchaudio, pretty-midi, pyo]
  - text: "Ships command-line tools (aubioonset, aubiopitch, aubiotrack, aubionotes, aubiocut) that turn a sound file into onsets, pitch, beats or note lists, or slice it."
    vs: [essentia, librosa, opensmile, pedalboard, tonal, madmom, crepe, music21, torchaudio, pretty-midi, pyo]
  - text: "Also comes as Pure Data objects, Vamp plugins and an openFrameworks addon (pd-aubio, vamp-aubio-plugins, ofxAubio), listed on its download page."
    vs: [essentia, librosa, opensmile, pedalboard, tonal, madmom, crepe, music21, torchaudio, pretty-midi, pyo]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://aubio.org/
stores: []
links:
  - label: "Developer"
    url: https://aubio.org/
  - label: "Manual"
    url: https://aubio.org/manual/latest/
  - label: "API documentation"
    url: https://aubio.org/doc/latest/
  - label: "Download"
    url: https://aubio.org/download
  - label: "Source (GitHub mirror)"
    url: https://github.com/aubio/aubio
  - label: "PyPI"
    url: https://pypi.org/project/aubio/
images: []
demos:
  - title: "Python Music Onset Detection Tutorial"
    youtube_id: "aMMI0nAKgI0"
    source: "Lynn's DevLab (YouTube)"
    official: false
mentions:
  - outlet: freeCodeCamp
    title: "Use Python to detect music onsets"
    url: https://www.freecodecamp.org/news/use-python-to-detect-music-onsets/
    note: "Written tutorial that detects onsets with aubio and librosa side by side; it links the video tutorial above."
  - outlet: Linux-Sound wiki (linuxaudio.org)
    title: "aubio – Linux-Sound"
    url: https://wiki.linuxaudio.org/apps/all/aubio
    note: "Wiki entry in the Linux audio community's software list, describing it as a library for extracting annotations from audio."
community:
  places:
    - type: Mailing list
      status: official
      url: https://lists.aubio.org/
      note: "Linked from the manual"
    - type: GitHub Issues
      status: official
      url: https://github.com/aubio/aubio/issues
      note: "Bug reports, linked from aubio.org/help"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "X (@aubio)"
      url: https://twitter.com/aubio
used_by: []
used_by_note: "None found."
---

## Summary
A C library with Python bindings for labelling music and sounds: it finds note onsets, tracks pitch, taps the beat and estimates tempo, computes MFCCs and can turn live audio into MIDI-like notes. You use it from code or through its command-line tools, for example to slice a recording at every attack. For developers and researchers building audio analysis into apps, plugins or live setups.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- onset detection / pitch tracking / music information retrieval → suggest: new (function, not a Feel)

## Missing / to check
- Images: no interface or editor screenshot on aubio.org, the manual or the README, and no logo on the site (only GitHub and X icons). No image added; recheck at the next refresh.
- Maintenance: last release 0.4.9 (Dec 2018 / Feb 2019). PyPI only has a source package, so pip compiles it locally. Repo activity couldn't be checked because github.com is blocked from this session (the proxy returns 403).
- first_release: the oldest tarball in aubio.org/pub is 0.1.4 (26 Jun 2004) and the manual's copyright starts in 2003. 2004 is the earliest dated release seen, so confidence is medium.
- Demos: only one video found that clearly uses aubio. No official channel.
- Mentions: freeCodeCamp and linuxaudio.org taken from search results, not opened (titles as the search results show them). No coverage found on the music-tech outlets.
- Used by: no producer or artist use found (searched Sound On Sound, MusicTech, MusicRadar, Equipboard, Attack). Software that builds on aubio wasn't counted, since `used_by` is for people.
- Reddit not searched.

## History
- 2026-12-08 created and published by agent (batch 5, thin shelves), requested by Gad; filed under Audio & analysis libraries: aubio.org calls it "a library for audio labelling" and "a tool designed for the extraction of annotations from audio signals". Facts from aubio.org (home, news, download, help, pub/), the manual (index, about), the README and ChangeLog on raw.githubusercontent.com, PyPI, YouTube oEmbed and search results.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
