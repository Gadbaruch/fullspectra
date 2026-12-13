---
path: instruments/sample-based/granular
title: Granular instruments
summary: >-
  Granular instruments cut a recording into thousands of tiny pieces, called grains, and rebuild it as clouds, drones, shimmering pads or frozen moments.
read_min: 7
demos:
  - id: granular
    caption: >-
      Start with a large grain size and low density, then shrink the grains and raise the density. Listen to the phrase turn from stuttering fragments into a smooth cloud. Move position to scan through it.
  - id: freeze
    caption: >-
      Freeze the phrase on one moment and let it hang. This held, shimmering sound is one of the most common uses of granular tools.
key_terms:
  - term: Grain
    plain: A tiny slice of sound, usually between about 10 and 100 milliseconds long, with a soft fade in and out.
  - term: Grain size
    plain: How long each grain is. Small grains sound buzzy and textural; large grains keep more of the original sound.
  - term: Density
    plain: How many grains play per second. Low density sounds like scattered fragments, high density like a smooth cloud.
  - term: Position
    plain: Where in the recording the grains are taken from. Moving it slowly scans through the sound.
  - term: Spray (jitter)
    plain: Randomness in where each grain is taken from, which blurs and softens the result.
  - term: Freeze
    plain: Holding the position still, so a single moment of the recording sustains as long as you like.
benefits:
  - title: Pads from anything
    text: A spoken word, a guitar note or a field recording turns into a long, evolving pad.
  - title: Stretch time without tape effects
    text: Play a recording ten times slower without the pitch dropping, or freeze a single moment.
  - title: Textures and atmospheres
    text: Dense clouds and shimmering beds that sit behind a track and give it depth.
  - title: Glitch and rhythm
    text: Large, sparse grains with randomness make stuttering, broken-up patterns.
famous:
  - artist: Film, game and ambient scores
    song: Drifting granular atmospheres
    year: 1990s on
    what: >-
      A granular instrument turns a recording into a cloud of tiny overlapping pieces, so even a single plucked cello note can become a long, drifting drone. Native Instruments notes these ethereal textures are now a defining sound of film and game scores, and of ambient electronic music. Listen for pads that shimmer and slowly change, with no clear start to each note.
    source: https://www.native-instruments.com/blogs/blog/granular-synthesis
    search: granular synthesis ambient drone
  - artist: Monolake (Robert Henke)
    song: Aligning the Daemon
    year: 2012
    what: >-
      From the album Ghosts. Henke says the organ-like sound and the choir voices on this track are granular, made with the Granulator instrument he designed. Several pads on the album come from it too, with a lot of it on "Unstable Matter".
    source: https://www.ableton.com/articles/monolake-ghosts-machine
  - artist: Iannis Xenakis
    song: Analogique A-B
    year: 1959
    what: >-
      An early granular piece for strings and tape. Xenakis built the tape part from tiny fragments of tones from analog generators, cut and spliced on tape by hand, following the idea that all sound is made of elementary grains.
    source: https://en.wikipedia.org/wiki/Granular_synthesis
  - artist: Barry Truax
    song: Riverrun
    year: 1986
    what: >-
      Widely credited as the first piece made entirely with real-time granular synthesis. Its image is a river: listen to single "droplets" of sound multiplying into a broad, rushing texture of up to thousands of grains per second.
    source: https://www.sfu.ca/~truax/river.html
genres:
  - name: Ambient and drone
    how: Slow, frozen or stretched recordings that turn into endless pads.
  - name: Film and game sound design
    how: Eerie atmospheres, risers and textures from ordinary recordings.
  - name: Experimental electronic music
    how: Clouds, glitches and fractured fragments as the main material of a piece.
  - name: Electronica and IDM
    how: Granular stutters, shimmering vocal textures and stretched transitions.
try_this:
  - Load a granular instrument and drop in a recording of about 5 to 10 seconds; a voice or a single instrument works well.
  - Hold one note and move the position slowly from start to end. You're "scanning" through the recording.
  - Raise the density and lower the grain size until the sound becomes a smooth cloud.
  - Add a little spray (randomness) and listen to the sound blur. Too much, and it turns to noise.
  - Freeze on a moment you like and play a chord. Add a long reverb. You've made an ambient pad from a voice memo.
choosing:
  - Look for a clear view of the recording with the grain position shown on it; it makes the controls make sense.
  - Check whether you can play it from a keyboard with chords, or whether it works as a single texture generator.
  - Some granular tools also process live audio in real time, useful for live performance.
  - Built-in modulation (LFOs, randomness, envelopes) keeps textures moving without automation.
  - Grain-heavy patches can use a lot of CPU; try the demo on your own computer.
further:
  - label: Granular synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Granular_synthesis
    kind: article
    note: The theory from Gabor and Xenakis to modern software and hardware.
  - label: Granular Synthesis — Sound On Sound
    url: https://www.soundonsound.com/techniques/granular-synthesis
    kind: article
    note: A clear explainer on grains, clouds and why time-stretching relies on the same idea.
  - label: "Granular Synthesis: A Practical Introduction — Sound On Sound"
    url: https://www.soundonsound.com/techniques/granular-synthesis-practical-introduction
    kind: article
    note: What grain size, density and grain envelopes do in practice.
  - label: Granular Synthesis — Barry Truax
    url: https://www.sfu.ca/~truax/gran.html
    kind: article
    note: The composer who made granular synthesis work in real time explains the technique in his own words.
  - label: Riverrun — Barry Truax
    url: https://www.sfu.ca/~truax/river.html
    kind: article
    note: Notes on the 1986 piece made entirely with real-time granular synthesis.
---

## What it is

Imagine a photograph turned into a mosaic of tiny tiles. From a distance it still looks like the picture; up close it's thousands of pieces you could rearrange. **Granular** instruments do this to sound. They take a recording and cut it into tiny slices, called **grains**, each just a few hundredths of a second long, then play many of them at once, overlapping, to build a new sound.

Because the grains are so short, you stop hearing them as separate pieces. Instead you hear a texture: a cloud, a shimmer, a drone, or the original sound stretched and frozen in time.

## How it works

A granular instrument reads from a recording at a point called the **position**. From there it takes grain after grain, gives each a soft fade in and out so it doesn't click, and plays them on top of each other.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a recording drawn as a waveform with a highlighted window marking the current position. Lines fan out from that window down to a cloud of small overlapping grains, each a short bump with a soft rise and fall.">
<text class="dim" font-size="12" x="40" y="28">source recording</text>
<rect class="acc-fill" x="270" y="38" width="70" height="78" rx="4"/>
<text class="acc" font-size="13" x="305" y="28" text-anchor="middle">position</text>
<path class="ink" fill="none" stroke-width="1.5" d="M40,47 L44,106 L48,50 L52,104 L56,55 L60,99 L64,65 L68,92 L72,60 L76,91 L80,63 L84,85 L88,68 L92,84 L96,69 L100,85 L104,72 L108,82 L112,72 L116,83 L120,72 L124,80 L128,72 L132,80 L136,73 L140,79 L144,75 L148,80 L152,75 L156,79 L160,74 L164,80 L168,75 L172,80 L176,75 L180,79 L184,75 L188,80 L192,47 L196,108 L200,50 L204,95 L208,60 L212,91 L216,65 L220,88 L224,65 L228,90 L232,69 L236,88 L240,69 L244,84 L248,68 L252,84 L256,71 L260,83 L264,71 L268,81 L272,71 L276,80 L280,73 L284,81 L288,75 L292,80 L296,75 L300,80 L304,75 L308,79 L312,75 L316,80 L320,75 L324,80 L328,74 L332,111 L336,55 L340,97 L344,56 L348,99 L352,64 L356,95 L360,60 L364,93 L368,68 L372,91 L376,69 L380,85 L384,68 L388,87 L392,71 L396,85 L400,71 L404,82 L408,73 L412,81 L416,74 L420,80 L424,73 L428,81 L432,75 L436,79 L440,74 L444,79 L448,75 L452,79 L456,75 L460,80 L464,75 L468,79 L472,57 L476,107 L480,61 L484,97 L488,55 L492,90 L496,59 L500,95 L504,63 L508,91 L512,69 L516,87 L520,70 L524,87 L528,70 L532,84 L536,69 L540,84 L544,70 L548,82 L552,73 L556,82 L560,73 L564,80 L568,74 L572,79 L576,75 L580,80 L584,74 L588,79 L592,75 L596,79 L600,75"/>
<line class="dim" x1="305" y1="120" x2="140" y2="163" stroke-width="1.5"/>
<line class="dim" x1="305" y1="120" x2="305" y2="163" stroke-width="1.5"/>
<line class="dim" x1="305" y1="120" x2="470" y2="163" stroke-width="1.5"/>
<path class="acc-fill" d="M70,215 C80,215 82,170 88,170 C94,170 96,215 106,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M70,215 C80,215 82,170 88,170 C94,170 96,215 106,215"/>
<path class="acc-fill" d="M100,215 C110,215 112,170 118,170 C124,170 126,215 136,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M100,215 C110,215 112,170 118,170 C124,170 126,215 136,215"/>
<path class="acc-fill" d="M135,215 C145,215 147,170 153,170 C159,170 161,215 171,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M135,215 C145,215 147,170 153,170 C159,170 161,215 171,215"/>
<path class="acc-fill" d="M170,215 C180,215 182,170 188,170 C194,170 196,215 206,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M170,215 C180,215 182,170 188,170 C194,170 196,215 206,215"/>
<path class="acc-fill" d="M215,215 C225,215 227,170 233,170 C239,170 241,215 251,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M215,215 C225,215 227,170 233,170 C239,170 241,215 251,215"/>
<path class="acc-fill" d="M250,215 C260,215 262,170 268,170 C274,170 276,215 286,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M250,215 C260,215 262,170 268,170 C274,170 276,215 286,215"/>
<path class="acc-fill" d="M290,215 C300,215 302,170 308,170 C314,170 316,215 326,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M290,215 C300,215 302,170 308,170 C314,170 316,215 326,215"/>
<path class="acc-fill" d="M320,215 C330,215 332,170 338,170 C344,170 346,215 356,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M320,215 C330,215 332,170 338,170 C344,170 346,215 356,215"/>
<path class="acc-fill" d="M360,215 C370,215 372,170 378,170 C384,170 386,215 396,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M360,215 C370,215 372,170 378,170 C384,170 386,215 396,215"/>
<path class="acc-fill" d="M400,215 C410,215 412,170 418,170 C424,170 426,215 436,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M400,215 C410,215 412,170 418,170 C424,170 426,215 436,215"/>
<path class="acc-fill" d="M440,215 C450,215 452,170 458,170 C464,170 466,215 476,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M440,215 C450,215 452,170 458,170 C464,170 466,215 476,215"/>
<path class="acc-fill" d="M480,215 C490,215 492,170 498,170 C504,170 506,215 516,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M480,215 C490,215 492,170 498,170 C504,170 506,215 516,215"/>
<path class="acc-fill" d="M515,215 C525,215 527,170 533,170 C539,170 541,215 551,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M515,215 C525,215 527,170 533,170 C539,170 541,215 551,215"/>
<path class="acc-fill" d="M550,215 C560,215 562,170 568,170 C574,170 576,215 586,215 Z"/>
<path class="dim" fill="none" stroke-width="1.5" d="M550,215 C560,215 562,170 568,170 C574,170 576,215 586,215"/>
<line class="dim" x1="60" y1="215" x2="596" y2="215" stroke-width="1"/>
<text class="dim" font-size="12" x="320" y="244" text-anchor="middle">grains: tiny slices, about 10 to 100 ms each, overlapping into a cloud</text>
</svg>
<figcaption>Grains are taken from around the position and layered. Size, density and randomness decide whether you hear fragments or a smooth cloud.</figcaption>
</figure>

A handful of controls shape the result:

- **Grain size**: short grains (a few milliseconds) sound buzzy and abstract; longer grains keep more of the original character.
- **Density**: how many grains per second. Sparse grains give stutters and crackles; dense grains blend into a smooth cloud.
- **Position**: where in the recording the grains come from. Move it slowly and you scan through the sound in slow motion; stop it and you **freeze** a single moment.
- **Pitch**: each grain can be transposed, without changing how fast the position moves. That's why granular methods can change pitch and speed separately.
- **Spray** (or jitter): randomness in position, pitch or timing, which blurs the sound into something softer and more diffuse.

Granular processing is also hidden inside tools you may already use. Many time-stretching algorithms in DAWs work by overlapping short grains of the original audio, which is why extreme stretches can sound grainy or "phasey". A granular instrument simply hands those controls to you.

## Main uses

- **Clouds and pads**: dense grains from a voice or instrument turn into a long, evolving pad.
- **Time-stretching and freezing**: slowing a recording down hugely, or holding one instant.
- **Glitch and rhythm**: large, sparse, randomised grains give broken, stuttering patterns.
- **Live granular**: some tools grab incoming audio, so a singer or guitarist can be granulated as they play.

## A short history

In 1947 physicist Dennis Gabor proposed that any sound can be described as a series of tiny "grains". Composer Iannis Xenakis took up the idea, building the tape part of *Analogique A-B* (1959) from fragments of tape spliced by hand. Curtis Roads first implemented granular synthesis on a computer in 1974, and in 1986 Barry Truax made it run in real time, composing *Riverrun* with it. As computers grew faster, granular tools spread into software instruments, DAW plug-ins and, from the 2010s, hardware modules.

## Common mistakes

- **Starting with the wrong source.** Busy, dense recordings turn into mush. Start with something simple: one voice, one instrument.
- **Too much randomness.** A little spray softens; a lot turns everything into noise.
- **Huge clouds in a busy mix.** Granular textures fill space fast. Filter them and keep them quiet behind the main parts.
- **Never moving.** Static grains get boring. Let an LFO or envelope move the position slowly.
