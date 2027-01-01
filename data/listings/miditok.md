---
schema_version: 14
name: "MidiTok"
slug: miditok
developer: "Nathan Fradet"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python 3.10 or later, installed with pip · reads MIDI and ABC files"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, 24 Dec 2026"
licence: "MIT"
difficulty: expert
difficulty_reason: "Made for people who train machine-learning models in Python; it assumes you know what tokens and transformers are."
first_release: "2021-08"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 3.1.1, 25 Nov 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2027-01-01
keywords:
  - k: "low-level"
    why: "Turns notes into the number sequences a model reads."
  - k: "modular"
    why: "Many ways of encoding music share the same settings and methods."
  - k: "detailed"
    why: "Tokens can carry velocity, tempo, chords, instruments and control changes, not only notes."
differentiators:
  - text: "Turns MIDI and ABC files into tokens, the format language models are trained on, and turns tokens back into MIDI."
  - text: "Puts eleven published ways of encoding music, such as REMI, Octuple and MMM, behind one shared set of functions."
  - text: "Can learn a shorter vocabulary from your own files, using the methods text models use (BPE, Unigram and WordPiece)."
  - text: "Saves and loads tokenizers through the Hugging Face Hub, and includes data loaders for PyTorch."
tags: [open-source, ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://miditok.readthedocs.io/
stores: []
links:
  - label: "Developer (documentation)"
    url: "https://miditok.readthedocs.io/"
  - label: "GitHub"
    url: "https://github.com/Natooz/MidiTok"
  - label: "PyPI"
    url: "https://pypi.org/project/miditok/"
  - label: "Research paper"
    url: "https://hal.sorbonne-universite.fr/hal-03418930v1"
images: []
demos: []
mentions: []
community:
  places:
    - {type: "GitHub issues", status: "official", url: "https://github.com/Natooz/MidiTok/issues"}
used_by: []
---

## Summary
MidiTok is a Python library that prepares written music for AI. It converts MIDI files into tokens that a model can learn from, and converts a model’s output back into MIDI. It’s for researchers and developers training models to generate, transcribe or analyse music.
