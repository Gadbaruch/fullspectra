---
path: code/live-coding
title: Live coding
summary: >-
  Live coding is making music by typing short lines of code while it plays: change a line, press a key, and the beat changes on the next bar.
read_min: 7
demos:
  - id: live-code
    caption: >-
      Edit the pattern while it plays: try changing "bd sd [hh hh] sd" to "bd*2 sd [hh hh hh] sd" and listen for the extra kick and hi-hat on the next loop.
key_terms:
  - term: Code
    plain: Written instructions a computer follows. In live coding they are short, readable lines that describe a pattern of sound.
  - term: Evaluate (run)
    plain: Telling the computer to read your edited line and use it now. Usually a key combination such as Ctrl+Enter.
  - term: Pattern
    plain: A short description of a repeating musical idea, like "kick, snare, two hi-hats, snare".
  - term: Mini-notation
    plain: A compact way of writing rhythm in quotes. Square brackets squeeze several sounds into one step, and *2 repeats a sound.
  - term: Cycle
    plain: One turn of the loop. Patterns are fitted into each cycle, a bit like a bar in a DAW.
  - term: REPL / editor
    plain: The window where you type and run code. Many live-coding tools run in a web page.
  - term: Algorave
    plain: A club night where the music (and often the visuals) is made by live coders, with their screens projected.
benefits:
  - title: Change anything mid-performance
    text: Tempo, rhythm, sounds and structure are all one edit away, while the music keeps going.
  - title: Complex rhythms from short lines
    text: Polyrhythms, variations and random fills that are tedious to draw in a piano roll take a few words of code.
  - title: Nothing hidden
    text: Performers show their screens, so the audience can watch the music being written.
  - title: A gentle start to programming
    text: You hear the result of every change at once, which makes learning feel like playing an instrument.
famous:
  - artist: Algorave performers
    song: Live-coded dance sets
    year: 2012 on
    what: >-
      Performers write and change code on stage while people dance, usually with visuals alongside. Mixmag notes the beats can jump from drum and bass one minute to four-to-the-floor the next, and names performers such as DJ_Dave and digital selves, using tools like TidalCycles and Sonic Pi. Listen for patterns that keep shifting as each line of code changes.
    source: https://mixmag.net/feature/algorave-live-coding-musical-movement-10-years-interview
    search: algorave live coding set
  - artist: Adrian Ward and Alex McLean (Slub)
    song: Slub
    year: 2000
    what: >-
      A group making music only with software they write themselves, projecting their screens as they play. One of the earliest live-coding acts.
    source: https://en.wikipedia.org/wiki/Slub_(band)
  - artist: TOPLAP
    song: The TOPLAP manifesto
    year: 2004
    what: >-
      An informal organisation formed in February 2004 to connect live coders. Its manifesto asks performers to project their screens rather than hide them.
    source: https://en.wikipedia.org/wiki/Live_coding
  - artist: Alex McLean
    song: TidalCycles
    year: 2009
    what: >-
      A pattern language for live coding music, focused on rhythm and variation. Its ideas later shaped browser tools that use the same mini-notation.
    source: https://en.wikipedia.org/wiki/TidalCycles
  - artist: Sam Aaron
    song: Sonic Pi
    year: 2012
    what: >-
      A free live-coding environment first built at the University of Cambridge with the Raspberry Pi Foundation, to teach coding and music in schools.
    source: https://en.wikipedia.org/wiki/Sonic_Pi
  - artist: Alex McLean and Nick Collins
    song: Algorave
    year: 2012
    what: >-
      They coined the word in 2011; the first self-described algorave was held in London in 2012. Since then algoraves have run in many countries.
    source: https://en.wikipedia.org/wiki/Algorave
  - artist: Alexandra Cárdenas
    song: Algorave performances
    what: >-
      The Colombian composer is a prominent live-coding performer in the algorave scene and has played with Slub since 2017.
    source: https://en.wikipedia.org/wiki/Alexandra_Cardenas
genres:
  - name: Algorave and techno
    how: Repetitive dance beats built and twisted live, with screens projected over the dancefloor.
  - name: Experimental electronic
    how: Glitchy, shifting rhythms and textures that are easier to describe in code than to play by hand.
  - name: Ambient and drone
    how: Slow layers that a performer reshapes gradually over a long set.
  - name: Music education
    how: Schools use live coding to teach programming and music at the same time.
try_this:
  - Open a browser live-coding tool (no install needed) and press play on the example.
  - Find the drum pattern line and change one sound name, then run it again.
  - Add square brackets around two sounds to squeeze them into one step and listen to the rhythm double.
  - Add *2 straight after a sound name to repeat it, then remove it.
  - Record two minutes with your computer's audio recorder and drop it into any DAW.
choosing:
  - If you have never coded, start with a browser-based tool so there is nothing to install.
  - Check how it makes sound; some have built-in samples and synths, others control SuperCollider or MIDI gear.
  - Look at the tutorials and community; a friendly forum matters more than features at the start.
  - If you want to perform, check that it can sync to other players or send MIDI and visuals.
further:
  - label: Live coding — Wikipedia
    url: https://en.wikipedia.org/wiki/Live_coding
    kind: article
    note: The practice, its history and organisations like TOPLAP.
  - label: Live Coding — A User's Manual (MIT Press, open access)
    url: https://livecodingbook.toplap.org/
    kind: book
    note: A free book by members of the community on the music, the culture and the ideas.
  - label: Strudel workshop — Getting started
    url: https://strudel.cc/workshop/getting-started/
    kind: course
    note: A step-by-step browser course in mini-notation, with sound from the first minute.
  - label: Sonic Pi tutorial
    url: https://sonic-pi.net/tutorial.html
    kind: course
    note: A gentle, school-tested introduction that assumes no programming.
  - label: TidalCycles documentation
    url: https://tidalcycles.org/docs/
    kind: docs
    note: Reference and tutorials for the pattern language many tools borrow from.
  - label: Algorave
    url: https://algorave.com/
    kind: article
    note: Listings and background on algorave events around the world.
  - label: TOPLAP
    url: https://blog.toplap.org/
    kind: article
    note: News and community links from the live-coding organisation.
---

## What live coding is

Live coding means writing and changing code while the music is playing. Instead of clicking notes into a timeline, you type a short line that describes a pattern, press a key, and you hear it. Then you edit the line and the music changes on the next loop, without stopping.

"Code" just means written instructions for a computer. In live coding these instructions are short and close to how you might say a rhythm out loud. A line like `bd sd [hh hh] sd` means "kick, snare, two quick hi-hats, snare". If you have ever counted a beat as "boom, tsk, ti-ti, tsk", you already understand the idea.

## How it works

Live-coding tools keep a clock running in the background. Every cycle (one turn of the loop) they read your current pattern and schedule its sounds. When you evaluate a new version, the tool swaps it in at the next cycle, so changes land in time.

<figure class="g-fig">
<svg viewBox="0 0 640 240" role="img" aria-label="Diagram: a loop of four boxes. Write or edit a line, then evaluate with Ctrl+Enter, then the music changes on the next cycle, then listen and decide, which leads back to editing. In the middle: the beat never stops.">
<rect class="panel" x="30" y="40" width="190" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="125" y="70" text-anchor="middle">edit a line</text>
<rect class="panel" x="420" y="40" width="190" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="515" y="70" text-anchor="middle">evaluate</text>
<rect class="acc-fill" x="420" y="150" width="190" height="50"/>
<text class="ink" font-size="14" x="515" y="173" text-anchor="middle">music changes</text>
<text class="ink" font-size="13" x="515" y="191" text-anchor="middle">on the next cycle</text>
<rect class="panel" x="30" y="150" width="190" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="125" y="180" text-anchor="middle">listen, decide</text>
<path class="ink" fill="none" stroke-width="1.5" d="M220 65 H418 M410 60 L418 65 L410 70"/>
<text class="dim" font-size="13" x="320" y="56" text-anchor="middle">Ctrl+Enter</text>
<path class="ink" fill="none" stroke-width="1.5" d="M515 90 V148 M510 140 L515 148 L520 140"/>
<path class="ink" fill="none" stroke-width="1.5" d="M420 175 H222 M230 170 L222 175 L230 180"/>
<path class="ink" fill="none" stroke-width="1.5" d="M125 150 V92 M120 100 L125 92 L130 100"/>
<text class="acc" font-size="14" x="320" y="125" text-anchor="middle">the beat never stops</text>
</svg>
<figcaption>The live-coding loop: you edit while the music keeps time, and each change lands cleanly at the start of the next cycle.</figcaption>
</figure>

Here is what that looks like in two popular styles. In a browser tool that uses mini-notation:

```js
sound("bd sd [hh hh] sd")
```

And in Sonic Pi, which reads more like step-by-step instructions:

```ruby
live_loop :drums do
  sample :bd_haus
  sleep 0.5
end
```

The first line plays a four-step drum pattern on repeat. The second plays a kick drum, waits half a beat, and loops forever. Change `0.5` to `0.25` and run it again, and the kicks come twice as fast.

## The main kinds

- **Pattern languages**: short strings like the one above, built for rhythm and variation. Many share TidalCycles' mini-notation.
- **General languages with music added**: Ruby, Lisp, Python or JavaScript set up for music, which give you more freedom and more to learn.
- **Visual and grid-based live coding**: tools where code lives on a grid of characters or blocks, halfway between code and a sequencer.
- **Engines and front ends**: many tools write the pattern and send it elsewhere to make sound, such as the SuperCollider audio engine, MIDI gear or a DAW.

## A short history

Composers had experimented with programming in front of an audience before, but live coding became a scene around 2000. The duo Slub (Adrian Ward and Alex McLean) played with software they wrote themselves and projected their screens. In February 2004 practitioners formed TOPLAP, whose manifesto asks performers to show their screens rather than hide them. Alex McLean's TidalCycles (2009) made a compact pattern language popular, and Sam Aaron's Sonic Pi (2012) brought live coding into classrooms. McLean and Nick Collins coined the word "algorave" in 2011, and the first algorave took place in London in 2012. Browser tools later put all of this a single web page away.

## Common mistakes

- **Typing too much at once.** Change one small thing, listen, then change the next. Small edits keep the music flowing.
- **Fear of errors.** A typo usually just means the line is ignored and the old pattern keeps playing. Fix it and run it again.
- **Starting with theory.** You don't need to learn programming first. Copy an example, change it, and learn the words as you need them.
- **Forgetting to save.** Copy your best lines into a text file. Live code is easy to lose once it is overwritten.
