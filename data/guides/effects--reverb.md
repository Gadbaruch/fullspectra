---
path: effects/reverb
title: Reverb
summary: >-
  Reverb is the sound of a space: the thousands of reflections that make a voice sound like it's in a small room, a concert hall or a cave.
read_min: 7
demos:
  - id: reverb
    caption: >-
      Press play and raise Mix slowly. Then make the size bigger and listen to the voice move away from you, as if it stepped back into a larger room.
    params: { source: voice }
  - id: send
    caption: >-
      Several parts share one reverb. Turn up each part's send and notice that the mix still sounds like one room, not a pile of separate echoes.
key_terms:
  - term: Dry / wet (mix)
    plain: Dry is your original sound, wet is the reverb. The mix control sets the balance between them.
  - term: Decay (RT60)
    plain: How long the tail lasts before it dies away. Short sounds like a small room, long like a cathedral.
  - term: Pre-delay
    plain: A short gap before the reverb starts. It keeps the start of a word or a drum hit clear.
  - term: Early reflections
    plain: The first few echoes off the nearest walls. They tell your ear how big and close the space is.
  - term: Damping
    plain: How quickly the high frequencies fade in the tail. More damping sounds darker and softer, like a room full of curtains.
  - term: Send / return (aux)
    plain: A separate channel that holds one reverb; each track sends a little signal to it, instead of every track having its own.
  - term: Impulse response (IR)
    plain: A recording of how a real space or device answers a single click. Convolution reverbs use it to copy that space.
benefits:
  - title: Puts sounds in a place
    text: A dry vocal sounds like it's right in your ear; a little reverb puts it on a stage or in a room.
  - title: Creates depth
    text: More reverb pushes a sound further back, less keeps it up front, so you can arrange parts from near to far.
  - title: Glues a mix together
    text: Parts recorded in different places start to sound like one band in one room when they share a reverb.
  - title: Becomes a sound of its own
    text: Very long, frozen or reversed reverbs turn a short note into a pad, a swell or a whole texture.
famous:
  - artist: Shoegaze
    song: The wall of sound
    year: late 1980s to now
    what: >-
      Shoegaze guitarists stack effects pedals, including reverb and delay, until guitars and vocals melt into a dense wash. The name comes from players looking down at their pedals on stage. My Bloody Valentine's Loveless (1991) is the album most often named as the peak of the style.
    source: https://en.wikipedia.org/wiki/Shoegaze
    search: my bloody valentine loveless shoegaze
  - artist: Surf rock
    song: Spring reverb twang
    year: early 1960s
    what: >-
      Surf guitar runs through a "wet" spring reverb, first as a separate Fender unit and then built into Fender amps. Dick Dale's records made the sound famous. Listen for the splashy, "drippy" echo on every picked note.
    source: https://en.wikipedia.org/wiki/Surf_music
    search: dick dale misirlou surf guitar reverb
  - artist: The Harmonicats
    song: "Peg o' My Heart"
    year: 1947
    what: >-
      Often cited as the first artistic use of artificial reverb: engineer Bill Putnam put a speaker and a microphone in the studio bathroom to make an echo chamber. Listen to the soft halo around the harmonicas.
    source: https://en.wikipedia.org/wiki/Reverb_effect
  - artist: Elvis Presley
    song: Heartbreak Hotel
    year: 1956
    what: >-
      The echo around Elvis's voice came from a hallway at RCA's Nashville studio used as a makeshift reverb space. You hear it on every line of the vocal.
    source: https://en.wikipedia.org/wiki/Heartbreak_Hotel
  - artist: Peter Gabriel
    song: Intruder
    year: 1980
    what: >-
      Phil Collins's drums, recorded with a heavily compressed room mic and then a noise gate, so the big room sound stops abruptly. This is where the "gated reverb" drum sound began; listen from the opening bars.
    source: https://en.wikipedia.org/wiki/Gated_reverb
  - artist: Phil Collins
    song: In the Air Tonight
    year: 1981
    what: >-
      The most famous gated-reverb drums: when the full kit crashes in late in the song, each hit is huge and then cut off sharply.
    source: https://en.wikipedia.org/wiki/In_the_Air_Tonight
genres:
  - name: Shoegaze
    how: Guitars and vocals sit in long, washy reverb until chords blur into a wall of sound.
  - name: Ambient
    how: Very long decays and shimmer reverbs turn single notes into slow, evolving pads.
  - name: Dub
    how: Reverb (often a spring) is thrown on a single snare hit or vocal phrase as a live, dramatic move.
  - name: Surf rock
    how: Spring reverb built into the guitar amp gives the wet, "drippy" twang.
  - name: 1980s pop
    how: Big gated reverb on drums and bright digital hall reverb on vocals and snares.
try_this:
  - Make an aux (return) track in your DAW and put the free reverb that came with it on that track. Set its mix to 100% wet.
  - Send a little of your vocal or snare to it. Start low and raise the send until you just notice the space, then pull it back a touch.
  - Try a plate or room preset first, then a hall. Listen to how each changes the sense of distance.
  - Add 20–60 ms of pre-delay and notice how the words become clearer even though the reverb is the same size.
  - Put an EQ after the reverb and cut the low end below about 200 Hz. The mix gets less muddy and the space stays.
choosing:
  - Start with presets named after real spaces and devices (room, chamber, plate, hall, spring) so you learn what each sounds like.
  - Algorithmic reverbs are flexible and light on your computer; convolution reverbs copy real places from impulse responses.
  - Check for pre-delay, decay, damping or high-cut, and a low-cut on the wet signal; those four controls do most of the work.
  - If you want reverb as an instrument, look for freeze, shimmer (pitch-shifted tails) or modulation of the tail.
  - "Watch the CPU meter: some long or very dense reverbs are heavy, which matters on older laptops."
further:
  - label: Reverb effect — Wikipedia
    url: https://en.wikipedia.org/wiki/Reverb_effect
    kind: article
    note: History from echo chambers to springs, plates and digital units, with how each works.
  - label: Gated reverb — Wikipedia
    url: https://en.wikipedia.org/wiki/Gated_reverb
    kind: article
    note: How the 1980s drum sound was discovered and how it is made.
  - label: "Reverb: what do all those knobs do? — Sound on Sound"
    url: https://www.soundonsound.com/techniques/reverb-what-do-all-those-knobs-do
    kind: article
    note: A plain walk through the controls you meet on almost every reverb.
  - label: Choosing the right reverb — Sound on Sound
    url: https://www.soundonsound.com/techniques/choosing-right-reverb
    kind: article
    note: Which kind of reverb suits vocals, drums and instruments, with starting settings.
  - label: Introduction to reverb — FabFilter Learn
    url: https://www.fabfilter.com/learn/reverb/introduction-to-reverb
    kind: course
    note: A free illustrated lesson on reflections, decay and reverb types.
  - label: How the gated drum sound was found — MusicRadar
    url: https://www.musicradar.com/features/how-genesis-peter-gabriel-and-phil-collins-stumbled-upon-the-80s-gated-reverb-drum-sound
    kind: article
    note: Hugh Padgham tells the story of the Intruder drum session.
---

## What it is

Clap your hands in a bathroom, then in a forest. The clap is the same, but what you hear after it is completely different. That "after" is reverb: the sound bouncing off walls, floor and ceiling thousands of times, each bounce a little quieter, until it fades away.

Every real space has its own reverb. A reverb effect copies that, so a sound recorded close to a microphone (which sounds very dry and near) can be placed in a room, a hall, a church or a space that couldn't exist at all.

## How it works

When a sound happens in a room, you first hear the **direct sound**, travelling straight to your ears. A moment later come the **early reflections**: a few separate echoes off the nearest surfaces. Then the reflections pile up into a smooth wash called the **tail**, which fades out over the **decay time**.

<figure class="g-fig">
<svg viewBox="0 0 640 245" role="img" aria-label="Diagram: one drum hit in a room over time. A tall spike for the direct sound, a short gap called pre-delay, a cluster of separate early reflections, then a dense tail of reflections that gets quieter until it fades out.">
<line class="dim" x1="40" y1="190" x2="610" y2="190" stroke-width="1.5"/>
<line class="acc" x1="70" y1="190" x2="70" y2="50" stroke-width="2"/>
<text class="ink" x="70" y="40" font-size="14" text-anchor="middle">direct sound</text>
<line class="ink" x1="130" y1="190" x2="130" y2="100" stroke-width="1.5"/>
<line class="ink" x1="142" y1="190" x2="142" y2="118" stroke-width="1.5"/>
<line class="ink" x1="156" y1="190" x2="156" y2="96" stroke-width="1.5"/>
<line class="ink" x1="170" y1="190" x2="170" y2="124" stroke-width="1.5"/>
<line class="ink" x1="186" y1="190" x2="186" y2="110" stroke-width="1.5"/>
<line class="ink" x1="200" y1="190" x2="200" y2="130" stroke-width="1.5"/>
<text class="ink" x="165" y="84" font-size="14" text-anchor="middle">early reflections</text>
<line class="dim" x1="214" y1="190" x2="214" y2="128.0" stroke-width="1.5"/>
<line class="dim" x1="222" y1="190" x2="222" y2="132.0" stroke-width="1.5"/>
<line class="dim" x1="230" y1="190" x2="230" y2="135.7" stroke-width="1.5"/>
<line class="dim" x1="238" y1="190" x2="238" y2="139.2" stroke-width="1.5"/>
<line class="dim" x1="246" y1="190" x2="246" y2="142.5" stroke-width="1.5"/>
<line class="dim" x1="254" y1="190" x2="254" y2="145.6" stroke-width="1.5"/>
<line class="dim" x1="262" y1="190" x2="262" y2="148.4" stroke-width="1.5"/>
<line class="dim" x1="270" y1="190" x2="270" y2="151.1" stroke-width="1.5"/>
<line class="dim" x1="278" y1="190" x2="278" y2="153.6" stroke-width="1.5"/>
<line class="dim" x1="286" y1="190" x2="286" y2="156.0" stroke-width="1.5"/>
<line class="dim" x1="294" y1="190" x2="294" y2="158.2" stroke-width="1.5"/>
<line class="dim" x1="302" y1="190" x2="302" y2="160.2" stroke-width="1.5"/>
<line class="dim" x1="310" y1="190" x2="310" y2="162.1" stroke-width="1.5"/>
<line class="dim" x1="318" y1="190" x2="318" y2="163.9" stroke-width="1.5"/>
<line class="dim" x1="326" y1="190" x2="326" y2="165.6" stroke-width="1.5"/>
<line class="dim" x1="334" y1="190" x2="334" y2="167.2" stroke-width="1.5"/>
<line class="dim" x1="342" y1="190" x2="342" y2="168.7" stroke-width="1.5"/>
<line class="dim" x1="350" y1="190" x2="350" y2="170.0" stroke-width="1.5"/>
<line class="dim" x1="358" y1="190" x2="358" y2="171.3" stroke-width="1.5"/>
<line class="dim" x1="366" y1="190" x2="366" y2="172.5" stroke-width="1.5"/>
<line class="dim" x1="374" y1="190" x2="374" y2="173.7" stroke-width="1.5"/>
<line class="dim" x1="382" y1="190" x2="382" y2="174.7" stroke-width="1.5"/>
<line class="dim" x1="390" y1="190" x2="390" y2="175.7" stroke-width="1.5"/>
<line class="dim" x1="398" y1="190" x2="398" y2="176.6" stroke-width="1.5"/>
<line class="dim" x1="406" y1="190" x2="406" y2="177.5" stroke-width="1.5"/>
<line class="dim" x1="414" y1="190" x2="414" y2="178.3" stroke-width="1.5"/>
<line class="dim" x1="422" y1="190" x2="422" y2="179.0" stroke-width="1.5"/>
<line class="dim" x1="430" y1="190" x2="430" y2="179.8" stroke-width="1.5"/>
<line class="dim" x1="438" y1="190" x2="438" y2="180.4" stroke-width="1.5"/>
<line class="dim" x1="446" y1="190" x2="446" y2="181.0" stroke-width="1.5"/>
<line class="dim" x1="454" y1="190" x2="454" y2="181.6" stroke-width="1.5"/>
<line class="dim" x1="462" y1="190" x2="462" y2="182.2" stroke-width="1.5"/>
<line class="dim" x1="470" y1="190" x2="470" y2="182.7" stroke-width="1.5"/>
<line class="dim" x1="478" y1="190" x2="478" y2="183.1" stroke-width="1.5"/>
<line class="dim" x1="486" y1="190" x2="486" y2="183.6" stroke-width="1.5"/>
<line class="dim" x1="494" y1="190" x2="494" y2="184.0" stroke-width="1.5"/>
<line class="dim" x1="502" y1="190" x2="502" y2="184.4" stroke-width="1.5"/>
<line class="dim" x1="510" y1="190" x2="510" y2="184.7" stroke-width="1.5"/>
<line class="dim" x1="518" y1="190" x2="518" y2="185.1" stroke-width="1.5"/>
<line class="dim" x1="526" y1="190" x2="526" y2="185.4" stroke-width="1.5"/>
<line class="dim" x1="534" y1="190" x2="534" y2="185.7" stroke-width="1.5"/>
<line class="dim" x1="542" y1="190" x2="542" y2="186.0" stroke-width="1.5"/>
<line class="dim" x1="550" y1="190" x2="550" y2="186.2" stroke-width="1.5"/>
<line class="dim" x1="558" y1="190" x2="558" y2="186.5" stroke-width="1.5"/>
<line class="dim" x1="566" y1="190" x2="566" y2="186.7" stroke-width="1.5"/>
<polyline class="acc" fill="none" stroke-width="2" points="214,125.0 218,127.0 222,129.0 226,130.9 230,132.7 234,134.5 238,136.2 242,137.9 246,139.5 250,141.1 254,142.6 258,144.0 262,145.4 266,146.8 270,148.1 274,149.4 278,150.6 282,151.8 286,153.0 290,154.1 294,155.2 298,156.2 302,157.2 306,158.2 310,159.1 314,160.1 318,160.9 322,161.8 326,162.6 330,163.4 334,164.2 338,164.9 342,165.7 346,166.4 350,167.0 354,167.7 358,168.3 362,168.9 366,169.5 370,170.1 374,170.7 378,171.2 382,171.7 386,172.2 390,172.7 394,173.2 398,173.6 402,174.1 406,174.5 410,174.9 414,175.3 418,175.7 422,176.0 426,176.4 430,176.8 434,177.1 438,177.4 442,177.7 446,178.0 450,178.3 454,178.6 458,178.9 462,179.2 466,179.4 470,179.7 474,179.9 478,180.1 482,180.4 486,180.6 490,180.8 494,181.0 498,181.2 502,181.4 506,181.6 510,181.7 514,181.9 518,182.1 522,182.2 526,182.4 530,182.5 534,182.7 538,182.8 542,183.0 546,183.1 550,183.2 554,183.4 558,183.5 562,183.6 566,183.7 570,183.8"/>
<text class="ink" x="390" y="135" font-size="14" text-anchor="middle">tail: fades out over the decay time</text>
<line class="acc" x1="70" y1="205" x2="130" y2="205" stroke-width="2"/>
<line class="acc" x1="70" y1="199" x2="70" y2="211" stroke-width="2"/>
<line class="acc" x1="130" y1="199" x2="130" y2="211" stroke-width="2"/>
<text class="ink" x="100" y="228" font-size="13" text-anchor="middle">pre-delay</text>
<text class="dim" x="605" y="228" font-size="13" text-anchor="end">time →</text>
</svg>
<figcaption>One drum hit in a room: the direct sound, a short gap (pre-delay), a few early reflections, then a dense tail that fades away.</figcaption>
</figure>

Your brain reads these clues without effort. A long gap before the first reflection means far-away walls; a long tail means a big, hard-surfaced space; a dull tail means soft furnishings that soak up the highs. Reverb plugins give you a control for each clue, so you are really designing a room.

There are two main ways software makes reverb. **Algorithmic** reverbs use networks of short delays feeding into each other to build up a tail from scratch; they are flexible and can make impossible spaces. **Convolution** reverbs use an **impulse response**: a recording of how a real room (or a vintage device) responds to a single click. The software then makes any sound behave as if it were played in that room.

## The main kinds

- **Room**: short and close. Makes things sound real without sounding "reverby".
- **Chamber**: modelled on echo chambers, real rooms built just for reverb, with a speaker and a microphone inside.
- **Plate**: a large thin metal sheet set vibrating. Bright, dense and smooth; a classic on vocals and snares.
- **Hall**: long and spacious, like a concert hall. Good for strings, pads and ballads.
- **Spring**: a sound sent along metal springs. Boingy and wet; built into many guitar amps.
- **Shimmer and other special effects**: tails that are pitched up, frozen, reversed or gated.

## A short history

The first artificial reverb came from real rooms. Studios played recordings through a speaker into a reflective room and recorded the result. In 1947, engineer Bill Putnam famously used a studio bathroom this way for the Harmonicats. Laurens Hammond patented a spring reverb in 1939 for his organs, and springs later moved into guitar amps. In the late 1950s the German company EMT introduced the EMT 140 plate. EMT's 250 of 1976 was an early digital reverb, and digital units became everywhere in the 1980s. Software reverbs now copy all of these, and convolution lets anyone use the sound of a real cathedral or a vintage plate.

## Common mistakes

- **Too much, on everything.** Reverb that sounds nice when soloed usually turns the full mix into mush. Set it with the whole song playing.
- **Muddy low end.** Reverb tails on bass and kick build up a boomy cloud. Cut the lows of the reverb, or keep low instruments dry.
- **A different reverb on every track.** It sounds like each player is in a different building. One or two shared reverbs on aux tracks usually sound more natural.
- **Forgetting pre-delay.** Without it, a reverb can blur the start of words and drum hits.
- **Never trying none.** Some of the most intimate recordings use almost no reverb at all. Dry is a choice too.
