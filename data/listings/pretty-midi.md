---
schema_version: 14
name: "pretty_midi"
slug: pretty-midi
developer: Colin Raffel
developer_note: "Wrote pretty_midi with Daniel P. W. Ellis, who co-authored its ISMIR 2014 paper"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Pure Python on any OS; needs numpy and mido · synthesising with soundfonts needs the fluidsynth program and pyfluidsynth"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); install with pip install pretty_midi"
licence: "MIT"
difficulty: expert
difficulty_reason: "A Python library: you load and change MIDI in code, though the README examples are short and there's a tutorial notebook."
first_release: "2014"
first_release_confidence: low
last_update: "2026-07"
last_update_note: "0.2.11.post0 on PyPI (28 Jul 2026), after 0.2.11 (8 Oct 2025)"
added: 2026-12-09
keywords:
  - k: high-level
    why: "Turns MIDI files into instruments, notes and tempo objects with readable functions, instead of raw MIDI messages."
  - k: lightweight
    why: "Small pure-Python package with two dependencies, numpy and mido."
  - k: educational
    why: "Widely taught in music-information-retrieval work, with a tutorial notebook and an ISMIR tutorial by its author."
differentiators:
  - text: "Works on MIDI files rather than audio: it reads them into instruments and notes you can edit in Python and write back out as MIDI."
  - text: "Computes piano rolls, chroma and a tempo estimate straight from a MIDI file, as arrays ready for machine learning."
  - text: "Can render a MIDI file to audio itself, with simple sine waves or a soundfont through fluidsynth."
peers_checked: 2026-12-10
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/craffel/pretty-midi
stores: []
links:
  - label: "GitHub"
    url: https://github.com/craffel/pretty-midi
  - label: "Documentation"
    url: https://craffel.github.io/pretty-midi/
  - label: "Tutorial notebook"
    url: https://nbviewer.org/github/craffel/pretty-midi/blob/main/Tutorial.ipynb
  - label: "PyPI"
    url: https://pypi.org/project/pretty_midi/
  - label: "ISMIR 2014 paper"
    url: http://colinraffel.com/publications/ismir2014intuitive.pdf
images: []
demos:
  - title: "ISMIR 2017 Tutorial: \"Leveraging MIDI Files for Music Information Retrieval\""
    youtube_id: "iZt7tpYR6MI"
    source: "Colin Raffel (YouTube)"
    official: true
mentions:
  - outlet: ISMIR 2014
    title: "Intuitive Analysis, Creation and Manipulation of MIDI Data with pretty_midi"
    url: http://colinraffel.com/publications/ismir2014intuitive.pdf
    date: "2014"
    note: "The late-breaking/demo paper by Colin Raffel and Daniel P. W. Ellis that introduced the library; the README asks researchers to cite it."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/craffel/pretty-midi/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
---

## Summary
A Python library for reading, analysing, changing and writing MIDI files. It loads a file into instruments made of notes, pitch bends and control changes, so you can transpose, retime or filter them in a few lines, compute piano rolls and chroma, estimate tempo, and write a new MIDI file or render it to audio. It's for researchers, students and developers working with MIDI data in Python.
