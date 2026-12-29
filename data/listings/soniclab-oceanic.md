---
schema_version: 14
name: Oceanic
slug: soniclab-oceanic
developer: sonicLAB
category: instruments/experimental
platforms:
  - macOS
  - Windows
platforms_note: macOS Ventura or later, universal; Apple M1 or equivalent recommended · Windows 11 · iLok account needed, two activations · WaveCC runs as a VST2 or AU MIDI effect, FlangerBot as VST3 or AU
formats:
  - VST3
  - AU
  - Standalone
price_usd: 130
price_eur: 120.95
price_model: paid
price_note: $130 / €120.95 in the developer's store, 27 Dec 2026 · one price for all three apps
difficulty: advanced
difficulty_reason: You shape a simulated sea rather than a filter or envelope, and linking the three apps means matching port numbers.
first_release: 2023-09
first_release_confidence: high
last_update: 2026-07
last_update_note: OceanicW, which joins the original Oceanic app and WaveBot synth in one (Rekkerd, July 2026)
added: 2026-12-27
peers_checked: 2026-12-29
keywords:
  - k: experimental
    why: The sound source is a physics model of ocean waves.
  - k: evolving
    why: The sea surface never stops moving, and the timbre moves with it.
  - k: visual
    why: You watch a 3D sea and see where each probe reads it.
  - k: immersive
    why: Slow, drifting textures suited to soundscapes.
differentiators:
  - text: A simulated sea surface, built from five overlapping waves, supplies both the waveforms and the modulation.
  - text: Five movable probes scan the water’s shape and turn it into wavetables for 65 oscillators.
  - text: "Comes as a set of three: the synth, WaveCC, which turns the waves into MIDI control data, and FlangerBot, a flanger moved by the same sea."
  - text: The synth can steer up to four WaveCC and two FlangerBot instances at once, in real time.
tags:
  - experimental
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-27
url: https://www.sonic-lab.com/oceanic
stores:
  - label: sonicLAB store
    url: https://837a4c-41.myshopify.com/products/oceanic
links:
  - label: Developer
    url: https://www.sonic-lab.com/oceanic
images:
  - src: /images/tools/soniclab-oceanic/ui.webp
    alt: "Oceanic: a 3D blue sea surface with orange probe points, wave direction dials on the left and moving wave curves below"
    source: "Image: sonicLAB"
    permission: official site, https://www.sonic-lab.com/oceanic, 2026-12-27
  - src: /images/tools/soniclab-oceanic/synth.webp
    alt: "Oceanic’s synth page: amplitude, detune, filter and frequency controls for five probes on a pale blue panel"
    source: "Image: sonicLAB"
    permission: official site, https://www.sonic-lab.com/oceanic, 2026-12-27
demos:
  - title: Oceanic, a deep dive into the sound of waves.
    youtube_id: DbaM42ChU0Y
    source: sonicLAB (YouTube)
    official: true
  - title: Oceanic, harmony in motion.
    youtube_id: I1YYdG-Ugi4
    source: sonicLAB (YouTube)
    official: true
  - title: A use case of WaveBot and WaveCC's.
    youtube_id: rZuADpM5Kq8
    source: sonicLAB (YouTube)
    official: true
mentions:
  - outlet: Rekkerd
    title: OceanicW by sonicLAB combines Oceanic and WaveBot
    url: https://rekkerd.org/oceanicw-by-soniclab-combines-wavecc-and-flangerbot/
    date: 2026-07
    note: News of the version that merges the wave simulation and the synth into one app.
  - outlet: SYNTH ANATOMY
    title: sonicLAB adds new FlangerBot to its Oceanic bundle exploring additive synthesis from sea waves
    url: https://synthanatomy.com/2023/10/soniclab-oceanic-new-software-bundle-explores-additive-synthesis-from-sea-waves.html
    date: 2023-10
    note: Explains the original bundle and the free FlangerBot addition.
  - outlet: Synthtopia
    title: sonicLAB Oceanic Explores The Sound Of Waves With Additive Synthesis
    url: https://www.synthtopia.com/content/2023/09/07/soniclab-oceanic-explores-the-sound-of-waves-with-additive-synthesis/
    date: 2023-09
    note: Launch news with a description of each app.
used_by: []
---

## Summary
Oceanic is a set of three linked apps built around a simulation of ocean waves. The main synth reads the shape of a moving 3D sea at several points and uses it to drive its oscillators and modulation; the other two apps send the same motion out as MIDI control data or into a flanger. It’s for sound designers and ambient composers who want textures that keep shifting by themselves.
