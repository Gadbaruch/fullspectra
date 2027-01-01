---
schema_version: 14
name: NPlug
slug: nplug
developer: Alexandre Mutel
category: code/plugin-app-frameworks
platforms:
- macOS
- Windows
- Linux
platforms_note: Builds for Windows, macOS and Linux, on x64 and ARM64 · needs .NET 7 or later, and .NET 8 for Mac plug-ins
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (BSD 2-Clause)
licence: BSD-2-Clause
difficulty: expert
difficulty_reason: You write C# and need to understand how VST3 splits sound from controls.
first_release: 2023-03
first_release_confidence: high
last_update: 2026-11
last_update_note: v0.7.0, 7 November 2026 (GitHub releases)
added: &id001 2027-01-01
keywords:
- k: low-level
  why: Exposes the VST3 interfaces themselves, in C#.
- k: minimal
  why: 'No interface toolkit: it covers the plug-in side only.'
- k: lightweight
  why: Compiles to a native plug-in that needs nothing else installed.
differentiators:
- text: Turns C# into a native VST3, so people who use the plug-in don’t need .NET installed.
- text: Makes VST3 only, and follows Steinberg’s kit closely (version 3.8.1).
- text: Brings Steinberg’s own validator as a package, so you can test a plug-in from your C# unit tests.
- text: Has no interface toolkit; a separate project, PluginUI, adds one on Windows.
tags:
- open-source
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://github.com/xoofx/NPlug
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/xoofx/NPlug
- label: User guide
  url: https://github.com/xoofx/NPlug/blob/main/doc/readme.md
- label: Samples
  url: https://github.com/xoofx/NPlug.Samples
- label: NuGet package
  url: https://www.nuget.org/packages/NPlug/
images: []
demos: []
mentions:
- outlet: Steinberg Forums
  title: Writing a VST3 native plugin in C# .NET with NPlug
  url: https://forums.steinberg.net/t/writing-a-vst3-native-plugin-in-c-net-with-nplug/837677
  date: 2023-03
  note: The launch announcement, in Steinberg’s developer forum.
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/xoofx/NPlug/issues
used_by: []
---

## Summary
NPlug is a library for writing VST3 plug-ins in C#. You write the sound part and the controls part, and it keeps the two in step and builds a native plug-in. For .NET programmers who don’t want to move to C++.
