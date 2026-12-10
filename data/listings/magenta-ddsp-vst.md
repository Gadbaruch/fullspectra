---
schema_version: 14
name: "DDSP-VST"
slug: magenta-ddsp-vst
developer: Google (Magenta team)
developer_note: "Google's open music-research project, which built DDSP and Tone Transfer"
category: instruments/experimental
tags: [ai, open-source]
platforms: [macOS, Windows]
platforms_note: "Two plug-ins, DDSP Synth (MIDI instrument) and DDSP Effect (audio in), plus desktop apps · macOS: AU and VST3; Windows: VST3 · the GitHub repository was archived (read-only) on 9 Oct 2024"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source code under the Apache License 2.0 · models can be trained free with Magenta's web trainer"
licence: "Apache License 2.0 (code, Copyright 2022 Google LLC); licences of the bundled pretrained models not stated separately"
difficulty: intermediate
difficulty_reason: "Loading a model and playing it takes minutes; getting usable results from audio input and training your own models takes experimenting."
first_release: "2022-06"
first_release_confidence: high
last_update: "2022"
last_update_note: "Released 8 Jun 2022 (Magenta blog); KVR lists version 1.1.0 (search results; its date not read); repository archived 9 Oct 2024, so no further updates are expected"
added: 2026-12-08
differentiators:
  - text: Small neural models turn the pitch and loudness of MIDI notes or incoming audio into an instrument's timbre, as a synth and as an effect.
  - text: Free and open source under the Apache 2.0 licence, from Google's Magenta research team; the code was archived in October 2024.
  - text: You can train your own model from a few minutes of audio with a free web trainer and load it in the plug-in.
peers_checked: 2026-12-09
keywords:
  - k: experimental
    why: "Neural audio synthesis that turns one sound into another instrument."
  - k: real-time
    why: "Runs live in the DAW, following the pitch and dynamics of what you play or sing."
  - k: playful
    why: "The developers suggest abusing the tone controls or feeding it percussion and nature sounds for unexpected results."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://magenta.tensorflow.org/ddsp-vst
stores: []
links:
  - label: "Developer"
    url: https://magenta.tensorflow.org/ddsp-vst
  - label: "Source code"
    url: https://github.com/magenta/ddsp-vst
  - label: "Launch post"
    url: https://magenta.tensorflow.org/ddsp-vst-blog
images:
  - src: /images/tools/magenta-ddsp-vst/ui-1.webp
    alt: "DDSP Synth plug-in window: model menu set to Flute, a Train New Model button, a pitch-volume pad, and pitch shift, harmonics, noise and output gain knobs"
    source: "Image: Google Magenta"
    permission: "official repository README, https://github.com/magenta/ddsp-vst (image on user-images.githubusercontent.com), downloaded 2026-12-08; not cropped; shows version 1.0.0"
  - src: /images/tools/magenta-ddsp-vst/ui-2.webp
    alt: "DDSP Effect plug-in window following incoming audio as dots on the pitch-volume pad, with the same tone controls"
    source: "Image: Google Magenta"
    permission: "official repository README, https://github.com/magenta/ddsp-vst (image on user-images.githubusercontent.com), downloaded 2026-12-08; not cropped; shows version 1.0.0"
demos:
  - title: "DDSP-VST: Neural Synthesis for All - Nikhil Bhanu & Wilson Zhao - ADCx SF"
    youtube_id: "4-UgqSfraCc"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "4 ways to use the Magenta DDSP-VST AI neural audio synthesis plugin"
    youtube_id: "uYNe-9GIhvU"
    source: "dBs Institute (YouTube)"
    official: false
  - title: "This Plugin Turns Your Voice Into An Instrument"
    youtube_id: "KpHshDDKjcY"
    source: "Eliminate (YouTube)"
    official: false
  - title: "Amazing FREE Magenta DDSP In-Action - Guitar Test (no talk, just subtitles)"
    youtube_id: "2A9yr9PXIzI"
    source: "Rafael Oliveira (YouTube)"
    official: false
mentions:
  - outlet: Linux Magazine
    title: "FOSSPicks"
    url: https://www.linux-magazine.com/Issues/2023/269/FOSSPicks/(offset)/15
    date: "2023"
    note: "Picked in the magazine's round-up of free and open-source software (issue 269)."
community:
  places:
    - type: Discord
      status: official
      url: https://g.co/magenta/discord
      note: "Magenta's Discord, linked from the DDSP-VST page"
    - type: Forum
      status: none-found
  channels:
    - label: "GitHub"
      url: https://github.com/magenta
used_by: []
---

## Summary
A free neural synthesizer and audio effect from Google's Magenta team, built on its DDSP research. DDSP Synth plays a trained instrument model from MIDI, and DDSP Effect follows the pitch and loudness of incoming audio (a voice, a guitar) and re-renders it as that instrument; tone controls push the result towards realism or towards strange timbres. You can train your own models with a free web trainer. It suits producers and sound designers curious about neural audio.
