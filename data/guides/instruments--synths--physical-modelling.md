---
path: instruments/synths/physical-modelling
title: Physical modelling synths
summary: >-
  Physical modelling synths simulate how things vibrate: a string being plucked, a tube being blown, a plate being struck. You shape the object itself, even ones that couldn't exist.
read_min: 7
demos:
  - id: pluck
    caption: >-
      Play a few notes, then turn the damping up and down. Low damping rings like a steel string; high damping thuds like a muted one. Brightness changes how hard the "pluck" is.
key_terms:
  - term: Exciter
    plain: What starts the vibration. A pluck, a bow, a mallet hit, a breath, or a short burst of noise.
  - term: Resonator
    plain: The thing that vibrates and rings, such as a string, a tube, a plate or a drum skin. Its size and material set the pitch and tone.
  - term: Damping
    plain: How quickly the vibration loses energy. More damping means a shorter, duller sound.
  - term: Karplus-Strong
    plain: A simple, famous method for plucked strings. A burst of noise goes round a short loop that gently filters it each time.
  - term: Modal synthesis
    plain: Modelling an object as a set of ringing frequencies (its "modes"), good for bells, bars and plates.
  - term: Expressive control
    plain: Using velocity, pressure or MPE so that how you play changes the excitation, like on a real instrument.
benefits:
  - title: Sounds that respond to playing
    text: Hit harder, bow slower, blow softer, and the sound reacts naturally instead of just getting louder.
  - title: Real-feeling tails
    text: Notes ring, decay and interact the way physical objects do, which makes plucks and mallets feel alive.
  - title: Impossible instruments
    text: A glass string, a ten-metre bell, a drum made of rubber. You can design objects that don't exist.
  - title: Light on disk space
    text: A model is a recipe, not a library of recordings, so it needs very little storage.
famous:
  - artist: Kiasmos
    song: II
    year: 2024
    what: >-
      The duo mix minimal techno and ambient. Ólafur Arnalds says a hardware physical-modelling synth, the Nonlinear Labs C15, "found its way into several songs" on this second album. He adds that it took about a week of exploring before it sounded the way he wanted.
    source: https://www.musicradar.com/news/kiasmos-interview
  - artist: David A. Jaffe
    song: May All Your Children Be Acrobats
    year: 1981
    what: >-
      A piece for eight guitars, voice and computer tape, the first musical use cited for the Karplus-Strong plucked-string method: the computer parts are modelled plucked strings.
    source: https://en.wikipedia.org/wiki/Karplus%E2%80%93Strong_string_synthesis
  - artist: David A. Jaffe
    song: Silicon Valley Breakdown
    year: 1982
    what: >-
      A piece of computer-generated plucked strings on tape, made with the same simple model. Listen for the sharp attack and natural fade of each pluck.
    source: https://en.wikipedia.org/wiki/Karplus%E2%80%93Strong_string_synthesis
genres:
  - name: Ambient and electronica
    how: Resonant, ringing textures, struck plates and bowed metals that slowly fade.
  - name: Experimental and sound art
    how: Invented instruments and objects that sit between real and synthetic.
  - name: Film and game sound design
    how: Impacts, eerie metal and glass sounds, and tuned percussion that reacts to how it's played.
  - name: Pop and electronic production
    how: Plucky, string-like leads and mallet sounds that feel more organic than a plain synth.
try_this:
  - Open a physical-modelling synth and choose a simple plucked or mallet preset.
  - Play the same note softly and then hard. Listen to how the tone changes, not only the volume.
  - Change the material or damping setting while holding a note. Notice the tail getting longer or shorter.
  - Change the exciter, for example from a pluck to a bow. Same resonator, completely different instrument.
  - Now push one setting far beyond real life (a huge size, almost no damping) and listen to what kind of object you've invented.
choosing:
  - Many models are designed for one family (strings, mallets, winds, membranes). Pick the family you need.
  - Expressive models shine with velocity, pressure or MPE controllers; check what the instrument responds to.
  - If you want a convincing piano, violin or flute rather than an invented object, look at the Real instruments category.
  - Physical models can be heavy on CPU when you play many notes; test it on your computer.
  - Some models act as effects too, letting any audio "excite" the resonator.
further:
  - label: Physical modelling synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Physical_modelling_synthesis
    kind: article
    note: An overview of the method, from early algorithms to commercial instruments.
  - label: Karplus–Strong string synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Karplus%E2%80%93Strong_string_synthesis
    kind: article
    note: The simple plucked-string trick behind many modelled strings, with a clear diagram.
  - label: Digital waveguide synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Digital_waveguide_synthesis
    kind: article
    note: How strings and tubes are modelled as travelling waves in delay lines.
  - label: Yamaha VL1 review — Sound On Sound
    url: https://www.soundonsound.com/reviews/yamaha-vl1
    kind: article
    note: A 1994 hands-on review of the first commercial physical-modelling keyboard.
  - label: Physical Audio Signal Processing — Julius O. Smith III
    url: https://ccrma.stanford.edu/~jos/pasp/
    kind: book
    note: A free online textbook from Stanford's CCRMA; technical, but the reference on the subject.
  - label: The Synthesis ToolKit (STK)
    url: https://ccrma.stanford.edu/software/stk/
    kind: docs
    note: Open-source code with ready-made physical models of strings, winds and percussion, for those who code.
---

## What it is

A real instrument makes sound in two steps: something **starts** a vibration (a finger plucks, a bow rubs, a stick strikes, breath blows), and something **rings** (a string, a column of air, a wooden bar, a drum skin). Physical modelling synths simulate those two steps with maths. Instead of recording a guitar, they calculate how a string of a certain length, tension and material would move.

This category holds synths built on models of vibrating objects that aren't one specific real instrument: resonators, strings, membranes, plates and stranger things. (Models that aim to be a convincing piano or violin are in the Real instruments category.)

## How it works

Most physical models split the sound into the same few parts.

<figure class="g-fig">
<svg viewBox="0 0 640 250" role="img" aria-label="Diagram: an exciter (pluck, bow, hit or blow) feeds a resonator (string, tube or plate). The resonator has a feedback loop showing the vibration going round and slowly fading. It feeds a body (wood, metal or glass), and from there the sound goes out.">
<text class="dim" font-size="13" x="20" y="36">Something starts the vibration, something rings</text>
<rect class="panel" x="20" y="70" width="170" height="70" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="105" y="98" text-anchor="middle">Exciter</text>
<text class="dim" font-size="12" x="105" y="120" text-anchor="middle">pluck, bow, hit, blow</text>
<line class="ink" x1="190" y1="105" x2="227" y2="105" stroke-width="2"/>
<polygon class="ink" points="235,105 226,100 226,110"/>
<rect class="panel" x="235" y="70" width="170" height="70" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="320" y="98" text-anchor="middle">Resonator</text>
<text class="dim" font-size="12" x="320" y="120" text-anchor="middle">string, tube, plate</text>
<line class="ink" x1="405" y1="105" x2="442" y2="105" stroke-width="2"/>
<polygon class="ink" points="450,105 441,100 441,110"/>
<rect class="panel" x="450" y="70" width="150" height="70" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="525" y="98" text-anchor="middle">Body</text>
<text class="dim" font-size="12" x="525" y="120" text-anchor="middle">wood, metal, glass</text>
<line class="ink" x1="525" y1="140" x2="525" y2="182" stroke-width="2"/>
<polygon class="ink" points="525,190 520,181 530,181"/>
<text class="ink" font-size="14" x="525" y="210" text-anchor="middle">out</text>
<line class="acc" x1="380" y1="140" x2="380" y2="180" stroke-width="2"/>
<line class="acc" x1="380" y1="180" x2="260" y2="180" stroke-width="2"/>
<line class="acc" x1="260" y1="180" x2="260" y2="150" stroke-width="2"/>
<polygon class="acc" points="260,142 255,151 265,151"/>
<text class="acc" font-size="12" x="320" y="204" text-anchor="middle">vibration loops round,</text>
<text class="acc" font-size="12" x="320" y="221" text-anchor="middle">losing a little each time</text>
</svg>
<figcaption>The exciter–resonator idea behind most physical models. The loop is why notes ring on and fade naturally, like a real string.</figcaption>
</figure>

- The **exciter** is the energy going in: a pluck, a bow stroke, a mallet strike, a breath, or simply a short burst of noise.
- The **resonator** is what vibrates. Its size sets the pitch, and its material and **damping** decide how bright it is and how long it rings.
- A **body** or second resonator colours the result, the way a guitar's wooden box shapes its strings.

The simplest working example is the **Karplus-Strong** method. A burst of noise goes into a very short loop. Each time round, the sound is filtered a little, so the hiss quickly turns into a clear, plucked-string tone that slowly fades. The length of the loop sets the pitch. That's all, and it sounds remarkably like a real pluck. This is what the demo above uses.

More advanced models use **waveguides** (waves travelling along strings and tubes) or **modal synthesis** (an object as a set of ringing frequencies, good for bells, bars and plates).

Because everything is calculated as you play, a model can respond to details a sample can't: where on the string you pluck, how hard you strike, how the note before is still ringing. That's also why the same model can sound like a small bell at one setting and a huge metal sheet at another.

## Main kinds

- **Strings**: plucked, struck or bowed, with control over tension, position and material.
- **Mallets and plates**: bars, bells, gongs and sheets, often built with modal synthesis.
- **Tubes and winds**: air columns driven by breath or reeds.
- **Membranes**: drum skins of any size and tension.
- **Resonators as effects**: any sound (a voice, a drum loop) used as the exciter for a modelled string or plate.

## A short history

Researchers began modelling the human voice and vibrating strings on computers in the 1960s and 70s. In 1983 Kevin Karplus and Alexander Strong published their plucked-string method, and Julius O. Smith III and others at Stanford generalised it into digital waveguide synthesis. Yamaha, working with Stanford, released the VL1 in 1994, the first commercial synth built on waveguide models, and other makers followed. As computers grew faster, physical modelling became practical in software.

## Common mistakes

- **Treating it like a normal synth.** There's often no filter knob. Change the material, damping or exciter instead.
- **Playing at one velocity.** Models come alive when you vary how hard you play.
- **Extreme settings everywhere.** Push one parameter at a time; models can become unstable, piercing or silent.
- **Too many long tails.** Ringing notes pile up quickly. Use shorter damping in busy parts.
