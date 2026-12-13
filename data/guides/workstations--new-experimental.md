---
path: workstations/new-experimental
title: New & experimental workstations
summary: >-
  Young or unusual takes on what a music workstation can be: rule-based and generative tools, branching scores, chord-first writing, tiny game-like studios and AI-assisted ones.
read_min: 7
demos:
  - id: generative
    caption: >-
      Let it play for a minute. Each loop has a different length, so they keep lining up in new ways; the music changes without anyone arranging it on a timeline.
  - id: tone-grid
    caption: >-
      Click cells to draw a loop on the grid. Every note fits the scale, so there are no wrong notes: a small example of a tool that changes how you write rather than what you hear.
key_terms:
  - term: Timeline
    plain: The usual left-to-right layout of a DAW, where every event has a fixed place in time.
  - term: Generative music
    plain: Music made by a set of rules or processes that play out by themselves, so it can be different every time.
  - term: Interactive score
    plain: A piece written as events, conditions and branches, so it can wait, react or take different paths.
  - term: Chord-first writing
    plain: Starting from a chord progression and building melody and parts on top, often with the tool suggesting what fits.
  - term: AI-assisted
    plain: Using a trained model to generate or transform parts of the music, such as stems, melodies or whole sketches.
  - term: Open source
    plain: Software whose code is public, so anyone can study, change and share it.
benefits:
  - title: New ways of thinking
    text: A different layout can lead you to ideas a standard DAW would never suggest.
  - title: Easier first steps
    text: Some of these tools remove music theory or technical hurdles, so beginners can make something whole quickly.
  - title: Music that changes
    text: Generative and interactive tools make pieces that react to time, input or chance.
  - title: Room to experiment
    text: Young projects often move fast and listen closely to the people using them.
famous:
  - artist: Brian Eno
    song: Generative Music 1
    what: >-
      Released on floppy disk as a program made with the Koan software, it plays music from rules Eno set, differently every time it runs.
    source: https://en.wikipedia.org/wiki/Brian_Eno
  - artist: Brian Eno
    song: Reflection
    year: 2017
    what: >-
      An ambient album also released as a generative app that plays indefinitely and changes with the time of day, using software by Peter Chilvers.
    source: https://en.wikipedia.org/wiki/Reflection_(Brian_Eno_album)
  - artist: Holly Herndon
    song: Proto
    year: 2019
    what: >-
      Made with Spawn, an AI that Herndon and Mat Dryhurst trained on voices in live sessions. Listen to "Godmother", credited to Spawn.
    source: https://en.wikipedia.org/wiki/Proto_(Holly_Herndon_album)
  - artist: Björk
    song: Biophilia
    year: 2011
    what: >-
      Billed as the first "app album": each song came with an interactive app, and parts were composed on an iPad. Listen to "Thunderbolt", which uses a Tesla coil as an instrument.
    source: https://en.wikipedia.org/wiki/Biophilia_(album)
genres:
  - name: Ambient and generative
    how: Systems of loops and rules that keep a piece unfolding for hours.
  - name: Installation and interactive art
    how: Scores that respond to sensors, visitors or light, rather than playing straight through.
  - name: Chiptune and game music
    how: Small, game-like studios with a limited palette that keep writing fast and playful.
  - name: Songwriting
    how: Chord-first and theory-aware tools for sketching progressions, melodies and arrangements.
  - name: AI-assisted production
    how: Generating sketches, splitting stems or extending ideas, then editing the result by hand.
try_this:
  - Pick one free tool from this category that works in a way you haven't tried before.
  - Spend ten minutes with it without watching a tutorial, just to feel how it thinks.
  - Make the shortest complete thing you can, even 30 seconds, and export or record it.
  - Make the same idea in your usual tool and compare. Notice what each one pushed you towards.
  - If it's generative, let it run for five minutes and note one moment you'd never have written yourself.
choosing:
  - Ask what it does differently from a standard DAW, and whether that difference is what you want.
  - Check how mature it is, how often it updates, and whether your projects can be exported if it stops being developed.
  - "See how it connects to other tools: audio export, MIDI export, plugin support or sync."
  - For AI tools, read the licence and terms for what you may do with the output.
  - Open-source projects welcome bug reports and ideas; check whether there is an active community.
further:
  - label: Generative music — Wikipedia
    url: https://en.wikipedia.org/wiki/Generative_music
    kind: article
    note: Where the idea came from and the composers and systems behind it.
  - label: Algorithmic composition — Wikipedia
    url: https://en.wikipedia.org/wiki/Algorithmic_composition
    kind: article
    note: The longer history of composing with rules, chance and computers.
  - label: ossia score documentation
    url: https://ossia.io/score-docs/
    kind: docs
    note: How an interactive, branching score works in practice, with examples.
  - label: Zrythm
    url: https://www.zrythm.org/
    kind: tool
    note: An open-source DAW project; its site shows what a young, community-built workstation looks like.
  - label: Chrome Music Lab
    url: https://musiclab.chromeexperiments.com/
    kind: tool
    note: Playful browser experiments that show how unusual interfaces can make music approachable.
  - label: Learning Music (Ableton)
    url: https://learningmusic.ableton.com/
    kind: course
    note: Free lessons on beats, chords and structure that help with any tool in this category.
---

## What this category is

Most DAWs today share the same shape: tracks stacked on a left-to-right **timeline**, a mixer, plugins. This category collects workstations that try something else. Some are young projects still finding their form; others are deliberately unusual. What they share is a different answer to the question "how should someone make music on a computer?"

Think of it as the difference between writing with a word processor and writing on index cards you can shuffle. Both make text, but they lead to different kinds of writing.

## Different shapes of workstation

A classic DAW fixes every sound at a point in time. Experimental workstations often loosen that.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: three panels. Timeline shows clips fixed on lanes with a playhead. Rules shows three loops of different lengths repeating and drifting apart. Branching score shows events A and B, with B branching to C or D depending on a condition, and C looping back to A.">
<rect class="panel" x="20" y="30" width="190" height="200" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="115" y="56" text-anchor="middle">Timeline</text>
<rect class="panel" x="225" y="30" width="190" height="200" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="320" y="56" text-anchor="middle">Rules</text>
<rect class="panel" x="430" y="30" width="190" height="200" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="525" y="56" text-anchor="middle">Branching score</text>
<rect class="acc-fill" x="35" y="80" width="80" height="26" rx="3"/>
<rect class="acc-fill" x="125" y="80" width="70" height="26" rx="3"/>
<rect class="acc-fill" x="35" y="120" width="160" height="26" rx="3"/>
<rect class="acc-fill" x="60" y="160" width="60" height="26" rx="3"/>
<rect class="acc-fill" x="140" y="160" width="55" height="26" rx="3"/>
<line class="acc" x1="100" y1="72" x2="100" y2="196" stroke-width="2" fill="none"/>
<text class="dim" font-size="12" x="115" y="216" text-anchor="middle">fixed, left to right</text>
<rect class="panel" x="240" y="80" width="36" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="280" y="80" width="36" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="320" y="80" width="36" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="360" y="80" width="36" height="26" rx="3" stroke-width="1.5"/>
<rect class="acc-fill" x="240" y="80" width="36" height="26" rx="3"/>
<rect class="panel" x="240" y="120" width="52" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="296" y="120" width="52" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="352" y="120" width="48" height="26" rx="3" stroke-width="1.5"/>
<rect class="acc-fill" x="240" y="120" width="52" height="26" rx="3"/>
<rect class="panel" x="240" y="160" width="72" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="316" y="160" width="72" height="26" rx="3" stroke-width="1.5"/>
<rect class="panel" x="392" y="160" width="8" height="26" rx="3" stroke-width="1.5"/>
<rect class="acc-fill" x="240" y="160" width="72" height="26" rx="3"/>
<text class="dim" font-size="12" x="320" y="216" text-anchor="middle">loops drift apart</text>
<circle class="panel" cx="470" cy="95" r="18" stroke-width="1.5"/>
<text class="ink" font-size="13" x="470" y="100" text-anchor="middle">A</text>
<circle class="panel" cx="540" cy="95" r="18" stroke-width="1.5"/>
<text class="ink" font-size="13" x="540" y="100" text-anchor="middle">B</text>
<circle class="panel" cx="500" cy="170" r="18" stroke-width="1.5"/>
<text class="ink" font-size="13" x="500" y="175" text-anchor="middle">C</text>
<circle class="panel" cx="580" cy="170" r="18" stroke-width="1.5"/>
<text class="ink" font-size="13" x="580" y="175" text-anchor="middle">D</text>
<path class="ink" d="M488 95 H514 M531 111 L509 153 M549 111 L571 153" stroke-width="1.5" fill="none"/>
<path class="ink" d="M514 90 L522 95 L514 100 Z"/>
<text class="acc" font-size="12" x="540" y="140" text-anchor="middle">if</text>
<path class="acc" d="M482 170 C 452 170 448 140 462 116" stroke-width="2" fill="none"/>
<text class="dim" font-size="12" x="525" y="216" text-anchor="middle">waits, branches, repeats</text>
<text class="dim" font-size="12" x="20" y="250">Three ways to organise music in time: fixed, by rules, or by events and conditions.</text>
</svg>
<figcaption>A timeline fixes when things happen; rule-based and branching tools decide it while the music plays.</figcaption>
</figure>

- In a **rule-based** or **generative** tool, you set up processes, such as loops of different lengths, random choices or probabilities, and the music emerges as they run.
- In an **interactive score**, events can wait for a signal, repeat until something happens, or take one of several paths. This suits installations, theatre and games.
- In **chord-first** or **theory-aware** tools, you work with harmony and structure directly, and the tool keeps parts in key.
- In **tiny, game-like studios**, a deliberately small set of sounds and features keeps the focus on finishing ideas.
- In **AI-assisted** tools, a model can generate sketches, split stems or suggest continuations that you then edit.

## Where to start

If you are a total beginner, look for tools in this category marked as beginner-level: small studios with a limited set of sounds, or chord-first tools that keep everything in key. They make it easy to finish something on day one. If you already use a DAW, try one tool that works in a completely different way from yours, such as a branching score or a generative system. Even if you go back to your usual setup, you will often bring one new habit with you.

## A short history

Composers used rules and chance long before computers. In the 1990s, software made generative music easy to share: Brian Eno released *Generative Music 1*, made with the Koan software, as a program that plays differently every time. Phones and tablets later carried generative and app-based records to a wide audience, from Björk's *Biophilia* (2011) to Eno's *Reflection* (2017). Open-source projects kept experimenting with new DAW designs, and from the late 2010s AI models began to appear inside music tools, for example on Holly Herndon's *Proto* (2019).

## Things to keep in mind

- **Young tools change.** Features may move or disappear. Export your work often in standard formats such as WAV and MIDI.
- **Unusual is not harder or easier.** Some experimental tools are the gentlest way in; others expect you to read the manual. Check the level before you start.
- **Use it alongside, not instead.** Many people sketch in an experimental tool and finish in a full DAW.
- **Read the terms for AI tools.** Check what the licence says about using, selling and crediting generated material.
- **Give feedback.** Small teams often fix things quickly when users report problems clearly.
