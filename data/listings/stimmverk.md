---
schema_version: 14
name: "STIMMVERK"
slug: stimmverk
developer: "Alex Knip (Volgastimme)"
category: instruments/experimental
platforms: [Windows]
platforms_note: "Windows x64, VST3 only; no Mac version yet · two of the five voices (SV01, SV02) need speech-chip ROM data that is not part of the download: the installer fetches it from third-party sources unless you untick it, and the other three voices work without it"
formats: [VST3]
price_usd: 0
price_model: open-source
price_note: "Free, all features included; open source under GPL-3.0, source archive on the developer's GitHub download page; donations optional (read 19 Dec 2026)"
licence: "GPL-3.0-only"
difficulty: intermediate
difficulty_reason: "Typing a line and playing it a syllable per key is quick; the lyric markup, key switches and five voice models take reading the manual."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.0, GitHub release of 8 Dec 2026"
added: 2026-12-19
keywords:
  - k: vintage
    why: "Built on the speech chips and analogue vocal tracts of 1970s and 80s talking machines."
  - k: cold
    why: "A robot voice that, in the developer's words, is not trying to sound human."
  - k: ensemble
    why: "One voice becomes a machine choir of up to 64 layers."
  - k: experimental
    why: "Sends other instruments through a synthetic vocal tract, as Kraftwerk's Florian Schneider tried."
peers_checked: 2026-12-22
differentiators:
  - text: "The only speech synth in this category: typed lyrics in English, German, Russian or French are sung a syllable per note, or spoken as a whole line from one key."
  - text: "Five voice models, among them a rebuilt Votrax VS-6 vocal tract and emulations of the SC-01 and SSI-263A speech chips."
  - text: "A sidechain input lets another instrument's chords, a string machine say, pass through the vocal tract and speak the words you play."
  - text: "Free and open source under GPL-3.0, for Windows as a VST3 plug-in only."
tags: [open-source, emulation]
industry_use: "none found"
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: https://alexknip-volgastimme.github.io/stimmverk.html
stores: []
links:
  - { label: "Developer", url: "https://alexknip-volgastimme.github.io/stimmverk.html" }
  - { label: "Downloads, source and checksums (GitHub)", url: "https://github.com/alexknip-volgastimme/stimmverk-downloads#downloads" }
  - { label: "Player's manual", url: "https://github.com/alexknip-volgastimme/stimmverk-downloads/blob/main/manual/USAGE.en.md" }
  - { label: "KVR Audio", url: "https://www.kvraudio.com/product/stimmverk-by-volgastimme-alex-knip" }
images:
  - src: /images/tools/stimmverk/voice.webp
    alt: "STIMMVERK's voice page: a lyric editor with one line per key, model and language menus, and knob sections for Source, Voice, Hiss, Tone, Ensemble and General"
    source: "Image: Alex Knip / Volgastimme"
    permission: "official site, https://alexknip-volgastimme.github.io/stimmverk.html (also the GitHub manual), 2026-12-19"
  - src: /images/tools/stimmverk/mod-matrix.webp
    alt: "STIMMVERK's mod matrix page: eight source-to-destination slots, three LFOs, two envelopes and Adjust controls for transpose, formant and tuning"
    source: "Image: Alex Knip / Volgastimme"
    permission: "official manual on GitHub, https://github.com/alexknip-volgastimme/stimmverk-downloads/blob/main/manual/USAGE.en.md, 2026-12-19"
demos:
  - title: "STIMMVERK 1.0 - Out Now"
    youtube_id: Klf36G87PGs
    source: "Alex Knip / Volgastimme (YouTube)"
    official: true
  - title: "STIMMVERK - public announcement"
    youtube_id: ENzhflo4N7Q
    source: "Alex Knip / Volgastimme (YouTube)"
    official: true
  - title: "STIMMVERK plays Alfred Schnittke | vocal synth dev demo"
    youtube_id: BZ2SvOuFxB0
    source: "Alex Knip / Volgastimme (YouTube)"
    official: true
    kind: short
  - title: "NUMMERN | \"Votrax\" SC-02 vs VS-6 emulation | Stimmverk dev sneak peek"
    youtube_id: kJXLQOfryKQ
    source: "Alex Knip / Volgastimme (YouTube)"
    official: true
    kind: short
mentions:
  - outlet: Bedroom Producers Blog
    title: "Play Kraftwerk-style robot vocals with STIMMVERK, a FREE synth for Windows"
    url: https://bedroomproducersblog.com/2026/12/17/stimmverk-vocal-synth/
    date: "2026-12"
    note: "Release news: typed lyrics in four languages, the five voices and their ROM downloads, the sidechain input and the 64-voice choir."
community:
  channels:
    - { label: "YouTube", url: "https://www.youtube.com/@alexknip" }
    - { label: "Instagram", url: "https://www.instagram.com/volgastimme/" }
used_by: []
---

## Summary
STIMMVERK is a speech and singing synthesizer that turns typed words into a playable robot voice. Each note sings the next syllable and holds its vowel, one key can speak a whole line, and chords become a machine choir; five models range from a singing formant voice to recreations of Votrax speech hardware. It's a free, open-source VST3 for Windows, for producers after vocoder-era electronic voices rather than realistic singers.
