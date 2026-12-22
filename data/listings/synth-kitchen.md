---
schema_version: 14
name: "Synth Kitchen"
slug: synth-kitchen
developer: "Rain (rain-sk)"
developer_note: "Made by Rain, GitHub user rain-sk (Berlin), whose profile links synth.kitchen and who writes the project's source on GitHub"
category: instruments/synths/modular-synths
platforms: [Web]
platforms_note: "Runs in the browser at synth.kitchen; nothing to install. Press Start to turn on the sound. MIDI input uses Web MIDI, so it needs a browser that supports it (such as Chrome)"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free in the browser; patching, playing and recording need no account. Saving patches to the cloud needs a free sign-in (checked 14 Dec 2026)"
difficulty: intermediate
difficulty_reason: "Random patches make sound at once, but building your own means wiring oscillators, envelopes, VCAs and clocks by hand."
first_release: "2018-03"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Commits to github.com/rain-sk/synth.kitchen on 12 Dec 2026; the live site's index page was last modified the same day"
added: 2026-12-14
peers_checked: 2026-12-22
keywords:
  - k: modular
    why: "You build every sound by placing modules on a canvas and wiring them with cables."
  - k: low-level
    why: "Modules are basic building blocks (oscillator, gain, filter, VCA, clock) with raw numeric settings."
  - k: experimental
    why: "Clocks, sequencers and cross-wired gains invite odd, self-running patches."
  - k: lightweight
    why: "A plain web page with boxes and number fields; nothing to install."
differentiators:
  - text: "An open canvas instead of a fixed panel: add as many oscillators, filters, envelopes, VCAs, clocks, sequencers, delays and scopes as you like."
  - text: "MIDI modules take notes, CC and clock from a keyboard or controller through Web MIDI, right in the browser."
  - text: "A Random button opens a patch someone else saved; with a free account you save patches to the cloud and duplicate others'."
  - text: "Records the patch's output straight to a WAV file from the toolbar."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://synth.kitchen/
stores: []
links:
  - label: "Synth Kitchen"
    url: https://synth.kitchen/
  - label: "Source code (GitHub)"
    url: https://github.com/rain-sk/synth.kitchen
images:
  - src: /images/tools/synth-kitchen/ui-1.webp
    alt: "Synth Kitchen patch on a purple canvas: clock, envelope, gain, oscillator and scope modules as coloured boxes with number fields, joined by cables, and a toolbar at the bottom with the patch name, save, undo, redo and record"
    source: "Image: Synth Kitchen (screenshot by Fullspectra)"
    permission: "screenshot of the live web app, https://synth.kitchen/patch/random, taken 2026-12-14"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "GitHub (rain-sk)"
      url: https://github.com/rain-sk
used_by: []
used_by_note: "None found."
---

## Summary
A modular synthesizer that runs on a web page. You start from a blank canvas or a random patch, add modules (oscillators, noise, filters, envelopes, VCAs, gains, clocks, step sequencers, delay, compressor, limiter, pan and oscilloscopes), and wire their outputs to inputs and parameters with cables. MIDI modules let a keyboard or controller play and clock a patch, and the toolbar records what you hear to a WAV file. Anyone can patch without an account; signing in saves patches to the cloud. For people who want to learn or sketch modular synthesis in the browser.
