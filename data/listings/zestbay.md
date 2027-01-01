---
schema_version: 14
name: "ZestBay"
slug: "zestbay"
developer: "ZestWorx"
category: "utilities/routing"
platforms: ["Linux"]
platforms_note: "Needs PipeWire · in the Arch, Manjaro and CachyOS repositories, plus an Ubuntu PPA, .deb, .rpm and AppImage"
formats: ["Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free and open source (MIT) on the maker’s site and GitHub (28 Dec 2026)"
licence: "MIT"
difficulty: "intermediate"
difficulty_reason: "Wiring is drag and drop, but you need to know how audio moves between apps and devices on Linux."
first_release: "2026-02"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "v1.7.1 (GitHub release, 27 Dec 2026)"
keywords:
  - {k: "visual", why: "Every app, device and plug-in is a node on one canvas."}
  - {k: "modular", why: "You build the signal path by drawing wires between nodes."}
  - {k: "real-time", why: "Plug-ins run live on whatever is passing through the system."}
differentiators:
  - {text: "Drops LV2, LADSPA, VST2, VST3 and CLAP plug-ins onto any wire between apps and devices, with no DAW or separate host running."}
  - {text: "Writes a rule each time you connect something by hand, then rewires it when the app or device comes back."}
  - {text: "Runs every plug-in in its own process, so a crash is named and restarted without stopping the rest."}
  - {text: "Adds level meters, a mixer and MIDI learn for plug-in controls to the patchbay itself."}
url: "https://zestworx.com/zestbay"
links:
  - {label: "Developer", url: "https://zestworx.com/zestbay"}
  - {label: "GitHub", url: "https://github.com/lemonxah/zestbay"}
  - {label: "Documentation", url: "https://github.com/lemonxah/zestbay/wiki"}
images:
  - {src: "/images/tools/zestbay/ui.webp", alt: "ZestBay: a dark canvas with microphones, a synth, apps, virtual devices and speakers wired together, some with volume sliders", source: "Image: ZestWorx", permission: "official GitHub repository, https://github.com/lemonxah/zestbay (docs/screenshots/main-dark.png), downloaded 2026-12-28"}
  - {src: "/images/tools/zestbay/add-plugin.webp", alt: "ZestBay’s Add plugin window, listing installed plug-ins", source: "Image: ZestWorx", permission: "official GitHub repository, https://github.com/lemonxah/zestbay (docs/screenshots/add-plugin.png), downloaded 2026-12-28"}
  - {src: "/images/tools/zestbay/mixer.webp", alt: "ZestBay’s mixer, with a fader for each output, input and app", source: "Image: ZestWorx", permission: "official GitHub repository, https://github.com/lemonxah/zestbay (docs/screenshots/mixer.png), downloaded 2026-12-28"}
mentions:
  - {outlet: "Arch Linux", title: "zestbay (extra repository)", url: "https://archlinux.org/packages/extra/x86_64/zestbay/", date: "2026-12", note: "Package page: ZestBay is in the distribution’s official repository."}
community:
  places:
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/lemonxah/zestbay/discussions"}
    - {type: "Discord", status: "none-found"}
    - {type: "Forum", status: "none-found"}
  channels:
    - {label: "GitHub", url: "https://github.com/lemonxah/zestbay"}
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-28
stores: []
used_by: []
demos: []
added: 2026-12-28
peers_checked: 2027-01-01
---

## Summary
A patchbay for Linux computers that use PipeWire. It draws every app, device and virtual output as a node, and you drag wires to connect them or drop effects onto a wire. For musicians, streamers and anyone on Linux who wants plug-ins on live or desktop sound and routing that survives a restart.
