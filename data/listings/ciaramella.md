---
schema_version: 13
name: "Ciaramella"
slug: ciaramella
developer: Orastron
developer_note: "Italian audio DSP company founded in 2021 by Stefano D'Angelo; Ciaramella grew out of Paolo Marrone's thesis and PhD, funded by Orastron with the University of Udine"
category: code/audio-languages
platforms: [Web, macOS, Windows, Linux]
platforms_note: "Try it in the browser IDE at ciaramella.dev · the Zampogna compiler is a JavaScript package (npm i zampogna) with a command line, so it runs wherever Node.js does (desktop platforms assumed from that)"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source; the Zampogna compiler is under the ISC licence"
licence: "ISC (Zampogna compiler)"
difficulty: expert
difficulty_reason: "You write per-sample DSP as equations with unit delays, then build the generated C, C++ or other code into your own project."
first_release: "2022-05"
first_release_confidence: medium
last_update: "2026-04"
last_update_note: "zampogna 0.3.2 on npm, 22 Apr 2026 (registry.npmjs.org)"
added: 2026-12-09
keywords:
  - k: low-level
    why: "You describe each output sample from inputs and previous values, e.g. a one-pole low-pass in one line."
  - k: minimal
    why: "The site calls it minimal and essential: assignments, blocks, a unit-delay operator, initial values and if-then-else."
  - k: modular
    why: "Reusable blocks with several inputs and outputs are combined like units in a signal graph."
differentiators:
  - text: "Fully declarative: you state how each output is computed and the compiler decides the order, with blocks that can return several outputs."
    vs: &peers [chuck, cmajor, csound, faust, mimium, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "Its compiler, Zampogna, is written in JavaScript and outputs C, C++, VST2, MATLAB, JavaScript, D or yaaaeapa code."
    vs: *peers
  - text: "Made as a research project by Orastron with the University of Udine; the language and compiler were presented at SMC 2022."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://ciaramella.dev/
stores: []
links:
  - label: "Developer"
    url: https://ciaramella.dev/
  - label: "Web IDE"
    url: https://ciaramella.dev/webide.html
  - label: "Zampogna compiler (GitHub)"
    url: https://github.com/paolomarrone/Zampogna
  - label: "npm package"
    url: https://www.npmjs.com/package/zampogna
  - label: "Announcement (Orastron blog)"
    url: https://www.orastron.com/blog/ciaramella-smc
images: []
demos:
  - title: "An introduction to Ciaramella and Zampogna"
    youtube_id: "rlM2SWBzGO0"
    source: "Orastron (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/paolomarrone/Zampogna/issues
    - type: Forum
      status: none-found
  channels: []
  sentiment: "Very little public discussion found; it's mainly known through Orastron and the SMC paper."
used_by: []
---

## Summary
A small declarative language for audio DSP from the Italian company Orastron. You write filters and effects as blocks of equations, using a unit-delay operator for feedback, and the Zampogna compiler (in the browser or from npm) turns them into C, C++, a VST2 plugin, MATLAB, JavaScript or D code. It's for DSP developers and researchers who want to describe an algorithm once and generate code for several targets.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- code generation / transpiler → function, not a Feel

## Missing / to check
- First release: Orastron's blog announced the public release and the SMC 2022 paper on 27 May 2022; npm shows zampogna 0.3.0 on 20 Apr 2023 as the earliest version seen. Medium confidence.
- Last update: npm only; GitHub commits not checked (github.com web pages not opened).
- The blog says Ciaramella "has actually been already used in developing a good amount of code that is actually in production", but names no products (developer claim; not used as used_by).
- Images: none; the site and video show only code, slides and people (code-tool exception).
- Mentions: the SMC 2022 paper (Zenodo record 6573430) and a Linux Audio Announce post were seen in search only.
- Only one demo found.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-09 created and published by agent (batch 15A); filed under Audio languages: ciaramella.dev calls it "a declarative language for audio DSP". Facts from ciaramella.dev, the Orastron blog post and about page, and the npm registry; demo checked with YouTube oEmbed; no images (code tool).
