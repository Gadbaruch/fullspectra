---
schema_version: 14
name: "Six Sines"
slug: "baconpaul-six-sines"
developer: "BaconPaul"
category: "instruments/synths/fm-additive"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Installers for macOS and Windows, and a Linux build made on Ubuntu 24 · other Linux systems can compile it from source"
formats: ["VST3", "AU", "CLAP", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free on GitHub (27 Dec 2026)"
licence: "MIT"
difficulty: "advanced"
difficulty_reason: "The maker says it is not exactly easy to program: every knob has its own envelope and LFO."
first_release: "2025-01"
first_release_confidence: "high"
last_update: "2026-07"
last_update_note: "Version 1.2.1, 20 Jul 2026 (GitHub releases); nightly builds continue"
added: 2026-12-27
keywords:
  - {"k": "glassy", "why": "Phase and ring modulation between six operators, in the style of late-1980s FM synths."}
  - {"k": "evolving", "why": "Every node has its own envelope and LFO or step sequencer."}
  - {"k": "detailed", "why": "Each operator, route and level is modulated on its own."}
differentiators:
  - {"text": "No fixed algorithms: any operator can modulate itself and every later one, by phase, frequency or ring modulation, in a triangular matrix."}
  - {"text": "Each knob in the matrix and mixer has its own envelope and LFO for every voice."}
  - {"text": "Operators can also run phase distortion in the style of Casio’s CZ synths, a resonant sweep or noise, and the first one can take sidechain audio."}
  - {"text": "Free and open source, with a CLAP version, MPE support and builds for Linux."}
peers_checked: 2026-12-29
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://github.com/baconpaul/six-sines"
stores: []
links:
  - {"label": "Developer (GitHub)", "url": "https://github.com/baconpaul/six-sines"}
  - {"label": "Downloads", "url": "https://github.com/baconpaul/six-sines/releases"}
  - {"label": "Manual", "url": "https://github.com/baconpaul/six-sines/blob/main/doc/manual.md"}
  - {"label": "Changelog", "url": "https://github.com/baconpaul/six-sines/blob/main/doc/changelog.md"}
images:
  - {"src": "/images/tools/baconpaul-six-sines/ui.webp", "alt": "Six Sines: six operator ratios on top, a triangular matrix of modulation knobs below, and a mixer on the right", "source": "Image: BaconPaul", "permission": "official GitHub repo, https://github.com/baconpaul/six-sines (doc/sxsn_main.png), downloaded 2026-12-27"}
demos:
  - {"title": "SixSines 1.2 Overview", "youtube_id": "fXvhu4k6iPI", "source": "Baconpaul (YouTube)", "official": true}
  - {"title": "Free Synth - Six-Sines by Baconpaul (No Talking)", "youtube_id": "SqvrqYc2VFQ", "source": "Elektronick Musick (YouTube)", "official": false}
  - {"title": "Six Sines - First Steps", "youtube_id": "fP4wNFigUt4", "source": "Taron's Musical Explorations (YouTube)", "official": false}
  - {"title": "Six Sines - Part 3 FM and AM", "youtube_id": "X7RTZz2G2ig", "source": "Taron's Musical Explorations (YouTube)", "official": false}
  - {"title": "Six Sines - Part 4 Making a Simple Drumset", "youtube_id": "HnpFRSw-QBc", "source": "Taron's Musical Explorations (YouTube)", "official": false}
mentions:
  - {"outlet": "Gearnews", "title": "Six Sines, RRV-10, State Machine Playtime: Free Plugins of the Week", "url": "https://www.gearnews.com/six-sines-rrv-10-state-machine-playtime-free-plugins-of-the-week/", "date": "2025-02", "note": "Weekly free plug-ins column; places it near Yamaha’s TX81Z and says FM takes some practice."}
community: {"places": [{"type": "GitHub Issues", "status": "official", "url": "https://github.com/baconpaul/six-sines/issues"}, {"type": "Forum", "status": "unofficial", "url": "https://www.kvraudio.com/forum/viewtopic.php?t=618178", "note": "KVR One Synth Challenge thread made with Six Sines"}], "channels": [{"label": "YouTube", "url": "https://www.youtube.com/@baconpaul5772"}]}
used_by: []
---

## Summary
A free FM-style synth with six operators that modulate one another through a matrix instead of preset algorithms. Each operator and each connection has its own envelope and LFO, so sounds can change in many places at once. For sound designers who like to build FM patches by hand; factory patches are included for everyone else.
