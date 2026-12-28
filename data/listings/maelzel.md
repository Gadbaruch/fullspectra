---
schema_version: 14
name: "maelzel"
slug: "maelzel"
developer: "Eduardo Moguillansky"
category: "code/audio-analysis-libraries"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Python 3.12+ (PyPI, v1.13.1) · needs Csound 6.18+ · on Macs, LilyPond too"
formats: ["Library"]
price_usd: 0
price_model: "open-source"
price_note: "Free: pip install maelzel (28 Dec 2026)"
licence: "GPL-3.0 (licence file; the README badge says LGPL 2.1)"
difficulty: "expert"
difficulty_reason: "You need Python, staff notation and some Csound."
first_release: "2023-03"
first_release_confidence: "medium"
last_update: "2026-05"
last_update_note: "v1.13.1 (PyPI, 7 May 2026); code still changing on GitHub in July 2026"
keywords:
  - {k: "experimental", why: "Its demos rebuild Messiaen and Ferneyhough and turn speech into scores."}
  - {k: "detailed", why: "Handles nested tuplets, exact durations and fine notation settings."}
  - {k: "visual", why: "Notes and sounds show as notation and plots right in the notebook."}
differentiators:
  - {text: "The same note, chord or score object can be shown as notation, played live through Csound or rendered to a sound file."}
  - {text: "Turns recordings into notation: it tracks pitch and onsets in speech or a sound file and writes them out as a score."}
  - {text: "Quantises free rhythm into readable notation, including nested tuplets."}
  - {text: "Made for Jupyter notebooks, where scores, waveforms and players appear under the code."}
url: "https://maelzel.readthedocs.io/en/latest/"
links:
  - {label: "Documentation", url: "https://maelzel.readthedocs.io/en/latest/"}
  - {label: "GitHub", url: "https://github.com/gesellkammer/maelzel"}
  - {label: "PyPI", url: "https://pypi.org/project/maelzel/"}
  - {label: "Demo notebooks", url: "https://maelzel.readthedocs.io/en/latest/Introduction.html"}
images:
  - {src: "/images/tools/maelzel/transcribe.webp", alt: "A maelzel notebook: a pitch plot of a voice above the score made from it", source: "Image: Eduardo Moguillansky", permission: "official GitHub repository, https://github.com/gesellkammer/maelzel (docs/assets/demo-transcribe-notebook.png), downloaded 2026-12-28"}
  - {src: "/images/tools/maelzel/chords.webp", alt: "A maelzel notebook: dense chords in notation, and the sound rendered from them", source: "Image: Eduardo Moguillansky", permission: "official GitHub repository, https://github.com/gesellkammer/maelzel (docs/assets/demo-clip-chords.png), downloaded 2026-12-28"}
  - {src: "/images/tools/maelzel/first-steps.webp", alt: "The First Steps notebook, with notes and chords shown as notation and a waveform", source: "Image: Eduardo Moguillansky", permission: "official GitHub repository, https://github.com/gesellkammer/maelzel (docs/assets/notebook-firststeps.png), downloaded 2026-12-28"}
community:
  places:
    - {type: "Discord", status: "none-found"}
    - {type: "Forum", status: "none-found"}
  channels:
    - {label: "GitHub", url: "https://github.com/gesellkammer/maelzel"}
peers_checked: 2026-12-28
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-28
stores: []
used_by: []
mentions: []
demos: []
added: 2026-12-28
---

## Summary
A Python library for composing, notating and analysing music. You describe notes, chords, voices and scores as objects, combine them with recordings, and get notation, live sound or audio files back. For composers and researchers who already work in Python notebooks.
