---
schema_version: 14
name: "Chromatone Elements"
slug: chromatone-elements
developer: Chromatone
developer_note: "Chromatone is an open-source visual music project that gives each of the 12 notes its own colour; the app credits Denis Starov as author"
category: instruments/synths/analog-style
platforms: [Web]
platforms_note: "Runs in the browser at elements.chromatone.center and can be installed from the browser as a web app (PWA); MIDI input through Web MIDI, which needs a browser that supports it (such as Chrome). Settings are kept in the browser"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free in the browser, no account; source code on GitHub under the MIT licence (checked 14 Dec 2026)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "It plays as soon as you click, but shaping a sound means setting filter, envelope and vibrato knobs on four layers at once."
first_release: "2024-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 0.6.1 (in-app and package.json); last commit 11 Nov 2026 added a noise exciter. The GitHub repo was created on 9 Nov 2024, with v0.2–0.4 released 12–13 Nov 2024 (CHANGELOG)"
added: 2026-12-14
keywords:
  - k: visual
    why: "Every key and note is coloured by pitch, with an oscilloscope and colour-coded frequency bars under the keyboard."
  - k: educational
    why: "Part of Chromatone's music-learning project; each key shows the note name, MIDI number and interval."
  - k: scale-locked
    why: "The on-screen keyboard shows only the notes of the chosen root and scale."
  - k: lightweight
    why: "Opens in a browser tab with nothing to install."
differentiators:
  - text: "Each of its six voices stacks four layers you can switch on and off: a sine/triangle oscillator, a saw/square oscillator, a Karplus–Strong string and filtered noise."
  - text: "The on-screen keyboard follows a chosen root and scale and colours each note by Chromatone's pitch-to-colour scheme, above an oscilloscope and colour FFT bars."
  - text: "Envelope and vibrato times follow its BPM control rather than being set in seconds, so changing the tempo changes how every sound moves."
  - text: "Free and open source under MIT, built on the Elementary audio library; it has no presets, sequencer or recording, only live playing."
peers_checked: 2026-12-26
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://elements.chromatone.center/
stores: []
links:
  - label: "Elements (web app)"
    url: https://elements.chromatone.center/
  - label: "Developer (Chromatone synthesis page)"
    url: https://chromatone.center/practice/synth/
  - label: "Source code (GitHub)"
    url: https://github.com/chromatone/elements
images:
  - src: /images/tools/chromatone-elements/ui-1.webp
    alt: "Chromatone Elements keyboard in G minor pentatonic: coloured keys labelled with note name, MIDI number and interval, the pressed D lit green, above a white oscilloscope trace and colour frequency bars"
    source: "Image: Chromatone"
    permission: "official site, https://elements.chromatone.center/screenshot-w.png (the app's og:image and PWA screenshot), downloaded 2026-12-14"
  - src: /images/tools/chromatone-elements/ui-2.webp
    alt: "Chromatone Elements: switches for the Round, Fat, String and Noise layers with gain, octave, shape, vibrato and filter knobs and amplitude and filter envelopes, Pingpong and SRVB effects, and an A major keyboard"
    source: "Image: Chromatone (screenshot by Fullspectra)"
    permission: "screenshot of the live web app, https://elements.chromatone.center/, taken 2026-12-14"
demos: []
mentions:
  - outlet: Web Synths Collection (Playtronica and Chromatone)
    title: "Elements"
    url: https://synth.playtronica.com/elements
    note: "Listed in a curated gallery of browser instruments as a MIDI-capable synth for learning sound synthesis, tagged polyphonic, keyboard and FX."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: GitHub issues
      status: official
      url: https://github.com/chromatone/elements/issues
  channels:
    - label: "GitHub (chromatone)"
      url: https://github.com/chromatone
    - label: "YouTube (Chromatone)"
      url: https://www.youtube.com/@chromatone.center
used_by: []
used_by_note: "None found."
---

## Summary
A free, open-source polyphonic synth that runs in the browser, from the Chromatone visual music project. Each of six voices layers two oscillators, a plucked-string model and filtered noise, each with its own filter and envelopes, and the sound goes through a ping-pong delay and a reverb. You play it from a MIDI controller, the computer keyboard or a coloured on-screen keyboard set to any scale, while an oscilloscope and colour frequency bars show what you hear. For people learning how synthesis and pitch relate, and for anyone who wants a playable layered synth without installing anything.
