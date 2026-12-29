---
schema_version: 14
name: "Binary Synth"
slug: "binary-synth"
developer: "Max Alyokhin"
category: "instruments/experimental"
platforms: ["Web"]
platforms_note: "Runs in the browser on computers and phones; can be saved as one HTML file and used offline · MIDI output on desktop only"
formats: ["Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free in the browser and on GitHub (27 Dec 2026)"
licence: "MIT"
difficulty: "intermediate"
difficulty_reason: "Loading a file makes sound at once; the numeric settings take trial and error."
first_release: "2023-09"
first_release_confidence: "medium"
last_update: "2026-01"
last_update_note: "Version 1.17.0, 19 Jan 2026 (GitHub releases)"
added: 2026-12-27
peers_checked: 2026-12-29
keywords:
  - {"k": "glitchy", "why": "Raw file data drives the pitch, so jumps and repeats are the material."}
  - {"k": "chaotic", "why": "Fast reading and random timing make the result hard to predict."}
  - {"k": "experimental", "why": "A databending instrument for drone, noise and ambient."}
differentiators:
  - {"text": "Reads the bytes of any file, such as a photo or a program, as a list of pitches; the file stays on your device."}
  - {"text": "Can send the same data as MIDI notes to a DAW or hardware synth instead of making sound itself."}
  - {"text": "Hold a letter key and move the mouse to sweep a setting; the whole patch can be shared as a link."}
  - {"text": "Slices short enough turn into a granular stream, heard one grain after another rather than in layers."}
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://bs.stranno.su/"
stores: []
links:
  - {"label": "Open the app", "url": "https://bs.stranno.su/"}
  - {"label": "GitHub", "url": "https://github.com/MaxAlyokhin/binary-synth"}
  - {"label": "Article by the maker", "url": "https://bs.stranno.su/drone-ambient-noise-synthesizer"}
images:
  - {"src": "/images/tools/binary-synth/ui.webp", "alt": "Binary Synth: a column of settings beside a wall of ones and zeros from the loaded file", "source": "Image: Max Alyokhin", "permission": "screenshot of the official web app, https://bs.stranno.su/, taken 2026-12-27"}
demos:
  - {"title": "Binary Synth demonstration", "youtube_id": "5LMYiLwfvRg", "source": "Max Alyokhin (YouTube)", "official": true}
  - {"title": "Pieces for prepared and found files @ F5 Noise graph", "youtube_id": "Vj476GVtHZU", "source": "Max Alyokhin (YouTube)", "official": true}
mentions:
  - {"outlet": "CDM", "title": "Transform any binary file into sound and MIDI, right in your browser, free", "url": "https://cdm.link/transform-any-binary-file-into-sound/", "date": "2025-11", "note": "Introduces the tool and the maker’s performances with found files."}
  - {"outlet": "Matrixsynth", "title": "New Binary Synth Allows You to Play Binary Code Within Any Given File", "url": "https://www.matrixsynth.com/2025/10/new-binary-synth-allows-you-to-play.html", "date": "2025-10", "note": "Shares the maker’s description and a video."}
community: {"places": [{"type": "GitHub Issues", "status": "official", "url": "https://github.com/MaxAlyokhin/binary-synth/issues"}], "channels": [{"label": "YouTube", "url": "https://www.youtube.com/@max_alyokhin"}]}
used_by: []
---

## Summary
A free browser instrument that plays any file as sound. It reads the file’s binary code in order and turns each number into a pitch, through one oscillator, a filter and an LFO, or sends it out as MIDI. For noise, drone and glitch musicians, and anyone curious what a photo sounds like.
