---
schema_version: 13
name: WebPd
slug: webpd
developer: Sébastien Piquemal (sebpiq)
developer_note: "Independent developer; sponsor-funded open-source project"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "Compiler (command line, Node.js and a web compiler) that turns Pure Data patches into JavaScript or AssemblyScript/WebAssembly for web pages"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (LGPL-3.0)"
licence: "LGPL-3.0"
difficulty: advanced
difficulty_reason: "Needs Pure Data patching skills plus some web development to embed the result."
first_release: "2012"
first_release_confidence: low
last_update: "2025-10"
last_update_note: "npm 1.0.0-alpha.14 (19 Oct 2025); repo commits until Jul 2026 (GitHub)"
added: 2026-12-07
differentiators:
  - text: "Compiles Pure Data patches into JavaScript or WebAssembly."
    vs: &peers [abcjs, audiomotion-analyzer, elementary-audio, howler-js, meyda, peaks-js, smplr, tone-js, wavesurfer-js, web-audio-modules, webmidi-js]
  - text: "Publish Pd pieces online without Pd installed."
    vs: *peers
keywords:
  - k: low-level
    why: "Compiles a patch's audio graph into plain, readable JavaScript or WebAssembly."
  - k: generative
    why: "Pitched for publishing generative musical works on the web."
  - k: experimental
    why: "Still alpha; a white-box approach to running Pd outside Pd."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/sebpiq/WebPd
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/sebpiq/WebPd
images:
  - src: /images/tools/webpd/logo.webp
    alt: "WebPd logo"
    source: "Image: WebPd"
    permission: "official repo, https://github.com/sebpiq/WebPd (webpd.png), downloaded 2026-12-07"
demos: []
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/sebpiq/WebPd/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A compiler that turns Pure Data patches into code that runs in a web page. It converts the patch's audio graph into readable JavaScript or WebAssembly, so a generative piece or instrument made in Pd can be published online and run without Pd installed.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- Status: 1.0 still alpha; reality_confidence medium. No demos or press found.
- First release: repo created Jan 2012 (an earlier WebPd generation); current compiler is a rewrite. Low confidence.
- Out-of-scope check: the brief excludes Pd *patches*, not tools that run Pd; this is a compiler, so it should be in scope. Gad to confirm.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Web audio libraries: the README calls it "a compiler for the Pure Data audio programming language allowing to run .pd patches in web pages".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 7 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) abcjs, Peaks.js (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-08 flag (broken-link, issue #1, +1, detail asked to check all links and demos): checked every link on the live page (GitHub repo, GitHub Issues) and the image, all 200; repo not archived (last push Jul 2026), npm latest still 1.0.0-alpha.14; no demos listed. Nothing broken, nothing changed.
- 2026-12-09 differentiators re-checked against new shelf peers (audiomotion-analyzer); still hold, `vs` updated (Claude).
