# Ableton (everything except Live): working plan

Side session for Gad, 7 Dec 2026. Ableton-only file; delete once the drafts are approved.
Ableton Live itself is drafted on branch `listings-daws` (`ableton-live.md`), so it isn't here.

Scope: current Ableton software other than Live, one listing each, `status: draft`, schema v11.
Sources: ableton.com (product pages, compare-editions, release notes, manual, blog), App Store, GitHub (Link), independent reviews, official YouTube (oEmbed-checked).
Images: ableton.com / Ableton's own CDNs and App Store only, converted to WebP, credited "Image: Ableton".

State on 7 Dec 2026: Live 12 is the shipping version (12.4.x); Live 13 is on pre-order for early 2027. Edition contents below are from ableton.com/en/live/compare-editions (now showing Live 13; Live 12 editions match for these devices).

## How Live-only devices are recorded
The schema has no "runs inside Live" format. Following the Reaktor Spark precedent (a Reaktor ensemble lists its host's formats), Live devices get `formats: [Standalone]` (Live itself is a standalone app), `platforms: [macOS, Windows]`, and a `platforms_note` that starts "Runs only inside Ableton Live". Price = the cheapest Live edition that includes the device (`price_note` names the editions). Proposed schema/format change for Gad: a "Host-only" / "Live device" format value.

## Listable (16)

| Listing | Category | Why it's listable |
|---|---|---|
| Note | workstations/grooveboxes | Standalone iOS app: drum and melodic pads, sampler, session clips (Ableton: "a playable iOS app for forming new musical ideas") |
| Max for Live | workstations/modular-patching | Visual patching platform inside Live Suite (brief: visual patchers go here). Max itself is Cycling '74's product, not listed here |
| Learning Synths | toys/musical-toys | Free browser synth with interactive lessons; Toys feel `educational` |
| Learning Music | toys/musical-toys | Free browser course with playable loop grids and beat makers |
| Link | code/plugin-app-frameworks | Open-source tempo-sync library other apps build in (GitHub, GPLv2+ or proprietary licence) |
| Extensions SDK | code/plugin-app-frameworks | New JavaScript SDK for Live Suite add-ons (public beta, Live 12.4.5) |
| Operator | instruments/synths/fm-additive | Flagship FM + subtractive synth, Suite |
| Wavetable | instruments/synths/wavetable | Wavetable synth, Suite |
| Drift | instruments/synths/analog-style | Subtractive "characterful" synth, every edition |
| Meld | instruments/hybrid | Bi-timbral macro-oscillator MPE synth, Suite. No multi-engine shelf; filed like Pigments (hybrid) |
| Roar | effects/saturation-distortion | Multi-stage saturation and colouring effect, Suite |
| Hybrid Reverb | effects/reverb | Convolution + algorithmic reverb, Suite |
| Echo | effects/delay | Modulation delay with tape/analog character, Suite |
| Sampler | instruments/sample-based/samplers | Multisampling instrument, Suite |
| Granulator III | instruments/sample-based/granular | Max for Live: **exception approved by Gad, 7 Dec 2026**. Robert Henke's granular synth, Suite |
| Inspired by Nature | instruments/experimental | Max for Live: **exception approved by Gad, 7 Dec 2026**. Seven physics-driven devices with Dillon Bastan, one listing for the pack, Suite |

## Out of scope (flag, don't list)
- **Max for Live devices** (brief: "patches/devices for Max for Live" are out): CV Tools, PitchLoop89, Looplet, Expressive Chords, Classic Dynamics & EQ by Softube, Surround Panner, Bass, Poli, Drum Synth collection, Generators by Iftah, MIDI Tools by Philip Meyer. (Granulator III and Inspired by Nature listed as exceptions, see above.)
- **Sample and preset packs**: Electric Keyboards, Drum Booth, Lost and Found, Brass Quartet, Latin Percussion, Drone Lab, Beat Tools.
- **Hardware**: Push, Move (and their standalone firmware).
- **Services and learning sites without a tool**: Ableton Cloud (Note-to-Live sync), Making Music (book/site), Live Lite (an edition of Live).
- **Lesser built-in devices** (could be added later): Simpler, Drum Sampler, Analog, Collision, Tension, Electric, Spectral Resonator, Spectral Time, Glue Compressor, Drum Buss, Beat Repeat, Pedal and the rest.

## Progress
- [x] Note
- [x] Max for Live
- [x] Learning Synths
- [x] Learning Music
- [x] Link
- [x] Extensions SDK
- [x] Operator
- [x] Wavetable
- [x] Drift
- [x] Meld
- [x] Roar
- [x] Hybrid Reverb
- [x] Echo
- [x] Sampler
- [x] Granulator III
- [x] Inspired by Nature

All 14 drafted 7 Dec 2026; `npm run build` passes (warnings only for 2 pending keywords).
Granulator III and Inspired by Nature added 7 Dec 2026 as approved scope exceptions.
