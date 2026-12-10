---
schema_version: 14
name: "Topos"
slug: topos
developer: Raphaël Forment and contributors
developer_note: "Described in the README as \"a young and experimental project developed by two hobbyists\": Raphaël Forment (BuboBubo, also behind Sardine) and Amiika, with other GitHub contributors"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser at topos.live, nothing to install · can also be built as a desktop app with Tauri or run locally with Node.js/Docker · sends MIDI, and OSC through a small Node.js script"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Plays in the browser with no setup and has built-in docs, but you write JavaScript snippets to make anything happen."
first_release: "2023"
first_release_confidence: medium
last_update: "2024-03"
last_update_note: "topos.live last modified 29 Mar 2024 (server header, checked 2026-12-10); the lead author's GitHub profile says Sardine and Topos are in maintenance mode while he finishes his PhD."
added: 2026-12-10
differentiators:
  - text: "Modelled on the monome Teletype: short JavaScript scripts sit in numbered slots and run in a loop at the tempo, with the docs built into the page."
  - text: "Its authors describe it as in maintenance mode: the live site still works, but new features aren't being added for now."
peers_checked: 2026-12-10
keywords:
  - k: live
    why: "Scripts are edited and re-evaluated while the music keeps playing."
  - k: generative
    why: "Billed as \"a generative/algorithmic music sequencer\" for improvising and composing."
  - k: audiovisual
    why: "Drives Hydra video, oscilloscopes and image sequencing alongside the sound."
  - k: playful
    why: "The README describes it as made to be \"installation-free, independant and fun\"."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://topos.live
stores: []
links:
  - label: "Developer (web app)"
    url: https://topos.live
  - label: "Source code (GitHub)"
    url: https://github.com/Bubobubobubobubo/topos
  - label: "monome Teletype (the design it's based on)"
    url: https://monome.org/docs/teletype/
images:
  - src: /images/tools/topos/ui-1.webp
    alt: "Topos in the browser: a JavaScript script in the editor with the interface's panels"
    source: "Image: Topos developers"
    permission: "official GitHub repo, https://github.com/Bubobubobubobubo/topos (src/assets/topos_gif.gif, one frame extracted), downloaded 2026-12-10"
demos:
  - title: "Toposology (Live-coding music with Topos)"
    youtube_id: "m2pOtivug3o"
    source: "th4 (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/aPgV7mSFZh
      note: "Invite from the GitHub README (2026-12-10)"
    - type: GitHub Issues
      status: official
      url: https://github.com/Bubobubobubobubo/topos/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: Ko-fi
      url: https://ko-fi.com/I2I2RSBHF
used_by: []
used_by_note: "None found."
---

## Summary
A live-coding sequencer that runs in a web page, loosely based on the monome Teletype. You write short JavaScript scripts that run in a loop at the tempo and play its built-in synths (additive, subtractive, FM and wavetable, via the superdough engine), send MIDI or OSC, or drive Hydra visuals. Two hobbyists built it; it's now in maintenance mode, but the site still runs.
