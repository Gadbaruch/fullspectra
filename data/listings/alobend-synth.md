---
schema_version: 14
name: "Alobend Synth"
slug: alobend-synth
developer: "Aloboi"
developer_note: "Concept by the Berlin producer Aloboi (Constant Goddard), developed with Maximilian Aebersold and Andrew Curiano; sold on Gumroad."
category: instruments/synths/wavetable
platforms: [macOS, Windows]
platforms_note: "macOS 10.13 or later (AU, VST3) · Windows 10 or 11, 64-bit, VST3 (no Windows on ARM) · Gumroad licence key, 3 activations"
formats: [VST3, AU]
price_usd: 50
price_model: paid
price_note: "$50 minimum on Gumroad, pay more if you like; 50% off at checkout when read (aloboi.gumroad.com, 19 Dec 2026) · free updates for licence holders · no refunds"
difficulty: intermediate
difficulty_reason: "Plays like a normal wavetable synth, but getting the most from it means understanding interval ratios and how the root note is chosen."
first_release: "2026"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Version 1.3.1, 14 Dec 2026 (changelog on the Gumroad page): MPE mode, 64-slot mod matrix, up to 8 LFOs, FX chain"
added: 2026-12-19
peers_checked: 2026-12-24
keywords:
  - k: experimental
    why: "Retunes every chord away from equal temperament into pure ratios, microtonal detunes or your own tunings."
  - k: detailed
    why: "A ratio and a cent offset for each of the 12 notes, plus a 64-slot modulation matrix."
  - k: lush
    why: "Up to 16 unison voices per oscillator over pure-tuned chords; the developer's presets come from his ambient-leaning tracks."
differentiators:
  - text: "The only wavetable synth in this category built around dynamic just intonation: it finds the root of each chord and retunes the voicing to pure ratios as you play."
  - text: "Each of the 12 chromatic degrees gets its own ratio (for example 7:4 or 9:5 for a minor seventh) plus a cent offset, and the root can follow the lowest or most-played note."
  - text: "An MPE mode bends each note around its own just-intoned pitch."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: https://aloboi.gumroad.com/l/alobend-synth
stores: []
links:
  - { label: "Gumroad (developer store)", url: "https://aloboi.gumroad.com/l/alobend-synth" }
images:
  - src: /images/tools/alobend-synth/tuning.webp
    alt: "Alobend Synth Tuning page: a column for each of the 12 notes with its just-intonation ratio (16:15, 9:8, 3:2…) and cent offset, root note detection on the left and MPE and pitch-bend options on the right"
    source: "Image: Aloboi"
    permission: "official store page, https://aloboi.gumroad.com/l/alobend-synth, 2026-12-19"
  - src: /images/tools/alobend-synth/osc.webp
    alt: "Alobend Synth OSC page: a wavetable oscillator and a noise oscillator with filters, an LFO shape editor, an envelope, velocity and note curves, and eight macros"
    source: "Image: Aloboi"
    permission: "official store page, https://aloboi.gumroad.com/l/alobend-synth, 2026-12-19"
demos:
  - title: "New Alobend Update (Just Raw Synth)"
    youtube_id: ttJkVaHxRr4
    source: "Aloboi (YouTube)"
    official: true
    kind: short
  - title: "coding a dynamic just intonation synth"
    youtube_id: 5vdl49kM2wY
    source: "Aloboi (YouTube)"
    official: true
    kind: short
  - title: "Just Intonation vs Detune Unison in the song Chemtrails"
    youtube_id: B1hO09isMuQ
    source: "Aloboi (YouTube)"
    official: true
    kind: short
  - title: "Just Intonation for those microtonal inflections (Blue and Yellow Room)"
    youtube_id: SG2PhXvGwPc
    source: "Aloboi (YouTube)"
    official: true
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/NBG3UWxWPF
      note: "Aloboi Discord with Alobend help and report-issues channels (linked from the Gumroad page)"
  channels:
    - { label: "YouTube", url: "https://www.youtube.com/@Aloboimusic" }
    - { label: "Spotify (Aloboi)", url: "https://open.spotify.com/artist/4Lfqvnzd6MN7hmHJt6LfcY" }
used_by: []
---

## Summary
A wavetable synth plug-in that plays in just intonation from an ordinary keyboard. When you hold a chord it picks a root note and retunes the other notes to whole-number ratios you set per interval, with per-note cent offsets for microtonal or historical tunings. Four wavetable or noise oscillators with filters, LFOs, envelopes, a mod matrix and an effects chain make the sound. For composers and sound designers curious about tuning beyond equal temperament.
