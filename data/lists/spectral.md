---
title: "Spectral tricks: freeze, smear and re-pitch"
status: approved
group: sound-design
premise: "Take a sound apart into its frequencies, then hold, blur, shift or rebuild them."
how_picked: "Everything here works on a sound's spectrum rather than its waveform: effects for any track, voice resynthesis, and synths with spectral oscillators. Three are free."
updated: 2026-12-19
sections:
  - heading: Freeze and smear
    picks:
      - tool: unfiltered-audio-specops
        why: "Splits audio into thousands of frequency bins to freeze, pitch-shift or frequency-shift them, with up to three of 36 spectral effects on different bands."
      - tool: paulxstretch
        why: "Free and open source. Stretches a few seconds into hours of slowly shifting sound, then reshapes harmonics, pitch and tone in a chain of spectral stages."
      - tool: steinberg-x-stream
        why: "Free. Rebuilds any sample as a spectrum you can stretch to extreme lengths, blur over time and stack into chord-like layers."
      - tool: zynaptiq-adaptiverb
        why: "Resynthesises your sound into a smooth tail that follows the notes; can freeze it into drones."
  - heading: Rebuild a voice
    picks:
      - tool: baby-audio-humanoid
        why: "FFT retuning, formant shifting, resynthesis and freeze turn a sung take into robotic vocals. Play new melodies and chords from the same take via MIDI."
      - tool: waves-ovox-vocal-resynthesis
        why: "Analyses a vocal and resynthesises it as vocoder, talkbox, harmonies or synth sounds, driven by your voice or by MIDI."
      - tool: migamo-refractions
        why: "Tracks up to 64 partials of the input and resynthesises them snapped to a chosen scale or chord, so a vocal or a drum loop comes out as harmony."
      - tool: zynaptiq-pitchmap
        why: "Re-pitches single notes inside a finished mix, played from a MIDI keyboard."
  - heading: Spectral synths
    picks:
      - tool: vital
        why: "Free. Spectral warping bends a sound's harmonics directly, and samples or typed text become wavetables."
      - tool: xfer-serum-2
        why: "Adds a spectral resynthesis oscillator (and a granular one) to Serum's visual wavetable editing, so a sample can be reshaped inside the synth."
      - tool: spitfire-audio-phoenix
        why: "BT's hybrid synth: six engines including spectral wavetables and subharmonics share one signal path. Built for cinematic sound design."
      - tool: sampleson-stretchable
        why: "A grand piano modelled from its spectrum, hammer noise included, so one slider can stretch a played note from natural decay to endless sustain."
      - tool: photosounder
        why: "Shows a sound as a spectrogram you paint, blur and erase like a picture, and plays any imported image back as sound."
      - tool: sinai-audio-orthrus
        why: "A two-layer sampler where one sound imprints its tone on the other or carves and gates it by frequency; Frozen Sieve holds a note's harmonics after it ends."
---
