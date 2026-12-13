---
path: instruments/drums-percussion/drum-kits
title: Drum kits
summary: >-
  Virtual drum kits are real drummers and real drums, recorded hit by hit. Here is how they're built, how a drummer actually plays, and how to program parts that groove.
read_min: 8
demos:
  - id: drum-machine
    caption: >-
      Load the breakbeat pattern and press play. Remove the extra kicks one at a time and hear the groove get simpler; add swing and hear it relax.
    params: { preset: breakbeat }
  - id: velocity
    caption: >-
      Play soft to hard with layers off, then on, then with round robin. A detailed virtual snare changes tone with every strength, and never repeats the exact same recording twice in a row.
key_terms:
  - term: Close, overhead and room mics
    plain: Close mics sit right on each drum; overheads hang above the kit to catch the cymbals and the whole picture; room mics capture the space. Virtual kits let you mix all three.
  - term: Bleed
    plain: Each mic also hears the other drums. Real kits have it; many virtual kits let you keep it for realism or turn it down for control.
  - term: Groove library
    plain: MIDI patterns played by real drummers, included with the kit. You drag them into your song and edit them.
  - term: Ghost note
    plain: A very soft snare hit between the main beats. You feel it more than hear it, and it makes a groove sound played.
  - term: Fill
    plain: A short burst, often around the toms, that leads into a new section of the song.
  - term: Hi-hat openness
    plain: How far the hi-hat cymbals are apart, from tight "tick" to loose "sizzle". Many kits record several stages and use a pedal controller.
  - term: Drum map
    plain: Which MIDI note triggers which drum. Many kits follow General MIDI (kick on 36, snare on 38, closed hat on 42).
benefits:
  - title: Real drums without a studio
    text: Recording an acoustic kit well needs a big room, many mics and a drummer. A virtual kit gives you that in a plugin.
  - title: Fully editable parts
    text: Every hit is MIDI, so you can change the pattern, the tempo or the whole kit after the fact.
  - title: Many kits and rooms
    text: Swap from a dry 1970s funk kit to a huge arena rock kit without changing the notes.
  - title: Learn how drummers think
    text: Included grooves show you real patterns, fills and dynamics to study and adapt.
famous:
  - artist: Led Zeppelin
    song: When the Levee Breaks
    year: 1971
    what: >-
      John Bonham's kit recorded in the lobby of Headley Grange with two mics hung above a stairwell. The slow, booming beat is the sound of the room as much as the drums.
    source: https://en.wikipedia.org/wiki/When_the_Levee_Breaks
  - artist: James Brown
    song: Funky Drummer
    year: 1970
    what: >-
      Clyde Stubblefield's eight-bar drum break: busy kick and snare ghost notes around a steady hi-hat. One of the most sampled grooves ever.
    source: https://en.wikipedia.org/wiki/Funky_Drummer
  - artist: Toto
    song: Rosanna
    year: 1982
    what: >-
      Jeff Porcaro's half-time shuffle: a bouncing triplet feel with ghost notes on the snare between the backbeats. Drummers still study it.
    source: https://en.wikipedia.org/wiki/Rosanna_(song)
  - artist: Phil Collins
    song: In the Air Tonight
    year: 1981
    what: >-
      The real drums don't enter until late in the song, with a tom fill whose huge, sharply cut-off sound comes from gated reverb.
    source: https://en.wikipedia.org/wiki/In_the_Air_Tonight
genres:
  - name: Rock and indie
    how: Big room sound, crash cymbals on section changes, tom fills.
  - name: Metal
    how: Tight, punchy close mics, fast double-kick patterns and heavy layering.
  - name: Funk and soul
    how: Dry kits, busy hi-hats and lots of ghost notes on the snare.
  - name: Pop
    how: Clean, controlled kits, often mixed with electronic sounds.
  - name: Jazz
    how: Brushes and ride cymbal patterns, played softly with lots of dynamics.
try_this:
  - Load a free acoustic kit and play a basic beat. Kick on 1 and 3, snare on 2 and 4, closed hi-hat on every eighth note.
  - Make the hi-hats on the beat louder than the ones between (around velocity 100 and 70). Already more human.
  - Add a ghost note on the snare just before beat 4, at a very low velocity (20–40).
  - At the end of bar 4, replace the last beat with a short fill on the toms, and start bar 5 with a crash cymbal together with the kick.
  - Switch the chorus from closed hi-hat to the ride cymbal, or to a half-open hat. The section will feel bigger.
  - Open the kit's mixer and solo the room mics. Then bring them in slowly under the close mics.
choosing:
  - Listen to the kits included. Each is recorded in a specific room with a specific style in mind (vintage, rock, metal, jazz).
  - Check the groove library. It is the quickest way to get realistic parts if you don't play drums.
  - If you have an electronic drum kit, check that the plugin maps its pads and hi-hat pedal well.
  - Look at the mixer, the effects included and whether you can send each drum to its own track.
  - Check disk size. Detailed multi-mic kits can need tens of gigabytes.
further:
  - label: Drum kit — Wikipedia
    url: https://en.wikipedia.org/wiki/Drum_kit
    kind: article
    note: The pieces of a kit, the common setups and how it evolved.
  - label: Ghost note — Wikipedia
    url: https://en.wikipedia.org/wiki/Ghost_note
    kind: article
    note: What ghost notes are on drums and other instruments, with examples.
  - label: Recording Drums — Sound On Sound
    url: https://www.soundonsound.com/techniques/recording-drums
    kind: article
    note: How engineers mic a real kit; the same choices appear in a virtual kit's mixer.
  - label: Learning Music (Ableton) — Beats
    url: https://learningmusic.ableton.com/make-beats/make-beats.html
    kind: course
    note: A free, hands-on browser lesson on kicks, snares, hats and common beat patterns.
  - label: Gated reverb — Wikipedia
    url: https://en.wikipedia.org/wiki/Gated_reverb
    kind: article
    note: The 1980s drum sound, how it was made and where you hear it.
---

## What it is

A virtual drum kit is a recording of a real kit, captured so you can play it from MIDI. A team records each drum and cymbal hundreds or thousands of times: at every strength from a feather touch to a full smash, with several takes of each, and with every microphone in the room recording at once. When you trigger a snare, the plugin picks the right strength, a fresh take, and mixes the close mic, overheads and room the way you set them.

Most kits are acoustic, but you'll also find recorded electronic and vintage drum machine kits.

## The kit and the drummer

A standard kit has a **kick** (bass drum, played with a foot pedal), a **snare** (the sharp crack), a **hi-hat** (two cymbals opened and closed with the other foot), **toms** (tuned drums for fills), a **ride** cymbal (for steady patterns) and one or more **crash** cymbals (for accents).

The most useful thing to remember: a drummer has two hands and two feet. One hand usually keeps time on the hats or ride, the other plays the snare; the right foot plays the kick and the left works the hi-hat. So a real drummer can't hit the hi-hat, snare and two toms at the same moment. Parts that obey this sound real.

<figure class="g-fig">
<svg viewBox="0 0 640 220" role="img" aria-label="Diagram: one bar of a basic rock beat on a sixteen-step grid. The hi-hat plays every eighth note, louder on the beats and softer between. The snare plays loud backbeats on 2 and 4, with two very soft ghost notes. The kick plays on 1, 3 and the and of 3. Dot size shows how hard each hit is.">
<text class="dim" font-size="12" x="20" y="24">Dot size = how hard the hit is. Tiny dots are ghost notes.</text>
<line class="dim" x1="110" y1="40" x2="110" y2="180" stroke-width="1.5"/>
<line class="dim" x1="234" y1="40" x2="234" y2="180" stroke-width="1.5"/>
<line class="dim" x1="358" y1="40" x2="358" y2="180" stroke-width="1.5"/>
<line class="dim" x1="482" y1="40" x2="482" y2="180" stroke-width="1.5"/>
<line class="dim" x1="606" y1="40" x2="606" y2="180" stroke-width="1.5"/>
<text class="ink" font-size="13" x="20" y="65">Hi-hat</text>
<circle class="ink" cx="125" cy="60" r="9"/>
<circle class="ink" cx="187" cy="60" r="6"/>
<circle class="ink" cx="249" cy="60" r="9"/>
<circle class="ink" cx="311" cy="60" r="6"/>
<circle class="ink" cx="373" cy="60" r="9"/>
<circle class="ink" cx="435" cy="60" r="6"/>
<circle class="ink" cx="497" cy="60" r="9"/>
<circle class="ink" cx="559" cy="60" r="6"/>
<text class="ink" font-size="13" x="20" y="115">Snare</text>
<circle class="acc" cx="249" cy="110" r="10"/>
<circle class="acc" cx="342" cy="110" r="4"/>
<circle class="acc" cx="497" cy="110" r="10"/>
<circle class="acc" cx="590" cy="110" r="4"/>
<text class="ink" font-size="13" x="20" y="165">Kick</text>
<circle class="ink" cx="125" cy="160" r="10"/>
<circle class="ink" cx="373" cy="160" r="10"/>
<circle class="ink" cx="435" cy="160" r="8"/>
<text class="ink" font-size="13" x="125" y="204" text-anchor="middle">1</text>
<text class="dim" font-size="12" x="156" y="204" text-anchor="middle">e</text>
<text class="dim" font-size="12" x="187" y="204" text-anchor="middle">&amp;</text>
<text class="dim" font-size="12" x="218" y="204" text-anchor="middle">a</text>
<text class="ink" font-size="13" x="249" y="204" text-anchor="middle">2</text>
<text class="dim" font-size="12" x="280" y="204" text-anchor="middle">e</text>
<text class="dim" font-size="12" x="311" y="204" text-anchor="middle">&amp;</text>
<text class="dim" font-size="12" x="342" y="204" text-anchor="middle">a</text>
<text class="ink" font-size="13" x="373" y="204" text-anchor="middle">3</text>
<text class="dim" font-size="12" x="404" y="204" text-anchor="middle">e</text>
<text class="dim" font-size="12" x="435" y="204" text-anchor="middle">&amp;</text>
<text class="dim" font-size="12" x="466" y="204" text-anchor="middle">a</text>
<text class="ink" font-size="13" x="497" y="204" text-anchor="middle">4</text>
<text class="dim" font-size="12" x="528" y="204" text-anchor="middle">e</text>
<text class="dim" font-size="12" x="559" y="204" text-anchor="middle">&amp;</text>
<text class="dim" font-size="12" x="590" y="204" text-anchor="middle">a</text>
</svg>
<figcaption>A basic rock beat. The backbeat (snare on 2 and 4), uneven hi-hats and tiny ghost notes are what make it feel played.</figcaption>
</figure>

## Programming parts that sound played

- **Vary the velocity.** Hi-hats are rarely all the same strength. Accent the beats, play the in-betweens softer.
- **Use ghost notes.** Very soft snare hits between the backbeats add groove, especially in funk, soul and R&B.
- **Mark the sections.** Drummers play a fill at the end of a section and a crash with the kick on the first beat of the next.
- **Change the timekeeper.** Closed hi-hat for the verse, ride or open hat for the chorus. It lifts the energy without adding notes.
- **Watch the hi-hat.** An open hat keeps ringing until the drummer closes it with the pedal. Most kits do this automatically when the next closed hat plays.
- **Leave timing a little loose.** Perfect quantisation can sound stiff. Record yourself tapping the part, or use the kit's grooves, which keep the drummer's feel.

## Mixing a virtual kit

Most kits open with a mixer. **Close mics** give punch and detail; **overheads** give the cymbals and the overall picture; **room mics** give size. Start with the overheads, add close mics for punch, then the room to taste. Sending each drum to its own track lets you EQ and compress them separately, just as an engineer would with a real kit.

## A short history

Drummers were first replaced by drum machines, not samples of drummers. Sampling drum machines in the 1980s, such as the Linn LM-1 (1980), used short recordings of real drums. As computers grew, software drum instruments in the late 1990s and 2000s began to record whole kits from many microphones, in many velocity layers, with playable groove libraries.

## Common mistakes

- **Machine-gun hits.** The same velocity every time, or round robin turned off.
- **Impossible parts.** Three hands at once, or a crash on every bar.
- **No fills, no dynamics.** Songs need the drums to grow and fall with them.
- **Too much room.** Room mics sound big on their own, but it can swamp a busy mix.
