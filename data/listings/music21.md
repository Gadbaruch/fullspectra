---
schema_version: 14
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
  - text: "Ships a built-in corpus of works, such as Bach chorales, that you can search and analyse without finding files first."
  - text: "Made for musicology research and teaching, with a long User's Guide and tools for post-tonal and lyric analysis."
  - text: "Can draw its results as notation or as graphs, such as pitch histograms and pitch-by-duration plots."
peers_checked: 2026-12-09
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
