---
schema_version: 13
name: "torchaudio"
slug: torchaudio
developer: PyTorch
developer_note: "Audio library of the PyTorch project, started at Facebook (Meta) and maintained with the PyTorch team"
category: code/audio-analysis-libraries
platforms: [macOS, Windows, Linux]
platforms_note: "Python package (pip install torchaudio) · TorchAudio 2.11 needs torch 2.11 or newer and works with every later torch release · CUDA and ROCm builds via pytorch.org · can be built from source on Linux, macOS, Windows and Jetson"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD 2-Clause) · some bundled pretrained models carry their own licences, e.g. SquimSubjective is CC BY-NC 4.0"
licence: "BSD-2-Clause (code); pretrained models may have their own licences"
difficulty: expert
difficulty_reason: "Needs Python, PyTorch tensors and some signal-processing and machine-learning knowledge."
first_release: "2017"
first_release_confidence: low
last_update: "2026"
last_update_note: "README on main names TorchAudio 2.11 as the latest release; its date wasn't read. Maintenance phase since 2.8, with deprecated APIs removed in 2.9"
added: 2026-12-08
keywords:
  - k: low-level
    why: "Building blocks on tensors: resampling, spectrograms, MFCCs and filters you combine in code."
  - k: detailed
    why: "Feature transforms, Kaldi-compatible fbank and MFCC, CTC decoders and forced alignment."
  - k: educational
    why: "Its docs carry many step-by-step tutorials, from feature extraction to speech recognition."
differentiators:
  - text: "Built on PyTorch, so its transforms run on the GPU and are differentiable inside a model you are training."
    vs: &peers [aubio, crepe, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, tonal]
  - text: "In a maintenance phase since 2.8: some features were removed in 2.9, and audio and video decoding and encoding moved to the separate TorchCodec library."
    vs: *peers
  - text: "Ships speech-oriented models and recipes, such as Wav2Vec2 recognition pipelines, CTC forced alignment and Conv-TasNet source separation."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://docs.pytorch.org/audio/stable/index.html
stores: []
links:
  - label: "Documentation"
    url: https://docs.pytorch.org/audio/stable/index.html
  - label: "Source code (GitHub)"
    url: https://github.com/pytorch/audio
  - label: "Paper: TorchAudio: Building Blocks for Audio and Speech Processing (arXiv)"
    url: https://arxiv.org/abs/2110.15018
images: []
demos:
  - title: "Getting Started With Torchaudio | PyTorch Tutorial"
    youtube_id: "3mju52xBFK8"
    source: "AssemblyAI (YouTube)"
    official: false
  - title: "Extracting Mel Spectrograms with Pytorch and Torchaudio"
    youtube_id: "lhF_RVa7DLE"
    source: "Valerio Velardo - The Sound of AI (YouTube)"
    official: false
  - title: "Audio Classification & Speech Recognition using TorchAudio ( PyTorch )"
    youtube_id: "JiEK-GXNCGo"
    source: "hariharan veerappan (YouTube)"
    official: false
  - title: "08 TorchAudio-PyTorch: Load a Wavefile - Code Example 03 - Load (TorchAudio) and Plot (PyPlot)"
    youtube_id: "k0fQMfzXMcI"
    source: "The Sound Travels (YouTube)"
    official: false
mentions:
  - outlet: "arXiv"
    title: "TorchAudio: Building Blocks for Audio and Speech Processing"
    url: https://arxiv.org/abs/2110.15018
    date: "2021-10"
    note: "The project's own paper describing the library's design; the README asks users to cite it."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/pytorch/audio/issues
    - type: Forum
      status: official
      url: https://discuss.pytorch.org/
      note: "PyTorch forums, linked from the docs header"
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
PyTorch's audio library: load audio as tensors, then resample, compute spectrograms, mel and MFCC features, augment data, and run speech models such as Wav2Vec2, CTC decoders and forced alignment, all as PyTorch operations that run on the GPU. It is mainly a toolkit for preparing audio for machine learning rather than a general signal-processing library. Since version 2.8 it has been in a maintenance phase, with some features removed in 2.9 and file decoding moved to TorchCodec. It's for researchers and developers training audio and speech models in PyTorch.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- machine-learning → not on the Feels list

## Missing / to check
- Images: none; the repo has only a logo (logos aren't allowed) and the docs show no interface.
- First release: LICENSE copyright 2017; a release-tracker page (via search) calls v0.2.0 the "first official release". Exact date not read; low confidence.
- Last update: 2.11 release date not read (github.com not reachable; PyPI not checked).
- Maintenance phase: details are in GitHub issue #3902 (not readable from this session); summary here comes from the README and docs note.
- Platforms: Windows build instructions exist in the docs; whether every pip wheel variant is published for Windows and macOS wasn't checked.
- Famous use: none found.

## History
- 2026-12-08 created and published by agent (batch 11b, thin shelves), requested by Gad; filed under Code › Audio & analysis libraries: docs call it "a library for audio and signal processing with PyTorch" and the README says it is "primarily a machine learning library". Facts from docs.pytorch.org (index and installation pages), the README and LICENSE on raw.githubusercontent.com, search results and YouTube oEmbed.
