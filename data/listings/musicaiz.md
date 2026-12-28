---
schema_version: 14
name: "musicaiz"
slug: "musicaiz"
developer: "Carlos Hernandez-Olivan"
category: "code/audio-analysis-libraries"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Python 3.9+ · needs only NumPy; scores, plots, audio and other extras install separately"
formats: ["Library"]
price_usd: 0
price_model: "open-source"
price_note: "Free: pip install musicaiz (28 Dec 2026)"
licence: "AGPL-3.0"
difficulty: "expert"
difficulty_reason: "You need Python, and music theory to read the results."
first_release: "2022-07"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "v1.1.1 (PyPI, 27 Dec 2026)"
keywords:
  - {"k": "detailed", "why": "Labels sections, phrases, motifs, keys, Roman numerals and cadences in one pass."}
  - {"k": "visual", "why": "Draws scores and piano rolls with the analysis marked on them."}
  - {"k": "high-level", "why": "One call per question, such as score.harmony() or score.melody()."}
differentiators:
  - {"text": "Finds the form of a piece by itself: sections, phrases, motifs and, in fugues, the subject, answers and strettos."}
  - {"text": "Compares generated music with real music using 20 metrics, and flags notes that were copied."}
  - {"text": "Rates how hard a part is to play, from 0 to 100."}
  - {"text": "Its documentation gives measured accuracy for each analysis and says where it fails, such as phrases in Baroque music."}
url: "https://github.com/carlosholivan/musicaiz"
links:
  - {"label": "GitHub", "url": "https://github.com/carlosholivan/musicaiz"}
  - {"label": "Documentation", "url": "https://carlosholivan.github.io/musicaiz/"}
  - {"label": "PyPI", "url": "https://pypi.org/project/musicaiz/"}
  - {"label": "Paper (arXiv)", "url": "https://arxiv.org/abs/2209.07974"}
stores: []
images:
  - {"src": "/images/tools/musicaiz/score.webp", "alt": "A minuet drawn by musicaiz as a score, with sections, phrases, motifs and Roman numerals marked", "source": "Image: Carlos Hernandez-Olivan", "permission": "official GitHub repository, https://github.com/carlosholivan/musicaiz (docs/images/guide/minuet_score.png), downloaded 2026-12-28"}
  - {"src": "/images/tools/musicaiz/pianoroll.webp", "alt": "The same minuet as a piano roll, with rows for sections, phrases, motifs and chords", "source": "Image: Carlos Hernandez-Olivan", "permission": "official GitHub repository, https://github.com/carlosholivan/musicaiz (docs/images/guide/minuet_pianoroll.png), downloaded 2026-12-28"}
demos: []
mentions: []
community:
  places: [{"type": "Discord", "status": "none-found"}, {"type": "Forum", "status": "none-found"}]
  channels: [{"label": "GitHub", "url": "https://github.com/carlosholivan/musicaiz"}]
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-28
added: 2026-12-28
used_by: []
peers_checked: 2026-12-28
---

## Summary
A Python library that reads scores and MIDI files and explains them: structure, harmony, melody, voices and difficulty. It can also turn music into tokens for training a model and measure how close a model’s output is to real music. For researchers and developers working on notes rather than audio.
