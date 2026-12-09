---
schema_version: 13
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
    vs: &ex [alexander-zolotov-virtual-ans-3, audiothing-noises, neutone-morpho, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tensorpunk-mace, tensorpunk-vaelis, u-and-i-software-metasynth, u-he-triple-cheese, newfangled-audio-generate, raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren, sfxengine, jsm-digital-engineering-rippusion]
  - text: Free and open source under the Apache 2.0 licence, from Google's Magenta research team; the code was archived in October 2024.
    vs: *ex
  - text: You can train your own model from a few minutes of audio with a free web trainer and load it in the plug-in.
    vs: *ex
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

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Maintenance: the GitHub repository was archived on 9 Oct 2024 (search results); downloads go through g.co short links to GitHub releases, which were not checked from this session (github.com blocked). Reality confidence set to medium for that reason.
- Latest version 1.1.0 per KVR (search result); release date of 1.1.0 not read.
- Licence of the pretrained models shipped with the plug-in not stated separately from the code licence.
- Code signing / notarisation of the macOS build not checked.
- Linux Magazine mention: title and issue from search results; not read.
- The ADC talk is by the developers but posted by the conference, so marked not official. No video on a Magenta channel found.
- Used by: none found.
- Rule 5 side effect: Triple Cheese's "The only free instrument here" no longer holds with this free listing on the shelf; reworded minimally (see Triple Cheese History).

## History
- 2026-12-08 created and published by agent (batch 10b, thin shelves), requested by Gad; filed under Instruments › Experimental (a playable AI instrument, not a raw model): page says "Neural Synthesis in your DAW". Tagged [ai, open-source]. Facts from magenta.tensorflow.org (product page and launch blog), the repository README and LICENSE (raw.githubusercontent.com), search results (archive date, version) and YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `neutone-morpho` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (audiothing-noises) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `alexander-zolotov-virtual-ans-3` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tensorpunk-mace, tensorpunk-vaelis); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `newfangled-audio-generate` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): sfxengine joined the shelf; differentiators still hold, added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peer(s) jsm-digital-engineering-rippusion (Steam round): still hold, `vs` updated (Claude).
