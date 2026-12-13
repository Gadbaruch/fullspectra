---
path: utilities/midi-tools
title: MIDI tools
summary: >-
  MIDI tools work on notes rather than sound: arpeggiators, chord helpers, sequencers and generators that
  turn a few keys, a click or a rule into melodies, chords and patterns for any instrument.
read_min: 7
demos:
  - id: arp
    caption: >-
      Pick a chord, then change the pattern (up, down, up-down, random) and the rate. The chord never changes,
      but the music does; that's what an arpeggiator adds.
  - id: chords
    caption: >-
      Choose a key and play an I–V–vi–IV progression. Chord helpers work like this: they keep you in the key
      while you try out sequences of chords.
key_terms:
  - term: MIDI
    plain: >-
      A standard way for instruments and computers to send musical instructions (which note, how hard, how
      long). It contains no sound; a synth or sampler turns it into sound.
  - term: Arpeggiator
    plain: Plays the notes of a held chord one after another in a pattern, at a set speed.
  - term: Sequencer
    plain: A tool that plays back a stored series of notes, often as a looping pattern of steps.
  - term: Scale and key
    plain: >-
      The set of notes a piece mainly uses (for example C major). Many tools can lock notes to a scale so
      nothing sounds "wrong".
  - term: Chord progression
    plain: A sequence of chords, such as the four-chord loop behind countless pop songs.
  - term: Velocity
    plain: How hard a note is played, from 1 to 127; often changes volume and brightness.
  - term: MIDI effect
    plain: A plugin that changes notes before they reach an instrument, the way an audio effect changes sound after it.
benefits:
  - title: Ideas from very little
    text: >-
      Hold one chord and an arpeggiator gives you a moving part; press one key and a chord tool plays a full chord.
  - title: Helps with music theory
    text: >-
      Chord and scale helpers show which notes and chords belong together, so you can write before you've
      learned all the theory.
  - title: Patterns humans find hard to play
    text: >-
      Very fast, very even or very long patterns are easy for a sequencer and hard for hands.
  - title: Happy accidents
    text: >-
      Randomness and probability settings produce variations you wouldn't have written, which you can keep or discard.
famous:
  - artist: Donna Summer
    song: I Feel Love
    year: 1977
    what: >-
      Giorgio Moroder programmed the parts on a sequencer driving a Moog synthesiser, locked to the tape with
      a click track. The pulsing bassline, with each note echoed between left and right, runs through the whole song.
    source: https://en.wikipedia.org/wiki/I_Feel_Love
  - artist: Duran Duran
    song: Rio
    year: 1982
    what: >-
      The bubbling synth pattern in the intro comes from the arpeggiator of Nick Rhodes's Roland Jupiter-4.
    source: https://en.wikipedia.org/wiki/Roland_Jupiter-4
  - artist: Whodini
    song: Magic's Wand
    year: 1982
    what: >-
      Thomas Dolby's fast arpeggiated lead, played on a Roland Jupiter-4, is the hook of this early hip-hop
      single. Listen to the rapid, cycling notes over the beat.
    source: https://en.wikipedia.org/wiki/Roland_Jupiter-4
  - artist: Brian Eno
    song: Generative Music 1
    year: 1996
    what: >-
      Released as pieces for SSEYO's Koan software, which generated the music anew each time it played, so no
      two listens were the same.
    source: https://en.wikipedia.org/wiki/Generative_music
genres:
  - name: Trance and synth-pop
    how: Fast arpeggiated synths outline the chords and drive the rhythm.
  - name: Techno and acid
    how: Step sequencers loop short patterns while the producer tweaks sound and note probability live.
  - name: Film and game scores
    how: Chord and arpeggio tools help sketch ideas quickly; generative tools make music that changes with play.
  - name: Ambient and generative music
    how: Rules and random choices create long pieces that never repeat exactly.
  - name: Pop and hip-hop production
    how: Chord helpers and melody generators help producers sketch progressions and hooks before refining them.
try_this:
  - Create a MIDI track with any synth or piano instrument in your DAW.
  - Add your DAW's built-in arpeggiator (it's usually among the MIDI effects) in front of the instrument.
  - Hold a simple chord (C, E and G together) and listen. Change the pattern, then the rate (1/8, 1/16).
  - Increase the octave range to 2 and notice how the pattern climbs higher before it repeats.
  - Record a few bars, then switch the arpeggiator off and look at the notes it wrote; you can now edit them by hand.
choosing:
  - Check that it works as a MIDI plugin in your DAW; some DAWs handle MIDI effects differently, and a standalone app may need virtual MIDI routing.
  - Decide whether you want help with harmony (chords, scales), rhythm (sequencers, arpeggiators) or ideas (generators).
  - Look for scale lock and the option to drag results into your DAW as editable MIDI clips.
  - Randomness is more useful when you can control how much and keep the results you like.
  - If you play live, see whether it follows your DAW's tempo and responds to a controller.
further:
  - label: Arpeggiator — Wikipedia
    url: https://en.wikipedia.org/wiki/Arpeggiator
    kind: article
    note: "What arpeggiators do and the usual controls: pattern, rate and range."
  - label: Music sequencer — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_sequencer
    kind: article
    note: From analogue step sequencers to software, with a timeline of the main machines.
  - label: Learning Music — Ableton
    url: https://learningmusic.ableton.com
    kind: course
    note: A free browser course on beats, chords, melodies and basslines; good for understanding what MIDI tools generate.
  - label: Learning Synths — Ableton
    url: https://learningsynths.ableton.com
    kind: course
    note: A free interactive course on synths, including how notes and envelopes become sound.
  - label: Generative music — Wikipedia
    url: https://en.wikipedia.org/wiki/Generative_music
    kind: article
    note: The idea of music made by rules and systems, from Eno's tape loops to software.
  - label: MIDI 2.0 — MIDI Association
    url: https://midi.org/midi-2-0
    kind: docs
    note: What the 2020 update to MIDI adds, from the body that maintains the standard.
  - label: Chord progression — Wikipedia
    url: https://en.wikipedia.org/wiki/Chord_progression
    kind: article
    note: How chords follow each other, with common progressions and their names.
---

## What it is

MIDI tools work on the *notes* of your music rather than its sound. MIDI is a set of instructions: play this note, this hard, for this long. A synth or sampler turns those instructions into sound. MIDI tools sit before the instrument and create, change or rearrange the instructions.

A helpful comparison is a player piano roll. The roll doesn't make sound; it tells the piano what to play. MIDI tools write, rewrite or punch new holes in the roll.

## How it works

You place a MIDI tool on an instrument track, in front of the instrument. Notes from your keyboard or from a MIDI clip go into the tool, and new notes come out. An arpeggiator, for example, takes the chord you hold and plays its notes one after another, in time with your project. A chord tool does the reverse: you press one key and it sends three or four notes.

<figure class="g-fig">
<svg viewBox="0 0 640 250" role="img" aria-label="Diagram: on the left, a held chord of C, E and G shown as three notes at the same time. It passes through an arpeggiator set to up at one-sixteenth notes. On the right, the same three notes are played one after another in a rising, repeating pattern over time.">
<text class="ink" font-size="14" x="100" y="28" text-anchor="middle">You hold a chord</text>
<text class="ink" font-size="14" x="510" y="28" text-anchor="middle">It plays them one by one</text>
<rect class="panel" x="20" y="40" width="160" height="170" rx="8" stroke-width="1.5"/>
<text class="dim" font-size="13" x="32" y="105">G</text>
<text class="dim" font-size="13" x="32" y="135">E</text>
<text class="dim" font-size="13" x="32" y="165">C</text>
<rect class="acc" x="52" y="90" width="112" height="20" rx="3"/>
<rect class="acc" x="52" y="120" width="112" height="20" rx="3"/>
<rect class="acc" x="52" y="150" width="112" height="20" rx="3"/>
<line class="ink" x1="180" y1="125" x2="200" y2="125" stroke-width="2"/>
<path class="ink" d="M210,125 L200,120 L200,130 Z"/>
<rect class="acc-fill" x="210" y="90" width="150" height="70" rx="8"/>
<rect class="acc" fill="none" x="210" y="90" width="150" height="70" rx="8" stroke-width="2"/>
<text class="ink" font-size="14" x="285" y="120" text-anchor="middle">Arpeggiator</text>
<text class="dim" font-size="13" x="285" y="143" text-anchor="middle">up, 1/16 notes</text>
<line class="ink" x1="360" y1="125" x2="390" y2="125" stroke-width="2"/>
<path class="ink" d="M400,125 L390,120 L390,130 Z"/>
<rect class="panel" x="400" y="40" width="220" height="170" rx="8" stroke-width="1.5"/>
<rect class="acc" x="410" y="150" width="22" height="20" rx="3"/>
<rect class="acc" x="436" y="120" width="22" height="20" rx="3"/>
<rect class="acc" x="462" y="90" width="22" height="20" rx="3"/>
<rect class="acc" x="488" y="150" width="22" height="20" rx="3"/>
<rect class="acc" x="514" y="120" width="22" height="20" rx="3"/>
<rect class="acc" x="540" y="90" width="22" height="20" rx="3"/>
<rect class="acc" x="566" y="150" width="22" height="20" rx="3"/>
<rect class="acc" x="592" y="120" width="22" height="20" rx="3"/>
<line class="dim" x1="410" y1="184" x2="610" y2="184" stroke-width="1.5"/>
<text class="dim" font-size="12" x="610" y="201" text-anchor="end">time →</text>
<text class="dim" font-size="13" x="320" y="236" text-anchor="middle">One held chord becomes a moving pattern in time</text>
</svg>
<figcaption>The arpeggiator doesn't add new notes, it spreads the chord you hold across time.</figcaption>
</figure>

## The main kinds

- **Arpeggiators**: turn held chords into patterns (up, down, up-down, random), with rate, gate (note length) and octave range.
- **Chord tools**: play full chords from single keys, suggest progressions in a key, or show which chords fit together.
- **Step and pattern sequencers**: loop a series of notes in a grid of steps, often with probability, ratchets (repeats) and per-step settings.
- **Generators**: create melodies, basslines or whole parts from rules, randomness or machine learning.
- **Utilities**: transpose, scale lock, note filters, MIDI monitors, and tools that convert singing or audio into MIDI.

## Notes you can still change

The big advantage of working with MIDI is that nothing is fixed. If an arpeggiator plays a pattern you like, you can record its output as a MIDI clip and then edit single notes: move one, delete another, make the last note longer. You can also swap the instrument at any time, so the same pattern can be tried on a piano, a pluck and a pad in a few seconds.

Most tools also follow your DAW's tempo. Change the song's speed and the arpeggio or sequence speeds up with it, staying locked to the beat. Settings such as **swing** (delaying every second note slightly) and **gate** (how long each note is held) change the feel more than you might expect, so try them early.

## A short history

Sequencers came first: analogue step sequencers in the 1960s and 70s drove modular synths, and Giorgio Moroder used one for Donna Summer's "I Feel Love" (1977). Arpeggiators were built into polyphonic synths from the late 1970s, and their bubbling patterns became a sound of early-1980s pop, as on Duran Duran's "Rio". MIDI arrived in 1983 and let any keyboard, computer and sound module share notes. Software followed: in 1996 Brian Eno released *Generative Music 1* for SSEYO's Koan software, and today arpeggiators, chord helpers and pattern generators are standard parts of most DAWs.

## Common mistakes

- **Letting the tool write everything.** Generated parts can sound generic. Use them as a sketch, then change notes, timing and velocity.
- **Even velocity everywhere.** All notes at the same strength sound mechanical. Vary velocity or let the tool add some.
- **Scale lock forever.** Locking to a scale stops "wrong" notes, but also the interesting ones. Turn it off now and then.
- **Too busy.** A fast arpeggio fills a lot of space. Give it room in the mix by simplifying other parts.
