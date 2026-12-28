export type MelodyId =
  | 'twinkle'
  | 'mary-lamb'
  | 'itsy-bitsy'
  | 'brother-john'
  | 'muffin-man'
  | 'london-bridge'
  | 'hickory-dickory'
  | 'hey-diddle'
  | 'hot-cross-buns'
  | 'jack-and-jill'
  | 'humpty-dumpty'
  | 'this-old-man'
  | 'five-frogs'
  | 'five-monkeys'
  | 'three-blind-mice'
  | 'hush-lullaby'
  | 'teapot'
  | 'a-hunting'
  | 'old-king-cole'
  | 'do-your-ears'
  | 'five-ladybugs'
  | 'open-shut-them'
  | 'cookie-jar'
  | 'rain-rain';

interface NoteStep {
  /** Note name like 'C4', 'F#4', 'Bb4', or null for a rest */
  note: string | null;
  /** Duration in beats */
  beats: number;
  /** Optional soft harmony bass note */
  bass?: string | null;
}

export interface MelodyPreset {
  id: MelodyId;
  label: string;
  tempoBpm: number;
  singingStyle: string;
  steps: NoteStep[];
}

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

function noteToFreq(note: string): number {
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note.trim());
  if (!match) return 440;
  const [, pitch, octStr] = match;
  const semitone = NOTE_SEMITONES[pitch] ?? 0;
  const octave = Number(octStr);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export const MELODY_PRESETS: Record<MelodyId, MelodyPreset> = {
  twinkle: {
    id: 'twinkle',
    label: 'Twinkle Twinkle / Black Sheep',
    tempoBpm: 98,
    singingStyle:
      'Sing this nursery rhyme gently in a warm, melodic soprano preschool teacher voice with clear pitch steps matching the classic Twinkle Twinkle Little Star tune in C major',
    steps: [
      { note: 'C4', beats: 1, bass: 'C3' },
      { note: 'C4', beats: 1 },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 2, bass: 'C3' },
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2, bass: 'C3' },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 2, bass: 'G3' },
    ],
  },
  'mary-lamb': {
    id: 'mary-lamb',
    label: 'Mary Had a Little Lamb',
    tempoBpm: 112,
    singingStyle:
      'Sing cheerfully and clearly like a gentle preschool teacher singing Mary Had a Little Lamb in a bright, warm C major melody',
    steps: [
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 1 },
      { note: 'D4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'E4', beats: 2 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'D4', beats: 1 },
      { note: 'D4', beats: 2 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 2 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 1 },
      { note: 'D4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'G3' },
      { note: 'E4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'D4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 3, bass: 'C3' },
    ],
  },
  'itsy-bitsy': {
    id: 'itsy-bitsy',
    label: 'Itsy Bitsy Spider',
    tempoBpm: 112,
    singingStyle:
      'Sing in a gentle, bouncy 6/8 nursery rhyme melody like Itsy Bitsy Spider in G major, climbing upward on spout and shining brightly on sun',
    steps: [
      { note: 'D4', beats: 0.75, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'B4', beats: 1.5 },
      { note: 'B4', beats: 1, bass: 'D3' },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'G4', beats: 1.5 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'B4', beats: 1 },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 1.5, bass: 'C3' },
      { note: 'D5', beats: 1.5 },
      { note: 'C5', beats: 1, bass: 'D3' },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'B4', beats: 0.5 },
      { note: 'C5', beats: 1.5, bass: 'G3' },
      { note: 'A4', beats: 1.5 },
    ],
  },
  'brother-john': {
    id: 'brother-john',
    label: 'Brother John / Thumbkin / Thunder',
    tempoBpm: 102,
    singingStyle:
      'Sing in the warm, lilting classic melody of Are You Sleeping / Where Is Thumbkin in F major, with calm repeating phrases and clear gentle bells',
    steps: [
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'C3' },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'A4', beats: 1, bass: 'C3' },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'C5', beats: 0.5, bass: 'F3' },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'C5', beats: 0.5, bass: 'C3' },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'C4', beats: 1 },
      { note: 'F4', beats: 2 },
    ],
  },
  'muffin-man': {
    id: 'muffin-man',
    label: 'Muffin Man / Wearing Red',
    tempoBpm: 116,
    singingStyle:
      'Sing in the bright, cheerful G major melody of Do You Know the Muffin Man with lively, friendly circle-time rhythm',
    steps: [
      { note: 'D4', beats: 0.75, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'B4', beats: 0.5 },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'F#4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'D3' },
      { note: 'G4', beats: 0.5 },
      { note: 'F#4', beats: 1 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 1.5, bass: 'D3' },
      { note: 'D4', beats: 0.75, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'B4', beats: 0.5 },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1, bass: 'D3' },
      { note: 'A4', beats: 0.5 },
      { note: 'F#4', beats: 1 },
      { note: 'G4', beats: 2, bass: 'G3' },
    ],
  },
  'london-bridge': {
    id: 'london-bridge',
    label: 'London Bridge',
    tempoBpm: 116,
    singingStyle:
      'Sing playfully in the classic London Bridge Is Falling Down melody in F major, cheerful and smooth for toddlers',
    steps: [
      { note: 'C5', beats: 1, bass: 'F3' },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 2 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'C5', beats: 1, bass: 'F3' },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'G4', beats: 1.5, bass: 'C3' },
      { note: 'C5', beats: 1.5 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'F4', beats: 2 },
    ],
  },
  'hickory-dickory': {
    id: 'hickory-dickory',
    label: 'Hickory Dickory Dock',
    tempoBpm: 118,
    singingStyle:
      'Sing in a rhythmic, playful 6/8 clockwork melody like Hickory Dickory Dock, rising smoothly as the mouse runs up and dropping cheerfully as it runs down',
    steps: [
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'C4', beats: 2 },
      { note: 'D4', beats: 0.5, bass: 'G3' },
      { note: 'E4', beats: 0.5 },
      { note: 'F4', beats: 1 },
      { note: 'D4', beats: 0.5 },
      { note: 'B3', beats: 1, bass: 'G3' },
      { note: 'C4', beats: 1.5, bass: 'C3' },
      { note: 'G4', beats: 2, bass: 'C3' },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'G3' },
      { note: 'D4', beats: 0.5 },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'hey-diddle': {
    id: 'hey-diddle',
    label: 'Hey Diddle Diddle',
    tempoBpm: 116,
    singingStyle:
      'Sing in a lively, joyful storytelling nursery rhyme cadence like a playful country fiddle tune in G major',
    steps: [
      { note: 'D4', beats: 0.5, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'B4', beats: 0.5 },
      { note: 'D5', beats: 1 },
      { note: 'B4', beats: 0.5 },
      { note: 'C5', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 0.5, bass: 'D3' },
      { note: 'B4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1.5, bass: 'D3' },
      { note: 'G4', beats: 2, bass: 'G3' },
    ],
  },
  'hot-cross-buns': {
    id: 'hot-cross-buns',
    label: 'Hot Cross Buns',
    tempoBpm: 96,
    singingStyle:
      'Sing in the simple, warm three-note C major tune of Hot Cross Buns, slow and crystal clear for little ears',
    steps: [
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2 },
      { note: 'C4', beats: 0.5, bass: 'F3' },
      { note: 'C4', beats: 0.5 },
      { note: 'C4', beats: 0.5 },
      { note: 'C4', beats: 0.5 },
      { note: 'D4', beats: 0.5, bass: 'G3' },
      { note: 'D4', beats: 0.5 },
      { note: 'D4', beats: 0.5 },
      { note: 'D4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2 },
    ],
  },
  'jack-and-jill': {
    id: 'jack-and-jill',
    label: 'Jack & Jill',
    tempoBpm: 112,
    singingStyle:
      'Sing with a lilting 6/8 storybook melody like Jack and Jill climbing up a hill and tumbling down gently',
    steps: [
      { note: 'C4', beats: 0.5, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'E4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 1.5, bass: 'C3' },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'F4', beats: 0.5 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'E4', beats: 0.5 },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'humpty-dumpty': {
    id: 'humpty-dumpty',
    label: 'Humpty Dumpty',
    tempoBpm: 110,
    singingStyle:
      'Sing in the warm, expressive classic Humpty Dumpty melody in G major with clear rhythmic phrasing',
    steps: [
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 0.5 },
      { note: 'B4', beats: 1 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'A4', beats: 0.5 },
      { note: 'B4', beats: 1, bass: 'D3' },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 2, bass: 'G3' },
    ],
  },
  'this-old-man': {
    id: 'this-old-man',
    label: 'This Old Man',
    tempoBpm: 118,
    singingStyle:
      'Sing in the joyful, rhythmic melody of This Old Man in F major with playful emphasis on knickknack paddy whack',
    steps: [
      { note: 'C5', beats: 1, bass: 'F3' },
      { note: 'A4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'C5', beats: 1, bass: 'F3' },
      { note: 'A4', beats: 1 },
      { note: 'C5', beats: 2 },
      { note: 'D5', beats: 1, bass: 'Bb3' },
      { note: 'C5', beats: 1 },
      { note: 'Bb4', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 2 },
      { note: 'A4', beats: 0.5, bass: 'F3' },
      { note: 'Bb4', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'F4', beats: 1 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 2, bass: 'F3' },
    ],
  },
  'five-frogs': {
    id: 'five-frogs',
    label: '5 Green & Speckled Frogs',
    tempoBpm: 110,
    singingStyle:
      'Sing cheerfully like a preschool circle-time song for Five Green and Speckled Frogs with playful bounce on Yum Yum and splash',
    steps: [
      { note: 'C4', beats: 0.75, bass: 'C3' },
      { note: 'E4', beats: 0.75 },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'E4', beats: 0.75 },
      { note: 'F4', beats: 0.75 },
      { note: 'D4', beats: 1 },
      { note: 'G4', beats: 1.5, bass: 'G3' },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'five-monkeys': {
    id: 'five-monkeys',
    label: 'Five Little Monkeys',
    tempoBpm: 112,
    singingStyle:
      'Sing playfully like a circle-time rhyme for Five Little Monkeys Swinging on a Tree, with teasing melody, soft hush, and bright snap',
    steps: [
      { note: 'G4', beats: 0.75, bass: 'C3' },
      { note: 'G4', beats: 0.75 },
      { note: 'E4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1.5 },
      { note: 'F4', beats: 0.75, bass: 'G3' },
      { note: 'E4', beats: 0.75 },
      { note: 'D4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'three-blind-mice': {
    id: 'three-blind-mice',
    label: 'Three Blind Mice',
    tempoBpm: 102,
    singingStyle:
      'Sing smoothly in the traditional descending Three Blind Mice melody in C major',
    steps: [
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2 },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 2, bass: 'C3' },
      { note: 'G4', beats: 1, bass: 'G3' },
      { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 2, bass: 'C3' },
    ],
  },
  'hush-lullaby': {
    id: 'hush-lullaby',
    label: 'Hush Little Baby / Lavendar’s Blue',
    tempoBpm: 84,
    singingStyle:
      'Sing very softly and tenderly in a soothing bedtime lullaby soprano voice like Hush Little Baby in F major',
    steps: [
      { note: 'C4', beats: 1, bass: 'F3' },
      { note: 'A4', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 1, bass: 'Bb3' },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 2, bass: 'C3' },
      { note: 'C4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 2, bass: 'F3' },
    ],
  },
  teapot: {
    id: 'teapot',
    label: 'I’m a Little Teapot / Groundhog',
    tempoBpm: 112,
    singingStyle:
      'Sing cheerfully in the classic bouncy melody of I’m a Little Teapot in C major',
    steps: [
      { note: 'C4', beats: 0.75, bass: 'C3' },
      { note: 'D4', beats: 0.75 },
      { note: 'E4', beats: 0.75 },
      { note: 'F4', beats: 0.75 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'C5', beats: 2 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'C5', beats: 1 },
      { note: 'G4', beats: 2, bass: 'C3' },
      { note: 'F4', beats: 1, bass: 'G3' },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1 },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'a-hunting': {
    id: 'a-hunting',
    label: 'A Hunting We Will Go',
    tempoBpm: 116,
    singingStyle:
      'Sing brightly in the classic playful tune of A Hunting We Will Go / A-Tisket A-Tasket in F major',
    steps: [
      { note: 'C4', beats: 0.5, bass: 'F3' },
      { note: 'F4', beats: 1 },
      { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1.5, bass: 'F3' },
      { note: 'A4', beats: 1.5 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 0.5 },
      { note: 'F4', beats: 2, bass: 'F3' },
    ],
  },
  'old-king-cole': {
    id: 'old-king-cole',
    label: 'Old King Cole / Sixpence',
    tempoBpm: 108,
    singingStyle:
      'Sing in a warm, merry storybook nursery rhyme melody in G major with cheerful cadence',
    steps: [
      { note: 'D4', beats: 0.75, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'G4', beats: 0.75 },
      { note: 'A4', beats: 1 },
      { note: 'B4', beats: 1, bass: 'G3' },
      { note: 'G4', beats: 1 },
      { note: 'C5', beats: 1.5, bass: 'C3' },
      { note: 'B4', beats: 1, bass: 'G3' },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 2, bass: 'G3' },
    ],
  },
  'do-your-ears': {
    id: 'do-your-ears',
    label: 'Do Your Ears Hang Low',
    tempoBpm: 118,
    singingStyle:
      'Sing brightly in the upbeat playful march melody of Do Your Ears Hang Low in C major',
    steps: [
      { note: 'E4', beats: 0.75, bass: 'C3' },
      { note: 'G4', beats: 0.75 },
      { note: 'A4', beats: 0.75 },
      { note: 'G4', beats: 0.75 },
      { note: 'E4', beats: 1.5, bass: 'C3' },
      { note: 'C4', beats: 1 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'E4', beats: 1 },
      { note: 'G4', beats: 1.5, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'five-ladybugs': {
    id: 'five-ladybugs',
    label: '5 Little Ladybugs / Jellyfish',
    tempoBpm: 106,
    singingStyle:
      'Sing sweetly in a gentle counting nursery song melody in F major, clear and calm for toddlers',
    steps: [
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'A4', beats: 1 },
      { note: 'C5', beats: 1 },
      { note: 'A4', beats: 1 },
      { note: 'Bb4', beats: 1, bass: 'Bb3' },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1.5, bass: 'F3' },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'F4', beats: 2, bass: 'F3' },
    ],
  },
  'open-shut-them': {
    id: 'open-shut-them',
    label: 'Open Shut Them / Fingerplays',
    tempoBpm: 110,
    singingStyle:
      'Sing rhythmically in a playful, gentle preschool fingerplay song tone in C major',
    steps: [
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'F4', beats: 0.75, bass: 'F3' },
      { note: 'E4', beats: 0.75 },
      { note: 'D4', beats: 1.5, bass: 'G3' },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1, bass: 'G3' },
      { note: 'C4', beats: 2, bass: 'C3' },
    ],
  },
  'cookie-jar': {
    id: 'cookie-jar',
    label: 'Circle Time Chant & Rhythm',
    tempoBpm: 108,
    singingStyle:
      'Chant and sing warmly with clear, rhythmic preschool circle-time call-and-response melody',
    steps: [
      { note: 'C4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'C4', beats: 1.5 },
    ],
  },
  'rain-rain': {
    id: 'rain-rain',
    label: 'Rain, Rain, Go Away',
    tempoBpm: 104,
    singingStyle:
      'Sing in the classic playful childhood chant melody of Rain, Rain, Go Away using clear G and E gentle melodic intervals',
    steps: [
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1 },
      { note: 'G4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'E4', beats: 1 },
      { note: 'A4', beats: 0.5, bass: 'F3' },
      { note: 'G4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'E4', beats: 1.5, bass: 'C3' },
    ],
  },
};

export function resolveMelodyForRhyme(cardId: string): MelodyId {
  switch (cardId) {
    case 'twinkle-twinkle-little-star':
    case 'baa-baa-black-sheep':
      return 'twinkle';
    case 'mary-had-a-little-lamb':
    case 'fuzzy-wuzzy':
    case 'little-boy-blue':
      return 'mary-lamb';
    case 'rain-rain-go-away':
      return 'rain-rain';
    case 'itsy-bitsy-spider':
    case 'little-miss-muffet':
      return 'itsy-bitsy';
    case 'brother-john':
    case 'i-hear-thunder':
    case 'where-is-thumbkin':
    case 'two-little-blackbirds':
      return 'brother-john';
    case 'muffin-man':
    case 'if-youre-wearing-red-today':
    case 'color-movement':
      return 'muffin-man';
    case 'london-bridge':
      return 'london-bridge';
    case 'hickory-dickory-dock':
    case 'little-jack-horner':
    case 'peter-peter-pumpkin-eater':
      return 'hickory-dickory';
    case 'hey-diddle-diddle':
    case 'georgie-porgie-pudding-pie':
    case 'diddle-diddle-dumpling':
      return 'hey-diddle';
    case 'hot-cross-buns':
      return 'hot-cross-buns';
    case 'jack-and-jill':
    case 'jack-be-nimble':
    case 'little-bo-peep':
      return 'jack-and-jill';
    case 'humpty-dumpty':
    case 'old-mother-hubbard':
      return 'humpty-dumpty';
    case 'this-old-man':
    case 'im-a-little-acorn-brown':
    case 'apple-tree':
      return 'this-old-man';
    case 'five-green-and-speckled-frogs':
    case 'the-little-turtle':
      return 'five-frogs';
    case 'five-little-monkeys':
    case 'little-bunny-foo-foo':
    case 'here-is-a-bunny':
      return 'five-monkeys';
    case 'three-blind-mice':
    case '3-little-kittens':
      return 'three-blind-mice';
    case 'hush-little-baby':
    case 'lavendars-blue':
      return 'hush-lullaby';
    case 'groundhog':
      return 'teapot';
    case 'a-hunting-we-will-go':
    case 'tisket-a-tasket':
      return 'a-hunting';
    case 'old-king-cole':
    case 'sing-a-song-of-sixpence':
    case 'mary-mary-quite-contrary':
      return 'old-king-cole';
    case 'do-your-ears-hang-low':
    case 'one-two-buckle-my-shoe':
    case 'two-little-feet':
      return 'do-your-ears';
    case 'five-little-ladybugs':
    case 'three-jelly-fish':
      return 'five-ladybugs';
    case 'open-shut-them':
    case 'grandmothers-glasses':
    case 'this-little-piggy':
    case 'i-wiggle':
      return 'open-shut-them';
    case 'the-cookie-jar':
    case 'hickety-pickety-bumblebee':
    default:
      return 'cookie-jar';
  }
}

export function getMelodyPresetForRhyme(cardId: string): MelodyPreset {
  return MELODY_PRESETS[resolveMelodyForRhyme(cardId)] || MELODY_PRESETS.twinkle;
}

class RhymeMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private activeNodes: AudioNode[] = [];
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private scheduleNote(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    durationSec: number,
    isBass = false
  ) {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = isBass ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isBass ? 600 : 2200, startTime);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(isBass ? 0.05 : 0.16, startTime);

    const peak = isBass ? 0.24 : 0.42;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.18, durationSec * 0.95));

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(dest);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + durationSec + 0.05);
    harmonic.stop(startTime + durationSec + 0.05);

    this.activeNodes.push(osc, harmonic, env);
  }

  public start(
    melodyId: MelodyId,
    options: { volume?: number; loop?: boolean; onEnded?: () => void } = {}
  ): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const preset = MELODY_PRESETS[melodyId] || MELODY_PRESETS.twinkle;
    const { volume = 0.24, loop = true, onEnded } = options;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(volume, ctx.currentTime);
    this.playing = true;

    const beatSec = 60 / preset.tempoBpm;

    const schedulePass = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      let cursor = this.ctx.currentTime + 0.05;
      let totalBeats = 0;

      for (const step of preset.steps) {
        const dur = step.beats * beatSec;
        if (step.note) {
          this.scheduleNote(this.ctx, this.masterGain, noteToFreq(step.note), cursor, dur, false);
        }
        if (step.bass) {
          this.scheduleNote(
            this.ctx,
            this.masterGain,
            noteToFreq(step.bass),
            cursor,
            Math.max(dur * 1.6, 0.55),
            true
          );
        }
        cursor += dur;
        totalBeats += step.beats;
      }

      const passMs = totalBeats * beatSec * 1000;
      this.loopTimer = window.setTimeout(() => {
        if (!this.playing) return;
        if (loop) {
          schedulePass();
        } else {
          this.playing = false;
          onEnded?.();
        }
      }, passMs);
    };

    schedulePass();
  }

  public setVolume(volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.08);
  }

  public stop(): void {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore stopped oscillator cleanup
      }
    }
    this.activeNodes = [];
  }
}

export const rhymeMusicEngine = new RhymeMusicEngine();
