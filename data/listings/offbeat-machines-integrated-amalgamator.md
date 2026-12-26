---
schema_version: 14
name: Integrated Amalgamator
slug: offbeat-machines-integrated-amalgamator
developer: Offbeat Machines
category: utilities/midi-tools
platforms:
- macOS
platforms_note: macOS 12 or later, Intel and Apple Silicon · needs a host that can route MIDI from a plug-in to an instrument (tested in Bitwig, Logic, Reaper, Ableton Live and Cubase)
formats:
- VST3
- AU
price_usd: 39
price_model: paid
price_note: $39 is the regular price on offbeatmachines.com, read 18 Dec 2026; introductory price $29 until 1 Jan 2027 · no trial mentioned
difficulty: intermediate
difficulty_reason: Eight steps are quick to fill, but the per-pass lengths, directions and inversions take some trial to predict, and MIDI has to be routed to an instrument in the host.
first_release: 2026-12
first_release_confidence: high
last_update: 2026-12
last_update_note: Launch release (KVR Audio news, 14 Dec 2026); manual v1
keywords:
- k: evolving
  why: Eight notes turn into patterns up to 4,032 notes long that change on every pass.
- k: hardware-like
  why: One panel of per-step knobs, switches and step lights, laid out like a hardware step sequencer.
- k: experimental
  why: Builds melodies by reversing and inverting a short phrase, a twelve-tone-style technique.
differentiators:
- text: Each pass through the eight-note phrase plays forward, reversed, inverted or reversed and inverted, at its own length, rather than several playheads at once.
- text: Pitch and rhythm are two separate eight-step rows, each with its own per-pass lengths, so the melody and its rhythm fall in and out of line.
- text: Rhythm steps carry velocity, ratchets of up to three hits and one assignable MIDI CC value; it makes no sound itself and runs on Mac only.
tags: []
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: '2026-12-18'
added: '2026-12-18'
peers_checked: 2026-12-26
url: https://offbeatmachines.com/integrated-amalgamator/
stores: []
links:
- label: Developer
  url: https://offbeatmachines.com/integrated-amalgamator/
- label: Manual (PDF)
  url: https://offbeatmachines.com/wp-content/uploads/2026/11/Integrated-Amalgamator-Manual-v1.pdf
- label: KVR Audio
  url: https://www.kvraudio.com/product/integrated-amalgamator-by-offbeat-machines
images:
- src: /images/tools/offbeat-machines-integrated-amalgamator/ui.webp
  alt: 'Integrated Amalgamator interface: a blue panel of eight pitch steps above a red panel of eight rhythm steps, with knobs, switches and green readouts'
  source: 'Image: Offbeat Machines'
  permission: official site, https://offbeatmachines.com/integrated-amalgamator/, 2026-12-18
demos: []
mentions:
- outlet: Synthtopia
  title: New Sequencer, Integrated Amalgamator, Creates Evolving MIDI Patterns With Melodic Transformations
  url: https://www.synthtopia.com/content/2026/12/17/new-sequencer-integrated-amalgamator-creates-evolving-midi-patterns-with-melodic-transformations/
  date: 2026-12
  note: Launch news on how each pass applies a different transformation and how pitch and rhythm lengths drift apart.
- outlet: KVR Audio
  title: Offbeat Machines releases Integrated Amalgamator - MIDI sequencer Plugin (AU & VST3)
  url: https://www.kvraudio.com/news/offbeat-machines-releases-integrated-amalgamator---midi-sequencer-plugin-au-and-vst3-70567
  date: 2026-12
  note: Release announcement with the feature list, system requirements and introductory price.
- outlet: Rekkerd.org
  title: '2026-50 Round-Up: Euclidean arp, handheld game instrument, lofi FX & much more'
  url: https://rekkerd.org/2026-50-round-up-euclidean-arp-handheld-game-instrument-lofi-fx-much-more/
  date: 2026-12
  note: Weekly round-up entry describing it as a sequencer where you sequence the sequence length itself.
community: {}
used_by: []
---

## Summary
A MIDI sequencer plug-in for the Mac that grows long, changing patterns from eight notes. You set a pitch row and a rhythm row of eight steps each, then decide how many steps each pass plays and whether it runs forward, backward or inverted, with gate, velocity, ratchets and a MIDI CC per step. For producers and composers who want melodies that keep developing, played on their own synths or hardware.
