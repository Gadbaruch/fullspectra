---
schema_version: 14
name: "Pedal Synth"
slug: noetic-systems-pedal-synth
developer: "Noetic Systems"
category: instruments/experimental
platforms: [macOS, Windows]
platforms_note: "macOS and Windows installers · building sounds by prompt needs an MCP agent: Claude Code, Claude Desktop, Cursor or Codex"
formats: [VST3, AU, CLAP]
price_usd: 29.99
price_model: paid
price_note: "$29.99 one-time (developer’s site, 22 Dec 2026) · the free version never expires, but its audio drops out every few seconds until you buy a licence"
difficulty: intermediate
difficulty_reason: "Presets load like in any synth; building your own sound means connecting an AI agent and describing what you want."
first_release: "2026-12"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Installer version 0.2.6 on the site, 22 Dec 2026"
added: 2026-12-22
peers_checked: 2026-12-22
keywords:
  - k: modular
    why: "Oscillators, filters and modulators are nodes in an open graph."
  - k: experimental
    why: "An outside AI agent builds and rewires the synth."
  - k: real-time
    why: "The patch changes while the track plays."
differentiators:
  - text: "An AI agent you already use (Claude, Cursor or Codex) builds the synth voice itself, connecting oscillators, filters and modulators over MCP."
  - text: "The result is an ordinary patch with knobs, envelopes and routing you can edit by hand, not a rendered audio clip."
  - text: "The agent can render a test clip, listen to it and change the patch while the track plays."
  - text: "FM, wavetable, granular and analog-style voices come from the same set of parts."
tags: [ai]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-22
url: https://www.pedl.studio/products/synth
stores: []
links:
  - label: "Developer"
    url: https://www.pedl.studio/products/synth
  - label: "Try free (with audio dropouts)"
    url: https://www.pedl.studio/try
  - label: "Connect an agent (MCP)"
    url: https://www.pedl.studio/mcp
  - label: "Free presets"
    url: https://www.pedl.studio/sounds
images:
  - src: /images/tools/noetic-systems-pedal-synth/ui.webp
    alt: "Pedal Synth with a supersaw patch: a list of signal nodes, a large chorus display, envelope knobs and an output meter"
    source: "Image: Noetic Systems"
    permission: "official site, https://www.pedl.studio/products/synth, downloaded 2026-12-22"
  - src: /images/tools/noetic-systems-pedal-synth/acid-bass.webp
    alt: "Pedal Synth with an acid bass patch: oscillator, ladder filter and amp nodes with a filter envelope"
    source: "Image: Noetic Systems"
    permission: "official site, https://www.pedl.studio/products/synth, downloaded 2026-12-22"
demos: []
mentions:
  - outlet: "Synthtopia"
    title: "Pedal Lets AI Agents Rebuild Audio Plugin Signal Paths Inside Your DAW"
    url: https://www.synthtopia.com/content/2026/12/21/pedal-lets-ai-agents-rebuild-audio-plugin-signal-paths-inside-your-daw/
    date: "2026-12"
    note: "News on both Pedal plugins; written before it had pricing details."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
used_by: []
---

## Summary
Pedal Synth is an instrument plugin with no fixed design: you describe a sound to an AI agent, and the agent builds the synth from oscillators, filters and modulators inside the plugin. You then play it and adjust its knobs like any other instrument. It suits producers who already work with an agent such as Claude or Codex and want custom sounds without patching by hand.
