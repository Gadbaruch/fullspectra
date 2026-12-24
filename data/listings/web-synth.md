---
schema_version: 14
name: "Web Synth"
slug: web-synth
developer: "Casey Primozic"
category: workstations/modular-patching
platforms:
- Web
platforms_note: "Needs a modern desktop browser; it loads on phones, but the layout isn’t made for them"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free in the browser, no account needed; open source (GPL-3.0)"
licence: GPL-3.0
difficulty: advanced
difficulty_reason: "You wire modules by hand, the FM synth is deep, and the documentation is partial."
first_release: "2018-11"
first_release_confidence: medium
last_update: "2026-08"
last_update_note: "Latest changes to the code, Aug 2026 (GitHub); there are no numbered releases"
added: 2026-12-17
peers_checked: 2026-12-24
keywords:
- k: modular
  why: "Every synth, effect and sequencer is a node you connect in a graph."
- k: experimental
  why: "Built for trying out sounds, with code-your-own effects."
- k: hands-on
  why: "Envelopes, matrices and filters are all edited directly on screen."
differentiators:
- text: "Built around an eight-operator FM synth whose operators can also use imported wavetables, with a matrix for how they modulate each other."
- text: "Write an effect or instrument in the Faust language inside the app: it compiles in place and its controls can be patched like any other module."
- text: "Joins the patching to a piano-roll MIDI editor, a sequencer and loopers for samples and MIDI, so a whole piece can live in one project."
- text: "Keeps the project in your browser and reopens it where you left off; you can also publish a composition and share its link."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://synth.ameo.dev/
stores: []
links:
- label: "Web Synth (free, in the browser)"
  url: https://synth.ameo.dev/
- label: "FM synth on its own"
  url: https://synth.ameo.dev/fm.html
- label: Documentation
  url: https://synth.ameo.dev/docs/
- label: "How the FM synth was built"
  url: https://cprimozic.net/blog/fm-synth-rust-wasm-simd/
- label: GitHub
  url: https://github.com/Ameobea/web-synth
images:
- src: /images/tools/web-synth/ui.webp
  alt: "Web Synth graph editor: LFO and noise modules wired through scaling modules into the Synth Designer"
  source: "Image: Casey Primozic"
  permission: "developer’s GitHub repository, https://github.com/Ameobea/web-synth (public/demo-images/modular-esque.jpg, also shown on the app’s welcome page), cropped, downloaded 2026-12-17"
demos:
- title: "Overview of Web Synth - My Browser-Based Audio Synthesis Platform"
  youtube_id: 42ytPljgJ_U
  source: "CaseyC104 (YouTube)"
  official: true
mentions: []
used_by: []
---

## Summary
Web Synth is a modular music studio that runs in a browser tab. You add synths, effects, sequencers and visualisers as modules, then wire them together in a graph. It also has a MIDI editor, loopers and a place to write your own effects in code. It’s for people who like patching and want to experiment without installing anything.
