---
schema_version: 14
name: "Stratawright"
slug: stratawright
developer: "Goldwaterfung"
category: workstations/new-experimental
platforms: [macOS]
platforms_note: "Installer for macOS only · on Windows you would have to build it from the source code · needs your own AI agent, such as Claude Code, Codex, Cursor or Gemini, for the AI part"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT). The AI agent is separate and may cost money"
difficulty: advanced
difficulty_reason: "You set up an AI agent and a command-line tool before it does what it’s made for."
first_release: "2026-08"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "1.0.1, 10 October 2026 (GitHub releases); the last code change was in November 2026"
added: 2027-01-01
keywords:
  - k: automatic
    why: "An AI agent sets levels, colours and routing from a sentence."
  - k: experimental
    why: "A new way to run a session, still at its first versions."
  - k: high-level
    why: "You work in sentences, and the agent finds the steps."
differentiators:
  - text: "Has no chat of its own: the AI agent you already use runs the open session through a command-line tool."
  - text: "Gives the agent measurements to go by, such as clashing frequencies, phase and loudness, since it can’t listen."
  - text: "Reads track names to sort, colour and group a folder of stems."
  - text: "Hosts VST3, AU and CLAP plug-ins, which the agent can load and copy from track to track."
tags: [open-source, ai, experimental]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2027-01-01
url: https://github.com/Goldwaterfung/Stratawright
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/Goldwaterfung/Stratawright
  - label: "Downloads"
    url: https://github.com/Goldwaterfung/Stratawright/releases
  - label: "FAQ"
    url: https://github.com/Goldwaterfung/Stratawright/blob/master/FAQ.md
images:
  - src: /images/tools/stratawright/ui-1.webp
    alt: "Stratawright: a dark mixer with colour-coded channels and sends over an arrangement of audio clips"
    source: "Image: Goldwaterfung"
    permission: "official source, https://github.com/Goldwaterfung/Stratawright, downloaded 2027-01-01"
  - src: /images/tools/stratawright/ui-2.webp
    alt: "Stratawright’s arrangement with imported stems coloured by instrument"
    source: "Image: Goldwaterfung"
    permission: "official source, https://github.com/Goldwaterfung/Stratawright, downloaded 2027-01-01"
demos: []
mentions: []
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/Goldwaterfung/Stratawright/issues
  channels: []
used_by: []
---

## Summary
A DAW made to be run by an AI agent. You tell the agent what you want, such as sorting a folder of stems or setting up a drum kit, and it changes the session for you. You can still edit by hand. For people who already work with coding agents and want help with the dull parts of mixing.
