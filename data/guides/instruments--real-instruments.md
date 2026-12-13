---
path: instruments/real-instruments
title: Real instruments
summary: >-
  Software that sounds and plays like a piano, a violin, a trumpet or a choir. Here is how it is made, from recordings or from physics, and the words you'll meet.
read_min: 8
demos:
  - id: velocity
    caption: >-
      Play the hit from soft to hard, first without layers, then with them. Without layers, a soft note is just a quieter loud note; with layers, it changes colour too. Then switch on round robin and listen to repeats stop sounding identical.
  - id: pluck
    caption: >-
      This string is not a recording: it is calculated as you play. Turn damping and brightness and hear it go from a nylon-like pluck to a bright, ringing one.
key_terms:
  - term: Sample library
    plain: A large set of recordings of a real instrument, note by note and in many playing styles, packed so a player plugin can use them.
  - term: Physical modelling
    plain: Making the sound by calculating how the instrument vibrates (a string, a tube, a reed) instead of playing back recordings.
  - term: Velocity layers
    plain: Separate recordings of the same note played softly, medium and hard. How hard you press a key picks the layer.
  - term: Round robin
    plain: Several recordings of the same note at the same strength, used in turn so fast repeats don't sound like a machine gun.
  - term: Articulation
    plain: A way of playing a note, such as long and bowed, short and detached, or plucked. Libraries record each one separately.
  - term: Keyswitch
    plain: A key outside the instrument's playing range (often very low) that changes the articulation instead of playing a note.
  - term: Mic positions
    plain: Recordings of the same performance from close, mid-room and far away. Mixing them sets how near or distant the instrument sounds.
benefits:
  - title: An orchestra on a laptop
    text: You can write for strings, brass, choir or a concert grand without hiring players or a hall.
  - title: Mock-ups before a session
    text: Composers sketch parts with virtual instruments, then hand them to real players, or keep them when the budget is small.
  - title: Instruments you don't play
    text: A keyboard can stand in for a cello, a flute or a set of marimbas, so you can try ideas outside your own instrument.
  - title: Rare and fragile instruments
    text: Old organs, tape keyboards and historical pianos that few people could ever reach are recorded or modelled.
famous:
  - artist: The Beatles
    song: Strawberry Fields Forever
    year: 1967
    what: >-
      The flute-like intro is a Mellotron, a 1960s keyboard that played back a strip of tape recorded from a real instrument for every key: sampling before computers.
    source: https://en.wikipedia.org/wiki/Strawberry_Fields_Forever
  - artist: The Moody Blues
    song: Nights in White Satin
    year: 1967
    what: >-
      Mike Pinder's string sounds come from a Mellotron, not an orchestra. Listen for the slightly wobbly, tape-like sustain of the long chords.
    source: https://en.wikipedia.org/wiki/Nights_in_White_Satin
  - artist: The Beatles
    song: Eleanor Rigby
    year: 1966
    what: >-
      The opposite case: a real octet of four violins, two violas and two cellos, arranged by George Martin. Close miking makes the short, driving bow strokes sound hard and dry.
    source: https://en.wikipedia.org/wiki/Eleanor_Rigby
  - artist: 10cc
    song: I'm Not in Love
    year: 1975
    what: >-
      The soft "ahhh" choir behind the whole song is the band's own voices, recorded many times on every note of the scale and played back from tape loops: a hand-made sample library.
    source: https://en.wikipedia.org/wiki/I%27m_Not_in_Love
  - artist: The Verve
    song: Bitter Sweet Symphony
    year: 1997
    what: >-
      The looping string riff is built on a sample of an orchestral recording by the Andrew Oldham Orchestra, with new strings added on top.
    source: https://en.wikipedia.org/wiki/Bitter_Sweet_Symphony
genres:
  - name: Film, TV and game music
    how: Orchestral libraries carry most scores before, and often instead of, a live recording.
  - name: Singer-songwriter and pop
    how: Sampled pianos, electric pianos and string pads support the voice.
  - name: Lo-fi and hip hop
    how: Dusty pianos, Rhodes chords and short orchestral phrases, often filtered and sampled again.
  - name: Ambient and neo-classical
    how: Soft felt pianos, slow string swells and choirs with long, gentle attacks.
  - name: Worship and theatre
    how: Organs, pianos and choirs stand in for, or double, live players.
try_this:
  - Open the free piano or string instrument that came with your DAW and play one key softly, then hard. Listen for the colour change, not just the volume.
  - Hold a chord on a string patch and move the mod wheel slowly (CC1, the usual "dynamics" control). The strings should swell from soft to loud.
  - Look for a short articulation (staccato or spiccato) and a long one (sustain or legato). Write a simple four-bar part using both.
  - Play the same note fast eight times. If it sounds robotic, look for a round-robin or "variations" setting and turn it on.
  - Add a little reverb on a send. Real instruments are almost always heard in a room, so a dry library can sound like it's in a cupboard.
choosing:
  - Start with the subcategory you need (keys, strings, winds, percussion or voices), then decide between sampled and modelled.
  - Check the size on disk and how much memory it needs. Big orchestral libraries can need hundreds of gigabytes.
  - Check which player it runs in. Some need a separate free player plugin, others have their own.
  - Look at how articulations are switched (keyswitches, separate patches or MIDI channels) and whether it suits the way you write.
  - Listen to demos played dry and exposed, not only in a full mix, to hear what the instrument really does.
further:
  - label: Sample-based synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Sample-based_synthesis
    kind: article
    note: How playing back recordings became a standard way of making instruments, from tape to ROM to disk streaming.
  - label: Physical modelling synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Physical_modelling_synthesis
    kind: article
    note: The other approach, sound calculated from the physics of strings, tubes and membranes.
  - label: Mellotron — Wikipedia
    url: https://en.wikipedia.org/wiki/Mellotron
    kind: article
    note: The 1960s tape keyboard that first put recorded flutes, strings and choirs under a player's fingers.
  - label: University of Iowa Musical Instrument Samples
    url: https://theremin.music.uiowa.edu/MIS.html
    kind: tool
    note: Free single-note recordings of orchestral instruments, useful to hear what a sample library starts from.
  - label: Philharmonia Orchestra sound samples
    url: https://philharmonia.co.uk/resources/sound-samples/
    kind: tool
    note: A free set of short recordings of every orchestral instrument in many articulations.
  - label: Orchestration Online (YouTube)
    url: https://www.youtube.com/@OrchestrationOnline
    kind: video
    note: Thomas Goss's channel on writing for real orchestral instruments, including with sample libraries.
---

## What it is

The instruments in this category try to sound and behave like something you could walk up to and touch: a grand piano, a Hammond organ, a string section, a saxophone, a choir. You play them from a MIDI keyboard or draw notes in your DAW, and they answer with the sound of the real thing.

There are two ways to get there. A **sampled** instrument plays back recordings. A **modelled** instrument calculates the sound in real time from a description of how the instrument works. Many modern instruments mix the two.

## Sampling: an instrument made of recordings

A sample library is built in a studio or a concert hall. Players record every note, often every few semitones at least, at several strengths, in several styles, from several microphone positions. A **player** plugin then picks the right recording each time you press a key.

Three ideas make recordings feel alive:

- **Velocity layers.** A soft piano note is not just a quiet loud note; it is darker and rounder. So each note is recorded at several strengths, and how hard you play chooses the layer.
- **Round robin.** Play the same recording twice in a row and your ear spots the copy. Libraries record a few takes of each note and rotate through them.
- **Articulations.** A violin can play long, short, plucked, trembling or sliding. Each is a separate set of recordings, and you switch between them with **keyswitches** (keys outside the playing range), separate patches, or MIDI controllers.

<figure class="g-fig">
<svg viewBox="0 0 640 270" role="img" aria-label="Diagram: one sampled note split into three velocity layers, soft, medium and hard, along a velocity axis from 1 to 127. Each layer holds three recorded takes, A, B and C, used in turn as round robin. The medium layer's take B is highlighted as the one that plays now.">
<rect class="panel" x="40" y="30" width="176" height="150" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="128" y="54" text-anchor="middle">Soft layer (pp)</text>
<rect class="panel" x="64" y="70" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="128" y="87" text-anchor="middle">take A</text>
<rect class="panel" x="64" y="102" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="128" y="119" text-anchor="middle">take B</text>
<rect class="panel" x="64" y="134" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="128" y="151" text-anchor="middle">take C</text>
<rect class="panel" x="232" y="30" width="176" height="150" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="320" y="54" text-anchor="middle">Medium layer (mf)</text>
<rect class="panel" x="256" y="70" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="320" y="87" text-anchor="middle">take A</text>
<rect class="acc-fill" x="256" y="102" width="128" height="24" rx="4"/>
<rect class="acc" x="256" y="102" width="128" height="24" rx="4" fill="none" stroke-width="2"/>
<text class="acc" font-size="12" x="320" y="119" text-anchor="middle">take B plays now</text>
<rect class="panel" x="256" y="134" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="320" y="151" text-anchor="middle">take C</text>
<rect class="panel" x="424" y="30" width="176" height="150" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="512" y="54" text-anchor="middle">Hard layer (ff)</text>
<rect class="panel" x="448" y="70" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="512" y="87" text-anchor="middle">take A</text>
<rect class="panel" x="448" y="102" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="512" y="119" text-anchor="middle">take B</text>
<rect class="panel" x="448" y="134" width="128" height="24" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="512" y="151" text-anchor="middle">take C</text>
<line class="ink" x1="40" y1="206" x2="592" y2="206" stroke-width="2"/>
<polygon class="ink" points="600,206 591,201 591,211"/>
<line class="dim" x1="224" y1="198" x2="224" y2="214" stroke-width="1.5"/>
<line class="dim" x1="416" y1="198" x2="416" y2="214" stroke-width="1.5"/>
<text class="dim" font-size="12" x="40" y="232">1 (softest)</text>
<text class="dim" font-size="12" x="600" y="232" text-anchor="end">127 (hardest)</text>
<text class="ink" font-size="13" x="320" y="232" text-anchor="middle">How hard you play (velocity)</text>
<text class="dim" font-size="12" x="320" y="256" text-anchor="middle">Up and down inside a layer: round robin, a different take each time</text>
</svg>
<figcaption>Velocity picks the layer (left to right); round robin rotates through the takes inside it, so no two repeats are identical.</figcaption>
</figure>

The cost of all this realism is size. A detailed piano can be tens of gigabytes, and a full orchestra hundreds, streamed from a fast drive as you play.

## Modelling: an instrument made of physics

A modelled instrument has no recordings, or only very small ones. It simulates the parts: a hammer hitting a string, a bow dragging across it, air pushing through a reed. Because the sound is calculated, every note can be slightly different, and changes between notes can be smooth: a modelled saxophone can slide, growl and swell under your breath or mod wheel. Modelled instruments are usually small on disk and quick to load. The trade-off is that they can sound less like one particular famous instrument in one particular room.

## The subcategories

- **Keys**: acoustic pianos, electric pianos such as the Rhodes and Wurlitzer, organs, the Clavinet and tape keyboards like the Mellotron.
- **Strings**: orchestral sections and solo strings, harps, guitars and basses.
- **Winds**: woodwinds (flute, clarinet, oboe, bassoon, saxophone) and brass (trumpet, horn, trombone, tuba).
- **Percussion**: tuned mallets, timpani, orchestral and hand percussion. Drum kits live in the Drums & percussion category.
- **Voices**: choirs that sing vowels or words, and vocal synthesizers that sing the lyrics you type.

## A short history

The Mellotron, first sold in 1963, played a length of tape for each key, recorded from real flutes, strings and choirs. Digital samplers such as the Fairlight CMI (1979) moved recordings into memory, and by the 2000s computers could stream whole orchestras from disk. Physical modelling grew in parallel from research in the 1970s and 80s, such as the Karplus–Strong plucked-string method (1983), and reached players in hardware and later in software.

## Common mistakes

- **Every note at the same velocity.** Real players never do this. Vary it, even slightly.
- **Forgetting the controllers.** For strings, winds and voices, the mod wheel or expression (CC11) often carries the phrasing. Draw or record it.
- **Writing what no player could play.** A flute can't hold one note for two minutes without breathing; a violin section can't play like a piano. Learn the instrument's range and habits.
- **Too dry, or too much reverb.** Choose mic positions first, then add only the room the track needs.
