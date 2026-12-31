---
schema_version: 14
name: "SuperDuper DSP"
slug: superduper-dsp
developer: "SuperDuperAI"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "Macs with Apple silicon, 64-bit Windows and Linux · AU on Mac · also CLAP, which the VST3 and AU versions need installed"
formats: [CLAP, VST3, AU]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Each plug-in is one window of knobs; mixing with an AI agent takes some setup."
first_release: "2026-05"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.23.0, 27 December 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2026-12-31
keywords:
  - k: visual
    why: "Every window has a live display, such as a spectrum strip."
  - k: detailed
    why: "37 plug-ins, down to linear-phase EQ and loudness meters."
  - k: automatic
    why: "An AI agent can measure the mix and turn the knobs."
differentiators:
  - text: "An AI agent can read each track’s level and spectrum and set any knob, through a local server."
  - text: "37 separate plug-ins, not one rack: EQ, compressors, reverbs, vocal tools, meters and seven instruments."
  - text: "Finds which two tracks mask each other, and can duck one only in the bands where they clash."
  - text: "Loads Neural Amp Modeler captures, and includes a jaw-harp synth."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://rustman.org/projects/project-superduper-dsp/
stores: []
links:
  - label: "Developer"
    url: https://rustman.org/projects/project-superduper-dsp/
  - label: "Source code (GitHub)"
    url: https://github.com/fortunto2/superduper-dsp
  - label: "Downloads"
    url: https://github.com/fortunto2/superduper-dsp/releases/latest
images:
  - src: /images/tools/superduper-dsp/ui.webp
    alt: "SuperDuper Spectrum: a green-on-black spectrum and spectrogram with loudness readings"
    source: "Image: SuperDuperAI"
    permission: "official GitHub repository, https://github.com/fortunto2/superduper-dsp, downloaded 2026-12-30"
  - src: /images/tools/superduper-dsp/ui-2.webp
    alt: "SuperDuper Wave: a wavetable synth with an editable curve, filter and envelope panels, in green on black"
    source: "Image: SuperDuperAI"
    permission: "official GitHub repository, https://github.com/fortunto2/superduper-dsp, downloaded 2026-12-30"
demos:
  - title: "SuperDuper DSP: 37 free audio plugins your AI agent can mix with"
    youtube_id: "jGLsLQpI0Oo"
    source: "SuperDuperAI (YouTube)"
    official: true
  - title: "Mixing my song about agents with free plugins, step by step"
    youtube_id: "EyTziTSyjjc"
    source: "SuperDuperAI (YouTube)"
    official: true
mentions: []
used_by: []
---

## Summary
A free set of 37 plug-ins for mixing, vocals and sound design, plus seven instruments. They work like any others in a DAW, and can also report what they hear to an AI agent, which can then adjust them. For home producers who want a full basic toolkit, with or without an agent.
