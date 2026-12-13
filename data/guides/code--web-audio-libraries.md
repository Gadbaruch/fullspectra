---
path: code/web-audio-libraries
title: Web audio libraries
summary: >-
  Web audio libraries are code toolkits for making, playing and showing sound in a web page, from synths and sequencers to waveforms, sheet music and MIDI.
read_min: 7
demos:
  - id: web-audio-code
    caption: >-
      A short piece of real Web Audio code, run in your browser. Read the lines from top to bottom and match each one to what you hear.
  - id: tone-grid
    caption: >-
      A small grid instrument of the kind people build with these libraries: a clock, a scale, a synth and some drawing, all inside a web page.
key_terms:
  - term: Web Audio API
    plain: The sound engine built into every modern browser. It can play files, generate tones and add effects with no plugin.
  - term: JavaScript
    plain: The programming language that runs in web pages. Web audio libraries are written in it, or can be used from it.
  - term: Library
    plain: A bundle of ready-made code you add to your project so you don't write everything yourself.
  - term: AudioContext
    plain: The "studio" object a page creates to make sound. Every node lives inside it.
  - term: Node
    plain: One building block in the browser's audio graph, such as an oscillator, a filter or a volume control, connected like cables.
  - term: Scheduling
    plain: Telling the browser exactly when a sound should start, so rhythms stay tight even if the page is busy.
  - term: Web MIDI
    plain: A browser feature that lets a page talk to MIDI keyboards and controllers plugged into your computer.
benefits:
  - title: Nothing to install
    text: Anyone with a link can play your instrument, game or lesson on a laptop or phone.
  - title: Sound plus visuals
    text: The same page can draw waveforms, notation, animations and controls around the audio.
  - title: Fast to try ideas
    text: Edit the code, refresh the page, hear the change. Online code editors make it even quicker.
  - title: Easy to share and teach
    text: Interactive explainers, music lessons and toys are often built this way.
famous:
  - artist: Google Doodle team
    song: Robert Moog's 78th birthday Doodle
    year: 2012
    what: >-
      A playable Minimoog-style synthesiser on Google's homepage, with a four-track recorder. In Chrome it made sound with the then-new Web Audio API.
    source: https://doodles.google/doodle/robert-moogs-78th-birthday/
  - artist: Google Creative Lab
    song: Chrome Music Lab
    year: 2016
    what: >-
      A set of free browser music experiments for learning. The open-source code uses the Web Audio API, Web MIDI and the Tone.js library.
    source: https://github.com/googlecreativelab/chrome-music-lab
  - artist: Yotam Mann
    song: Tone.js
    year: 2014
    what: >-
      A JavaScript framework that adds DAW-like ideas (a transport clock, synths, effects, note names) on top of the browser's sound engine.
    source: https://github.com/Tonejs/Tone.js
  - artist: W3C Audio Working Group
    song: Web Audio API becomes a W3C Recommendation
    year: 2021
    what: >-
      Ten years after it first shipped in Chrome, the browser audio standard was published as an official W3C Recommendation, the web's equivalent of a finished standard.
    source: https://www.w3.org/TR/2021/REC-webaudio-20210617/
genres:
  - name: Music education
    how: Interactive lessons let students hear scales, rhythms and synthesis right on the page.
  - name: Browser toys and games
    how: Grid instruments, rhythm games and playful experiments that run anywhere.
  - name: Live coding
    how: Several live-coding tools run in a web page and are built on these libraries.
  - name: Online audio tools
    how: Waveform editors, tuners, metronomes, players and notation viewers.
try_this:
  - Open an online JavaScript playground in your browser (no install needed).
  - Paste the short example above and press run; you should hear one second of a buzzy tone.
  - Change "sawtooth" to "sine" and 220 to 440, then run it again.
  - Wrap the code in a button's click handler, since browsers only allow sound after a click or key press.
  - Try the same idea with a library's ready-made synth and compare how much code it takes.
choosing:
  - Decide what you need first. Making sound, playing samples, drawing waveforms, showing notation and talking to MIDI are different jobs, often different libraries.
  - Check how big the library is; small pages load faster on phones.
  - Look for good examples and recent updates, since browsers change.
  - For timing-critical music, prefer libraries that schedule ahead with the audio clock rather than using ordinary timers.
further:
  - label: Web Audio API — MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
    kind: docs
    note: The standard reference, with concepts, every node type and examples.
  - label: Using the Web Audio API — MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API
    kind: course
    note: A beginner walk-through that builds a small player step by step.
  - label: A tale of two clocks — web.dev
    url: https://web.dev/articles/audio-scheduling
    kind: article
    note: Why ordinary JavaScript timers drift and how to schedule music accurately.
  - label: Tone.js
    url: https://tonejs.github.io/
    kind: docs
    note: Documentation and live examples for a widely used music framework.
  - label: Web Audio API specification — W3C
    url: https://www.w3.org/TR/webaudio/
    kind: docs
    note: The official standard, for when you need the exact details.
  - label: awesome-webaudio
    url: https://github.com/notthetup/awesome-webaudio
    kind: article
    note: A community-curated list of web audio libraries, tools and learning resources.
---

## What a web audio library is

Every modern web browser has a sound engine built in, called the Web Audio API. It can play files, generate tones, add effects and measure sound, all from inside a web page. A web audio library is a bundle of ready-made code that makes this engine easier or more musical to use, or that adds things it doesn't do on its own, such as drawing a waveform, showing sheet music or talking to a MIDI keyboard.

If you have never programmed, think of the browser's engine as a box of synth modules and cables, and a library as a set of pre-wired patches with friendly labels. You can still open the box, but you don't have to.

## How sound works in a browser

A page creates an AudioContext, which is like opening a small studio. Inside it you create nodes (an oscillator, a filter, a volume control) and connect them, ending at the speakers. Your JavaScript code can change any setting while the sound plays.

<figure class="g-fig">
<svg viewBox="0 0 640 220" role="img" aria-label="Diagram: four connected boxes, Oscillator, Filter, Gain and Speakers, inside an AudioContext. Above them a box labelled your JavaScript, with dashed lines down to the filter and gain to show that code changes their settings.">
<rect class="panel" x="180" y="18" width="280" height="38" stroke-width="1.5"/>
<text class="ink" font-size="14" x="320" y="42" text-anchor="middle">your JavaScript (or a library)</text>
<path class="dim" fill="none" stroke-width="1.5" stroke-dasharray="5 5" d="M240 56 V98 M400 56 V98"/>
<rect class="panel" x="20" y="100" width="120" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="80" y="130" text-anchor="middle">Oscillator</text>
<rect class="panel" x="180" y="100" width="120" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="240" y="130" text-anchor="middle">Filter</text>
<rect class="panel" x="340" y="100" width="120" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="400" y="130" text-anchor="middle">Gain</text>
<rect class="acc-fill" x="500" y="100" width="120" height="50"/>
<text class="ink" font-size="14" x="560" y="130" text-anchor="middle">Speakers</text>
<path class="ink" fill="none" stroke-width="1.5" d="M140 125 H176 M168 120 L176 125 L168 130"/>
<path class="ink" fill="none" stroke-width="1.5" d="M300 125 H336 M328 120 L336 125 L328 130"/>
<path class="ink" fill="none" stroke-width="1.5" d="M460 125 H496 M488 120 L496 125 L488 130"/>
<text class="dim" font-size="13" x="320" y="190" text-anchor="middle">all inside one AudioContext: nodes connected like patch cables</text>
</svg>
<figcaption>The browser's audio graph: sound flows left to right through connected nodes, while your code reaches in to change their settings.</figcaption>
</figure>

Here is a complete, real example using only the browser's built-in engine. It plays one second of a buzzy tone:

```js
const ctx = new AudioContext();
const osc = ctx.createOscillator();
const volume = ctx.createGain();
osc.type = "sawtooth";
osc.frequency.value = 220;
volume.gain.value = 0.2;
osc.connect(volume).connect(ctx.destination);
osc.start();
osc.stop(ctx.currentTime + 1);
```

Each line matches a box in the diagram: make the studio, make an oscillator, make a volume control, set them, connect them to the speakers, start, and stop one second later. A library such as Tone.js shortens this to a couple of lines, for example `new Tone.Synth().toDestination().triggerAttackRelease("A3", "4n")`, which plays an A for a quarter note.

## The main kinds

- **Synthesis and sequencing frameworks**: synths, effects and a musical clock, so you can write notes and bars rather than seconds.
- **Sample players**: load and play recorded sounds and instruments with little code.
- **Waveform and visual tools**: draw audio files, spectrums and meters, and let people select or zoom.
- **Notation libraries**: render sheet music or tablature from text.
- **MIDI libraries**: connect pages to keyboards and controllers.
- **Plugin-style standards**: ways to package web instruments and effects so other web apps can load them.

## A short history

Before about 2010, sound on the web mostly meant playing a file or using a plugin such as Flash. The Web Audio API, first drafted by Chris Rogers at Google, shipped in Chrome in 2011, and other browsers followed. In 2012 Google's playable Moog synthesiser Doodle showed millions of people what it could do. Libraries such as Tone.js (begun in 2014) added a musical layer on top, and projects such as Chrome Music Lab (2016) used them for free music lessons. The Web Audio API became an official W3C Recommendation in 2021, and today it powers live-coding tools, online DAWs and countless small instruments.

## Common mistakes

- **No sound at all.** Browsers block audio until the visitor clicks or presses a key. Start your AudioContext (or the library) from a button.
- **Using ordinary timers for rhythm.** JavaScript timers wobble when the page is busy. Schedule notes ahead using the audio clock, which is what music libraries do for you.
- **Too loud.** Sawtooth and square waves at full volume are harsh. Start with a gain of 0.2 or lower.
- **Ignoring phones.** Mobile browsers have extra rules for audio and less processing power. Test on a phone early.
