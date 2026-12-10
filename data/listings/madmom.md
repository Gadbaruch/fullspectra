---
schema_version: 14
name: "madmom"
slug: madmom
developer: Department of Computational Perception, JKU Linz
developer_note: "Developed and used at the Department of Computational Perception, Johannes Kepler University Linz, and the Austrian Research Institute for Artificial Intelligence (OFAI), Vienna; paper authors Sebastian Böck, Filip Korzeniowski, Jan Schlüter, Florian Krebs and Gerhard Widmer"
category: code/audio-analysis-libraries
tags: [ai]
platforms: [macOS, Linux]
platforms_note: "Python library (numpy, scipy, cython, mido) · the README gives install paths for Mac OS X and Ubuntu Linux; Windows isn't mentioned · ffmpeg needed for files other than 44.1 kHz 16-bit WAV"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free: source code under BSD; the pretrained model and data files under CC BY-NC-SA 4.0 (commercial use needs permission from JKU)"
licence: "Code: BSD · models and data: CC BY-NC-SA 4.0"
difficulty: expert
difficulty_reason: "A Python library for music information retrieval; the docs suggest installing from source, and the developers call the documentation limited."
first_release: "2015-10"
first_release_confidence: high
last_update: "2018-11"
last_update_note: "Latest PyPI release 0.16.1 (uploaded 14 Nov 2018; its release notes say 2017-11-14). The docs and master branch are at 0.17.dev0 (adds Python 3.7 support, ADSR piano transcription); repo commit dates couldn't be checked"
added: 2026-12-08
keywords:
  - k: high-level
    why: "Gives you beats, downbeats, tempo, chords, key and piano notes directly, not only spectra."
  - k: automatic
    why: "Pretrained neural networks do the detection; you pass in a file and get annotations back."
  - k: real-time
    why: "Several bundled programs have an online mode that works on live audio input."
differentiators:
  - text: "Its beat, downbeat, tempo, onset, chord, key and piano-transcription tools run on pretrained neural networks, whose model files carry a non-commercial licence."
  - text: "Each algorithm also ships as a ready-to-run program, such as DBNBeatTracker, with single-file, batch and live-input modes."
  - text: "Includes evaluation code that scores beat, onset, chord, key, tempo and note results against reference annotations."
peers_checked: 2026-12-09
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/CPJKU/madmom
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/CPJKU/madmom
  - label: "Documentation"
    url: https://madmom.readthedocs.io/en/latest/
  - label: "PyPI"
    url: https://pypi.org/project/madmom/
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/1605.07008
images: []
demos: []
mentions:
  - outlet: arXiv / ACM Multimedia 2016
    title: "madmom: a new Python Audio and Music Signal Processing Library"
    url: https://arxiv.org/abs/1605.07008
    date: "2016-05"
    note: "The developers' paper describing the library, its processor concept and the bundled programs."
  - outlet: ACM Digital Library
    title: "madmom: a new Python Audio and Music Signal Processing Library"
    url: https://dl.acm.org/doi/10.1145/2964284.2973795
    date: "2016-10"
    note: "Published version in the Proceedings of the 24th ACM International Conference on Multimedia, Amsterdam."
  - outlet: Analytics Vidhya
    title: "Learn Audio Beat Tracking for Music Information Retrieval (with Python codes)"
    url: https://www.analyticsvidhya.com/blog/2018/02/audio-beat-tracking-for-music-information-retrieval/
    date: "2018-02"
    note: "Beat-tracking tutorial built on madmom's RNN beat processor and DBN beat tracker."
community:
  places:
    - type: Mailing list
      status: official
      url: https://groups.google.com/d/forum/madmom-users
      note: "Linked from the README for contact with the developers and other users"
    - type: GitHub Issues
      status: official
      url: https://github.com/CPJKU/madmom/issues
    - type: Wiki / FAQ
      status: official
      url: https://github.com/CPJKU/madmom/wiki
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A Python library for music information retrieval from the Department of Computational Perception at JKU Linz. Load a recording and it finds onsets, beats and downbeats, estimates tempo, recognises chords and key, and transcribes piano notes, mostly with bundled pretrained neural networks. It also comes with command-line programs and evaluation tools. For researchers and developers who need musical annotations from audio.
