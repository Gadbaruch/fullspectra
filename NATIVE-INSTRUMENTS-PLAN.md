# Native Instruments catalogue crawl — working plan

Side session for Gad, 7 Dec 2026. NI-only file; delete or archive once the drafts are approved.

Scope: NI's own current software, one listing per plugin/app, `status: draft` (schema v11).
Source of the catalogue: the NI store's brand page (native-instruments.com/collections/vendors?q=Native Instruments, 446 items, read 7 Dec 2026) and NI's macOS compatibility article (current software and versions).

Skipped:
- Hardware (Kontrol S/A/M, Maschine, Traktor controllers).
- Bundles: Komplete 26 Standard/Ultimate/Collector's, Komplete Select, Komplete Start (free), Spotlight/Symphony/Action bundles. Mentioned in price notes.
- Expansions and preset/sample packs (Maschine Expansions, MPC Editions, Massive X/XL preset packs, Leap Expansions, Blocks Primes, "Samples" packs): out of scope per the brief.
- Third-party products sold on the NI store (Heavyocity, u-he, AIR, 10 Phantom Rooms, 8Dio…) and iZotope / Plugin Alliance / Brainworx (sister brands with their own sites).
- Discontinued: Absynth 5 (replaced by Absynth 6), Massive X (replaced by Massive XL, presets carry over), Traktor DJ 2, Kontakt 7, Maschine 2.

Folded in (free tiers of a paid product, as `freemium`): Kontakt Player → Kontakt; Reaktor Player → Reaktor; Massive XL Player → Massive XL; Guitar Rig 7 Player → Guitar Rig 7 Pro. Replika (free) and Supercharger (free) are separate products from Replika XT and Supercharger GT, so they get their own listings.

Effects sold only in packs (Mod Pack, Crush Pack, Solid Mix Series, Vintage Compressors, Reverb Classics, Premium Tube Series) get one listing per plugin, priced at the pack, with the pack named in the price note.

Images: native-instruments.com/cdn/shop/files only (NI's own store), converted to WebP, credited "Image: Native Instruments".

## Batch 1 — platforms and workstations

| Listing | Proposed category | Note |
|---|---|---|
| Kontakt 8 (+ free Kontakt Player) | instruments/sample-based/samplers | NI breadcrumb "Sampler" |
| Reaktor 6 (+ free Reaktor Player) | workstations/modular-patching | visual patching environment |
| Maschine 3 | workstations/grooveboxes | software side of the Maschine system |
| Komplete Kontrol | workstations/plugin-hosts | free host/browser for NKS plugins |
| Traktor Pro 4 | workstations/live-looping | no DJ shelf exists: taxonomy proposal |
| Traktor Play | workstations/live-looping | same |

## Batch 2 — synths, drum samplers, Reaktor/Kontakt instruments

| Listing | Proposed category |
|---|---|
| Massive XL (+ Player) | instruments/synths/wavetable |
| Massive | instruments/synths/wavetable |
| FM8 | instruments/synths/fm-additive |
| Absynth 6 | instruments/synths/modular-synths (check description) |
| Razor | instruments/synths/fm-additive |
| Kontour | instruments/synths/fm-additive |
| Monark | instruments/synths/analog-style |
| Super 8 | instruments/synths/analog-style |
| Reaktor Spark | instruments/synths/analog-style (check) |
| Rounds | instruments/hybrid (check) |
| Reaktor Prism | instruments/synths/physical-modelling |
| SuperStarSaw | instruments/synths/analog-style (check) |
| Form | instruments/hybrid |
| Skanner XT | instruments/hybrid |
| Flesh | instruments/experimental (check) |
| The Mouth | instruments/experimental (check) |
| Battery 4 | instruments/drums-percussion/drum-samplers |
| Polyplex | instruments/drums-percussion/drum-samplers |
| TRK-01 | instruments/drums-percussion/drum-synths (check) |

## Batch 3 — effects

| Listing | Proposed category |
|---|---|
| Raum | effects/reverb |
| RC 24, RC 48 (Reverb Classics) | effects/reverb |
| Replika, Replika XT, Psyche Delay | effects/delay |
| Choral, Flair, Phasis (Mod Pack) | effects/modulation |
| Bite, Dirt, Freak (Crush Pack) | effects/lo-fi-degrade / saturation-distortion / modulation (by description) |
| Driver | effects/saturation-distortion |
| Supercharger, Supercharger GT, Transient Master | effects/dynamics |
| VC 2A, VC 76, VC 160 (Vintage Compressors) | effects/dynamics |
| Solid Bus Comp, Solid Dynamics (Solid Mix Series) | effects/dynamics |
| Solid EQ, Enhanced EQ, Passive EQ | effects/eq-filter |
| Vari Comp | effects/dynamics |
| Guitar Rig 7 Pro (+ Player) | effects/multi-fx |
| Molekular | effects/multi-fx |
| The Finger | effects/multi-fx |

## Later batch (not in this session; NI-made Kontakt instruments)
Roughly 90 NI-made Kontakt instruments, many in near-identical families. Proposed order, pending Gad's call on families (one listing per product vs one per series):
- Strings/orchestral: Session Strings Pro 2, Session Strings 2, Action Strings 2, Emotive Strings, Action Woodwinds, Session Horns Pro, Session Horns, Symphony Series / Symphony Essentials (8), Cremona Quartet, Stradivari Violin/Cello, LCO Producer Strings, Valves / Valves Pro, Choir: Omnia, Mysteria, Thrill.
- Cinematic/sound design: Action Strikes, Rise & Hit, Straylight, Pharlight, Ashlight, Arkhis, Sequis, Circular, Schema: Dark/Light, Fables, Odes, Lores, Kithara, Erosia, Scene series (6), Kinetic Metal, Kinetic Toys, Mallet Flux, Playbox, Conflux.
- Keys: Noire, Vertikal, Una Corda, The Gentleman, The Giant, The Grandeur, The Maverick, Claire, Claire: Avant, Alicia's Keys, Alicia's Electric Keys, Piano Colors, Vintage Organs, Electric Keys (6), Scarbee Rickenbacker Bass.
- Guitars/bass/drums: Session Guitarist (10), Session Bassist (4), Session Ukulele, Session Percussionist, Studio Drummer, Abbey Road Drummer (6), Drumlab.
- Play Series and vocal: Analog Dreams, Ethereal Earth, Hybrid Keys, Lo-fi Glow, Glaze, Glaze 2, Vocal Colors, Moments: Vocal Clouds, Modular Icons, Retro Machines MK2, Super*Saw…
- World: Spotlight Collection (7).

## Progress
- [x] Batch 1 platforms: 6 listings (c6f24fc)
- [x] Batch 2 instruments: 19 drafted (201bd8f), 15 Reaktor-based later removed → 4 left
- [x] Batch 3 effects: 27 drafted (6c88b0d), Molekular and The Finger later removed → 25 left
- [x] Build passes, no warnings on NI listings (7 Dec 2026)

### Changes from the tables above (decided while drafting)
- Massive filed under Wavetable (oscillators are wavetables; NI also says "virtual-analog").
- Freak filed under Effects › Modulation (ring mod / frequency shifter), not by pack.
- Skipped: Enhanced EQ, Passive EQ, Vari Comp (Premium Tube Series no longer on the store, 7 Dec 2026).
- Added: Kolor and Tape Wobble ($19 Guitar Rig 7 spin-offs, still sold).
- Kontakt libraries: not listed; Kontakt is one listing (Gad, 7 Dec 2026: we don't show patches).
- Reaktor-based products (15) removed after drafting: they are Reaktor patches, out of scope per the brief. Folded into the Reaktor listing.
