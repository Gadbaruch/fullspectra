---
schema_version: 14
name: "TANGUY"
slug: tanguy
developer: "Luke Teaford"
developer_note: "Artist and software engineer who built TANGUY as a solo project; the source is on his GitHub"
category: instruments/synths/analog-style
platforms: [Web]
platforms_note: "Runs in the browser at tanguysynth.com (http only; https doesn't load) · the manual recommends Chrome, Opera or Safari and says Firefox can't play Oscillator Two's FM · works in Chrome and Safari on iPhone and Chrome on Android · MIDI keyboards work in Chrome 43+"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free to play in the browser; source code on GitHub under GPL-3.0"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "A classic subtractive panel of sliders: presets play at once, but shaping your own sounds means learning oscillators, filter and envelopes (the manual teaches them)."
first_release: "2014-08"
first_release_confidence: high
last_update: "2016-01"
last_update_note: "The live site was last modified 10 Jan 2016 (manual update on GitHub the same day). The repo was restarted as 2.0.0-alpha in March 2025, but that work isn't on the live site"
added: 2026-12-13
peers_checked: 2026-12-20
keywords:
  - k: hardware-like
    why: "A wood-sided panel of sliders and switches with a keyboard, pitch and mod wheels, laid out like a 1970s monosynth."
  - k: vintage
    why: "The developer says it mimics the characteristics of analogue synthesizers."
  - k: educational
    why: "The manual is a beginner's guide to synth programming that explains each section of the panel."
  - k: lightweight
    why: "A single web page with nothing to install."
differentiators:
  - text: "Runs in a web browser with nothing to install: play it with the computer keyboard, the on-screen keys, or a MIDI keyboard in Chrome."
  - text: "Can run a microphone or instrument through its filter, amp and delay, with presets made for processing live vocals."
  - text: "Two oscillators that frequency-modulate each other, a four-mode filter with bypass, five noise colours and a linear, TB-303-style glide."
  - text: "Open source under GPL-3.0, with over 100 presets and a written manual on the same site."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-13
url: http://tanguysynth.com/
stores: []
links:
  - label: "Play TANGUY"
    url: http://tanguysynth.com/
  - label: "User's manual"
    url: http://tanguysynth.com/manual.html
  - label: "Source code (GitHub)"
    url: https://github.com/luketeaford/TANGUY
  - label: "Developer"
    url: https://www.luketeaford.com/
images:
  - src: /images/tools/tanguy/ui-1.webp
    alt: "TANGUY panel: two oscillators, noise, mixer, filter, two envelopes, LFO, delay, portamento and octave shift above a keyboard with pitch and mod sliders, Basic Acid preset loaded"
    source: "Image: Luke Teaford"
    permission: "official site, screenshot of http://tanguysynth.com/ rendered from the site's own HTML, CSS, JS and Basic Acid preset (side margins cropped), taken 2026-12-13; no official screenshot found"
demos: []
mentions:
  - outlet: Synthtopia
    title: "TANGUY Is A Browser-Based Audio Synthesizer"
    url: https://www.synthtopia.com/content/2014/08/26/tanguy-is-a-browser-based-audio-synthesizer/
    date: "2014-08"
    note: "Launch news: a QWERTY-playable browser synth, built by the developer out of enthusiasm for Web Audio."
  - outlet: Web Synths Collection (Playtronica and Chromatone)
    title: "Web synths: online web audio instruments playground"
    url: https://synth.playtronica.com/
    note: "Listed in a curated collection of browser instruments, tagged monophonic and keyboard."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
    - type: GitHub issues
      status: official
      url: https://github.com/luketeaford/TANGUY/issues
  channels:
    - label: "GitHub (luketeaford)"
      url: https://github.com/luketeaford
used_by: []
used_by_note: "None found."
---

## Summary
A two-oscillator monosynth that runs in a web page, built with the Web Audio API by Luke Teaford. A single panel of sliders covers oscillators with waveform blending and cross-FM, noise, a mixer, a multimode filter, two envelopes, an LFO, delay and portamento, played from the computer keyboard, the on-screen keys or a MIDI keyboard; it can also process a microphone input. It comes with over 100 presets and a manual written as a beginner's guide to synth programming, so it suits anyone who wants to learn or sketch with a classic subtractive synth without installing anything.
