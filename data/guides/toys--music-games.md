---
path: toys/music-games
title: Music games
summary: >-
  Music games turn timing, rhythm and listening into play: you hit notes on the beat, build a mix or learn an instrument, and the game scores how close you came.
read_min: 6
demos:
  - id: drum-machine
    caption: >-
      Press play and tap along on your desk with the kick drum. Rhythm games are built on exactly this grid of steps; try the swing control to feel how "late" notes change the groove.
    params: { preset: house }
key_terms:
  - term: Rhythm game
    plain: A game where you press buttons, move or strike in time with music. Your score depends on how close to the beat you are.
  - term: Note highway (chart)
    plain: The scrolling lane of notes coming towards you. A "chart" is the full list of notes written for one song and difficulty.
  - term: Timing window
    plain: How early or late you can be and still count as a hit. Smaller windows mean harder grades like "Perfect".
  - term: Latency and calibration
    plain: The small delay between your screen, speakers and controller. Calibration measures it so the game judges you fairly.
  - term: BPM
    plain: Beats per minute, the speed of a song. 120 BPM means two beats every second.
  - term: Combo
    plain: A run of hits without a miss. Many games multiply your score while the combo lasts.
benefits:
  - title: Builds a steady sense of time
    text: Playing along to many songs trains you to feel the beat, which helps with every instrument and with programming drums.
  - title: Practice that feels like play
    text: Some games teach real instruments and give feedback on every note, so short daily sessions add up.
  - title: Active listening
    text: Following a chart makes you hear details of a mix you usually miss, like a hi-hat pattern or a bass line.
  - title: A way into music for non-musicians
    text: Many people's first experience of playing along with a band comes from a game.
famous:
  - artist: Masaya Matsuura and Rodney Greenblat
    song: PaRappa the Rapper
    year: 1996
    what: >-
      A PlayStation game where you repeat a teacher's rap lines in time. Widely described as the first true rhythm game.
    source: https://en.wikipedia.org/wiki/PaRappa_the_Rapper
  - artist: Konami
    song: Dance Dance Revolution
    year: 1998
    what: >-
      An arcade game played with your feet on a pad of arrows. It made rhythm games a physical, public activity in arcades worldwide.
    source: https://en.wikipedia.org/wiki/Dance_Dance_Revolution
  - artist: Harmonix
    song: Frequency
    year: 2001
    what: >-
      Each wall of a tunnel holds one track of a song (drums, bass, vocals); playing it well "captures" that part, so you rebuild the mix as you go.
    source: https://en.wikipedia.org/wiki/Frequency_(video_game)
  - artist: Tetsuya Mizuguchi (United Game Artists)
    song: Rez
    year: 2001
    what: >-
      A shooting game where every shot and explosion lands on the beat, adding sounds to the electronic soundtrack. Inspired by rave culture and the painter Kandinsky.
    source: https://en.wikipedia.org/wiki/Rez_(video_game)
  - artist: RedOctane and Harmonix
    song: Guitar Hero
    year: 2005
    what: >-
      Played on a guitar-shaped controller with coloured buttons. The series became a worldwide hit and led Harmonix on to the Rock Band games.
    source: https://en.wikipedia.org/wiki/Guitar_Hero
genres:
  - name: Rock and metal
    how: Guitar-controller games made classic rock riffs the core of a whole genre of games.
  - name: Electronic dance music
    how: Steady four-on-the-floor beats are ideal for arrow, tap and slicing games.
  - name: J-pop and anime music
    how: Arcade and mobile rhythm games often build their song lists around Japanese pop.
  - name: Hip hop
    how: Call-and-response rap games test how closely you can repeat a rhythm.
try_this:
  - Open the calibration screen of any rhythm game and set your audio and video offset first.
  - Play one song on the easiest level and listen only to the drums.
  - Clap along to the same song with the game turned off; notice where you rush or drag.
  - In any DAW, make a simple four-bar drum loop at the same BPM as the song.
  - Play the game again and see whether your timing grades improve.
choosing:
  - Decide on the goal first. Pure fun, fitness, or learning a real instrument are different kinds of game.
  - Check what hardware it needs (a guitar, a VR headset, a dance pad, a MIDI keyboard or just a phone).
  - Look for latency calibration; without it, good timing can be judged as bad.
  - If you want to learn, choose games that use a real instrument and give note-by-note feedback.
further:
  - label: Rhythm game — Wikipedia
    url: https://en.wikipedia.org/wiki/Rhythm_game
    kind: article
    note: Definitions, the main subgenres and a timeline of key releases.
  - label: Music video game — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_video_game
    kind: article
    note: The wider family, including games where you compose or mix rather than follow a chart.
  - label: Harmonix — Wikipedia
    url: https://en.wikipedia.org/wiki/Harmonix
    kind: article
    note: The studio behind Frequency, the first Guitar Hero games and Rock Band.
  - label: Masaya Matsuura — Wikipedia
    url: https://en.wikipedia.org/wiki/Masaya_Matsuura
    kind: article
    note: The musician who made PaRappa the Rapper and helped invent the genre.
  - label: Latency (audio) — Wikipedia
    url: https://en.wikipedia.org/wiki/Latency_(audio)
    kind: article
    note: Why sound arrives late through some devices, and why games ask you to calibrate.
---

## What a music game is

A music game is a game where the music is not just background: it is the thing you play. In most of them you watch notes come towards you and press, strike or step at exactly the right moment. In others you mix tracks, build songs or learn a real instrument while the game listens.

A simple everyday comparison is clapping along at a concert. You hear the beat, predict when the next one will land and clap on it. A rhythm game measures how close you got, many times a second, and turns that into a score. Other music games care less about precision and more about expression, discovery or learning, and this category includes those too. What they share is that you can only do well by listening.

## How the game judges you

Every song in a rhythm game has a chart: a list of notes, each with an exact time. When you press a button, the game compares your press with the nearest note and checks which timing window you fell into.

<figure class="g-fig">
<svg viewBox="0 0 640 230" role="img" aria-label="Diagram: a horizontal timeline centred on the beat. A narrow band around the beat is labelled Perfect, a wider band is labelled Good, and anything further away is a Miss. Example values of plus or minus 30 and 80 milliseconds are marked.">
<text class="acc" font-size="14" x="320" y="40" text-anchor="middle">the beat</text>
<rect class="panel" x="160" y="70" width="320" height="90" stroke-width="1.5"/>
<rect class="acc-fill" x="260" y="70" width="120" height="90"/>
<path class="dim" fill="none" stroke-width="1.5" d="M30 115 H610"/>
<path class="acc" fill="none" stroke-width="2" d="M320 50 V170"/>
<text class="ink" font-size="14" x="320" y="105" text-anchor="middle">Perfect</text>
<text class="ink" font-size="14" x="210" y="105" text-anchor="middle">Good</text>
<text class="ink" font-size="14" x="430" y="105" text-anchor="middle">Good</text>
<text class="dim" font-size="14" x="90" y="105" text-anchor="middle">Miss</text>
<text class="dim" font-size="14" x="550" y="105" text-anchor="middle">Miss</text>
<text class="dim" font-size="13" x="160" y="185" text-anchor="middle">−80 ms</text>
<text class="dim" font-size="13" x="260" y="185" text-anchor="middle">−30</text>
<text class="dim" font-size="13" x="320" y="185" text-anchor="middle">0</text>
<text class="dim" font-size="13" x="380" y="185" text-anchor="middle">+30</text>
<text class="dim" font-size="13" x="480" y="185" text-anchor="middle">+80 ms</text>
<text class="dim" font-size="13" x="90" y="215" text-anchor="middle">← too early</text>
<text class="dim" font-size="13" x="550" y="215" text-anchor="middle">too late →</text>
</svg>
<figcaption>Timing windows around one note. The numbers are only an example; each game sets its own, and harder modes make them narrower.</figcaption>
</figure>

A millisecond (ms) is a thousandth of a second. At 120 beats per minute there are 500 ms between beats, so a window of ±30 ms asks you to be within about a sixteenth of that gap. That is why calibration matters: if your TV adds 60 ms of delay, a perfect press looks late, and the game needs to know.

## The main kinds

- **Note-highway games**: notes scroll down lanes towards a line; you press the matching button (guitar controllers, keyboards, phones).
- **Body and VR games**: you step on arrows, slice blocks or drum in the air, so timing becomes movement.
- **Mixing and building games**: you choose loops and parts and the game keeps them in time and in key for you.
- **Instrument-learning games**: a real guitar, piano or drum kit plugs in, and the game listens and scores each note.
- **Story and puzzle games**: the rhythm drives a story or a puzzle, with fewer buttons and more listening.

## A short history

Masaya Matsuura's *PaRappa the Rapper* (1996) is usually named as the first true rhythm game: you copy a teacher's rap lines in time. Konami followed with arcade hits such as *Dance Dance Revolution* (1998), played with your feet. Harmonix's *Frequency* (2001) let you rebuild a song track by track, and Tetsuya Mizuguchi's *Rez* (2001) blended shooting with electronic music. *Guitar Hero* (2005), developed by Harmonix for RedOctane, put a plastic guitar in millions of living rooms. Later games moved the idea to phones, VR headsets and real instruments.

## Common mistakes

- **Skipping calibration.** A few minutes setting the audio and video offset makes scores fairer and practice more useful.
- **Watching instead of listening.** The notes on screen follow the music. Players who listen to the drums usually improve faster.
- **Jumping to hard levels.** Narrow windows punish small habits. Clean easy runs build steadier timing than messy hard ones.
- **Treating game skill as instrument skill.** A guitar controller trains timing, not chord shapes. If you want to play a real instrument, pick a game that uses one.
