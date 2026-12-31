---
schema_version: 14
name: "stftPitchShift"
slug: stftpitchshift
developer: "Jürgen Hock"
category: effects/pitch-vocal
platforms: [macOS, Windows, Linux]
platforms_note: "Zip downloads on GitHub Releases · Linux build made on Ubuntu · on macOS you have to get past Gatekeeper, or build it yourself"
formats: [VST3, AU, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source; downloads on GitHub Releases, no account needed"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Sliders in semitones are simple, but the timbre and FFT settings need the manual."
first_release: "2023-12"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "v1.1.5, 19 Jul 2026 (GitHub Releases); v1.1 moved to JUCE 8"
added: 2026-12-27
peers_checked: 2026-12-31
keywords:
  - k: real-time
    why: "Shifts live input, with a low-latency mode tied to the block size."
  - k: minimal
    why: "One plain panel of sliders and two menus."
  - k: experimental
    why: "Exposes FFT size, overlap and the cepstral cutoff for you to push."
differentiators:
  - text: "Stacks up to five pitch shifts of the same sound at once, each set in semitones, so one voice becomes a chord."
  - text: "Timbre moves separately from pitch, in semitones, with a cutoff you set for how timbre is separated from the notes."
  - text: "Free and open source (GPL-3.0), and built on a library with the same name that also works from Python and the command line."
  - text: "Works on one channel: it reads only the first input, usually the left, and sends the result to every output."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://github.com/jurihock/stftPitchShiftPlugin
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/jurihock/stftPitchShiftPlugin
  - label: "Downloads (GitHub Releases)"
    url: https://github.com/jurihock/stftPitchShiftPlugin/releases/latest
  - label: "User manual"
    url: https://github.com/jurihock/stftPitchShiftPlugin/blob/main/MANUAL.md
  - label: "stftPitchShift library (C++ and Python)"
    url: https://github.com/jurihock/stftPitchShift
images:
  - src: /images/tools/stftpitchshift/ui-1.webp
    alt: "stftPitchShift plug-in: sliders for timbre and five pitch shifts, with menus for STFT overlap and DFT size"
    source: "Image: Jürgen Hock"
    permission: "official GitHub repository, https://github.com/jurihock/stftPitchShiftPlugin (assets/screenshot.png), downloaded 2026-12-27; cropped to the window"
demos: []
mentions: []
community:
  places:
    - type: "GitHub Discussions"
      status: official
      url: https://github.com/jurihock/stftPitchShiftPlugin/discussions
used_by: []
---

## Summary
stftPitchShift is a free, open-source plug-in that changes the pitch and timbre of a sound in real time, together or separately. It works on the sound's spectrum and can layer up to five shifted copies. It suits producers who want harmonies or altered voices, and anyone curious about how spectral pitch shifting works.
