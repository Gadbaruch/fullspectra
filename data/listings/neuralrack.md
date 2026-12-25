---
schema_version: 14
name: "NeuralRack"
slug: neuralrack
developer: "brummer10"
category: effects/amp-sims
platforms: [Linux, Windows]
platforms_note: "Builds for 64-bit Linux (plus an LV2 build for Linux on ARM64) and 64-bit Windows, as plug-ins and a standalone app; VST2 builds too. No macOS build. Also packaged for Arch (AUR) and FreeBSD."
formats: [Standalone, VST3, CLAP, LV2]
price_usd: 0
price_model: open-source
price_note: "Free; prebuilt downloads on the GitHub releases page, source under the BSD 3-Clause licence (checked 18 Dec 2026). Amp and pedal captures (.nam, .json, .aidax) and cabinet IRs come from elsewhere, e.g. TONE3000."
licence: "BSD-3-Clause"
difficulty: intermediate
difficulty_reason: "No models are bundled: you find and load your own NAM or AIDA-X captures and IR files, then set gain staging between the slots."
first_release: "2025-03"
first_release_confidence: high
last_update: "2026-08"
last_update_note: "v0.4.1, 3 Aug 2026 (GitHub releases); code updated Nov 2026"
added: 2026-12-18
peers_checked: 2026-12-25
keywords:
  - k: realistic
    why: "Plays neural captures of real amps and pedals through cabinet impulse responses."
  - k: lightweight
    why: "A single small window, with an optional buffered mode to cut processor load."
  - k: hands-on
    why: "Pedal, EQ, amp and cabinet sit as stacked modules on one screen."
differentiators:
  - text: "A fixed chain of two capture slots, pedal then amp, with a noise gate, a 6-band EQ you drag before or after the amp, and a stereo cabinet stage."
  - text: "Loads Neural Amp Modeler (.nam, including A2) and AIDA-X (.json, .aidax) captures, but ships with none, so it plays whatever captures you bring."
  - text: "The cabinet stage loads one IR per channel, mixes two, or loads a .nam outboard capture in place of an IR."
  - text: "Free and open source (BSD), for Linux and Windows only, as VST3, CLAP, LV2, VST2 and a standalone app."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://github.com/brummer10/NeuralRack
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/brummer10/NeuralRack
  - label: "Downloads (GitHub releases)"
    url: https://github.com/brummer10/NeuralRack/releases
images:
  - src: /images/tools/neuralrack/ui.webp
    alt: "NeuralRack window: noise gate, a Pedal Profile slot with a TS9 capture, a 6-band EQ from 30 Hz to 16 kHz, an Amp Profile slot with a Mesa Boogie capture, and a stereo cabinet stage with two IR files"
    source: "Image: brummer10 (GitHub)"
    permission: "official repository screenshot, https://github.com/brummer10/NeuralRack (NeuralRack.png), downloaded 2026-12-18"
demos: []
mentions: []
community:
  places:
    - type: Forum
      status: unofficial
      url: https://linuxmusicians.com/viewtopic.php?t=28149
      note: "LinuxMusicians release thread, where the developer posts updates"
    - type: Discord
      status: none-found
used_by: []
---

## Summary
NeuralRack is a free guitar rig plug-in that plays neural captures of real gear. You load a pedal capture and an amp capture (Neural Amp Modeler or AIDA-X files), shape them with a 6-band EQ and run the result through cabinet impulse responses, with a noise gate at the front. It's for Linux and Windows guitarists who already use or want to collect free NAM captures.
