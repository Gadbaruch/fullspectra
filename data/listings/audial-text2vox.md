---
schema_version: 14
name: "text2vox"
slug: audial-text2vox
developer: Audial
category: instruments/real-instruments/voices
instrument: [voice]
platforms: [macOS, Windows, Web]
platforms_note: "macOS builds are signed and notarized · Windows builds are not code-signed yet, so SmartScreen warns on first launch · also runs in the browser · rendering needs an internet connection"
formats: [VST3, Standalone]
price_usd: 0
price_model: freemium
price_note: "The plug-in is free · each render uses your Audial account: 2 free runs, then a plan from $10 a month or $100 a year (audialmusic.ai, 15 Dec 2026)"
licence: "Closed source; the voice engine is a hosted service"
difficulty: beginner
difficulty_reason: "Draw or import a melody, type the words, add a short voice clip and press Render."
first_release: "2026-09"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "1.0.4, 3 Dec 2026 (GitHub): sign in with an Audial account"
keywords:
  - { k: high-level, why: "You give it words and a melody; the engine does the singing." }
  - { k: realistic, why: "Takes the tone of a real recorded voice." }
  - { k: experimental, why: "Copies a voice's tone from a few seconds of audio." }
differentiators:
  - text: "Takes its voice from a clip of about five to ten seconds that you supply, instead of a list of ready-made singers."
  - text: "Returns a WAV of the vocal together with the MIDI it followed."
  - text: "Lyrics can be spread over the melody automatically or placed one syllable per note, with pitch bends drawn on top."
  - text: "Sings one note at a time: files with chords or overlapping notes are refused before a run is used."
tags: [ai]
industry_use: none found
url: https://www.audialmusic.ai/downloads
stores: []
links:
  - { label: "text2vox (free download)", url: "https://www.audialmusic.ai/downloads" }
  - { label: "Browser version", url: "https://www.audialmusic.ai/tools/text-to-vocal" }
  - { label: "How it works in a DAW", url: "https://www.audialmusic.ai/company/blog/text-to-vocal-in-your-daw" }
images:
  - { src: /images/tools/audial-text2vox/piano-roll.webp, alt: "text2vox piano roll with a green melody, velocity bars, a reference voice slot and a Render button", source: "Image: Audial", permission: "official site, https://www.audialmusic.ai/downloads, 2026-12-15" }
demos: []
mentions: []
community:
  places:
    - { type: Discord, status: none-found }
    - { type: Forum, status: none-found }
    - { type: Subreddit, status: none-found }
  channels:
    - { label: YouTube, url: "https://www.youtube.com/@audialmusicai" }
    - { label: Instagram, url: "https://www.instagram.com/audialmusicai/" }
    - { label: X, url: "https://x.com/audialmusicai" }
    - { label: GitHub, url: "https://github.com/AudialAI" }
used_by: []
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-15
added: 2026-12-15
---

## Summary
A plug-in that sings the words you type. You write or import a melody in its piano roll, add lyrics and a short clip of a voice you have the right to use, and Audial's servers return a sung track to drag into your song. For songwriters and producers who want to hear a topline or guide vocal before booking a singer.
