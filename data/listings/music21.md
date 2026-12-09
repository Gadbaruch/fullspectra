---
schema_version: 13
name: "music21"
slug: music21
developer: cuthbertLab
developer_note: "Michael Scott Asato Cuthbert's project, begun at MIT (the 21 is MIT's course number for music); early work funded by the Seaver Institute and the NEH"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python package (pip install music21); current releases need Python 3.12 or later · also runs in Google Colab · shows scores through an installed MusicXML reader"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free, BSD 3-clause licence"
licence: "BSD-3-Clause"
difficulty: expert
difficulty_reason: "You use it by writing Python; the User's Guide teaches both the toolkit and the programming from scratch."
first_release: "2008"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "10.5.2 on PyPI (28 Oct 2026); version 11 is in beta on GitHub (11.0.0b18)"
added: 2026-12-08
differentiators:
  - text: "Works on scores rather than audio: it reads notation files such as MusicXML and MIDI and analyses notes, chords, keys and Roman numerals."
    vs: [aubio, crepe, essentia, librosa, madmom, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Ships a built-in corpus of works, such as Bach chorales, that you can search and analyse without finding files first."
    vs: [aubio, crepe, essentia, librosa, madmom, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Made for musicology research and teaching, with a long User's Guide and tools for post-tonal and lyric analysis."
    vs: [aubio, crepe, essentia, librosa, madmom, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Can draw its results as notation or as graphs, such as pitch histograms and pitch-by-duration plots."
    vs: [aubio, crepe, essentia, librosa, madmom, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
keywords:
  - k: high-level
    why: "Notes, chords, streams and keys are ready-made objects, so analysis questions take a few lines."
  - k: educational
    why: "The project says people use it to teach music theory fundamentals, and its guide starts from zero."
  - k: detailed
    why: "Models notation down to ties, beams, tuplets, grace notes, articulations and spanners."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.music21.org/music21docs/
links:
  - label: "Documentation"
    url: https://www.music21.org/music21docs/
  - label: "User's Guide"
    url: https://www.music21.org/music21docs/usersGuide/index.html
  - label: "Source code (GitHub)"
    url: https://github.com/cuthbertLab/music21
  - label: "Try it in Colab"
    url: https://tinyurl.com/m21colab
images:
  - src: /images/tools/music21/ui-1.webp
    alt: "music21 output: a Bach chorale (BWV 295) for soprano, alto, tenor and bass, with each note's name written under it"
    source: "Image: music21 documentation"
    permission: "official documentation, https://www.music21.org/music21docs/about/what.html (rendered example output), downloaded 2026-12-08"
  - src: /images/tools/music21/ui-2.webp
    alt: "music21 pitch histogram: bars counting how often each pitch from A2 to E occurs in a piece"
    source: "Image: music21 documentation"
    permission: "official documentation, https://www.music21.org/music21docs/about/what.html (rendered example output), downloaded 2026-12-08"
demos:
  - title: "Introduction to Music21 for Python"
    youtube_id: "zanx4IS3p24"
    source: "Code Meowstro (YouTube)"
    official: false
  - title: "How to create and analyse chords in Music21"
    youtube_id: "qy5fc5lJ6U0"
    source: "Code Meowstro (YouTube)"
    official: false
  - title: "Introduction to Music21"
    youtube_id: "SDLzbiYI2j4"
    source: "NikolAI Skripko (YouTube)"
    official: false
  - title: "Advanced features in Music21"
    youtube_id: "jmngXi12GTw"
    source: "NikolAI Skripko (YouTube)"
    official: false
  - title: "Write simple melodies with Music21 and Python"
    youtube_id: "MYVWPmzsRz8"
    source: "Code to Capital (YouTube)"
    official: false
mentions:
  - outlet: ISMIR 2010 (MIT DSpace)
    title: "music21: A Toolkit for Computer-Aided Musicology and Symbolic Music Data"
    url: https://dspace.mit.edu/handle/1721.1/84963
    date: "2010"
    note: "The paper by Cuthbert and Ariza that introduced the toolkit and its design."
community:
  places:
    - type: Mailing list
      status: official
      url: https://groups.google.com/forum/#!forum/music21list
      note: "Linked from the README"
    - type: GitHub
      status: official
      url: https://github.com/cuthbertLab/music21
      note: "Issues and contributions; the contributing guide asks for AI-use declarations"
  channels: []
used_by: []
---

## Summary
A Python toolkit for analysing and writing music as notation. You load a score from a file or its built-in corpus and work with notes, chords, keys, meters and Roman numerals in code, then search, transform, chart or export the result. It's for musicologists, theory teachers, students and developers working with symbolic music rather than recorded sound.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- musicology / symbolic music → suggest: new (function, probably not a Feel)

## Missing / to check
- Shelf: filed under Audio & analysis libraries per the shelf addendum (music-theory libraries with no sound of their own go here, like Tonal). It analyses scores, not audio.
- first_release: the docs say "the system has been around since 2008"; the copyright runs from 2006 and the earliest PyPI upload is May 2010.
- File formats: MusicXML from the User's Guide (chapter 8); MIDI from tutorial videos and general use, not read in the docs.
- No interface: images are example output from the official docs.
- Developer name: listings use "cuthbertLab" (the GitHub organisation); README copyright is Michael Scott Asato Cuthbert.
- Mention title for the ISMIR paper comes from search results (MIT DSpace page not read).
- Famous use: not applicable to a research library; none found.

## History
- 2026-12-08 created and published by agent (batch 8, thin shelves), requested by Gad; filed under Audio & analysis libraries: the docs call it "a Python-based toolkit for computer-aided musicology", and the shelf note puts score/theory libraries here. Facts from the GitHub README, LICENSE and _version.py (raw.githubusercontent.com), music21.org docs (index, "What is music21?", User's Guide chapter 22) and the PyPI JSON; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
