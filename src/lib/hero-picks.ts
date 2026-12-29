// The home page's "Pick a sound" picks: lesser-known tools that make good on the headline ("one you've
// never heard of"). Chosen by hand, three per Feel, each with one short line taken from its listing.
// Leave out famous tools. A pick that is unpublished, has no picture or loses its Feel drops out by itself.
export const HERO_PICKS: { feel: string; tools: { slug: string; line: string }[] }[] = [
  { feel: 'cinematic', tools: [
    { slug: 'pssst-instruments-destruktor', line: 'A cello, sawn, drilled and hammered into 88 keys of percussion.' },
    { slug: 'maestro', line: 'Conduct a symphony orchestra with your own hands, in VR.' },
    { slug: 'sampleson-alienize', line: 'Hold a note, move the mouse, and score a science-fiction scene.' },
  ] },
  { feel: 'lo-fi', tools: [
    { slug: 'goodhertz-lossy', line: 'Makes anything sound like a bad mp3 or a dropped phone call.' },
    { slug: 'dawjunkie-dss-130se', line: 'A 1987 home keyboard, sampled into a small synth.' },
    { slug: 'klevgrand-daw-lp', line: 'Plays your track off a record, from worn needle to cheap cable.' },
  ] },
  { feel: 'spacey', tools: [
    { slug: 'mix-universe', line: 'Walk a 3D world as an astronaut and paint the music onto the ground.' },
    { slug: 'lunacy-haze', line: 'A few knobs that blur any sound into a wide shimmer.' },
    { slug: 'audiothing-space-strip', line: 'Six small effects you drag into any order you like.' },
  ] },
  { feel: 'glitchy', tools: [
    { slug: 'baby-audio-hyperwarp', line: 'Draw a line, and time stutters, stops and runs backwards along it.' },
    { slug: 'dowfi-audio-loam', line: 'Feed it melodies and noise. It grows new phrases out of both.' },
    { slug: 'beatsurfing-cheat-code', line: 'Sixteen effect modules, four at a time, for happy accidents.' },
  ] },
  { feel: 'warm', tools: [
    { slug: 'neold-wunderlich', line: 'Modelled on one-off hardware built around rare blue vacuum tubes.' },
    { slug: 'kiive-tape-face', line: 'One tape machine, three moods: coloured, clean and worn.' },
    { slug: 'u-he-colour-copy', line: 'Echoes that change colour, from slapback to wobbly.' },
  ] },
  { feel: 'lush', tools: [
    { slug: 'imaginando-frms', line: 'Drop in a voice or a field recording and play it as a cloud.' },
    { slug: 'cherry-audio-harmonia', line: 'One slider sweeps through a whole stack of harmonics.' },
    { slug: 'unfiltered-audio-tails', line: 'A long reverb that listens, and drops whatever clashes with the chord.' },
  ] },
];
