---
schema_version: 14
name: "Geonkick"
slug: geonkick
developer: "Quamplex"
category: instruments/drums-percussion/drum-synths
platforms: [Linux, Windows]
platforms_note: "Linux: VST3, LV2 and a standalone app that needs JACK · Windows: VST3 and LV2 · also packaged by several Linux distributions"
formats: [VST3, LV2, Standalone]
prices:
  - { label: "Basic", usd: 0, note: "one instrument with one layer" }
  - { label: "Full", eur: 15, note: "16 instruments, three layers each; ready-to-run build" }
price_model: freemium
price_note: "Prices from the developer's site, 16 Dec 2026 · the full version's source code is free to build yourself (GPL-3.0) · bug-fix updates are included, feature releases are not"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "You draw a drum from oscillators and envelopes; presets help you start."
first_release: "2019-01"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Version 3.9.2, 10 Dec 2026 (GitHub releases)"
added: 2026-12-16
keywords:
  - k: visual
    why: "Envelopes are drawn as points over the waveform they shape."
  - k: hands-on
    why: "Every hit is built from oscillators, filters and envelopes."
  - k: detailed
    why: "Amplitude, pitch, filter and distortion drive each have an envelope."
peers_checked: 2026-12-25
differentiators:
  - text: "Exports a finished kit to SFZ, or single hits to WAV, FLAC and Ogg, so the sounds also work in a sampler."
  - text: "An oscillator can play a sample in place of a waveform, with its own pitch and volume envelopes, inside the same layer as the synthesis."
  - text: "A 16-instrument kit with its own stereo output and MIDI channel per instrument, in one plug-in."
  - text: "Made by one developer as free software: pay for a ready-made full build, or compile the same code for nothing."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://quamplex.com/geonkick
stores: []
links:
  - {label: "Developer (free basic version)", url: "https://quamplex.com/geonkick"}
  - {label: "Full version", url: "https://quamplex.com/buy"}
  - {label: "Source code (GitHub)", url: "https://github.com/quamplex/geonkick"}
images:
  - src: /images/tools/geonkick/screen-1.webp
    alt: "Geonkick: a green kick waveform with a draggable envelope above three oscillator panels, and a preset list on the right"
    source: "Image: Quamplex"
    permission: "official product page, https://quamplex.com/geonkick, downloaded 2026-12-16"
  - src: /images/tools/geonkick/screen-2.webp
    alt: "Geonkick kit view: 16 drums with waveforms, MIDI keys, play modes and output channels"
    source: "Image: Quamplex"
    permission: "official product page, https://quamplex.com/geonkick, downloaded 2026-12-16"
demos:
  - {title: "How to Synthesize any Kick with a free kick synthesizer | Geonkick Tutorial", youtube_id: "f51yiT1cFoQ", source: "Strundellsnaas (YouTube)", official: false}
  - {title: "How to make EDM kicks (/w a free plugin + presets)", youtube_id: "WnxUgDoOriQ", source: "Harald Revery Livestream (YouTube)", official: false}
  - {title: "GeonKick by Iurie Nistor vs Kick2 from SonicAcademy", youtube_id: "kZ_sprO5m60", source: "Sound Peaks (YouTube)", official: false}
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Geonkick Is A FREE Percussive Synthesizer Plugin"
    url: https://bedroomproducersblog.com/2023/12/20/geonkick-drum-synthesizer/
    date: "2023-12"
    note: "News of the drum synth as a free plug-in for Windows and Linux."
  - outlet: "LinuxLinks"
    title: "Geonkick – percussion synthesizer"
    url: https://www.linuxlinks.com/geonkick-percussion-synthesizer/
    date: "2023-10"
    note: "Feature overview with its place among other Linux drum tools."
community:
  places:
    - {type: GitHub Issues, status: official, url: "https://github.com/quamplex/geonkick/issues"}
  channels:
    - {label: "Mastodon", url: "https://mastodon.social/@quamplex"}
used_by: []
---

## Summary
A drum synthesizer for kicks, snares, claps, hi-hats, shakers and effects. Each sound is built from up to three layers of three oscillators, shaped by envelopes drawn over the waveform. It's for producers on Linux or Windows who would sooner design a drum than pick a sample.
