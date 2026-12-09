---
schema_version: 13
name: "Vult"
slug: vult
developer: Leonardo Laguna Ruiz
developer_note: "Maintains Vult (as modlfö) with help from Carl Jönsson and Johan Rhodin; also runs Vult-DSP, maker of VCV Rack and Eurorack modules written in Vult"
category: code/audio-languages
platforms: [macOS, Windows, Linux, Web]
platforms_note: "Command-line compiler as native executables or via npm (node.js, about 4x slower) · also a node.js library and a browser library · output builds wherever there's a C/C++ compiler, including Arduino, Teensy and Raspberry Pi Pico · VS Code and Sublime Text syntax support"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source under the MIT licence; the Vult logo is not covered"
licence: "MIT"
difficulty: expert
difficulty_reason: "You write DSP code and build the generated C/C++ or JavaScript yourself; documentation is a language reference, tutorials and examples."
first_release: "2016-09"
first_release_confidence: low
last_update: "2023-02"
last_update_note: "npm package vult 0.4.15 on 25 Feb 2023 (registry.npmjs.org); the GitHub repository may have later commits (not checked)"
added: 2026-12-08
keywords:
  - k: low-level
    why: "You write the sample-by-sample DSP itself: filters, oscillators and envelopes as functions."
  - k: lightweight
    why: "Generates fixed-point code that runs on small microcontrollers without a floating-point unit."
  - k: modular
    why: "Each function with memory acts like a box in a patcher, and every call is a separate instance."
differentiators:
  - text: "Generates plain C/C++, JavaScript or LuaJIT, including fixed-point C++ for microcontrollers such as AVR Arduinos, Teensy 3.2 and the Raspberry Pi Pico."
    vs: &peers [chuck, ciaramella, cmajor, csound, faust, mimium, nyquist, rtcmix, sapf, supercollider]
  - text: "Functions keep their own state in mem variables, so each call of a filter or oscillator is an independent instance."
    vs: *peers
  - text: "Turns equations into lookup tables and short WAV files into wavetables at compile time."
    vs: *peers
  - text: "Its developer writes the DSP of the Vult VCV Rack and Eurorack modules in it, and ships templates for Pure Data externals and the Teensy Audio Library."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://vult-dsp.github.io/vult/
stores: []
links:
  - label: "Developer"
    url: https://vult-dsp.github.io/vult/
  - label: "Overview"
    url: https://vult-dsp.github.io/vult/overview/
  - label: "Docs and tutorials"
    url: https://vult-dsp.github.io/vult/tutorials/
  - label: "Browser demo"
    url: https://vult-dsp.github.io/vult/demo/
  - label: "Source code (GitHub)"
    url: https://github.com/vult-dsp/vult
  - label: "npm package"
    url: https://www.npmjs.com/package/vult
images: []
demos:
  - title: "Tutorial: Programming Modules for VCV Rack - Part 1"
    youtube_id: "7Z7LHAnIIac"
    source: "Leonardo Laguna Ruiz (YouTube)"
    official: true
  - title: "Tutorial: Programming Modules for VCV Rack - Part 2"
    youtube_id: "oF-swv76odY"
    source: "Leonardo Laguna Ruiz (YouTube)"
    official: true
  - title: "VULT DSP: a cross platform sound processing language"
    youtube_id: "x0CgrHZqF8g"
    source: "Floyd Steinberg (YouTube)"
    official: false
  - title: "Podcast 280: Leonardo Laguna Ruiz"
    youtube_id: "Bu-s2boJV_s"
    source: "20Objects (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Forum
      status: official
      note: "A Google group, \"Vult Group\", is linked from the overview page for development news (URL not captured)"
    - type: GitHub Issues
      status: official
      url: https://github.com/vult-dsp/vult/issues
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Vult-DSP
  sentiment: "Little discussion found beyond VCV Rack circles, where it's known as the language behind the Vult modules."
used_by: []
---

## Summary
A small programming language for audio DSP that compiles to other languages. You write filters, oscillators and effects as functions that remember their own state, and the Vult compiler turns them into C/C++ (floating or fixed point), JavaScript or LuaJIT, with templates for Pure Data externals, the Teensy Audio Library and Web Audio. It's for developers building synths and effects for plugins, the browser or microcontrollers who want one DSP source for all of them.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- transcompiler / code generation → function, not a Feel

## Missing / to check
- First release: earliest dated release seen is npm 0.3.0 on 27 Sep 2016; the project is older (the README's MIT notice is dated 2017, and the blog predates npm). Low confidence.
- Last update: GitHub releases and commits couldn't be checked (github.com and api.github.com blocked); npm 0.4.15 (Feb 2023) is the latest dated release seen.
- Platforms: native executables per OS are on the GitHub releases page (not opened); the README says it compiles more easily on Linux and Mac.
- Images: none; the site has only the logo. The browser demo page could be screenshotted with permission.
- Mentions: matrixsynth (Feb 2023) posted the Floyd Steinberg video (seen in search results; host not reachable); no magazine coverage found.
- The "Vult Group" Google group URL wasn't captured.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Audio languages: the README calls it "a simple and powerful language to program high-performance algorithms", "specially useful when programming Digital Signal Processing (DSP) algorithms". Facts from vult-dsp.github.io/vult (home, overview, blog, demo), the README and LICENSE (via raw.githubusercontent.com) and the npm registry; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
