---
schema_version: 14
name: AudioPlugSharp
slug: audioplugsharp
developer: Mike Oliphant
category: code/plugin-app-frameworks
platforms:
- Windows
- Linux
platforms_note: Windows, and Linux from Ubuntu 22.04 (x64 and arm64) · needs the .NET 10 runtime, for developers and for anyone using the finished plug-ins · macOS not currently supported
formats:
- Library
price_usd: 0
price_model: open-source
price_note: Free and open source (MIT)
licence: MIT
difficulty: expert
difficulty_reason: You write the audio code yourself in C#, though the examples are short and an interface can be generated for you.
first_release: 2020-12
first_release_confidence: high
last_update: 2026-12
last_update_note: v0.8.0, 7 Dec 2026 (GitHub releases)
keywords:
- k: high-level
  why: Audio code in C#, with an interface it can build from your parameters.
- k: minimal
  why: The simplest example is a gain plug-in with no interface code at all.
- k: educational
  why: Five commented example projects go from a gain knob to a small MIDI synth.
differentiators:
- text: "For C# and .NET, and builds CLAP plug-ins as well as VST3 from the same project."
- text: Makes an editor from your plug-in’s parameters if you don’t write one; your own can use UILayout, or WPF on Windows only.
- text: Its standalone runner loads your plug-in as an app, with ASIO, ALSA or JACK audio and a readout of how busy the plug-in is.
- text: People who use your plug-in need the .NET 10 runtime installed, and there is no Mac build.
tags:
- open-source
industry_use: none found
url: https://github.com/mikeoliphant/AudioPlugSharp
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/mikeoliphant/AudioPlugSharp
- label: Examples
  url: https://github.com/mikeoliphant/AudioPlugSharp/tree/master/Examples
- label: NuGet package
  url: https://www.nuget.org/packages/AudioPlugSharp
- label: Upgrading to 0.8
  url: https://github.com/mikeoliphant/AudioPlugSharp/blob/master/Docs/Migration-0.8.md
images: []
demos: []
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/mikeoliphant/AudioPlugSharp/issues
used_by: []
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: '2026-12-25'
added: '2026-12-25'
peers_checked: 2027-01-01
---

## Summary
AudioPlugSharp lets you write audio plug-ins in C# and build them as CLAP and VST3 for Windows and Linux. You add its NuGet packages to a .NET project, write the processing code, and the build creates plug-ins ready to copy to your plug-in folder. It’s for programmers who already know .NET and would rather not switch to C++.
