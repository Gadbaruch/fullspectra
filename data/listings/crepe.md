---
schema_version: 13
name: "CREPE"
slug: crepe
developer: MARL (NYU)
developer_note: "Music and Audio Research Laboratory at New York University; paper by Jong Wook Kim, Justin Salamon, Peter Li and Juan Pablo Bello (ICASSP 2018)"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python package (pip install crepe) with a command-line tool and a pre-trained model; needs TensorFlow 2"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free, MIT licence (code and the bundled pre-trained model)"
licence: "MIT"
tags: [ai]
difficulty: expert
difficulty_reason: "A one-line command gives a pitch CSV, but installing TensorFlow and using the output needs Python and some signal-processing background."
first_release: "2018-04"
first_release_confidence: high
last_update: "2024-08"
last_update_note: "0.0.16 on PyPI (19 Aug 2024)"
added: 2026-12-08
differentiators:
  - text: "Does one job: estimates the pitch of a single voice or instrument with a neural network that reads the raw waveform."
    vs: [aubio, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Offers five model sizes, from tiny to full, so you can trade accuracy for speed."
    vs: [aubio, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
  - text: "Gives a confidence value for every 10 ms frame alongside the frequency, and can save the network's activation matrix as data or a plot."
    vs: [aubio, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal, torchaudio]
keywords:
  - k: automatic
    why: "Point it at a WAV file or folder and it writes a pitch curve with no settings needed."
  - k: detailed
    why: "10 ms steps by default and 360 pitch bins of 20 cents each."
  - k: low-level
    why: "Returns raw time, frequency and confidence values to build your own tools on."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/marl/crepe
links:
  - label: "Source code (GitHub)"
    url: https://github.com/marl/crepe
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/1802.06182
  - label: "PyPI"
    url: https://pypi.org/project/crepe/
demos:
  - title: "Coding Challenge #151: Ukulele Tuner with Machine Learning Pitch Detection Model"
    youtube_id: "F1OkDTUkKFo"
    source: "The Coding Train (YouTube)"
    official: false
mentions:
  - outlet: arXiv / ICASSP 2018
    title: "CREPE: A Convolutional Representation for Pitch Estimation"
    url: https://arxiv.org/abs/1802.06182
    date: "2018-02"
    note: "The original paper; reports high raw pitch accuracy compared with pYIN and SWIPE."
  - outlet: Essentia documentation
    title: "PitchCREPE"
    url: https://essentia.upf.edu/reference/std_PitchCREPE.html
    note: "Essentia includes a CREPE-based pitch algorithm whose models point back to this repository."
  - outlet: arXiv
    title: "Cross-domain Neural Pitch and Periodicity Estimation"
    url: https://arxiv.org/pdf/2301.12258
    date: "2023"
    note: "Later research paper that treats CREPE as the widely used baseline for neural pitch tracking."
  - outlet: arXiv
    title: "CREPE Notes: A new method for segmenting pitch contours into discrete notes"
    url: https://arxiv.org/pdf/2311.08884
    date: "2023-11"
    note: "Builds note segmentation on top of CREPE's pitch and confidence output."
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/marl/crepe
      note: "Issues on the repository; no forum or chat found"
  channels: []
used_by: []
---

## Summary
A pitch tracker for monophonic audio, from NYU's Music and Audio Research Lab. A convolutional neural network reads the raw waveform and returns a fundamental frequency and a confidence value every 10 ms, from Python or a one-line command that writes a CSV. It's for researchers and developers who need accurate pitch curves from singing or solo instruments, for example for transcription, tuning or analysis tools.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- pitch tracking / f0 estimation → suggest: new (function, probably not a Feel)

## Missing / to check
- Shelf: a library with a bundled pre-trained model. Filed under Audio & analysis libraries (like madmom) rather than AI music models, because you call it as a pitch-analysis library; licence shown anyway.
- No image: the README's activation plot and accuracy chart sit on user-images.githubusercontent.com, which isn't reachable from this session; no official screenshot elsewhere.
- Only one demo found, and it uses the ml5.js port of the CREPE model in the browser rather than this Python package. No official video.
- Python versions: the README badge says 3.6/3.7; PyPI's latest release is from Aug 2024. Current Python support not checked.
- Related ports (torchcrepe for PyTorch, crepe-mlx) are separate projects, not listed.
- Famous use: none found (research citations only).
- Mention notes for the arXiv papers come from search-result summaries; only the README was read in full.

## History
- 2026-12-08 created and published by agent (batch 8, thin shelves), requested by Gad; filed under Audio & analysis libraries: the README calls it "a monophonic pitch tracker" used from Python or the command line. Facts from the README (raw.githubusercontent.com) and the PyPI JSON; demo checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
