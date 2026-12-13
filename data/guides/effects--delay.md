---
path: effects/delay
title: Delay
summary: >-
  Delay records a sound and plays it back a moment later, once or many times: from a quick slap behind a voice to echoes that repeat in time with the song.
read_min: 7
demos:
  - id: delay
    caption: >-
      Press play and raise Mix. Switch the time to dotted 1/8 and listen to the echoes fall between the notes. Then turn up Feedback and hear the repeats stack up, and turn on the tape-style filtering to hear each one get darker.
    params: { source: keys }
key_terms:
  - term: Delay time
    plain: The gap between the original sound and its echo, in milliseconds or in note values such as 1/4 or 1/8.
  - term: Feedback
    plain: How much of each echo is sent back in to make another echo. Low gives one or two repeats; high gives a long trail.
  - term: Mix (dry / wet)
    plain: The balance between your original sound (dry) and the echoes (wet).
  - term: Tempo sync
    plain: Locks the delay time to your song's tempo, so echoes land on the beat.
  - term: Dotted 1/8
    plain: An echo three sixteenth notes after the original. It falls between the beats and makes a rolling, galloping rhythm.
  - term: Slapback
    plain: A single, quick echo (roughly 60–150 ms) that thickens a voice or guitar; the classic 1950s rock 'n' roll sound.
  - term: Ping-pong
    plain: Echoes that bounce between the left and right speakers.
benefits:
  - title: Adds space without blur
    text: Unlike reverb, a few clear echoes can make a vocal feel bigger while keeping the words sharp.
  - title: Creates rhythm
    text: Tempo-synced echoes add extra notes that weren't played, turning a simple part into a moving pattern.
  - title: Thickens a sound
    text: A very short delay doubles a voice or guitar, as if it were played twice.
  - title: Fills the gaps
    text: Echoes at the end of a phrase carry it into the silence before the next one.
famous:
  - artist: Dub reggae
    song: Echo as an instrument
    year: 1970s
    what: >-
      Jamaican engineers like King Tubby, Lee "Scratch" Perry and Scientist took reggae tracks apart and rebuilt them with echo and reverb. They treated the mixing desk as an instrument, and the Roland Space Echo was widely used for the delays. Listen for a single word or snare hit that repeats and fades away into the mix.
    source: https://en.wikipedia.org/wiki/Dub_music
    search: king tubby dub mix
  - artist: Elvis Presley
    song: Blue Moon of Kentucky
    year: 1954
    what: >-
      Sam Phillips's "slapback echo" at Sun Records, made with two tape machines. Listen to the quick double hit on Elvis's voice and the guitar.
    source: https://en.wikipedia.org/wiki/Delay_(audio_effect)
  - artist: Queen
    song: Brighton Rock
    year: 1974
    what: >-
      In Brian May's long guitar solo, echoes of his own playing come back and form harmonies and counter-melodies with what he plays next.
    source: https://en.wikipedia.org/wiki/Brighton_Rock_(song)
  - artist: Pink Floyd
    song: Run Like Hell
    year: 1979
    what: >-
      The opening muted guitar note is followed by three or four loud repeats that fade, giving the pulsing, driving intro.
    source: https://en.wikipedia.org/wiki/Run_Like_Hell
  - artist: U2
    song: Where the Streets Have No Name
    year: 1987
    what: >-
      The Edge's guitar fades in about 40 seconds into the song. A dotted-eighth delay plays each note of his arpeggio twice, which makes the shimmering, racing pattern.
    source: https://en.wikipedia.org/wiki/Where_the_Streets_Have_No_Name
genres:
  - name: Dub and reggae
    how: Producers ride the echo live, throwing single words or snare hits into long, filtered tape-echo trails.
  - name: 1950s rock 'n' roll and rockabilly
    how: Short slapback echo on vocals and guitar is the signature sound.
  - name: Post-punk and stadium rock
    how: Tempo-locked guitar delays turn simple picked notes into big, ringing patterns.
  - name: Ambient and experimental
    how: Very long delays with high feedback build loops and slowly changing layers.
  - name: Pop and hip-hop vocals
    how: A quarter or eighth-note echo on the last word of a line, often filtered so it sits behind the voice.
try_this:
  - Put a delay on an aux (return) track with its mix at 100% wet, and send a little of your vocal or lead to it.
  - Turn on tempo sync and pick 1/4. Play a few notes and listen for the echoes on the beat.
  - Change to dotted 1/8 and play steady eighth notes. Notice how the echoes fill the gaps.
  - Raise feedback slowly until you hear several repeats, then lower it so they don't cloud the next phrase.
  - Cut the lows and some highs on the echoes (many delays have filters built in). They will sit behind the dry sound instead of fighting it.
choosing:
  - Look for tempo sync with dotted and triplet values; most musical uses need them.
  - Digital-style delays repeat cleanly; tape, analogue and bucket-brigade styles darken and wobble with each repeat.
  - Built-in filters on the echoes save you a separate EQ and help echoes sit back in the mix.
  - Ping-pong or separate left/right times are useful for wide, stereo echoes.
  - If you play live, check that changing the time doesn't click, or that it pitch-bends in a way you like.
further:
  - label: Delay (audio effect) — Wikipedia
    url: https://en.wikipedia.org/wiki/Delay_(audio_effect)
    kind: article
    note: How delays work and a timeline from tape slapback to digital pedals.
  - label: Echoplex — Wikipedia
    url: https://en.wikipedia.org/wiki/Echoplex
    kind: article
    note: The tape-loop echo unit of the late 1950s and how its moving head set the delay time.
  - label: Roland RE-201 Space Echo — Wikipedia
    url: https://en.wikipedia.org/wiki/Roland_RE-201
    kind: article
    note: The 1970s tape echo with several playback heads and a spring reverb, still widely imitated.
  - label: Tape delay in your DAW — Sound on Sound
    url: https://www.soundonsound.com/techniques/tape-delay-your-daw
    kind: article
    note: What makes tape echo sound the way it does, and how to recreate it in software.
  - label: The history of guitar delay — Guitar World
    url: https://www.guitarworld.com/features/the-history-of-guitar-delay
    kind: article
    note: From tape machines to pedals, with the players who made each kind famous.
  - label: Ableton Live audio effect reference
    url: https://www.ableton.com/en/manual/live-audio-effect-reference/
    kind: docs
    note: A clear description of every delay control, useful even if you use another DAW.
---

## What it is

Shout towards a cliff and your voice comes back a moment later. That is an echo, and a delay effect makes the same thing on purpose. It holds on to a copy of the sound, waits, then plays it back. It can do that once, or keep repeating, each echo a little quieter than the last.

Reverb is thousands of reflections blended into a wash. Delay is a few distinct echoes you can count. That difference is why delay often keeps a vocal clear where reverb would blur it.

## How it works

Three controls do most of the work. **Time** sets the gap before the echo. **Feedback** sends part of each echo back into the delay, so it echoes again. **Mix** sets how loud the echoes are compared to the original.

<figure class="g-fig">
<svg viewBox="0 0 640 300" role="img" aria-label="Diagram: top, a signal-flow picture of a delay: input goes into a delay line, then a tone filter, then a mix control, with the dry signal passing around it and a feedback path from after the filter back into the delay line. Bottom, a timeline: one tall original hit followed by five evenly spaced echoes, each shorter than the one before.">
<text class="ink" x="30" y="75" font-size="14" text-anchor="middle">in</text>
<line class="ink" x1="45" y1="70" x2="108" y2="70" stroke-width="1.5"/>
<polygon class="ink" points="102,65 110,70 102,75"/>
<rect class="panel" x="110" y="45" width="140" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="180" y="75" font-size="14" text-anchor="middle">Delay line</text>
<line class="ink" x1="250" y1="70" x2="328" y2="70" stroke-width="1.5"/>
<polygon class="ink" points="322,65 330,70 322,75"/>
<rect class="panel" x="330" y="45" width="120" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="390" y="75" font-size="14" text-anchor="middle">Tone filter</text>
<line class="ink" x1="450" y1="70" x2="518" y2="70" stroke-width="1.5"/>
<polygon class="ink" points="512,65 520,70 512,75"/>
<rect class="panel" x="520" y="45" width="90" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="565" y="75" font-size="14" text-anchor="middle">Mix → out</text>
<path class="dim" fill="none" stroke-width="1.5" d="M75 70 V22 H565 V43"/>
<text class="dim" x="300" y="39" font-size="13" text-anchor="middle">dry signal (unchanged)</text>
<path class="acc" fill="none" stroke-width="2" d="M485 70 V115 H180 V105"/>
<polygon class="acc" points="175,104 180,96 185,104"/>
<text class="acc" x="332" y="134" font-size="13" text-anchor="middle">feedback: a little of the echo goes round again</text>
<line class="dim" x1="40" y1="270" x2="610" y2="270" stroke-width="1.5"/>
<line class="acc" x1="70" y1="270" x2="70" y2="170" stroke-width="2"/>
<text class="ink" x="70" y="289" font-size="12" text-anchor="middle">original</text>
<line class="ink" x1="170" y1="270" x2="170" y2="205.0" stroke-width="2"/>
<text class="dim" x="170" y="289" font-size="12" text-anchor="middle">echo 1</text>
<line class="ink" x1="270" y1="270" x2="270" y2="227.8" stroke-width="2"/>
<text class="dim" x="270" y="289" font-size="12" text-anchor="middle">echo 2</text>
<line class="ink" x1="370" y1="270" x2="370" y2="242.5" stroke-width="2"/>
<text class="dim" x="370" y="289" font-size="12" text-anchor="middle">echo 3</text>
<line class="ink" x1="470" y1="270" x2="470" y2="252.1" stroke-width="2"/>
<text class="dim" x="470" y="289" font-size="12" text-anchor="middle">echo 4</text>
<line class="ink" x1="570" y1="270" x2="570" y2="258.4" stroke-width="2"/>
<text class="dim" x="570" y="289" font-size="12" text-anchor="middle">echo 5</text>
<line class="dim" x1="74" y1="190" x2="166" y2="190" stroke-width="1.5"/>
<text class="dim" x="120" y="183" font-size="12" text-anchor="middle">delay time</text>
<text class="ink" x="420" y="225" font-size="13" text-anchor="middle">each echo a little quieter</text>
</svg>
<figcaption>Top: the signal path of a typical delay, with the feedback loop that makes repeats. Bottom: one hit and its echoes, each one quieter.</figcaption>
</figure>

The delay time changes the effect completely:

- **Under about 30 ms**: you don't hear an echo at all, just a thicker or slightly hollow sound (this is the territory of chorus and flanger).
- **About 60–150 ms**: slapback, a quick doubling.
- **Synced to the tempo** (1/4, 1/8, dotted 1/8, triplets): echoes that become part of the rhythm.
- **Long times with high feedback**: loops and layers that build up over many seconds.

Many delays also have a **filter** on the echoes, so each repeat gets darker, like old tape. Some add **modulation** (a slow wobble in pitch) to copy worn tape machines.

## The main kinds

- **Digital**: clean, exact repeats that sound like the original.
- **Tape**: modelled on machines that recorded onto a loop of tape and played it back from a later head. Repeats get darker, slightly distorted and wobbly.
- **Analogue (bucket-brigade)**: built from chips that pass the signal along in tiny steps. Warm, murky repeats.
- **Multi-tap and rhythmic**: several echoes at different times, each with its own level or pan, for patterns.
- **Ping-pong**: echoes alternate between left and right.

## A short history

In 1954 Sam Phillips at Sun Records made slapback echo with two Ampex tape recorders: the second machine played back what the first had just recorded. The Echoplex (1959) put a tape loop in a portable box, and Roland's Space Echo followed in the 1970s with several playback heads. Digital delays began appearing in the early 1970s, the Electro-Harmonix Memory Man (1976) made bucket-brigade delay popular with guitarists, and in 1984 the Boss DD-2 became the first digital delay pedal. Dub producers in Jamaica in the 1970s played the delay like an instrument, and guitarists from Brian May to The Edge built whole parts around it.

## Common mistakes

- **Echoes off the beat by accident.** An unsynced time can make the song feel sloppy. Turn on tempo sync unless you want it loose.
- **Too much feedback.** Repeats pile up into a muddy cloud or run away into loud self-oscillation. Keep it low until you need more.
- **Echoes as loud and bright as the original.** They compete with the next phrase. Lower the mix and filter the repeats.
- **Delay on everything at all times.** A single echo on the last word of a line often says more than constant echoes on the whole vocal.
