---
title: "Rescue a bad recording: noise, hum, clicks and room"
status: approved
group: fix
premise: "For takes you can't record again: hiss, hum, crackle, clicks, an echoey room or bleed between mics."
how_picked: "One tool per problem, so you treat only what's wrong instead of processing the whole take. Audacity, Noise Repellent and KeySpike are free."
updated: 2026-12-30
sections:
  - heading: Hiss, hum and rumble
    picks:
      - tool: waves-x-noise
        why: "Learn a noiseprint, then remove broadband noise like tape hiss, air conditioning and computer noise from tracks, mixes or damaged recordings."
      - tool: noise-repellent
        why: "Free and open source: learns a noise profile or tracks the noise by itself, and turns down hiss and steady tones such as hum separately. Also runs on Linux."
      - tool: waves-x-hum
        why: "Eight harmonically linked notch filters remove 50/60 Hz ground-loop hum, plus DC offset and low rumble from turntables and tape."
  - heading: Clicks and crackle
    picks:
      - tool: waves-x-click
        why: "Removes strong clicks, spikes, switching noise and crosstalk. Built for restoring vinyl and shellac records."
      - tool: waves-x-crackle
        why: "For the quieter layer under the clicks: low-level crackle and surface noise on vinyl and damaged recordings."
  - heading: Voice
    picks:
      - tool: waves-clarity-vx
        why: "A neural network separates the voice from background noise, with one main control for how much to remove. For vocals, podcasts and video."
      - tool: blok-depop
        why: "For mouth clicks and pops on a vocal: raise one Sensitivity control from zero until they go, and use Removed listen to hear only what it takes out."
  - heading: Room
    picks:
      - tool: zynaptiq-unveil
        why: "Turns the room reverb down inside any recording, mono, stereo or surround, from location dialogue to whole mixes. Ed Seay used it to isolate Elvis Presley's vocals (Mix)."
      - tool: zynaptiq-unfilter
        why: "Works out how a room, a mic or a bad filter coloured a take and applies the opposite. Bill Gould used it on Faith No More's drum overheads to tame room resonance (Sound On Sound)."
  - heading: MP3 damage and over-cleaning
    picks:
      - tool: zynaptiq-unchirp
        why: "Tames the watery chirps left by low-bitrate files and heavy noise removal. Restoration engineer Michael Graves uses it after strong clean-up (Tape Op)."
  - heading: Bleed
    picks:
      - tool: fabfilter-pro-g
        why: "A gate and expander for cleaning bleed off drum close mics and noise off live tracks, with side-chain filtering you can audition."
      - tool: keyspike
        why: "A multiband gate for close drum mics: it detects each hit itself and opens only the bands you choose, so a snare's body rings on while the cymbal bleed closes. Free."
      - tool: steinberg-spectralayers-pro
        why: "Select and remove a cough, a phone ring or bleed by hand on the spectrogram, or let its AI unmix the take into layers first."
  - heading: The free option
    picks:
      - tool: audacity
        why: "A free, open-source editor with a restoration workspace and a spectrogram for finding problems by eye. Runs on Windows, macOS and Linux."
---
