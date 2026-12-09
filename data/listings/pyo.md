---
schema_version: 13
name: "pyo"
slug: pyo
developer: Olivier Bélanger
developer_note: "Listed at the University of Montreal's Faculty of Music in his 2016 ACM paper; also wrote Cecilia 5, Soundgrain and Zyne on pyo"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python 3.11 or later (pyproject) · pre-built wheels via pip · Mac, Windows and Linux"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source under LGPL-3.0-or-later; install with pip install pyo"
licence: "LGPL-3.0-or-later"
difficulty: expert
difficulty_reason: "You write Python to build signal chains; a few lines play a sound, but real patches need programming and DSP basics."
first_release: "2010-09"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "1.1.0 tagged 9 Oct 2026 (ChangeLog; on PyPI the same day); a Harmonizer fix followed on 16 Oct 2026"
added: 2026-12-09
keywords:
  - k: real-time
    why: "Signal chains run live and can be changed from the Python interpreter while they play."
  - k: modular
    why: "Sound is built by connecting small objects (oscillators, filters, delays, granulators, envelopes) into chains."
  - k: low-level
    why: "Gives you DSP building blocks and a server to run them, not finished instruments."
  - k: experimental
    why: "Includes granulation and other algorithms for creative sound manipulation, used in pieces and performances."
differentiators:
  - text: "Synthesises and processes audio in real time from Python, with oscillators, filters, delays and granulators you patch together and change while they play."
    vs: &peers [aubio, crepe, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, tonal, torchaudio]
  - text: "Sends and receives OSC and MIDI, so scripts can be played and controlled live from other software and controllers."
    vs: *peers
  - text: "Its engine can be embedded in Pure Data and powers other apps, such as Cecilia 5, Soundgrain and the PsychoPy experiment builder."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/belangeo/pyo
stores: []
links:
  - label: "GitHub"
    url: https://github.com/belangeo/pyo
  - label: "Documentation"
    url: https://belangeo.github.io/pyo/
  - label: "PyPI"
    url: https://pypi.org/project/pyo/
  - label: "Discussions"
    url: https://github.com/belangeo/pyo/discussions
images: []
demos:
  - title: "Pyo: DSP and synthesis software for Python"
    youtube_id: "CcRzJ4mpGFc"
    source: "Chicago Python Users Group (YouTube)"
    official: false
  - title: "Pyo, un module python dédié au traitement de signal audio - Olivier Bélanger - RFLA 2016"
    youtube_id: "r-CtmmlfWfU"
    source: "Les Chemins de Traverse (YouTube)"
    official: false
  - title: "DSP Pyo + Ableton Live (By Major Ced)"
    youtube_id: "Nl5l_uV80nw"
    source: "Bubble Major (YouTube)"
    official: false
  - title: "Waylosynth \"too easy\"  performs club sandwich"
    youtube_id: "F61jsZC-F1k"
    source: "Sean Wayland (YouTube)"
    official: false
mentions:
  - outlet: PyCon US 2014
    title: "PYO : A Dedicated Module For Digital Signal Processing"
    url: https://pycon-archive.python.org/2014/schedule/presentation/88/
    date: "2014"
    note: "Conference talk by the author introducing the module."
  - outlet: Academia.edu (ACM Multimedia 2016)
    title: "Pyo the Python DSP toolbox"
    url: https://www.academia.edu/72121305/Pyo_the_Python_DSP_toolbox
    date: "2016"
    note: "The author's paper for the ACM Multimedia open-source software competition, describing the engine design."
  - outlet: python-announce
    title: "[Release] Pyo 0.9.0 (Python dsp library)"
    url: https://www.python.org/pipermail/python-announce-list/2018-February/011846.html
    date: "2018-02"
    note: "Release announcement on the Python announcements list."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/belangeo/pyo/discussions
      note: "Linked from the README as the place for questions and feature requests"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Described in talks and docs as a mature, stable module (PyPI status: Production/Stable); won second prize in the 2012 Lomus free-software competition, per the README."
---

## Summary
A Python module, written in C, for making and processing sound in real time. You create a server, connect objects such as oscillators, sample players, filters, delays and granulators into chains, and change their parameters from Python while they play, with OSC and MIDI for control. It's for composers, sound artists, researchers and developers who want an audio engine inside Python scripts and apps.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- python → suggest: new (language; not a Feel)

## Missing / to check
- Filing: pyo is a DSP library for real-time synthesis and processing, not a language of its own, so it's filed under Audio & analysis libraries ("code libraries for processing and analysing audio", next to Pedalboard) rather than Audio languages. Audio languages was the shelf it was picked for (the first pick, Kronos, has no reachable site).
- Research limits: github.com and belangeo.github.io are not reachable from this session; README, ChangeLog, setup.py and pyproject.toml read through raw.githubusercontent.com, and PyPI JSON read on 2026-12-09.
- Images: no official interface image (it's a code library); video frames checked show only speakers and slides. No image.
- Demos: no video from the author's own channel; the RFLA 2016 talk is by the author but posted by a third party.
- Mentions: no music-press coverage found; mentions are the author's talk, paper and release announcement (dates from search results).
- Famous use: none found beyond apps built on it.

## History
- 2026-12-09 created and published by agent (batch 13A), requested by Gad; filed under Audio & analysis libraries: README calls it "a Python module written in C to facilitate the creation of digital signal processing scripts". Facts from the GitHub repo (via raw) and PyPI.
