---
schema_version: 13
name: "openSMILE"
slug: opensmile
developer: audEERING
developer_note: "Company in Gilching, Germany, spun out of TU München research; openSMILE's original authors are Florian Eyben, Felix Weninger, Martin Wöllmer and Björn Schuller"
category: code/audio-analysis-libraries
platforms: [Windows, macOS, Linux, iOS, Android]
platforms_note: "C++ toolkit; prebuilt binaries for Windows, Linux and macOS (incl. Apple silicon and ARM Linux since 3.0.2) · builds for Android and iOS · separate Python package `opensmile` (pip)"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free for research and personal use under the audEERING Research License · not allowed in any commercial product; audEERING sells commercial licences"
licence: "audEERING Research License: source available, free for research and personal use, no commercial use (commercial licence on request from audEERING)"
difficulty: expert
difficulty_reason: "Driven by component configuration files and a command-line tool or C API; aimed at researchers and developers."
first_release: "2010"
first_release_confidence: high
last_update: "2023-10"
last_update_note: "openSMILE 3.0.2 (19 Oct 2023) added macOS ARM and ARM Linux binaries; the Python wrapper reached 2.6.0 on 31 Jul 2025"
added: 2026-12-08
differentiators:
  - text: "Its licence forbids use in any commercial product; audEERING sells a separate commercial licence."
    vs: [aubio, crepe, essentia, librosa, madmom, music21, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Built for speech and emotion research as much as music, with standard feature sets such as eGeMAPS and ComParE alongside chroma and other music features."
    vs: [aubio, crepe, essentia, librosa, madmom, music21, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Extracts features incrementally as audio arrives, from a live input through PortAudio, as well as in batch over large data sets."
    vs: [aubio, crepe, essentia, librosa, madmom, music21, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Configured with text files that chain components, run from the SMILExtract command line or a C API with Python, .NET, Android and iOS wrappers."
    vs: [aubio, crepe, essentia, librosa, madmom, music21, pedalboard, pretty-midi, pyo, tonal, torchaudio]
keywords:
  - k: low-level
    why: "Exposes spectra, windowed frames and other intermediate data, written in C++ with a C API."
  - k: real-time
    why: "Designed for online processing, extracting features as new audio arrives."
  - k: detailed
    why: "Large feature sets that can run to thousands of values per recording, saved as CSV, ARFF or HTK files."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/audeering/opensmile
stores: []
links:
  - label: "GitHub"
    url: https://github.com/audeering/opensmile
  - label: "Documentation"
    url: https://audeering.github.io/opensmile/
  - label: "Python package"
    url: https://github.com/audeering/opensmile-python
  - label: "Licence"
    url: https://github.com/audeering/opensmile/blob/master/LICENSE
  - label: "audEERING"
    url: https://www.audeering.com/
images: []
demos:
  - title: "OpenSmile library Installation and Feature extraction demo"
    youtube_id: "kRQrVSah9h0"
    source: "pankaj chejara (YouTube)"
    official: false
  - title: "How to: OpenSmıileVoice / Speech Recognition with OpenSmile Module [Tutorial]"
    youtube_id: "IOT9NHDqEmM"
    source: "Tekin yorgun (YouTube)"
    official: false
mentions:
  - outlet: ACM Multimedia 2010
    title: "openSMILE: the Munich versatile and fast open-source audio feature extractor"
    url: https://www.doi.org/10.1145/1873951.1874246
    date: "2010-10"
    note: "The paper that introduced it, joining feature extraction from speech processing and music information retrieval; awarded in the conference's open-source software competition."
  - outlet: ACM SIGMM Records
    title: "openSMILE:) The Munich Open-Source Large-scale Multimedia Feature Extractor"
    url: https://records.sigmm.org/2015/01/05/opensmile-the-munich-open-source-large-scale-multimedia-feature-extractor-a-tutorial-for-version-2-1/
    date: "2015-01"
    note: "Tutorial for version 2.1 by the authors."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/audeering/opensmile/issues
      note: "Issue tracker named in the docs for bug reports"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  channels: []
  sentiment: "Widely cited in speech-emotion and paralinguistics research; developers often point out that the research-only licence rules out commercial use."
used_by: []
---

## Summary
A C++ toolkit for extracting features from audio, such as pitch, loudness, MFCCs, chroma and voice-quality measures, for signal processing and machine learning. You chain components in a configuration file and run it on files or live input from the command line, or call it from C, Python and other languages. It's for researchers and developers working on speech, emotion and music analysis; the open-source version can't be used in commercial products.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- feature extraction → suggest: new (function, probably not a Feel)
- emotion recognition → suggest: new (function)

## Missing / to check
- Chosen over the Vamp plugin SDK (Gad, 8 Dec 2026), with the non-commercial licence shown prominently (`licence`, price_note, first differentiator).
- price_model is `free` rather than `open-source`: the code is public but the licence bars commercial use, which isn't an open-source licence (Wikipedia calls it source-available).
- Music focus: the docs name chord recognition, beat tracking and onset detection, and the name means "Speech and Music Interpretation by Large-space Extraction", but most current use is in speech and emotion. Kept on this shelf by its own description.
- Images: no interface. The official logo in the repo is an SVG and wasn't converted (SVG rendering not allowed in this session); images left empty until a PNG logo or official screenshot is found.
- The homepage opensmile.audeering.com doesn't answer; GitHub releases page not reachable (dates from CHANGELOG.md on raw.githubusercontent.com).
- Only two demo videos found, both third-party tutorials leaning on speech features; no official videos found.
- Famous use: none found (research citations aren't "used by").

## History
- 2026-12-08 created and published by agent (batch 10a, thin shelves), requested by Gad; filed under Audio & analysis libraries: the README calls it "a complete and open-source toolkit for audio analysis, processing and classification especially targeted at speech and music applications". Facts from the GitHub README, LICENSE and CHANGELOG (raw.githubusercontent.com), the docs (audeering.github.io/opensmile) and the opensmile-python changelog; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
