---
schema_version: 14
name: "Keyspike"
slug: keyspike
developer: "Kohina Audio"
developer_note: "Kohina Audio is a Helsinki brand of Lindfors Productions; Keyspike, its first plugin, is designed by producer and mixing engineer Joel Lindfors"
category: effects/dynamics/gates-de-essers-shapers
platforms: [macOS, Windows]
platforms_note: "Windows 10 or 11 (64-bit); macOS 12 or newer, Apple silicon or Intel. Mono and stereo tracks. The MIDI trigger needs a host that can send a MIDI track to an effect's MIDI input"
formats: [VST3, AU, AAX]
price_usd: 0
price_eur: 0
price_model: donation
price_note: "Free, or pay what you want from €5 (VAT included) on the developer's page. At €0 an emailed licence key unlocks every feature with no time limit; paying adds 30% off the developer's drum sampler planned for 2027. Offline key, up to three of your computers; 14-day trial without a key (checked 14 Dec 2026)"
difficulty: intermediate
difficulty_reason: "Presets for kick, snare and tom and automatic hit detection get you started, but drawing per-band envelopes and choosing crossovers takes some gating and mixing knowledge."
first_release: "2026-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.1, 27 Nov 2026 (developer changelog); 1.0 was released 26 Nov 2026"
added: 2026-12-14
keywords:
  - k: detailed
    why: "Up to six bands, each with its own envelope drawn with points and bend handles."
  - k: automatic
    why: "Learns the drum as the track plays and follows level changes, so you don't ride a threshold."
  - k: transparent
    why: "Linear-phase option and a Delta mode to hear only what it removes."
differentiators:
  - text: "Finds drum hits itself: pick kick, snare or tom and it learns the drum on play, or drop the take's audio file on it to read the whole song first."
  - text: "A Hits view shows the take's waveform with a mark per detected hit, where you add missed hits or remove false ones; since 1.1 it follows your clip edits."
  - text: "Up to six bands, each with a drawn envelope, a Floor level between hits and Align to open just before the hit, fired by audio, the tempo grid or MIDI."
  - text: "Pay what you want from €0, with every feature unlocked by an emailed key that is checked offline."
peers_checked: 2026-12-28
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://kohina.audio/keyspike/
stores: []
links:
  - label: "Developer"
    url: https://kohina.audio/keyspike/
  - label: "What's new (changelog)"
    url: https://kohina.audio/keyspike/changes
  - label: "Kohina Audio on KVR"
    url: https://www.kvraudio.com/developer/kohina-audio
images:
  - src: /images/tools/keyspike/ui-1.webp
    alt: "Keyspike plugin window: a band split display with crossovers at the top, and below it a snare waveform under a drawn gate envelope with Align, Attack and Release controls, set to the Audio trigger and Snare"
    source: "Image: Kohina Audio"
    permission: "official site, https://kohina.audio/assets/video/keyspike-launch-1280.webp (the demo video's poster on https://kohina.audio/keyspike/), cropped to the plugin window; the tip of the poster's arrow overlaps its left edge; downloaded 2026-12-14"
  - src: /images/tools/keyspike/ui-2.webp
    alt: "Keyspike's Hits view: the snare take's waveform along the bottom with a mark on each detected hit, Prev missed and Next missed buttons, and counts of hits found and missed"
    source: "Image: Kohina Audio"
    permission: "official site, https://kohina.audio/assets/keyspike-drop/drop-hits-1040.webp (on https://kohina.audio/keyspike/), downloaded 2026-12-14, unchanged"
demos:
  - title: "I Built a Free Multiband Gate for Drums"
    youtube_id: "TnhZNNL8Ui4"
    source: "Joel Lindfors (YouTube)"
    official: true
mentions:
  - outlet: Bedroom Producers Blog
    title: "Keyspike is a FREE multiband drum gate and envelope shaper for Windows and macOS"
    url: https://bedroomproducersblog.com/2026/12/10/keyspike-drum-shaper/
    date: "2026-12"
    note: "Release news by Tomislav Zlatic: six bands, drum detection, Hits view, Sync and MIDI triggers, and how it grew out of the designer's trigger-and-expander workflow."
  - outlet: Gearnews
    title: "Keyspike, Amped Omni Free, DBridge: Free Plugins of the Week"
    url: https://www.gearnews.com/keyspike-free-plugins/
    date: "2026-12"
    note: "Weekly free-plugin round-up; describes using a faster envelope on the highs to cut cymbal bleed."
  - outlet: Rekkerd.org
    title: "FREE: Keyspike envelope shaper & drum gate by Kohina Audio"
    url: https://rekkerd.org/free-keyspike-envelope-shaper-drum-gate-by-kohina-audio/
    date: "2026-11"
    note: "Launch news listing the 1.0 features: per-band attack, decay and floor, tempo sync, Align, Delta and adjustable crossover slopes."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube (Joel Lindfors)"
      url: https://www.youtube.com/@JoelLindfors
  sentiment: "Released in November 2026; covered as release news, no user discussion found yet. Reddit not checked."
used_by: []
used_by_note: "None found."
---

## Summary
Keyspike is a multiband gate and envelope shaper for recorded drums and other hits: it splits the sound into one to six bands and plays an envelope you draw for each band every time a hit fires. Hits come from its own detector, which learns a kick, snare or tom as the track plays, from the host's tempo grid or from MIDI notes, so a snare's body can ring on while the band carrying cymbal bleed closes straight after the hit. It's aimed at people mixing live-recorded drums who want more control over bleed and decay than a single-threshold gate gives.
