---
schema_version: 14
name: "SpectMorph"
slug: "spectmorph"
developer: "Stefan Westerfeld"
category: "instruments/hybrid"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "macOS 11 or later (Intel and Apple silicon), Windows 64-bit (unsigned installer), Linux 64-bit · CLAP, LV2 and VST plug-ins (the maker doesn’t say which VST version) · a standalone JACK app on Linux only"
formats: ["CLAP", "LV2", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download on the maker’s site (27 Dec 2026)"
licence: "LGPL-2.1"
difficulty: "intermediate"
difficulty_reason: "Presets work at once; building your own sounds means connecting operators and preparing samples."
first_release: "2010-03"
first_release_confidence: "medium"
last_update: "2026-01"
last_update_note: "Version 1.0.0-beta3, 10 Jan 2026 (maker’s blog); the stable version is 0.6.1 from Nov 2023"
added: 2026-12-27
peers_checked: 2026-12-29
keywords:
  - {"k": "evolving", "why": "One instrument changes into another while the note is held."}
  - {"k": "experimental", "why": "Makes in-between sounds, such as half trumpet and half flute."}
  - {"k": "modular", "why": "Sounds are built by adding and linking operators."}
differentiators:
  - {"text": "Morphs between real instruments by analysing their harmonics, so a note can start as a trumpet and end as a flute."}
  - {"text": "Four or more instruments can sit on a grid, and you move between them on two axes by hand or with an LFO."}
  - {"text": "An instrument editor turns your own samples into sources you can morph with the built-in ones."}
  - {"text": "Free and open source, with CLAP and LV2 plug-ins; its method is documented in the maker’s university thesis."}
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://www.spectmorph.org/"
stores: []
links:
  - {"label": "Developer", "url": "https://www.spectmorph.org/"}
  - {"label": "Download", "url": "https://www.spectmorph.org/downloads/"}
  - {"label": "Manual (1.0.0 beta 3)", "url": "https://www.spectmorph.org/docs-1.0.0-beta3/manual.html"}
  - {"label": "GitHub", "url": "https://github.com/swesterfeld/spectmorph"}
images:
  - {"src": "/images/tools/spectmorph/ui.webp", "alt": "SpectMorph’s window: an LFO and a linear morph between Alto Saxophone and Sven Ah on the left, output settings on the right", "source": "Image: Stefan Westerfeld", "permission": "frame of the maker’s tutorial video, https://www.youtube.com/watch?v=scKrf0o6e6k, cropped to the plug-in, downloaded 2026-12-27"}
demos:
  - {"title": "SpectMorph 1.0.0-beta1: Formants / KeyTrack / Envelope and LFO Curves", "youtube_id": "mwVUsuOTcN0", "source": "Polysynth (YouTube)", "official": true}
  - {"title": "SpectMorph 0.6.0: CLAP plugin / Filter / Modulation System Tutorial", "youtube_id": "scKrf0o6e6k", "source": "Polysynth (YouTube)", "official": true}
  - {"title": "Morphing Motion 2 - SpectMorph Demo", "youtube_id": "2Rc3t1ZF3iI", "source": "Polysynth (YouTube)", "official": true}
  - {"title": "SpectMorph Instrument Editor Tutorial", "youtube_id": "JlugWYPDp84", "source": "Polysynth (YouTube)", "official": true}
  - {"title": "Night Flight", "youtube_id": "7Tq2qR_NEtI", "source": "Polysynth (YouTube)", "official": true}
mentions:
  - {"outlet": "LinuxSynths", "title": "SpectMorph", "url": "https://linuxsynths.com/SpectMorphPatchesDemos/spectmorph.html", "note": "Profile of version 0.5.0 with sound demos and notes on its templates."}
community: {"channels": [{"label": "Blog", "url": "https://blogs.gnome.org/stw/"}, {"label": "YouTube", "url": "https://www.youtube.com/@polysynth4486"}]}
used_by: []
---

## Summary
A free instrument that blends recorded instruments into sounds between them, or slides from one to another. It breaks each sample into sine waves and noise, then rebuilds the mix as you play. It ships with ready-made instruments and takes your own samples. For sound designers and anyone after hybrid acoustic tones.
