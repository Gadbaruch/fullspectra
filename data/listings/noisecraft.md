---
schema_version: 14
name: "NoiseCraft"
slug: noisecraft
developer: Maxime Chevalier-Boisvert
category: workstations/modular-patching
platforms: [Web]
platforms_note: "Works most reliably in Chrome; also Firefox and Edge, not reliable in Safari · limited on phones"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free in the browser, with no ads · open source (GPL-2.0 licence) · log-in is optional"
licence: "GPL-2.0"
difficulty: intermediate
difficulty_reason: "Meant for beginners and starts with small examples, but you build the sound from basic parts."
first_release: "2021"
first_release_confidence: medium
last_update: "2026-09"
last_update_note: "Latest changes to the code, Sep 2026 (GitHub); there are no numbered releases"
added: 2026-12-16
peers_checked: 2026-12-18
keywords:
  - k: modular
    why: "Synths are built by wiring oscillators, filters and sequencers together."
  - k: visual
    why: "It is a programming language drawn as boxes and coloured wires."
  - k: minimal
    why: "Few node types, one kind of signal and no hidden menus, by design."
  - k: educational
    why: "Its maker built it to understand synthesis, and the help page works as a short course."
differentiators:
  - text: "Audio and control signals are the same kind of number, so any output can go into any input."
  - text: "Projects are shared as web links in a public gallery, where you can open other people's patches."
  - text: "Has a grid sequencer node with several patterns, and maps its knobs to a MIDI controller."
  - text: "Avoids samples by design: sounds are built from oscillators, noise and other nodes."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://noisecraft.app
stores: []
links:
  - {label: "Open NoiseCraft", url: "https://noisecraft.app"}
  - {label: "Shared projects", url: "https://noisecraft.app/browse"}
  - {label: "Help", url: "https://noisecraft.app/help"}
  - {label: "Source code", url: "https://github.com/maximecb/noisecraft"}
images:
  - src: /images/tools/noisecraft/screen-1.webp
    alt: "A NoiseCraft patch: a red grid sequencer wired to envelope, pulse, filter and distortion boxes with coloured cables"
    source: "Image: NoiseCraft"
    permission: "official GitHub repo, https://github.com/maximecb/noisecraft (doc/screenshot.png), downloaded 2026-12-16"
demos:
  - {title: "noisecraft demo", youtube_id: "h2U2S67Swr8", source: "Stephen Doyle (YouTube)", official: false}
  - {title: "20220402 noisecraft playaround", youtube_id: "8CbWJKjwsfQ", source: "msx (YouTube)", official: false}
mentions:
  - outlet: "Synthtopia"
    title: "NoiseCraft Is A Free, Open Source Modular Synthesizer That Runs In Your Web Browser"
    url: https://www.synthtopia.com/content/2021/12/10/noisecraft-is-a-free-open-source-modular-synthesizer-that-runs-in-your-web-browser/
    date: "2021-12"
    note: "News with links to playable example patches."
  - outlet: "Bonedo"
    title: "NoiseCraft – kostenloser Open-Source-Modular-Synthesizer im Webbrowser"
    url: https://www.bonedo.de/artikel/noisecraft-kostenloser-open-source-modular-synthesizer-im-webbrowser/
    date: "2021-12"
    lang: de
    note: "German news on the December 2021 version."
used_by: []
---

## Summary
A place to build synths and grooveboxes in a browser tab by connecting boxes with wires. You start from oscillators, filters, delays and sequencers, press play, and change the patch while it runs. It's for people curious about how synths work, and for patchers who want something smaller than Max or Pure Data.
