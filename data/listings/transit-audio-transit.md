---
schema_version: 14
name: "transit"
slug: "transit-audio-transit"
developer: "transit audio"
category: "workstations/full-daws"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Windows 10 (1607) or later, 64-bit · macOS on Apple silicon · Linux, 64-bit (AppImage, .deb, .rpm) · developed and tested mainly on Windows · hosts VST3 and CLAP plug-ins; Audio Units not yet"
formats: ["Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download on the maker’s site and GitHub (27 Dec 2026)"
licence: "MIT OR Apache-2.0"
difficulty: "intermediate"
difficulty_reason: "Familiar timeline, mixer and piano roll, but it is alpha software with rough edges."
first_release: "2026-10"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "Version 0.8.0, 20 Dec 2026 (GitHub releases)"
added: 2026-12-27
peers_checked: 2026-12-28
keywords:
  - {"k": "live", "why": "Low-latency recording and monitoring lead the design."}
  - {"k": "hands-on", "why": "Hardware inserts, external instruments and MIDI clock in both directions."}
  - {"k": "detailed", "why": "Automation, delay compensation and audio load are shown and documented."}
differentiators:
  - {"text": "One Low Latency button bypasses the slowest effects on the tracks you are recording, then puts the mix back as it was."}
  - {"text": "Hardware inserts measure their own round trip with a train of clicks, and delay compensation uses the result."}
  - {"text": "Built-in synths are ported from Émilie Gillet’s open-source module firmware and compared with the original code in tests."}
  - {"text": "Design decisions, latency measurements and known bugs are published with the source, written in Rust."}
tags: []
industry_use: "none found"
risk_label: "use at your own risk"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://transit-audio.com/"
stores: []
links:
  - {"label": "Developer", "url": "https://transit-audio.com/"}
  - {"label": "GitHub", "url": "https://github.com/transit-audio/transit"}
  - {"label": "User guide", "url": "https://github.com/transit-audio/transit/blob/main/docs/user-guide.md"}
  - {"label": "Known issues", "url": "https://github.com/transit-audio/transit/blob/main/docs/known-issues/README.md"}
images:
  - {"src": "/images/tools/transit-audio-transit/ui.webp", "alt": "transit’s arrangement view: coloured audio and MIDI clips on a timeline, with a device chain below", "source": "Image: transit audio", "permission": "official GitHub repo, https://github.com/transit-audio/transit (docs/images/transit-arrange.png), downloaded 2026-12-27"}
  - {"src": "/images/tools/transit-audio-transit/sampler.webp", "alt": "transit’s Sampler with a drum kit on pads, beside its Compressor/Limiter", "source": "Image: transit audio", "permission": "official GitHub repo, https://github.com/transit-audio/transit (docs/images/transit-sampler.png), downloaded 2026-12-27"}
  - {"src": "/images/tools/transit-audio-transit/mixer.webp", "alt": "transit’s mixer, one strip per track", "source": "Image: transit audio", "permission": "official GitHub repo, https://github.com/transit-audio/transit (docs/images/transit-mixer.png), downloaded 2026-12-27"}
demos: []
mentions: []
community: {"places": [{"type": "Discord", "status": "official", "url": "https://discord.gg/7PPUBZqA66"}, {"type": "GitHub Discussions", "status": "official", "url": "https://github.com/transit-audio/transit/discussions"}], "channels": [{"label": "X", "url": "https://x.com/transit_audio"}]}
used_by: []
---

## Summary
A free music workstation for recording, editing and mixing audio and MIDI on a timeline, with a sampler, synths and effects built in. It also loads VST3 and CLAP plug-ins. It is alpha software that changes every week, so back up your work. For people who record instruments or hardware and don’t mind testing something young.
