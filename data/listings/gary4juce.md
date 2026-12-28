---
schema_version: 14
name: "gary4juce"
slug: "gary4juce"
developer: "The Collabage Patch"
category: "instruments/experimental"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Linux build is a preview (Ubuntu 24.04) · models run on the maker’s server, or on your own computer with the free gary4local app and a graphics card with 10 GB or more"
formats: ["VST3", "AU", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free on GitHub; pay what you want on Gumroad (27 Dec 2026)"
licence: "Plug-in: AGPL-3.0 · AI models have their own licences: some are MIT, others non-commercial (MusicGen, MelodyFlow: CC BY-NC 4.0) or Stability AI Community License"
difficulty: "intermediate"
difficulty_reason: "Record, pick a tab and generate; choosing between nine models takes some trying."
first_release: "2025-11"
first_release_confidence: "medium"
last_update: "2026-12"
last_update_note: "Version 5.2.0, December 2026 (GitHub releases)"
added: 2026-12-27
peers_checked: 2026-12-28
keywords:
  - {"k": "experimental", "why": "Its original model continues your audio in unexpected directions."}
  - {"k": "generative", "why": "Writes loops, songs and continuations."}
  - {"k": "loop-based", "why": "Several models make bars of audio in your tempo and key."}
differentiators:
  - {"text": "Starts from your track: it records what plays in the DAW, then continues, remixes or transforms that audio."}
  - {"text": "Nine music models in one window, including Stable Audio 3, MusicGen, ACE-Step, YuE2 and Magenta RealTime."}
  - {"text": "Songs made with YuE2 come with a score you can edit, render again or drag into the DAW as MIDI."}
  - {"text": "A built-in stem separator splits recordings or results on your own computer."}
tags: ["ai"]
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://github.com/betweentwomidnights/gary4juce"
stores: []
links:
  - {"label": "Developer (GitHub)", "url": "https://github.com/betweentwomidnights/gary4juce"}
  - {"label": "Gumroad (pay what you want)", "url": "https://thepatch.gumroad.com/l/gary4juce"}
  - {"label": "The Collabage Patch", "url": "https://thecollabagepatch.com/"}
  - {"label": "gary4local (run the models yourself)", "url": "https://github.com/betweentwomidnights/gary-localhost-installer"}
  - {"label": "Model licences", "url": "https://github.com/betweentwomidnights/gary4juce#license"}
images:
  - {"src": "/images/tools/gary4juce/ui.webp", "alt": "gary4juce’s black and red window: a recorded waveform, tabs for each model, YuE2 settings and the generated output", "source": "Image: The Collabage Patch", "permission": "official video thumbnail, https://www.youtube.com/watch?v=GrzJ_ooEUpU, downloaded 2026-12-27 and cropped to the plug-in window"}
demos:
  - {"title": "yue2 inside the daw - gary4juce v5", "youtube_id": "GrzJ_ooEUpU", "source": "thepatch_dev (YouTube)", "official": true}
  - {"title": "stable audio 3 in your daw - blending 4 loras at once - gary4juce v4", "youtube_id": "TR3IwXlscdE", "source": "thepatch_dev (YouTube)", "official": true}
  - {"title": "ACE-Step 1.5 Inside the DAW pt.1 — making that sims core (gary4juce v3)", "youtube_id": "Dy7o-8Ydgsg", "source": "thepatch_dev (YouTube)", "official": true}
  - {"title": "a vst for open source music models - gary4juce 1.0", "youtube_id": "xWVTFs-31tA", "source": "thepatch_dev (YouTube)", "official": true}
mentions: []
community: {"places": [{"type": "Discord", "status": "official", "url": "https://discord.gg/VECkyXEnAd"}], "channels": [{"label": "YouTube", "url": "https://youtube.com/@thepatch_dev"}, {"label": "X", "url": "https://x.com/thepatch_kev"}]}
used_by: []
---

## Summary
A plug-in that puts open AI music models inside your DAW. You place it on a track or the master, record a few bars, then have a model extend, remix or answer them, and drag the result back in. By default the work happens on the maker’s server. For producers who want AI to react to their own music.
