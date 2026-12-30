---
schema_version: 14
name: "PerceptoMap"
slug: "perceptomap"
developer: "hqrrr"
category: "utilities/metering-analysis"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "64-bit Windows and Linux; separate macOS builds for Intel and Apple silicon · the maker tests only the Windows build"
formats: ["VST3"]
price_usd: 0
price_model: "open-source"
price_note: "Free on GitHub (27 Dec 2026)"
licence: "AGPL-3.0"
difficulty: "advanced"
difficulty_reason: "The views come from audio research, and reading them takes some background."
first_release: "2025-07"
first_release_confidence: "high"
last_update: "2026-06"
last_update_note: "Version 0.18.2, 13 Jun 2026 (GitHub releases)"
added: 2026-12-27
peers_checked: 2026-12-30
keywords:
  - {"k": "visual", "why": "Sound is drawn as scrolling colour maps."}
  - {"k": "detailed", "why": "Hover shows frequency, level and note at any point."}
  - {"k": "educational", "why": "Shows measures used in research on how we hear."}
differentiators:
  - {"text": "Shows sound the way hearing research describes it: mel spectrograms, MFCCs for timbre, and a chromagram of the 12 notes."}
  - {"text": "Two tempo maps draw how strong each BPM is over time, with a line that follows the tempo."}
  - {"text": "A reassignment mode sharpens the spectrogram so harmonics and hits are easier to place."}
  - {"text": "Free and open source, and it runs on Linux too."}
tags: []
industry_use: "none found"
risk_label: "use at your own risk"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://github.com/hqrrr/PerceptoMap"
stores: []
links:
  - {"label": "Developer (GitHub)", "url": "https://github.com/hqrrr/PerceptoMap"}
  - {"label": "Downloads", "url": "https://github.com/hqrrr/PerceptoMap/releases"}
images:
  - {"src": "/images/tools/perceptomap/ui.webp", "alt": "PerceptoMap’s chromagram: pitch classes C to B up the side, energy scrolling in purple and yellow", "source": "Image: hqrrr", "permission": "official GitHub repo, https://github.com/hqrrr/PerceptoMap (_pics/gui_chroma.png), downloaded 2026-12-27"}
demos: []
mentions: []
community: {"places": [{"type": "GitHub Discussions", "status": "official", "url": "https://github.com/hqrrr/PerceptoMap/discussions"}, {"type": "Forum", "status": "unofficial", "url": "https://www.kvraudio.com/forum/viewtopic.php?p=9104285", "note": "The maker’s KVR thread asking for feedback"}], "channels": []}
used_by: []
---

## Summary
A free analyser plug-in that draws sound in ways closer to how we hear it than a plain spectrum. Besides a normal spectrogram it shows timbre, pitch classes, brightness, noisiness, note starts and tempo as they change. For sound designers, researchers and curious producers; it only shows sound and doesn’t change it.
