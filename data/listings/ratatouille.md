---
schema_version: 14
name: "Ratatouille"
slug: ratatouille
developer: "brummer10"
category: effects/amp-sims
platforms: [Linux, Windows]
platforms_note: "Builds for 64-bit Linux, Linux on ARM64 and 64-bit Windows, as an LV2, CLAP and VST2 plug-in and a standalone app. No macOS build. An LV2 build with a MOD interface runs on MOD Desktop and MOD Dwarf and Duo X hardware. Packaged for several Linux distributions."
formats: [Standalone, CLAP, LV2]
price_usd: 0
price_model: open-source
price_note: "Free; prebuilt downloads on the GitHub releases page, source under the BSD 3-Clause licence (checked 18 Dec 2026). Captures and IR files come from elsewhere, e.g. TONE3000."
licence: "BSD-3-Clause"
difficulty: intermediate
difficulty_reason: "You bring your own captures and IRs; blending two models well needs some ear for phase and gain."
first_release: "2024-04"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "v0.9.12, 15 Nov 2026 (GitHub releases)"
added: 2026-12-18
peers_checked: 2026-12-25
keywords:
  - k: realistic
    why: "Blends neural captures of real amps through cabinet impulse responses."
  - k: lightweight
    why: "The second model runs in parallel, and a buffered mode cuts processor load further."
  - k: experimental
    why: "Mixing two different amp captures makes tones neither amp has alone."
differentiators:
  - text: "Runs two amp captures side by side and blends them with one knob, rather than chaining amp after pedal."
  - text: "A Delay knob, fine-tunable to the sample, lines up the two models' phase, and it can also detect and correct the phase offset itself."
  - text: "Two cabinet IRs mixed with one knob, optionally normalised on load so they don't change the loudness."
  - text: "Has a build for MOD's Dwarf and Duo X pedals and MOD Desktop, as well as the plug-ins for Linux and Windows."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://github.com/brummer10/Ratatouille.lv2
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/brummer10/Ratatouille.lv2
  - label: "Downloads (GitHub releases)"
    url: https://github.com/brummer10/Ratatouille.lv2/releases
images:
  - src: /images/tools/ratatouille/ui.webp
    alt: "Ratatouille window: Input A, Input B, Blend and Delay knobs over two loaded .nam captures, an impulse response section with two IR files and a Mix knob, and an Output knob"
    source: "Image: brummer10 (GitHub)"
    permission: "official repository screenshot, https://github.com/brummer10/Ratatouille.lv2 (Ratatouille.png), downloaded 2026-12-18"
demos: []
mentions: []
community:
  places:
    - type: Forum
      status: unofficial
      url: https://linuxmusicians.com/viewtopic.php?t=26949
      note: "“Introducing Ratatouille.lv2” thread on LinuxMusicians, started by the developer"
    - type: Forum
      status: unofficial
      url: https://forum.mod.audio/t/ratatouille-a-neural-model-loader-and-mixer-for-mod-desktop/11404
      note: "MOD Audio forum thread on running it on MOD Desktop"
    - type: Discord
      status: none-found
used_by: []
---

## Summary
Ratatouille is a free plug-in that loads two neural amp captures and blends them into one tone. Each slot takes a Neural Amp Modeler or AIDA-X file; a Blend knob mixes them, a Delay knob lines up their phase, and two cabinet impulse responses finish the sound. It's for Linux and Windows guitarists, and MOD pedal owners, who want to mix captures rather than pick one.
