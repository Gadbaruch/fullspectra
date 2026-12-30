---
schema_version: 14
name: MidiShaper
slug: cableguys-midishaper
developer: Cableguys
category: utilities/midi-tools
platforms:
- macOS
- Windows
platforms_note: "macOS 10.15 or later (Intel or Apple Silicon) · Windows 7 or later · 64-bit · also VST2 · no AAX"
formats:
- VST3
- AU
price_usd: 49
price_eur: 49
price_model: paid
price_note: "€49 regular price on cableguys.com (€29 in its winter sale), 30 Dec 2026 · $49 regular price per KVR’s report of the 2026 Black Friday sale · free trial · also in the Cableguys Bundle"
difficulty: intermediate
difficulty_reason: "Drawing curves is easy; routing MIDI from it to another plug-in differs from host to host."
first_release: "2011-08"
first_release_confidence: high
last_update: "2026-04"
last_update_note: "Version 1.6.3, 22 Apr 2026 (KVR)"
added: &id001 2026-12-30
peers_checked: 2026-12-30
keywords:
- k: visual
  why: "You draw the LFO shapes on a big display."
- k: hands-on
  why: "Curves are drawn and dragged, not programmed."
- k: evolving
  why: "LFOs can last 32 bars, for slow changes."
differentiators:
- text: "Makes no notes: it outputs only controller movement, such as pitch bend, mod wheel, aftertouch and up to six CCs."
- text: "Uses the same LFO drawing as Cableguys’ ShaperBox effect, sent out as MIDI."
- text: "LFOs run from 32 bars down to a 128th note in sync, or free up to 5.24 kHz."
- text: "Can modulate hardware synths as well as plug-ins, as long as they respond to MIDI CC."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: "https://www.cableguys.com/midishaper"
stores: []
links:
- label: Developer
  url: "https://www.cableguys.com/midishaper"
images:
- src: /images/tools/cableguys-midishaper/ui.webp
  alt: "MidiShaper: a dark window with a large drawn LFO curve, four source sections with LFO and envelope settings, and a modulation grid"
  source: "Image: Cableguys"
  permission: "official site, https://www.cableguys.com/midishaper, 2026-12-30"
demos:
- title: "Control Your Hardware and Software with MidiShaper"
  youtube_id: BH310Ey10r4
  source: "Cableguys (YouTube)"
  official: true
- title: "Routing MidiShaper in Ableton Live"
  youtube_id: UKhU419KD6k
  source: "Cableguys (YouTube)"
  official: true
- title: "Routing MidiShaper in Steinberg Cubase"
  youtube_id: rvnPlhFQdCs
  source: "Cableguys (YouTube)"
  official: true
- title: "Modulating Apple Logic with MidiShaper"
  youtube_id: pnmR8Zn1TVE
  source: "Cableguys (YouTube)"
  official: true
- title: "MidiShaper by Cableguys - Review & Tutorial"
  youtube_id: Db_A2zZNMqg
  source: "SHIELDRUM RECORDS (YouTube)"
  official: false
mentions:
- outlet: MusicRadar
  title: "Cableguys talk modulation-mad multi-effects plugins and more"
  url: "https://www.musicradar.com/music-tech/fx/dg-wip-our-aim-with-shaperbox-is-to-make-it-easy-for-any-producer-to-get-complex-sounding-results-all-in-one-plugin-cableguys-talk-modulation-mad-multi-effects-plugins-and-more"
  date: "2025-07"
  note: "Founder Jakob Rang on the company and the new MidiShaper."
- outlet: "KVR Audio"
  title: "Cableguys update MidiShaper to v1.6"
  url: "https://www.kvraudio.com/news/cableguys-update-midishaper-to-v1-6-advanced-midi-modulator-62452"
  date: "2024-12"
  note: "The redesign, with VST3 and Apple Silicon support."
- outlet: Synthtopia
  title: "MidiShaper Lets You Add LFO’s, Envelopes To Any MIDI Device, App"
  url: "https://www.synthtopia.com/content/2011/08/08/midishaper/"
  date: "2011-08"
  note: "Launch news for the first version."
used_by: []
---

## Summary
Sends movement to other gear and plug-ins as MIDI. You draw up to four LFOs, shape each with an envelope and route them to pitch bend, mod wheel, aftertouch or control numbers. For synths, hardware included, that lack modulation of their own.
