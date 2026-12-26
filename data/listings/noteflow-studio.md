---
schema_version: 14
name: "NoteFlow Studio"
slug: noteflow-studio
developer: "Seahill Studio"
category: workstations/browser-daws
platforms: [Web]
platforms_note: "Runs in the browser at seahill.studio and on GitHub Pages; Web MIDI needs Chrome, Edge or Opera (README) · the AI assistant needs your own Google Gemini API key"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free in the browser, no account; source code public on GitHub (the README says MIT, but the repo has no licence file) (read 19 Dec 2026)"
difficulty: intermediate
difficulty_reason: "You write music in its own text notation (note names and beat lengths), so you need to know note names and learn the syntax."
first_release: "2025-08"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Audio export and loop preview added 19 Dec 2026 (GitHub commits); AI assistant, MIDI recording and synth settings added Jul 2026"
added: 2026-12-19
keywords:
  - k: educational
    why: "Shows the melody on a scrolling staff and is pitched at learning piano and composing melodies."
  - k: lightweight
    why: "A single browser page with no install or account."
  - k: minimal
    why: "A few built-in sounds (piano, organ, flute, violin, cello, basic waves, a synthesized drum kit) and one reverb."
  - k: low-level
    why: "Every note is written out by hand as a pitch and a beat length."
differentiators:
  - text: "Songs are typed as text: each line is a track of note tokens such as C4/1 or rest/0.5, compiled and played as you type, with up to 16 tracks."
  - text: "Playing the computer keys or a MIDI keyboard records quantized note tokens straight into the text, ready to edit."
  - text: "An AI assistant, run with your own Gemini API key, rewrites the text: it adds a backing track, drums or a bridge, or completes the song."
peers_checked: 2026-12-26
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: https://seahill.studio/projects/noteflow
stores: []
links:
  - { label: "Developer", url: "https://seahill.studio/projects/noteflow" }
  - { label: "Open the app (GitHub Pages)", url: "https://seehiong.github.io/noteflow/" }
  - { label: "Source code", url: "https://github.com/seehiong/noteflow" }
images:
  - src: /images/tools/noteflow-studio/ui.webp
    alt: "NoteFlow Studio: a melodies list and synthesizer envelope sliders on the left, a text editor with note tokens, an AI assistant panel, a staff preview and a MIDI event console, above an on-screen piano"
    source: "Image: screenshot of the app"
    permission: "screenshot of the app at https://seehiong.github.io/noteflow/, taken 2026-12-19; no official image found (the README shows only a stock photo)"
demos: []
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/seehiong/noteflow
    - type: Discord
      status: none-found
  channels: []
used_by: []
---

## Summary
A browser app where you write music as text: each line is a track that names an instrument and lists notes with their lengths, and the page compiles and plays it, showing the first track on a staff. You can also play on the computer keys, the on-screen piano or a MIDI keyboard, record that as text, shape the sound with simple envelope and reverb controls, and export audio. For learners and tinkerers who like typing out melodies rather than drawing them.
