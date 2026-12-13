---
path: instruments/experimental
title: Experimental instruments
summary: >-
  Experimental instruments make sound in unusual ways: neural networks that turn one sound into another, pictures turned into music, chaotic systems and instruments that evolve on their own.
read_min: 7
demos:
  - id: chaos
    caption: >-
      Start with the chaos knob low and raise it slowly. Listen for the point where steady tones tip over into unpredictable, self-changing sound. That edge is where many experimental instruments live.
  - id: additive
    caption: >-
      Drag the bars to draw a spectrum and hear it. Drawn-sound instruments work on a similar idea, with time added: each line you draw becomes a tone.
key_terms:
  - term: Neural network
    plain: A computer model that learns patterns from examples. Trained on recordings, it can generate or transform sound.
  - term: Timbre transfer
    plain: Using a trained model to make one sound take on the character of another, such as a voice that comes out sounding like a violin.
  - term: Training data
    plain: The recordings a model learned from. They shape what it can sound like, and raise questions about rights and credit.
  - term: Spectrogram
    plain: A picture of sound, with time left to right, pitch bottom to top, and brightness showing loudness.
  - term: Chaotic system
    plain: A process so sensitive that tiny changes give very different results, so it never quite repeats.
  - term: Generative
    plain: Making new material by rules or chance, so the instrument partly plays or designs itself.
benefits:
  - title: Sounds you can't get elsewhere
    text: These methods reach textures and behaviours that standard synths and samplers don't.
  - title: New ways to play
    text: Drawing, singing, morphing or steering a chaotic system are different from pressing keys.
  - title: Happy accidents
    text: Unpredictable instruments surprise you, which can break a creative block.
  - title: A glimpse of what's next
    text: Neural and AI instruments are a young, fast-moving field, and trying them shows where tools are heading.
famous:
  - artist: Eduard Artemyev
    song: Solaris (film score)
    year: 1972
    what: >-
      For Andrei Tarkovsky's film, Artemyev used the ANS synthesizer, which turns marks scratched on glass plates into sound. Listen for its slowly shifting, otherworldly tones.
    source: https://en.wikipedia.org/wiki/ANS_synthesizer
  - artist: Aphex Twin
    song: Windowlicker
    year: 1999
    what: >-
      Images were turned into sound with MetaSynth: the spiral at the end of the title track is a picture you can see in a spectrogram of the audio.
    source: https://en.wikipedia.org/wiki/MetaSynth
  - artist: Coil
    song: CoilANS
    year: 2004
    what: >-
      Recordings Coil made on the ANS synthesizer, released decades after it was built: long, slowly moving drones.
    source: https://en.wikipedia.org/wiki/ANS_synthesizer
  - artist: Holly Herndon
    song: Godmother (from PROTO)
    year: 2019
    what: >-
      Made with Jlin and "Spawn", an AI that Herndon and Mat Dryhurst trained with vocalists. Spawn is credited as a featured artist; listen for the glitchy, not-quite-human voice.
    source: https://en.wikipedia.org/wiki/Proto_(Holly_Herndon_album)
genres:
  - name: Experimental and sound art
    how: New instruments and methods as the core idea of a piece.
  - name: Film and game sound design
    how: Uncanny, morphing textures and sounds that don't belong to any known instrument.
  - name: Ambient and drone
    how: Drawn and evolving sounds that develop slowly over long durations.
  - name: Electronic and club music
    how: Neural timbre transfer and generative tools as sources for strange basses, vocals and hits.
try_this:
  - Pick one free experimental instrument from this category and read its short manual first; these tools often work differently from anything else.
  - Feed it something simple, like a hummed melody or a single note, and listen to what comes out.
  - Change one control at a time, and note what each does. Many of these instruments don't follow the oscillator–filter layout.
  - Record a minute of output, then cut out the best few seconds. Treat it like a field recording.
  - Put that clip into a sampler and play it as an instrument.
choosing:
  - Read what the instrument actually does. "AI" can mean many different things, from patch generators to full neural sound models.
  - For AI instruments, check the model's licence and, where stated, what it was trained on.
  - Check whether it runs locally on your computer or needs an internet connection or account.
  - Some research tools are free and open source but need setup; others are ready-made plug-ins.
  - Expect less polish and more surprise. That's part of the point.
further:
  - label: ANS synthesizer — Wikipedia
    url: https://en.wikipedia.org/wiki/ANS_synthesizer
    kind: article
    note: The Soviet photoelectronic instrument that turned drawings on glass into sound.
  - label: MetaSynth — Wikipedia
    url: https://en.wikipedia.org/wiki/MetaSynth
    kind: article
    note: The software that turns images into sound, and some of the records and films it was used on.
  - label: DDSP — Google Magenta
    url: https://magenta.tensorflow.org/ddsp
    kind: docs
    note: A research project combining neural networks with classic synthesis; the basis of several timbre-transfer tools.
  - label: Music and artificial intelligence — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_and_artificial_intelligence
    kind: article
    note: An overview of AI in music, from early algorithmic composition to neural audio, with the legal questions.
  - label: Spectrogram — Wikipedia
    url: https://en.wikipedia.org/wiki/Spectrogram
    kind: article
    note: How sound is turned into a picture, and back again, which drawn-sound instruments rely on.
  - label: Holly Herndon — Wikipedia
    url: https://en.wikipedia.org/wiki/Holly_Herndon
    kind: article
    note: An artist whose work explores AI voices, training and consent.
---

## What it is

This category is for instruments that make sound **outside conventional synthesis**. They don't fit neatly with oscillators and filters, or with playing back recordings. Some use **neural networks**, computer models that learn from recordings. Some turn **pictures into sound**. Some are built on **chaotic** or **generative** systems that behave a little like living things. And some are simply strange, one-off ideas.

What they have in common is that you usually can't predict exactly what you'll hear. That's both the challenge and the appeal.

## The main approaches

**Neural and AI instruments.** A neural network is trained on many examples of a sound, such as hours of violin playing, until it learns what that sound is like. Then you can give it something else, like your voice, and it produces a violin-like version that follows your pitch and dynamics. This is called **timbre transfer**. Other AI instruments generate a synth patch that imitates a sample you give them, or create new sounds from a description.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram in two halves. Left, drawn sound: a grid with time running left to right and pitch bottom to top, with lines drawn on it that become tones. Right, neural timbre transfer: your voice goes into a neural network trained on violin recordings, and the same melody comes out sounding like a violin.">
<text class="acc" font-size="15" x="20" y="28">Drawn sound</text>
<rect class="panel" x="20" y="40" width="280" height="180" rx="6" stroke-width="1.5"/>
<line class="dim" x1="90" y1="40" x2="90" y2="220" stroke-width="1"/>
<line class="dim" x1="160" y1="40" x2="160" y2="220" stroke-width="1"/>
<line class="dim" x1="230" y1="40" x2="230" y2="220" stroke-width="1"/>
<line class="dim" x1="20" y1="100" x2="300" y2="100" stroke-width="1"/>
<line class="dim" x1="20" y1="160" x2="300" y2="160" stroke-width="1"/>
<text class="dim" font-size="12" x="28" y="58">pitch</text>
<line class="acc" x1="40" y1="200" x2="140" y2="110" stroke-width="3"/>
<line class="acc" x1="150" y1="95" x2="280" y2="95" stroke-width="3"/>
<line class="acc" x1="60" y1="180" x2="200" y2="180" stroke-width="3"/>
<line class="acc" x1="210" y1="140" x2="230" y2="140" stroke-width="3"/>
<line class="acc" x1="245" y1="140" x2="265" y2="140" stroke-width="3"/>
<text class="dim" font-size="12" x="160" y="242" text-anchor="middle">time, left to right</text>
<text class="acc" font-size="15" x="340" y="28">Neural timbre transfer</text>
<rect class="panel" x="340" y="45" width="270" height="44" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="475" y="72" text-anchor="middle">your voice (input)</text>
<line class="ink" x1="475" y1="89" x2="475" y2="106" stroke-width="2"/>
<polygon class="ink" points="475,113 470,104 480,104"/>
<rect class="acc-fill" x="340" y="113" width="270" height="56" rx="8"/>
<text class="acc" font-size="14" x="475" y="137" text-anchor="middle">neural network</text>
<text class="dim" font-size="12" x="475" y="157" text-anchor="middle">trained on violin recordings</text>
<line class="ink" x1="475" y1="169" x2="475" y2="186" stroke-width="2"/>
<polygon class="ink" points="475,193 470,184 480,184"/>
<rect class="panel" x="340" y="193" width="270" height="44" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="475" y="220" text-anchor="middle">same melody, violin-like</text>
</svg>
<figcaption>Two experimental ideas. Left: a drawing read as sound, each line a tone. Right: a trained model re-voicing one sound as another.</figcaption>
</figure>

**Drawn sound.** If you picture sound as a **spectrogram**, with time running left to right and pitch from bottom to top, you can do the reverse: draw a picture and play it. Every line becomes a tone that rises, falls or holds. Some instruments let you paint with brushes or import photographs.

**Chaotic and feedback systems.** Some instruments are built on equations or feedback loops that are very sensitive to small changes. You don't play notes so much as steer a system that keeps changing on its own.

**Generative and evolving.** Some instruments "breed" or mutate sounds, offering variations you choose between, or generate material by rules and chance.

## How to approach them

Because these instruments are so different from each other, there's no single method to learn. A few habits help. Start with the presets or examples, to hear what the designer had in mind. Then change one thing at a time and write down what it does; experimental controls are often named after the maths behind them rather than the sound they make.

Treat the output as raw material. Record long takes, keep the best moments, and process them like any other recording: trim, loop, filter, add reverb. Many artists use experimental instruments this way, as a source of sounds rather than as the main instrument of a track.

## A short history

Drawing sound is older than computers. In the Soviet Union, Evgeny Murzin built the ANS synthesizer between 1937 and 1957; composers scratched lines into glass plates coated with mastic, and light shining through them was turned into tones. In Britain, Daphne Oram's Oramics system in the 1960s also turned drawn shapes into sound. Software such as MetaSynth brought image-to-sound to personal computers. Neural audio grew from the late 2010s, as research projects showed that networks could learn to generate and transform instrument sounds, and the first plug-ins based on them followed.

## Common mistakes

- **Expecting a normal synth.** Read the manual or watch a demo first; controls often mean something unfamiliar.
- **Using the raw output as-is.** Experimental sounds often work best recorded, edited and placed carefully in a track.
- **Ignoring rights questions.** With AI tools, check the licence and how the model was trained, especially if it imitates a specific voice.
- **Giving up too soon.** Unpredictable instruments reward patience and repetition: the tenth try often gives the sound you keep.
