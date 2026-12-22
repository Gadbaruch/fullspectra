---
schema_version: 14
name: "Pedal FX"
slug: noetic-systems-pedal-fx
developer: "Noetic Systems"
category: effects/multi-fx
platforms: [macOS, Windows]
platforms_note: "macOS and Windows installers · building sounds by prompt needs an MCP agent: Claude Code, Claude Desktop, Cursor or Codex"
formats: [VST3, AU, CLAP]
price_usd: 29.99
price_model: paid
price_note: "$29.99 one-time (developer’s site, 22 Dec 2026) · the free version never expires, but its audio drops out every few seconds until you buy a licence"
difficulty: intermediate
difficulty_reason: "Presets load like in any effect; building your own chain means connecting an AI agent and describing what you want."
first_release: "2026-12"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Installer version 0.2.6 on the site, 22 Dec 2026"
added: 2026-12-22
peers_checked: 2026-12-22
keywords:
  - k: modular
    why: "Drives, delays, filters and reverbs are nodes in an open graph."
  - k: experimental
    why: "An outside AI agent builds and rewires the effect."
  - k: real-time
    why: "The chain changes while the track plays."
differentiators:
  - text: "An AI agent you already use (Claude, Cursor or Codex) builds the effect inside the plugin over MCP, from a slapback delay to a whole rack."
  - text: "The parts can be wired in unusual ways, such as a compressor that controls stereo width."
  - text: "Every finished effect gets its own knobs you can turn and automate, and can be saved as a preset."
tags: [ai]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-22
url: https://www.pedl.studio/products/fx
stores: []
links:
  - label: "Developer"
    url: https://www.pedl.studio/products/fx
  - label: "Try free (with audio dropouts)"
    url: https://www.pedl.studio/try
  - label: "Connect an agent (MCP)"
    url: https://www.pedl.studio/mcp
  - label: "Free presets"
    url: https://www.pedl.studio/sounds
images:
  - src: /images/tools/noetic-systems-pedal-fx/ui.webp
    alt: "Pedal FX with a drive effect: a list of signal nodes, a large drive display, macro knobs and an output meter"
    source: "Image: Noetic Systems"
    permission: "official site, https://www.pedl.studio/products/fx, downloaded 2026-12-22"
  - src: /images/tools/noetic-systems-pedal-fx/slapback.webp
    alt: "Pedal FX with a slapback delay: delay, DC blocker and limiter nodes and a time knob"
    source: "Image: Noetic Systems"
    permission: "official site, https://www.pedl.studio/products/fx, downloaded 2026-12-22"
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
Pedal FX is an effect plugin with no fixed design: you describe a delay, fuzz, reverb or full chain to an AI agent, and the agent builds it inside the plugin. The finished effect has its own knobs and works on the track like any other. It suits producers who already work with an agent such as Claude or Codex and want effects made to order.
