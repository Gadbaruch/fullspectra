---
schema_version: 14
name: "SSNN"
slug: soniclab-ssnn
developer: "sonicLAB"
category: instruments/experimental
platforms: [macOS, Windows]
platforms_note: "Apple silicon and Intel, M1 or equivalent recommended · Windows 10+ · free iLok account needed, two activations"
formats: [VST3, AU]
price_usd: 111
price_eur: 103.95
price_model: paid
price_note: "$111 / €103.95 in the developer’s store, 25 Dec 2026 (£89 in the UK, per Synthtopia) · three-day demo licence by email request"
difficulty: advanced
difficulty_reason: "The controls act on a neural network rather than on the sound directly, so finding its good settings takes time."
first_release: "2026-06"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 2.0, November 2026 (Synthtopia; new features on the developer’s site)"
added: 2026-12-25
keywords:
  - k: "experimental"
    why: "A simulated network of neurons triggers and shapes the sound."
  - k: "glitchy"
    why: "The maker itself calls it glitchy, dirty and accidental."
  - k: "chaotic"
    why: "Left unquantised, neurons fire whenever they reach their threshold."
  - k: "evolving"
    why: "The network keeps changing as it hears new audio."
  - k: "real-time"
    why: "It learns from and rebuilds live input as it plays."
differentiators:
  - text: "A live network of 960 simulated neurons in 32 layers fires the sound: each spike drives up to eight engines, from modal and FM to granular and tape."
  - text: "The audio you feed in does two jobs: its spectrum sets the network’s connections, and its samples become the material the engines rework."
  - text: "A bundled plug-in, NNnotes, turns the neurons’ spikes into MIDI notes, so the network can play other instruments."
  - text: "Spikes can be snapped to a rhythmic grid, with an arpeggiator and Scala tunings to pull the network towards notes and patterns."
peers_checked: 2026-12-25
tags: [experimental]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-25
url: https://www.sonic-lab.com/ssnn-page
stores:
  - label: "sonicLAB store"
    url: "https://837a4c-41.myshopify.com/products/ssnn"
links:
  - label: "Developer"
    url: "https://www.sonic-lab.com/ssnn-page"
images:
  - src: "/images/tools/soniclab-ssnn/ui.webp"
    alt: "SSNN: rows of yellow neurons linked by lines in the middle, network sliders on the left and engine buttons on the right"
    source: "Image: sonicLAB"
    permission: "official site, https://www.sonic-lab.com/ssnn-page, 2026-12-25"
demos:
  - title: "SSNN"
    youtube_id: "akx37fk3jFs"
    source: "sonicLAB (YouTube)"
    official: true
  - title: "Event dynamics on SSNN"
    youtube_id: "d5PRTOoSJfM"
    source: "sonicLAB (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "sonicLAB Updates SSNN With Neural Buffer FM, Expanded Network Controls"
    url: "https://www.synthtopia.com/content/2026/11/23/soniclab-updates-ssnn-with-neural-buffer-fm-expanded-network-controls/"
    date: "2026-11"
    note: "Version 2 news with the main changes and the UK price."
  - outlet: "Sonicstate"
    title: "Neural Network For Synthesis"
    url: "https://sonicstate.com/news/2026/06/23/neural-network-for-synthesis/"
    date: "2026-06"
    note: "Launch news."
community:
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@sonic-lab"}
used_by: []
---

## Summary
SSNN (Spiking and Sounding Neural Network) is an audio processor that behaves like an instrument. It listens to a sound, writes that sound’s spectrum into a network of simulated neurons, and rebuilds it as the neurons fire. Sinan Bokesoy and Daito Manabe came up with the concept. It’s for sound designers and experimental composers.
