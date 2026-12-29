---
schema_version: 14
name: "Grisey"
slug: "grisey"
developer: "Yulania"
developer_note: "Yulania is the maker’s name for the plug-in work of Alex Zhang, in Seattle"
category: "utilities/metering-analysis"
platforms: ["macOS", "Windows"]
platforms_note: "macOS 10.15+ (Apple silicon, Intel) · Windows 10+ 64-bit · unsigned builds, so macOS needs a Terminal command and Windows may warn"
formats: ["VST3", "AU", "CLAP", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download and source on GitHub (28 Dec 2026)"
licence: "GPL-3.0"
difficulty: "intermediate"
difficulty_reason: "The readings are clear, but you need to know what loudness, true peak and phase figures mean."
first_release: "2024-02"
first_release_confidence: "high"
last_update: "2026-09"
last_update_note: "v2.0.0-beta.1 (GitHub release, 21 Sep 2026); v1 was called MultiMeter"
keywords:
  - {k: "visual", why: "Five picture views with a glowing goniometer and spectrogram."}
  - {k: "detailed", why: "Loudness, true peak, range and phase stay on screen beside every view."}
  - {k: "educational", why: "Its code and design notes are written to show how the meters work."}
differentiators:
  - {text: "Spectrogram, loudness graph and level history share one timeline, so a moment stays in the same place when you switch view."}
  - {text: "A strip under the spectrum shows, band by band, where left and right are in or out of phase."}
  - {text: "Open source, with the measuring code kept apart from the interface and tested against synthesised EBU signals."}
  - {text: "Level, loudness and correlation meters stay visible in all five views, and one Reset restarts them together."}
risk_label: "use at your own risk"
url: "https://github.com/ZhiyuAlexZhang/Grisey"
links:
  - {label: "Developer (GitHub)", url: "https://github.com/ZhiyuAlexZhang/Grisey"}
  - {label: "Releases", url: "https://github.com/ZhiyuAlexZhang/Grisey/releases"}
images:
  - {src: "/images/tools/grisey/spectrum.webp", alt: "Grisey’s spectrum view: a gold curve on black, with level and loudness bars at the right", source: "Image: Yulania (Alex Zhang)", permission: "official GitHub repository, https://github.com/ZhiyuAlexZhang/Grisey (docs/images/spectrum.png), downloaded 2026-12-28"}
  - {src: "/images/tools/grisey/loudness.webp", alt: "Grisey’s loudness view: short-term and momentary loudness over 30 seconds with a target line", source: "Image: Yulania (Alex Zhang)", permission: "official GitHub repository, https://github.com/ZhiyuAlexZhang/Grisey (docs/images/loudness.png), downloaded 2026-12-28"}
  - {src: "/images/tools/grisey/spectrogram.webp", alt: "Grisey’s spectrogram in blue and gold", source: "Image: Yulania (Alex Zhang)", permission: "official GitHub repository, https://github.com/ZhiyuAlexZhang/Grisey (docs/images/spectrogram.png), downloaded 2026-12-28"}
  - {src: "/images/tools/grisey/goniometer.webp", alt: "Grisey’s goniometer: a gold cloud of points showing the stereo image", source: "Image: Yulania (Alex Zhang)", permission: "official GitHub repository, https://github.com/ZhiyuAlexZhang/Grisey (docs/images/goniometer.png), downloaded 2026-12-28"}
community:
  places:
    - {type: "Discord", status: "none-found"}
    - {type: "Forum", status: "none-found"}
  channels:
    - {label: "GitHub", url: "https://github.com/ZhiyuAlexZhang/Grisey"}
tags: []
industry_use: "none found"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-28
stores: []
used_by: []
mentions: []
demos: []
added: 2026-12-28
peers_checked: 2026-12-29
---

## Summary
A metering plug-in and app that shows loudness, true peak, spectrum, spectrogram and stereo image in one resizable window. You put it at the end of a track or mix and switch between five views while the main readings stay in sight. For mixing and mastering, and for anyone curious about how such meters are built.
