import type { AudioPrefs, MusicTrackId } from './types';

const NOTE_FREQ: Record<string, number> = {
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  Fs2: 92.5,
  G2: 98.0,
  Gs2: 103.83,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  Cs3: 138.59,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  Gs3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  Gs5: 830.61,
  A5: 880.0,
  Bb5: 932.33,
  B5: 987.77,
  C6: 1046.5,
  Cs6: 1108.73,
  D6: 1174.66,
  Eb6: 1244.51,
  E6: 1318.51,
};

export interface MusicCatalogEntry {
  id: MusicTrackId;
  title: string;
  composer: string;
}

export const MUSIC_CATALOG: MusicCatalogEntry[] = [
  { id: 'royal-waltz', title: 'Royal Salon Waltz', composer: 'Court Original' },
  { id: 'adagio-for-strings', title: 'Adagio for Strings', composer: 'Samuel Barber' },
  { id: 'vivaldi-a-minor', title: 'Concerto in A Minor', composer: 'Vivaldi' },
  { id: 'spring-vivaldi', title: 'The Four Seasons: Spring', composer: 'Vivaldi' },
  { id: 'summer-vivaldi', title: 'The Four Seasons: Summer (Storm)', composer: 'Vivaldi' },
  { id: 'autumn-vivaldi', title: 'The Four Seasons: Autumn', composer: 'Vivaldi' },
  { id: 'winter-vivaldi', title: 'The Four Seasons: Winter', composer: 'Vivaldi' },
  { id: 'moonlight-sonata', title: 'Moonlight Sonata', composer: 'Beethoven' },
  { id: 'fur-elise', title: 'Für Elise', composer: 'Beethoven' },
  { id: 'canon-in-d', title: 'Canon in D', composer: 'Pachelbel' },
  { id: 'turkish-march', title: 'Turkish March', composer: 'Mozart' },
  { id: 'eine-kleine', title: 'Eine Kleine Nachtmusik', composer: 'Mozart' },
  { id: 'minuet-in-g', title: 'Minuet in G', composer: 'Bach / Petzold' },
  { id: 'toccata-fugue', title: 'Toccata & Fugue in D Minor', composer: 'J.S. Bach' },
  { id: 'blue-danube', title: 'The Blue Danube Waltz', composer: 'J. Strauss II' },
  { id: 'swan-lake', title: 'Swan Lake Theme', composer: 'Tchaikovsky' },
  { id: 'sugar-plum', title: 'Dance of the Sugar Plum Fairy', composer: 'Tchaikovsky' },
  { id: 'hall-mountain-king', title: 'In the Hall of the Mountain King', composer: 'Grieg' },
  { id: 'ode-to-joy', title: 'Ode to Joy', composer: 'Beethoven' },
  { id: 'clair-de-lune', title: 'Clair de Lune', composer: 'Debussy' },
  { id: 'gymnopedie', title: 'Gymnopédie No. 1', composer: 'Satie' },
  { id: 'carmen-habanera', title: 'Habanera (Carmen)', composer: 'Bizet' },
  { id: 'william-tell', title: 'William Tell Overture', composer: 'Rossini' },
  { id: 'hungarian-dance', title: 'Hungarian Dance No. 5', composer: 'Brahms' },
  { id: 'vivaldi-op3-no6-mvt1', title: 'Concerto in A Minor, Op. 3, No. 6 (1st Mvt)', composer: 'Vivaldi' },
];

export function pickRandomMusicTrack(exclude?: MusicTrackId): MusicTrackId {
  const pool =
    exclude && MUSIC_CATALOG.length > 1
      ? MUSIC_CATALOG.filter((t) => t.id !== exclude)
      : MUSIC_CATALOG;
  return pool[Math.floor(Math.random() * pool.length)].id;
}

interface TrackScore {
  beatMs: number;
  melodyWave: OscillatorType;
  bassWave: OscillatorType;
  melody: Array<string | null>;
  bass: Array<string | null>;
  harmony?: Array<string | null>;
  harmony2?: Array<string | null>;
  legato?: boolean;
}

const TRACKS: Record<MusicTrackId, TrackScore> = {
  // 1. Grand Royal Salon Waltz (96-beat court original)
  'royal-waltz': {
    beatMs: 295,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'E5', 'G5', 'C5',   'D5', 'F5', 'B4',   'C5', 'E5', 'G5',   'A5', 'G5', 'E5',
      'F5', 'A5', 'D5',   'E5', 'G5', 'C5',   'D5', 'E5', 'D5',   'C5', null, 'G4',
      'E5', 'G5', 'C6',   'B5', 'A5', 'G5',   'A5', 'F5', 'D5',   'G5', 'E5', 'C5',
      'F5', 'D5', 'B4',   'E5', 'C5', 'A4',   'D5', 'G5', 'B4',   'C5', null, 'E5',
      'A5', 'E5', 'C5',   'B5', 'E5', 'Gs4',  'A5', 'G5', 'F5',   'E5', null, 'C5',
      'D5', 'F5', 'A5',   'G5', 'E5', 'C5',   'B4', 'D5', 'G5',   'E5', 'D5', 'C5',
      'G5', 'A5', 'B5',   'C6', 'G5', 'E5',   'F5', 'G5', 'A5',   'G5', 'E5', 'C5',
      'D5', 'F5', 'A5',   'G5', 'B4', 'D5',   'C5', 'E5', 'G5',   'C5', null, null,
    ],
    bass: [
      'C3', 'G3', 'G3',   'G3', 'D4', 'D4',   'A3', 'E4', 'E4',   'E3', 'B3', 'B3',
      'F3', 'C4', 'C4',   'C3', 'G3', 'G3',   'G3', 'B3', 'D4',   'C3', 'G3', 'E3',
      'C3', 'G3', 'G3',   'E3', 'B3', 'B3',   'F3', 'C4', 'C4',   'C3', 'G3', 'G3',
      'D3', 'A3', 'A3',   'A3', 'E4', 'E4',   'G3', 'D4', 'D4',   'C3', 'G3', 'G3',
      'A2', 'E3', 'E3',   'E3', 'B3', 'B3',   'F3', 'C4', 'C4',   'C3', 'G3', 'G3',
      'D3', 'A3', 'A3',   'C3', 'G3', 'G3',   'G3', 'D4', 'D4',   'C3', 'G3', 'E3',
      'G3', 'D4', 'D4',   'C3', 'G3', 'G3',   'F3', 'C4', 'C4',   'C3', 'G3', 'G3',
      'D3', 'A3', 'A3',   'G3', 'D4', 'D4',   'C3', 'G3', 'E3',   'C3', null, 'G3',
    ],
    harmony: [
      'C4', null, 'E4',   'B3', null, 'D4',   'A3', null, 'C4',   'B3', null, 'E4',
      'A3', null, 'C4',   'G3', null, 'C4',   'B3', null, 'G3',   'E4', null, null,
      'E4', null, 'G4',   'D4', null, 'G4',   'C4', null, 'F4',   'E4', null, 'G4',
      'A3', null, 'D4',   'C4', null, 'E4',   'B3', null, 'D4',   'E4', null, null,
      'C4', null, 'E4',   'B3', null, 'E4',   'A3', null, 'C4',   'G3', null, 'C4',
      'A3', null, 'D4',   'G3', null, 'C4',   'B3', null, 'D4',   'G3', null, null,
      'B3', null, 'D4',   'E4', null, 'G4',   'A3', null, 'C4',   'G3', null, 'E4',
      'F3', null, 'A3',   'B3', null, 'D4',   'E4', null, 'G4',   'E4', null, null,
    ],
  },

  // 2. Moonlight Sonata (Beethoven — hypnotic C# minor triplets)
  'moonlight-sonata': {
    beatMs: 265,
    melodyWave: 'sine',
    bassWave: 'triangle',
    melody: [
      'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',
      'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',  'Gs4', 'Cs5', 'E5',
      'A4',  'Cs5', 'E5',  'A4',  'Cs5', 'E5',  'A4',  'D5',  'Fs5', 'A4',  'D5',  'Fs5',
      'Gs4', 'Cs5', 'E5',  'Gs4', 'B4',  'Ds5', 'Gs4', 'Cs5', 'E5',  'Gs5', null,  'Gs5',
      'Gs5', 'Cs5', 'E5',  'A5',  'Cs5', 'E5',  'Gs5', 'Cs5', 'E5',  'Fs5', 'B4',  'Ds5',
      'E5',  'Gs4', 'Cs5', 'Ds5', 'Gs4', 'B4',  'Cs5', 'Gs4', 'Cs5', 'E5',  null,  null,
    ].map((n) => (n === 'Ds5' ? 'Eb5' : n)),
    bass: [
      'Cs3', null, null, 'Cs3', null, null, 'Cs3', null, null, 'Cs3', null, null,
      'B2',  null, null, 'B2',  null, null, 'B2',  null, null, 'B2',  null, null,
      'A2',  null, null, 'A2',  null, null, 'Fs2', null, null, 'Fs2', null, null,
      'Gs2', null, null, 'Gs2', null, null, 'Cs3', null, null, 'Cs3', null, null,
      'Cs3', null, null, 'A2',  null, null, 'E3',  null, null, 'B2',  null, null,
      'Cs3', null, null, 'Gs2', null, null, 'Cs3', null, null, 'Cs3', null, null,
    ],
  },

  // 3. Für Elise (Beethoven — iconic A minor motif)
  'fur-elise': {
    beatMs: 215,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'E5', 'Eb5', 'E5', 'Eb5', 'E5', 'B4', 'D5', 'C5', 'A4', null, 'C4', 'E4', 'A4', 'B4', null, 'E4',
      'Gs4', 'B4', 'C5', null, 'E4', 'E5', 'Eb5', 'E5', 'Eb5', 'E5', 'B4', 'D5', 'C5', 'A4', null, 'C4',
      'E4', 'A4', 'B4', null, 'E4', 'C5', 'B4', 'A4', null, 'B4', 'C5', 'D5', 'E5', null, 'G4', 'F5',
      'E5', 'D5', null, 'F4', 'E5', 'D5', 'C5', null, 'E4', 'D5', 'C5', 'B4', null, 'E4', 'E5', null,
    ],
    bass: [
      null, null, null, null, null, null, null, null, 'A2', 'E3', 'A3', null, null, 'E2', 'E3', 'Gs3',
      null, null, 'A2', 'E3', 'A3', null, null, null, null, null, null, null, null, 'A2', 'E3', 'A3',
      null, null, 'E2', 'E3', 'Gs3', null, null, 'A2', 'E3', 'A3', null, null, 'C3', 'G3', 'C4', null,
      'G2', 'G3', 'B3', null, 'A2', 'E3', 'A3', null, 'E2', 'E3', 'Gs3', null, 'E3', null, null, null,
    ],
  },

  // 4. Canon in D (Pachelbel — beloved Baroque sequence)
  'canon-in-d': {
    beatMs: 280,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'Fs5', null, 'E5', null, 'D5', null, 'Cs5', null, 'B4', null, 'A4', null, 'B4', null, 'Cs5', null,
      'D5', 'Fs5', 'A5', 'G5', 'Fs5', 'D5', 'Fs5', 'E5', 'D5', 'B4', 'D5', 'A5', 'G5', 'B5', 'A5', 'G5',
      'Fs5', 'D5', 'E5', 'Cs5', 'D5', 'Fs5', 'A5', 'A4', 'B4', 'G4', 'A4', 'Fs4', 'G4', 'D5', 'Cs5', 'E5',
      'D5', 'Fs5', 'G5', 'E5', 'Fs5', 'D5', 'A5', 'G5', 'Fs5', 'G5', 'Fs5', 'E5', 'D5', null, null, null,
    ],
    bass: [
      'D3', null, 'A2', null, 'B2', null, 'Fs2', null, 'G2', null, 'D2' in NOTE_FREQ ? 'D2' : 'D3', null, 'G2', null, 'A2', null,
      'D3', 'A3', 'A2', 'E3', 'B2', 'Fs3', 'Fs2', 'Cs3', 'G2', 'D3', 'D3', 'A3', 'G2', 'D3', 'A2', 'E3',
      'D3', 'Fs3', 'A2', 'E3', 'B2', 'D3', 'Fs2', 'Cs3', 'G2', 'B2', 'D3', 'Fs3', 'G2', 'B2', 'A2', 'Cs3',
      'D3', 'A3', 'A2', 'E3', 'B2', 'Fs3', 'Fs2', 'Cs3', 'G2', 'D3', 'D3', 'A2', 'D3', null, null, null,
    ],
    harmony: [
      'D4', null, 'Cs4', null, 'B3', null, 'A3', null, 'G3', null, 'Fs3', null, 'G3', null, 'A3', null,
      'Fs4', null, 'E4', null, 'D4', null, 'Cs4', null, 'B3', null, 'A3', null, 'B3', null, 'Cs4', null,
      'D4', null, 'Cs4', null, 'D4', null, 'Cs4', null, 'B3', null, 'A3', null, 'B3', null, 'A3', null,
      'A4', null, 'G4', null, 'Fs4', null, 'E4', null, 'D4', null, 'D4', null, 'Fs4', null, null, null,
    ],
  },

  // 5. Turkish March / Rondo Alla Turca (Mozart — lively A minor!)
  'turkish-march': {
    beatMs: 175,
    melodyWave: 'square',
    bassWave: 'triangle',
    melody: [
      'B4', 'A4', 'Gs4', 'A4', 'C5', null, 'D5', 'C5', 'B4', 'C5', 'E5', null,
      'F5', 'E5', 'Eb5', 'E5', 'B5', 'A5', 'Gs5', 'A5', 'B5', 'A5', 'Gs5', 'A5',
      'C6', null, 'A5', 'C6', 'G5', 'A5', 'B5', 'A5', 'G5', 'A5', 'B5', 'A5',
      'G5', 'Fs5', 'E5', null, 'B4', 'A4', 'Gs4', 'A4', 'C5', null, 'A4', null,
    ],
    bass: [
      null, null, null, null, 'A2', 'E3', null, null, null, null, 'A2', 'E3',
      null, null, null, null, 'A2', 'E3', 'A3', 'E3', 'A2', 'E3', 'A3', 'E3',
      'A2', 'E3', 'A3', 'E3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3',
      'B2', 'Fs3', 'E3', null, 'A2', 'E3', 'A2', 'E3', 'A2', 'E3', 'A2', null,
    ],
  },

  // 6. Eine Kleine Nachtmusik (Mozart — sparkling G major!)
  'eine-kleine': {
    beatMs: 195,
    melodyWave: 'triangle',
    bassWave: 'square',
    melody: [
      'G5', null, 'D5', 'G5', null, 'D5', 'G5', 'D5', 'G5', 'B5', 'D6', null,
      'C6', null, 'A5', 'C6', null, 'A5', 'C6', 'A5', 'Fs5', 'A5', 'D5', null,
      'G5', 'G5', 'G5', 'B5', 'A5', 'G5', 'G5', 'Fs5', 'Fs5', 'A5', 'C6', 'Fs5',
      'A5', 'G5', 'G5', 'B5', 'A5', 'G5', 'Fs5', 'E5', 'D5', 'G5', null, null,
    ],
    bass: [
      'G3', null, 'D3', 'G3', null, 'D3', 'G3', 'D3', 'G3', 'B3', 'D4', null,
      'D3', null, 'A3', 'D3', null, 'A3', 'D3', 'Fs3', 'A3', 'Fs3', 'D3', null,
      'G3', 'D4', 'B3', 'D4', 'C3', 'G3', 'D3', 'A3', 'D3', 'A3', 'Fs3', 'A3',
      'G3', 'D4', 'B3', 'D4', 'C3', 'E3', 'D3', 'Fs3', 'G3', 'G2', null, null,
    ],
  },

  // 7. Minuet in G (Bach / Petzold — courtly 3/4)
  'minuet-in-g': {
    beatMs: 255,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'D5', null, 'G4', 'A4', 'B4', 'C5', 'D5', null, 'G4', null, 'G4', null,
      'E5', null, 'C5', 'D5', 'E5', 'Fs5', 'G5', null, 'G4', null, 'G4', null,
      'C5', null, 'D5', 'C5', 'B4', 'A4', 'B4', null, 'C5', 'B4', 'A4', 'G4',
      'Fs4', null, 'G4', 'A4', 'B4', 'G4', 'A4', null, null, null, null, null,
    ],
    bass: [
      'G3', null, 'B3', null, 'D4', null, 'B3', null, 'G3', null, 'B3', null,
      'C3', null, 'E3', null, 'G3', null, 'B3', null, 'G3', null, 'B3', null,
      'A3', null, 'Fs3', null, 'G3', null, 'G3', null, 'B3', null, 'G3', null,
      'D3', null, 'Fs3', null, 'A3', null, 'D3', 'A3', 'Fs3', 'D3', null, null,
    ],
  },

  // 8. Toccata & Fugue in D Minor (Bach — dramatic Baroque organ)
  'toccata-fugue': {
    beatMs: 205,
    melodyWave: 'sawtooth',
    bassWave: 'square',
    melody: [
      'A5', 'G5', 'A5', null, 'G5', 'F5', 'E5', 'D5', 'Cs5', null, 'D5', null, null, null, null, null,
      'A4', 'G4', 'A4', null, 'E4', 'F4', 'Cs4', 'D4', null, null, null, null, 'D5', 'F5', 'A5', 'D6',
      'Cs6', 'A5', 'G5', 'E5', 'F5', 'D5', 'A4', 'F4', 'G4', 'Bb4', 'D5', 'G5', 'E5', 'Cs5', 'A4', 'E5',
      'F5', 'A5', 'D6', 'C6', 'Bb5', 'A5', 'G5', 'F5', 'E5', 'D5', 'Cs5', 'E5', 'D5', null, null, null,
    ],
    bass: [
      'D3', null, 'D3', null, null, null, null, null, 'A2', null, 'D3', null, 'D3', 'A2', 'F2', 'D3',
      'A2', null, 'A2', null, null, null, 'A2', 'D3', null, 'D3', 'F3', 'A3', 'D3', null, 'F3', null,
      'A2', null, 'Cs3', null, 'D3', null, 'F3', null, 'G2', null, 'Bb2', null, 'A2', null, 'E3', null,
      'D3', 'A3', 'F3', 'A3', 'G2', 'D3', 'Bb2', 'D3', 'A2', 'E3', 'A2', 'E3', 'D3', null, null, null,
    ],
  },

  // 9. Vivaldi — Spring (bright E major allegro)
  'spring-vivaldi': {
    beatMs: 200,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'E5', 'Gs5', 'Gs5', 'Gs5', 'Fs5', 'E5', 'B5', null, 'B5', 'A5', 'Gs5', 'Gs5', 'Gs5', 'Fs5', 'E5', 'B5',
      null, 'B5', 'A5', 'Gs5', 'A5', 'B5', 'A5', 'Gs5', 'Fs5', 'Eb5', 'B4', null, 'E5', 'Gs5', 'Gs5', 'Gs5',
      'Fs5', 'E5', 'B5', null, 'B5', 'A5', 'Gs5', 'Gs5', 'Gs5', 'Fs5', 'E5', 'B5', 'Gs5', 'Fs5', 'E5', null,
    ],
    bass: [
      'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3',
      'E3', 'B3', 'E3', 'B3', 'A2', 'E3', 'B2', 'Fs3', 'B2', 'Fs3', 'B2', null, 'E3', 'B3', 'E3', 'B3',
      'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'E3', 'B3', 'A2', 'B2', 'E3', 'B3', 'B2', 'Fs3', 'E3', null,
    ],
  },

  // 10. Vivaldi — Winter (crisp F minor shivering strings)
  'winter-vivaldi': {
    beatMs: 175,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      'C5', 'C5', 'C5', 'C5', 'C5', 'C5', 'C5', 'C5', 'Db5', 'Db5', 'Db5', 'Db5', 'Db5', 'Db5', 'Db5', 'Db5',
      'E5', 'E5', 'E5', 'E5', 'F5', 'F5', 'F5', 'F5', 'G5', 'F5', 'Eb5', 'Db5', 'C5', 'Bb4', 'Ab4', 'G4',
      'F5', 'C5', 'Ab5', 'F5', 'G5', 'Eb5', 'Bb5', 'G5', 'Ab5', 'F5', 'C6', 'Ab5', 'G5', 'F5', 'E5', 'C5',
    ].map((n) => (n === 'Db5' ? 'Cs5' : n === 'Ab4' ? 'Gs4' : n === 'Ab5' ? 'Gs5' : n)),
    bass: [
      'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3',
      'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'F3', 'C3', 'C3', 'C3', 'C3', 'C3', 'C3', 'C3', 'C3',
      'F3', 'C4', 'F3', 'C4', 'Eb3', 'Bb3', 'Eb3', 'Bb3', 'Cs3', 'Gs3', 'Cs3', 'Gs3', 'C3', 'G3', 'C3', null,
    ],
  },

  // 11. The Blue Danube Waltz (Strauss — sweeping Viennese 3/4!)
  'blue-danube': {
    beatMs: 255,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'D5', 'Fs5', 'A5',  'A5', null, 'A5',  'Fs5', null, 'Fs5',  'D5', null, null,
      'D5', 'Fs5', 'A5',  'A5', null, 'A5',  'G5',  null, 'G5',   'E5', null, null,
      'Cs5', 'E5', 'B5',  'B5', null, 'B5',  'G5',  null, 'G5',   'E5', null, null,
      'Cs5', 'E5', 'B5',  'B5', null, 'B5',  'A5',  null, 'Fs5',  'D5', null, null,
    ],
    bass: [
      'D3', 'A3', 'A3',   'D3', 'A3', 'A3',  'D3', 'A3', 'A3',    'D3', 'A3', 'A3',
      'D3', 'A3', 'A3',   'A2', 'E3', 'E3',  'A2', 'E3', 'E3',    'A2', 'E3', 'E3',
      'A2', 'E3', 'E3',   'A2', 'E3', 'E3',  'A2', 'E3', 'E3',    'A2', 'E3', 'E3',
      'A2', 'E3', 'E3',   'A2', 'E3', 'E3',  'D3', 'A3', 'A3',    'D3', 'A3', 'D3',
    ],
    harmony: [
      null, 'D4', 'Fs4',  null, 'D4', 'Fs4', null, 'D4', 'Fs4',   null, 'D4', 'Fs4',
      null, 'D4', 'Fs4',  null, 'Cs4', 'G4', null, 'Cs4', 'G4',   null, 'Cs4', 'G4',
      null, 'Cs4', 'G4',  null, 'Cs4', 'G4', null, 'Cs4', 'G4',   null, 'Cs4', 'G4',
      null, 'Cs4', 'G4',  null, 'Cs4', 'G4', null, 'D4', 'Fs4',   null, 'Fs4', null,
    ],
  },

  // 12. Swan Lake Theme (Tchaikovsky — sweeping B minor ballet)
  'swan-lake': {
    beatMs: 285,
    melodyWave: 'sine',
    bassWave: 'triangle',
    melody: [
      'Fs5', null, null, 'B4', 'Cs5', 'D5', 'E5', 'Fs5', null, 'D5', 'Fs5', null,
      'D5', 'Fs5', null, 'B4', 'D5', 'B4', 'G4', 'D5', 'B4', null, null, 'E5',
      'D5', 'Cs5', 'Fs5', null, null, 'B4', 'Cs5', 'D5', 'E5', 'Fs5', null, 'D5',
      'Fs5', null, 'D5', 'G5', 'Fs5', 'E5', 'D5', 'Cs5', 'B4', null, null, null,
    ],
    bass: [
      'B2', 'Fs3', 'B3', 'Fs3', 'B2', 'Fs3', 'B3', 'Fs3', 'B2', 'Fs3', 'B3', 'Fs3',
      'G2', 'D3', 'G3', 'D3', 'E2', 'B2', 'E3', 'B2', 'B2', 'Fs3', 'B3', 'Fs3',
      'Fs2', 'Cs3', 'B2', 'Fs3', 'B3', 'Fs3', 'B2', 'Fs3', 'B3', 'Fs3', 'B2', 'Fs3',
      'G2', 'D3', 'E2', 'B2', 'Fs2', 'Cs3', 'Fs3', 'Cs3', 'B2', 'Fs3', 'B2', null,
    ],
  },

  // 13. Dance of the Sugar Plum Fairy (Tchaikovsky — celesta E minor!)
  'sugar-plum': {
    beatMs: 230,
    melodyWave: 'sine',
    bassWave: 'triangle',
    melody: [
      null, 'G5', 'E5', 'G5', 'Fs5', null, 'Eb5', null, 'E5', null, 'D5', 'D5', 'D5', null, 'Cs5', 'Cs5',
      'Cs5', null, 'C5', 'C5', 'C5', null, 'B4', 'E5', 'C5', 'E5', 'B4', null, null, null, null, null,
      null, 'G5', 'E5', 'G5', 'B5', null, 'G5', null, 'Fs5', null, 'E5', 'Eb5', 'E5', null, 'B4', null,
      'C5', 'D5', 'E5', 'Fs5', 'G5', 'A5', 'B5', 'G5', 'Fs5', 'Eb5', 'E5', null, null, null, null, null,
    ],
    bass: [
      'E3', null, 'B3', null, 'E3', null, 'B2', null, 'E3', null, 'G3', null, 'E3', null, 'A3', null,
      'E3', null, 'A3', null, 'C3', null, 'B2', null, 'A2', null, 'B2', null, 'E3', 'B2', 'E3', null,
      'E3', null, 'B3', null, 'G3', null, 'E3', null, 'B2', null, 'E3', null, 'G3', null, 'B2', null,
      'A2', null, 'C3', null, 'B2', null, 'E3', null, 'B2', null, 'E3', null, 'E3', null, null, null,
    ],
  },

  // 14. In the Hall of the Mountain King (Grieg — sneaky B minor march)
  'hall-mountain-king': {
    beatMs: 215,
    melodyWave: 'square',
    bassWave: 'triangle',
    melody: [
      'B3', 'Cs4', 'D4', 'E4', 'Fs4', 'D4', 'Fs4', null,
      'F4', 'Cs4', 'F4', null, 'E4', 'C4', 'E4', null,
      'B3', 'Cs4', 'D4', 'E4', 'Fs4', 'D4', 'Fs4', 'B4',
      'A4', 'Fs4', 'D4', 'Fs4', 'A4', null, null, null,
      'B4', 'Cs5', 'D5', 'E5', 'Fs5', 'D5', 'Fs5', null,
      'G5', 'E5', 'G5', null, 'Fs5', 'D5', 'Fs5', null,
      'B4', 'Cs5', 'D5', 'E5', 'Fs5', 'D5', 'Fs5', 'B5',
      'A5', 'Fs5', 'D5', 'Fs5', 'B4', null, null, null,
    ],
    bass: [
      'B2', null, 'Fs2', null, 'B2', null, 'Fs2', null,
      'B2', null, 'Fs2', null, 'B2', null, 'Fs2', null,
      'B2', null, 'Fs2', null, 'B2', null, 'Fs2', null,
      'D3', null, 'A2', null, 'D3', null, 'A2', null,
      'B2', 'Fs3', 'B2', 'Fs3', 'B2', 'Fs3', 'B2', 'Fs3',
      'E3', 'B3', 'E3', 'B3', 'B2', 'Fs3', 'B2', 'Fs3',
      'B2', 'Fs3', 'B2', 'Fs3', 'B2', 'Fs3', 'B2', 'Fs3',
      'Fs2', 'Cs3', 'Fs2', 'Cs3', 'B2', null, null, null,
    ],
  },

  // 15. Ode to Joy (Beethoven — triumphant D major anthem)
  'ode-to-joy': {
    beatMs: 260,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'Fs5', 'Fs5', 'G5', 'A5',  'A5', 'G5', 'Fs5', 'E5',
      'D5', 'D5', 'E5', 'Fs5',   'Fs5', null, 'E5', 'E5',
      'Fs5', 'Fs5', 'G5', 'A5',  'A5', 'G5', 'Fs5', 'E5',
      'D5', 'D5', 'E5', 'Fs5',   'E5', null, 'D5', 'D5',
      'E5', 'E5', 'Fs5', 'D5',   'E5', 'Fs5', 'G5', 'Fs5',
      'D5', 'E5', 'Fs5', 'G5',   'Fs5', 'E5', 'D5', 'E5',
      'Fs5', 'Fs5', 'G5', 'A5',  'A5', 'G5', 'Fs5', 'E5',
      'D5', 'D5', 'E5', 'Fs5',   'E5', null, 'D5', null,
    ],
    bass: [
      'D3', 'A3', 'D3', 'A3',    'D3', 'A3', 'A2', 'E3',
      'D3', 'A3', 'D3', 'A3',    'A2', 'E3', 'A2', 'E3',
      'D3', 'A3', 'D3', 'A3',    'D3', 'A3', 'A2', 'E3',
      'D3', 'A3', 'G2', 'D3',    'A2', 'E3', 'D3', 'A3',
      'A2', 'E3', 'D3', 'A3',    'A2', 'E3', 'D3', 'A3',
      'G2', 'D3', 'A2', 'E3',    'D3', 'G2', 'A2', 'A2',
      'D3', 'A3', 'D3', 'A3',    'D3', 'A3', 'A2', 'E3',
      'D3', 'A3', 'G2', 'D3',    'A2', 'E3', 'D3', null,
    ],
  },

  // 16. Clair de Lune (Debussy — dreamy impressionist arpeggios in D♭ / C# major)
  'clair-de-lune': {
    beatMs: 315,
    melodyWave: 'sine',
    bassWave: 'sine',
    melody: [
      null, 'F5', 'Cs5', null, 'Eb5', 'Cs5', 'Eb5', 'Cs5', null, 'C5', 'Cs5', 'C5',
      'Bb4', 'C5', 'Bb4', null, 'Gs4', 'Bb4', 'Gs4', 'F4', 'Gs4', 'F4', null, null,
      null, 'F5', 'Eb5', 'Cs5', 'F5', 'Eb5', 'Cs5', 'Bb4', 'Cs5', 'Bb4', 'Gs4', null,
      'F4', 'Gs4', 'C5', 'Eb5', 'F5', 'Gs5', 'F5', 'Eb5', 'Cs5', null, null, null,
    ],
    bass: [
      'Cs3', 'Gs3', 'F4', null, 'Cs3', 'Gs3', 'F4', null, 'C3', 'Gs3', 'Eb4', null,
      'Bb2', 'F3', 'Cs4', null, 'Gs2', 'Eb3', 'C4', null, 'Fs2', 'Cs3', 'Bb3', null,
      'F2', 'C3', 'Gs3', null, 'Bb2', 'F3', 'Cs4', null, 'Eb3', 'Bb3', 'G4', null,
      'Gs2', 'Eb3', 'C4', null, 'Cs3', 'Gs3', 'F4', null, 'Cs3', null, null, null,
    ],
  },

  // 17. Gymnopédie No. 1 (Satie — serene minimalist waltz)
  'gymnopedie': {
    beatMs: 340,
    melodyWave: 'sine',
    bassWave: 'triangle',
    melody: [
      null, null, null,  null, null, null,  null, 'Fs5', 'A5',  'G5', 'Fs5', 'Cs5',
      'B4', 'Cs5', 'D5', 'A4', null, null,  'Fs4', null, null,  null, null, null,
      null, 'Fs5', 'A5', 'G5', 'Fs5', 'Cs5', 'B4', 'Cs5', 'D5', 'A4', null, null,
      'Cs5', null, null, 'Fs5', null, null, 'E4', null, null,   'D5', null, null,
    ],
    bass: [
      'G2', 'B3', 'D4',  'D3', 'A3', 'Cs4', 'G2', 'B3', 'D4',   'D3', 'A3', 'Cs4',
      'G2', 'B3', 'D4',  'D3', 'A3', 'Cs4', 'G2', 'B3', 'D4',   'D3', 'A3', 'Cs4',
      'G2', 'B3', 'D4',  'D3', 'A3', 'Cs4', 'G2', 'B3', 'D4',   'D3', 'A3', 'Cs4',
      'Fs2', 'Cs3', 'A3', 'B2', 'Fs3', 'D4', 'E2', 'B2', 'G3',  'D3', 'A3', 'Fs4',
    ],
  },

  // 18. Habanera from Carmen (Bizet — chromatic swagger in D minor!)
  'carmen-habanera': {
    beatMs: 245,
    melodyWave: 'triangle',
    bassWave: 'square',
    melody: [
      'D5', null, 'Cs5', 'C5', 'B4', 'Bb4', 'A4', 'Gs4', 'G4', 'Fs4', 'F4', 'E4', 'D4', null, null, null,
      'D5', null, 'Cs5', 'C5', 'B4', 'Bb4', 'A4', 'Gs4', 'G4', 'F4', 'E4', 'F4', 'A4', null, null, null,
      'Fs5', null, 'Fs5', 'E5', 'D5', 'Cs5', 'D5', 'E5', 'Fs5', 'G5', 'A5', 'G5', 'Fs5', 'E5', 'D5', null,
      'D5', 'E5', 'Fs5', 'G5', 'A5', 'Fs5', 'E5', 'Cs5', 'D5', null, null, null, null, null, null, null,
    ],
    bass: [
      'D3', null, 'A3', 'F3', 'D3', null, 'A3', 'F3', 'D3', null, 'A3', 'F3', 'D3', null, 'A3', 'F3',
      'D3', null, 'A3', 'F3', 'G3', null, 'D4', 'Bb3', 'A2', null, 'E3', 'Cs3', 'D3', null, 'A3', 'F3',
      'D3', null, 'A3', 'Fs3', 'D3', null, 'A3', 'Fs3', 'G3', null, 'D4', 'B3', 'D3', null, 'A3', 'Fs3',
      'G3', null, 'D4', 'B3', 'A2', null, 'E3', 'Cs3', 'D3', null, 'A3', 'Fs3', 'D3', null, null, null,
    ],
  },

  // 19. William Tell Overture (Rossini — galloping Allegro finale!)
  'william-tell': {
    beatMs: 145,
    melodyWave: 'square',
    bassWave: 'triangle',
    melody: [
      'B4', 'B4', 'B4', null, 'B4', 'B4', 'B4', null, 'B4', 'B4', 'E5', 'Fs5', 'Gs5', null, 'B4', 'B4',
      'B4', null, 'B4', 'B4', 'E5', 'Fs5', 'Gs5', null, 'E5', 'Gs5', 'B5', 'A5', 'Gs5', 'Fs5', 'E5', 'Fs5',
      'B4', 'B4', 'B4', null, 'B4', 'B4', 'B4', null, 'B4', 'B4', 'E5', 'Fs5', 'Gs5', null, 'Gs5', 'Gs5',
      'B5', 'A5', 'Gs5', 'Fs5', 'E5', 'Eb5', 'E5', 'Fs5', 'E5', null, 'E5', null, null, null, null, null,
    ],
    bass: [
      'E3', null, 'B2', null, 'E3', null, 'B2', null, 'E3', null, 'E3', null, 'E3', null, 'B2', null,
      'E3', null, 'B2', null, 'E3', null, 'E3', null, 'E3', null, 'B2', null, 'B2', null, 'B2', null,
      'E3', null, 'B2', null, 'E3', null, 'B2', null, 'E3', null, 'E3', null, 'E3', null, 'E3', null,
      'A2', null, 'B2', null, 'E3', null, 'B2', null, 'E3', null, 'E3', null, null, null, null, null,
    ],
  },

  // 20. Hungarian Dance No. 5 (Brahms — fiery G minor gypsy romance!)
  'hungarian-dance': {
    beatMs: 215,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      'D5', null, 'G5', null, 'Bb5', null, 'G5', null, 'Fs5', 'G5', 'A5', 'G5', 'Fs5', null, 'D5', null,
      'Eb5', null, 'C5', null, 'D5', null, 'Bb4', null, 'A4', 'Bb4', 'C5', 'A4', 'G4', null, null, null,
      'D5', 'G5', 'Bb5', 'D6', 'C6', 'Bb5', 'A5', 'G5', 'Fs5', 'A5', 'D5', 'Fs5', 'G5', 'Bb5', 'D5', null,
      'Eb5', 'G5', 'C6', 'Bb5', 'A5', 'G5', 'Fs5', 'E5', 'D5', 'Fs5', 'A5', 'Fs5', 'G5', null, null, null,
    ],
    bass: [
      'G2', 'D3', 'G3', 'D3', 'G2', 'D3', 'G3', 'D3', 'D3', 'A3', 'Fs3', 'A3', 'D3', 'A3', 'Fs3', 'A3',
      'C3', 'G3', 'Eb3', 'G3', 'G2', 'D3', 'Bb2', 'D3', 'D3', 'A3', 'Fs3', 'A3', 'G2', 'D3', 'G2', null,
      'G2', 'D3', 'Bb2', 'D3', 'C3', 'G3', 'Eb3', 'G3', 'D3', 'A3', 'Fs3', 'A3', 'G2', 'D3', 'Bb2', 'D3',
      'C3', 'G3', 'Eb3', 'G3', 'D3', 'A3', 'Fs3', 'A3', 'D3', 'A3', 'Fs3', 'A3', 'G2', null, null, null,
    ],
  },

  // 21. Adagio for Strings (Samuel Barber — Op. 11, authentic legato Bb minor string lament)
  'adagio-for-strings': {
    beatMs: 460,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    legato: true,
    melody: [
      // Bar 1: Solo 1st Violin Bb4 -> lower strings swell in (Bbm -> Ebm7) -> steps up to C5
      'Bb4', '-', '-', '-', '-', '-', 'C5', '-',
      // Bar 2: Bb4 -> Ab4 -> Bb4 -> sustained C5 (F -> Cø7 -> Dbmaj7)
      'Bb4', 'Gs4', 'Bb4', '-', 'C5', '-', '-', '-',
      // Bar 3: Db5 -> C5 -> Bb4 -> Ab4 -> Gb4 (Abmaj7 -> Ebm7 -> Cø7 -> F)
      'Cs5', '-', 'C5', 'Bb4', 'Gs4', '-', 'Fs4', '-',
      // Bar 4: Ab4 -> sustained Bb4 -> rising to C5 (F -> Bbm -> Gb -> Ab)
      'Gs4', '-', 'Bb4', '-', '-', '-', 'C5', '-',
      // Bar 5: Rising arch Db5 -> Eb5 -> Db5 -> C5 -> Db5 (Bbm -> Ebm7 -> Ab -> Dbmaj7)
      'Cs5', '-', 'Eb5', '-', 'Cs5', 'C5', 'Cs5', '-',
      // Bar 6: Soaring emotional peak Eb5 -> F5 -> held Gb5 (Cø7 -> F7 -> Ebm7)
      'Eb5', '-', 'F5', '-', 'Fs5', '-', '-', '-',
      // Bar 7: Tender descent F5 -> Eb5 -> Db5 -> C5 (Bbm/F -> Ebm7 -> Cø7 -> F)
      'F5', '-', 'Eb5', '-', 'Cs5', '-', 'C5', '-',
      // Bar 8: Resolving softly home to Bb4 with a plagal sigh
      'Bb4', '-', '-', '-', 'Bb4', '-', null, null,
    ],
    harmony: [
      null, null, 'F4', '-', 'Fs4', '-', 'Fs4', '-',
      'F4', '-', 'Fs4', '-', 'F4', '-', 'Gs4', '-',
      'Gs4', '-', 'Fs4', '-', 'Eb4', '-', 'Eb4', '-',
      'F4', '-', 'F4', '-', 'Fs4', '-', 'Gs4', '-',
      'Bb4', '-', 'Bb4', '-', 'Gs4', '-', 'Bb4', '-',
      'Bb4', '-', 'C5', '-', 'Cs5', '-', 'Bb4', '-',
      'Cs5', '-', 'Bb4', '-', 'Bb4', '-', 'A4', '-',
      'F4', '-', 'Fs4', '-', 'F4', '-', null, null,
    ],
    harmony2: [
      null, null, 'Cs4', '-', 'Eb4', '-', 'Eb4', '-',
      'C4', '-', 'Eb4', '-', 'Cs4', '-', 'F4', '-',
      'Eb4', '-', 'Eb4', '-', 'C4', '-', 'C4', '-',
      'C4', '-', 'Cs4', '-', 'Cs4', '-', 'Eb4', '-',
      'F4', '-', 'Fs4', '-', 'Eb4', '-', 'F4', '-',
      'Fs4', '-', 'A4', '-', 'Bb4', '-', 'Fs4', '-',
      'F4', '-', 'Fs4', '-', 'Fs4', '-', 'F4', '-',
      'Cs4', '-', 'Eb4', '-', 'Cs4', '-', null, null,
    ],
    bass: [
      null, null, 'Bb2', '-', 'Eb3', '-', 'Eb3', '-',
      'F2', '-', 'C3', '-', 'Cs3', '-', 'Cs3', '-',
      'Gs2', '-', 'Eb3', '-', 'C3', '-', 'F2', '-',
      'F2', '-', 'Bb2', '-', 'Fs2', '-', 'Gs2', '-',
      'Bb2', '-', 'Eb3', '-', 'Gs2', '-', 'Cs3', '-',
      'C3', '-', 'F2', '-', 'Eb3', '-', 'Fs2', '-',
      'F2', '-', 'Eb3', '-', 'C3', '-', 'F2', '-',
      'Bb2', '-', 'Eb3', '-', 'Bb2', '-', null, null,
    ],
  },

  // 22. Vivaldi — Violin Concerto in A Minor, Op. 3, No. 6 (RV 356), 1st Movement — Allegro!
  'vivaldi-a-minor': {
    beatMs: 145,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      // Tutti Ritornello opening (bold A minor triad & sequential drive)
      'A4', 'C5', 'E5', 'A5', 'E5', 'C5', 'A4', 'E5', 'Gs5', 'E5', 'B4', 'E5', 'Gs5', 'B5', 'E5', null,
      'A5', 'E5', 'C5', 'A4', 'C5', 'E5', 'A5', 'C6', 'B5', 'Gs5', 'E5', 'B4', 'E5', 'Gs5', 'B5', null,
      // Iconic 1st-movement solo violin scalar run & rising Baroque sequence!
      'A5', null, 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'E5', 'A5', 'Gs5', 'A5', 'E5', 'C5', 'A4', null,
      'B5', null, 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'F5', 'B5', 'A5', 'B5', 'F5', 'D5', 'B4', null,
      'C6', null, 'C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'G5', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5',
      // Cadential Baroque flourish back to A minor
      'C5', 'E5', 'A5', 'E5', 'D5', 'F5', 'B5', 'F5', 'E5', 'Gs5', 'B5', 'Gs5', 'A5', 'E5', 'A4', null,
    ],
    bass: [
      'A2', 'A2', 'A3', 'A3', 'A2', 'A2', 'A3', 'A3', 'E2', 'E2', 'E3', 'E3', 'E2', 'E2', 'E3', null,
      'A2', 'E3', 'A3', 'E3', 'A2', 'E3', 'A3', 'E3', 'E2', 'B2', 'E3', 'B2', 'E2', 'B2', 'E3', null,
      'A2', 'A2', 'A2', 'A2', 'A3', 'A3', 'A3', 'A3', 'C3', 'C3', 'B2', 'A2', 'A2', 'E3', 'A2', null,
      'G2', 'G2', 'G2', 'G2', 'G3', 'G3', 'G3', 'G3', 'B2', 'B2', 'A2', 'G2', 'G2', 'D3', 'G2', null,
      'C3', 'C3', 'C3', 'C3', 'C4', 'C4', 'C4', 'C4', 'E3', 'E3', 'D3', 'C3', 'B2', 'A2', 'G2', 'F2',
      'E2', 'A2', 'C3', 'A2', 'D3', 'D3', 'B2', 'D3', 'E2', 'E3', 'Gs3', 'E3', 'A2', 'E3', 'A2', null,
    ],
    harmony: [
      'C4', null, 'E4', null, 'C4', null, 'E4', null, 'B3', null, 'E4', null, 'Gs4', null, 'B4', null,
      'C4', null, 'E4', null, 'A4', null, 'E4', null, 'Gs4', null, 'B4', null, 'E4', null, 'Gs4', null,
      'C5', null, 'C4', null, 'E4', null, 'A4', null, 'E4', null, 'D4', null, 'C4', null, 'E4', null,
      'D5', null, 'D4', null, 'F4', null, 'G4', null, 'D4', null, 'C4', null, 'B3', null, 'D4', null,
      'E5', null, 'E4', null, 'G4', null, 'C5', null, 'E4', null, 'G4', null, 'D4', null, 'C4', null,
      'A4', null, 'C5', null, 'F4', null, 'D4', null, 'Gs4', null, 'B4', null, 'C5', null, 'A4', null,
    ],
  },

  // 23. Vivaldi — The Four Seasons: Summer (Presto Storm in G minor!)
  'summer-vivaldi': {
    beatMs: 140,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      'G5', 'G5', 'G5', 'G5', 'A5', 'A5', 'A5', 'A5', 'Bb5', 'Bb5', 'Bb5', 'Bb5', 'C6', 'C6', 'C6', 'C6',
      'D6', 'C6', 'Bb5', 'A5', 'G5', 'Fs5', 'G5', 'A5', 'Bb5', 'A5', 'G5', 'Fs5', 'G5', 'D5', 'Bb4', 'G4',
      'Eb5', 'G5', 'Bb5', 'Eb6', 'D6', 'C6', 'Bb5', 'A5', 'D5', 'Fs5', 'A5', 'D6', 'C6', 'Bb5', 'A5', 'G5',
      'G5', 'Fs5', 'G5', 'A5', 'Bb5', 'A5', 'G5', 'Fs5', 'G5', 'D5', 'Bb4', 'D5', 'G5', null, 'G4', null,
    ],
    bass: [
      'G2', 'G2', 'G2', 'G2', 'Fs2', 'Fs2', 'Fs2', 'Fs2', 'G2', 'G2', 'G2', 'G2', 'Eb3', 'Eb3', 'Eb3', 'Eb3',
      'D3', 'D3', 'D3', 'D3', 'G2', 'G2', 'D3', 'D3', 'G2', 'G2', 'D3', 'D3', 'G2', 'G2', 'G2', 'G2',
      'Eb3', 'Eb3', 'Eb3', 'Eb3', 'C3', 'C3', 'C3', 'C3', 'D3', 'D3', 'D3', 'D3', 'D3', 'D3', 'Fs2', 'G2',
      'C3', 'D3', 'Eb3', 'C3', 'D3', 'D3', 'D3', 'D3', 'G2', 'D3', 'G2', 'D3', 'G2', null, 'G2', null,
    ],
  },

  // 24. Vivaldi — The Four Seasons: Autumn (Joyful F Major Harvest Dance!)
  'autumn-vivaldi': {
    beatMs: 210,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [
      'A5', null, 'F5', 'A5', 'C6', null, 'Bb5', 'A5', 'G5', 'A5', 'Bb5', 'G5', 'A5', 'F5', 'C5', null,
      'A5', null, 'F5', 'A5', 'C6', null, 'Bb5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', null, null, null,
      'G5', 'A5', 'Bb5', 'G5', 'A5', 'Bb5', 'C6', 'A5', 'Bb5', 'C6', 'D6', 'Bb5', 'C6', 'A5', 'F5', null,
      'Bb5', 'A5', 'G5', 'F5', 'G5', 'A5', 'G5', 'E5', 'F5', 'C5', 'A4', 'C5', 'F5', null, null, null,
    ],
    bass: [
      'F2', 'C3', 'F3', 'C3', 'F2', 'C3', 'F3', 'C3', 'C3', 'G3', 'C3', 'E3', 'F2', 'C3', 'F3', 'C3',
      'F2', 'C3', 'F3', 'C3', 'F2', 'C3', 'F3', 'C3', 'G2', 'D3', 'G3', 'G2', 'C3', 'G3', 'C3', null,
      'C3', 'G3', 'E3', 'C3', 'F2', 'C3', 'A3', 'F3', 'Bb2', 'F3', 'D3', 'Bb2', 'F2', 'C3', 'A3', 'F3',
      'Bb2', 'F3', 'G2', 'D3', 'C3', 'G3', 'C3', 'Bb2', 'F2', 'C3', 'F2', 'C3', 'F2', null, null, null,
    ],
    harmony: [
      'C5', null, 'A4', 'C5', 'F5', null, 'D5', 'C5', 'E5', 'F5', 'G5', 'E5', 'F5', 'C5', 'A4', null,
      'C5', null, 'A4', 'C5', 'F5', null, 'D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', null, null, null,
      'E5', 'F5', 'G5', 'E5', 'F5', 'G5', 'A5', 'F5', 'D5', 'E5', 'F5', 'D5', 'A5', 'F5', 'C5', null,
      'D5', 'C5', 'Bb4', 'A4', 'Bb4', 'C5', 'Bb4', 'G4', 'A4', 'A4', 'F4', 'A4', 'A4', null, null, null,
    ],
  },

  // 25. Vivaldi — Violin Concerto in A Minor, Op. 3, No. 6 (RV 356), 1st Movement — Allegro!
  'vivaldi-op3-no6-mvt1': {
    beatMs: 135,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      // Bars 1-2: Iconic opening tutti ritornello (A-minor rhythmic drive + 16th-note turn)
      'A4', null, 'E5', null, 'E5', null, 'E5', null, 'E5', 'F5', 'E5', 'D5', 'C5', null, 'B4', null,
      'A4', null, 'C5', null, 'E5', null, 'A5', null, 'Gs5', null, 'E5', null, 'B4', null, 'E5', null,
      // Bars 3-4: Sequential answer & rising Baroque scalar drive
      'A5', null, 'E5', 'F5', 'E5', 'D5', 'C5', 'B4', 'C5', null, 'D5', null, 'E5', null, 'E4', null,
      'A4', null, 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'E5', null, 'Gs5', null, 'A5', null, null, null,
      // Bars 5-6: Signature solo violin string-crossing bariolage (open E string crossings!)
      'A5', 'E5', 'A5', 'E5', 'A5', 'E5', 'C5', 'E5', 'B5', 'E5', 'B5', 'E5', 'B5', 'E5', 'D5', 'E5',
      'C6', 'E5', 'C6', 'E5', 'C6', 'E5', 'A5', 'E5', 'B5', 'Gs5', 'E5', 'B4', 'E5', 'Gs5', 'B5', 'E5',
      // Bars 7-8: Descending 16th-note Baroque sequence & dramatic A-minor tutti cadence
      'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4',
      'F5', 'E5', 'D5', 'C5', 'B4', 'E5', 'Gs5', 'B5', 'A5', 'E5', 'C5', 'E5', 'A5', null, 'A4', null,
    ],
    bass: [
      'A2', 'A2', 'A3', 'A3', 'A2', 'A2', 'A3', 'A3', 'C3', 'C3', 'B2', 'B2', 'A2', 'A2', 'E2', 'E2',
      'A2', 'A2', 'A2', 'A2', 'C3', 'C3', 'A2', 'A2', 'E2', 'E2', 'E3', 'E3', 'Gs2', 'Gs2', 'E2', 'E2',
      'A2', 'A2', 'C3', 'C3', 'D3', 'D3', 'E3', 'E3', 'A2', 'A2', 'F2', 'F2', 'E2', 'E2', 'E3', 'E3',
      'A2', 'A2', 'G2', 'G2', 'F2', 'F2', 'D2', 'D2', 'E2', 'E2', 'E3', 'E3', 'A2', null, 'A2', null,
      'A2', 'A2', 'A2', 'A2', 'A3', 'A3', 'A3', 'A3', 'Gs2', 'Gs2', 'Gs2', 'Gs2', 'E3', 'E3', 'E3', 'E3',
      'A2', 'A2', 'A2', 'A2', 'C3', 'C3', 'A2', 'A2', 'E2', 'E2', 'E3', 'E3', 'E2', 'E2', 'E3', 'E3',
      'F2', 'F2', 'F2', 'F2', 'D3', 'D3', 'D3', 'D3', 'E2', 'E2', 'E2', 'E2', 'C3', 'C3', 'C3', 'C3',
      'D3', 'D3', 'D3', 'D3', 'E2', 'E2', 'E3', 'E3', 'A2', 'E3', 'A3', 'E3', 'A2', null, 'A2', null,
    ],
    harmony: [
      'C4', null, 'C5', null, 'C5', null, 'C5', null, 'C5', null, 'B4', null, 'A4', null, 'Gs4', null,
      'C4', null, 'E4', null, 'A4', null, 'C5', null, 'B4', null, 'Gs4', null, 'E4', null, 'Gs4', null,
      'C5', null, 'C5', null, 'B4', null, 'Gs4', null, 'A4', null, 'A4', null, 'Gs4', null, 'B4', null,
      'C4', null, 'C4', null, 'A4', null, 'A4', null, 'Gs4', null, 'B4', null, 'C5', null, null, null,
      'C5', null, 'C5', null, 'A4', null, 'A4', null, 'Gs4', null, 'Gs4', null, 'B4', null, 'B4', null,
      'A4', null, 'A4', null, 'E4', null, 'C5', null, 'Gs4', null, 'B4', null, 'Gs4', null, 'B4', null,
      'C5', null, 'A4', null, 'F4', null, 'F4', null, 'B4', null, 'G4', null, 'E4', null, 'E4', null,
      'A4', null, 'F4', null, 'Gs4', null, 'B4', null, 'C5', null, 'A4', null, 'C5', null, 'A4', null,
    ],
  },
};

class ChiptuneAudioEngine {
  private ctx: AudioContext | null = null;
  private musicBus: GainNode | null = null;
  private prefs: AudioPrefs = { musicEnabled: true, sfxEnabled: true };
  private waltzTimer: number | null = null;
  private step = 0;
  private currentTrack: MusicTrackId = 'royal-waltz';
  private isRunning = false;
  private isBlurred = false;
  private resumeAfterDeactivate = false;

  constructor() {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      this.isBlurred = typeof document.hasFocus === 'function' ? !document.hasFocus() : false;

      const onVisibilityChange = () => {
        if (document.hidden || document.visibilityState === 'hidden') {
          this.pauseForInactive();
        } else {
          this.isBlurred = typeof document.hasFocus === 'function' ? !document.hasFocus() : false;
          this.maybeResumeAfterInactive();
        }
      };

      const onBlur = () => {
        this.isBlurred = true;
        this.pauseForInactive();
      };

      const onFocus = () => {
        this.isBlurred = false;
        this.maybeResumeAfterInactive();
      };

      const onPageHide = () => {
        this.pauseForInactive();
      };

      const onPageShow = () => {
        this.isBlurred = typeof document.hasFocus === 'function' ? !document.hasFocus() : false;
        this.maybeResumeAfterInactive();
      };

      const onUserGesture = () => {
        if (!document.hidden && this.isBlurred) {
          this.isBlurred = false;
          this.maybeResumeAfterInactive();
        }
      };

      document.addEventListener('visibilitychange', onVisibilityChange);
      window.addEventListener('blur', onBlur);
      window.addEventListener('focus', onFocus);
      window.addEventListener('pagehide', onPageHide);
      window.addEventListener('pageshow', onPageShow);
      window.addEventListener('beforeunload', onPageHide);
      window.addEventListener('pointerdown', onUserGesture, { capture: true });
      window.addEventListener('keydown', onUserGesture, { capture: true });
    }
  }

  private isInactive(): boolean {
    if (typeof document === 'undefined') return false;
    if (document.hidden || document.visibilityState === 'hidden') return true;
    return this.isBlurred;
  }

  private pauseForInactive(): void {
    if (this.isRunning) {
      this.resumeAfterDeactivate = true;
    }
    this.stopMusicInternal(true);
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }
  }

  private maybeResumeAfterInactive(): void {
    if (this.isInactive()) return;
    if (this.resumeAfterDeactivate && this.prefs.musicEnabled && !this.isRunning) {
      this.resumeAfterDeactivate = false;
      this.startMusic();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || this.isInactive()) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getCurrentTrack(): MusicTrackId {
    return this.currentTrack;
  }

  public isPlaying(): boolean {
    return this.isRunning;
  }

  public setPrefs(prefs: AudioPrefs): void {
    this.prefs = { ...prefs };
    if (!this.prefs.musicEnabled) {
      this.stopMusic();
    }
  }

  public setTrack(trackId: MusicTrackId): void {
    if (this.currentTrack === trackId) {
      if (this.prefs.musicEnabled && !this.isRunning && this.ctx && !this.isInactive()) {
        this.startMusic();
      }
      return;
    }
    const wasActive = this.isRunning || this.resumeAfterDeactivate;
    this.currentTrack = trackId;
    this.step = 0;
    if (wasActive) {
      this.stopMusicInternal(false);
      if (this.prefs.musicEnabled) {
        if (this.isInactive()) {
          this.resumeAfterDeactivate = true;
        } else {
          this.startMusic();
        }
      }
    }
  }

  /**
   * Immediately plays a chosen track (used by the Royal Music Room jukebox!)
   */
  public playTrack(trackId: MusicTrackId): void {
    if (typeof document !== 'undefined' && !document.hidden) {
      this.isBlurred = false;
    }
    this.currentTrack = trackId;
    this.step = 0;
    this.ensureContext();
    this.stopMusic();
    if (this.prefs.musicEnabled) {
      this.startMusic();
    }
  }

  public unlockAndMaybeStartMusic(trackId?: MusicTrackId): void {
    if (typeof document !== 'undefined' && !document.hidden) {
      this.isBlurred = false;
    }
    if (trackId) {
      this.currentTrack = trackId;
      this.step = 0;
    }
    this.ensureContext();
    if (this.prefs.musicEnabled) {
      if (this.isRunning) {
        this.stopMusic();
      }
      this.startMusic();
    }
  }

  private countTieSteps(track: Array<string | null>, startIdx: number): number {
    let count = 1;
    let i = startIdx + 1;
    while (i < track.length && track[i] === '-') {
      count += 1;
      i += 1;
    }
    return count;
  }

  public startMusic(): void {
    if (!this.prefs.musicEnabled || this.isRunning) return;
    if (this.isInactive()) {
      this.resumeAfterDeactivate = true;
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.resumeAfterDeactivate = false;
    const score = TRACKS[this.currentTrack] ?? TRACKS['royal-waltz'];
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(1, ctx.currentTime);
    bus.connect(ctx.destination);
    this.musicBus = bus;
    this.isRunning = true;

    const tick = () => {
      if (!this.isRunning || !this.prefs.musicEnabled) return;
      if (this.isInactive()) {
        this.pauseForInactive();
        return;
      }
      const activeCtx = this.ctx;
      const activeBus = this.musicBus;
      if (!activeCtx || !activeBus || activeCtx.state !== 'running') return;

      const idx = this.step % score.melody.length;
      const mel = score.melody[idx];
      const bass = score.bass[idx];
      const harm = score.harmony ? score.harmony[idx] : null;
      const harm2 = score.harmony2 ? score.harmony2[idx] : null;
      const now = activeCtx.currentTime;
      const stepSec = score.beatMs / 1000;

      if (score.legato) {
        if (mel && mel !== '-' && NOTE_FREQ[mel]) {
          const dur = this.countTieSteps(score.melody, idx) * stepSec;
          this.playStringTone(activeCtx, activeBus, NOTE_FREQ[mel], now, dur, 0.048, 1350);
        }
        if (harm && harm !== '-' && NOTE_FREQ[harm]) {
          const dur = this.countTieSteps(score.harmony!, idx) * stepSec;
          this.playStringTone(activeCtx, activeBus, NOTE_FREQ[harm], now, dur, 0.026, 900);
        }
        if (harm2 && harm2 !== '-' && NOTE_FREQ[harm2]) {
          const dur = this.countTieSteps(score.harmony2!, idx) * stepSec;
          this.playStringTone(activeCtx, activeBus, NOTE_FREQ[harm2], now, dur, 0.024, 780);
        }
        if (bass && bass !== '-' && NOTE_FREQ[bass]) {
          const dur = this.countTieSteps(score.bass, idx) * stepSec;
          this.playStringTone(activeCtx, activeBus, NOTE_FREQ[bass], now, dur, 0.042, 460);
        }
      } else {
        const noteDur = Math.max(0.16, stepSec * 0.92);
        if (mel && NOTE_FREQ[mel]) {
          const vol =
            score.melodyWave === 'sawtooth'
              ? 0.026
              : score.melodyWave === 'square'
                ? 0.03
                : 0.052;
          this.playTone(activeCtx, NOTE_FREQ[mel], score.melodyWave, now, noteDur, vol, activeBus);
        }
        if (bass && NOTE_FREQ[bass]) {
          const vol = score.bassWave === 'square' ? 0.022 : 0.044;
          this.playTone(activeCtx, NOTE_FREQ[bass], score.bassWave, now, noteDur, vol, activeBus);
        }
        if (harm && NOTE_FREQ[harm]) {
          this.playTone(activeCtx, NOTE_FREQ[harm], 'sine', now, noteDur * 0.85, 0.02, activeBus);
        }
      }

      this.step += 1;
    };

    if (ctx.state === 'running') {
      tick();
    } else {
      const startStep = this.step;
      void ctx
        .resume()
        .then(() => {
          if (this.isRunning && !this.isInactive() && this.step === startStep) {
            tick();
          }
        })
        .catch(() => {});
    }
    this.waltzTimer = window.setInterval(tick, score.beatMs);
  }

  private stopMusicInternal(immediateSilence: boolean): void {
    this.isRunning = false;
    if (this.waltzTimer !== null) {
      window.clearInterval(this.waltzTimer);
      this.waltzTimer = null;
    }
    if (this.musicBus && this.ctx) {
      const oldBus = this.musicBus;
      this.musicBus = null;
      const now = this.ctx.currentTime;
      oldBus.gain.cancelScheduledValues(now);
      if (immediateSilence) {
        oldBus.gain.setValueAtTime(0.0001, now);
        try {
          oldBus.disconnect();
        } catch {
          // Already disconnected
        }
      } else {
        oldBus.gain.setValueAtTime(Math.max(0.0001, oldBus.gain.value), now);
        oldBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        window.setTimeout(() => {
          try {
            oldBus.disconnect();
          } catch {
            // Already disconnected
          }
        }, 80);
      }
    }
  }

  public stopMusic(): void {
    this.resumeAfterDeactivate = false;
    this.stopMusicInternal(false);
  }

  private playStringTone(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    cutoffHz: number
  ): void {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, startTime);
    filter.Q.setValueAtTime(0.7, startTime);

    const gain = ctx.createGain();
    const attack = Math.min(0.26, duration * 0.3);
    const release = 0.24;
    const holdEnd = startTime + Math.max(attack + 0.04, duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + attack);
    gain.gain.setValueAtTime(volume * 0.96, holdEnd);
    gain.gain.exponentialRampToValueAtTime(0.0001, holdEnd + release);

    filter.connect(gain);
    gain.connect(dest);

    // Pair of gently detuned oscillators creates a warm orchestral string ensemble shimmer
    const detunes = [-4, 4];
    for (const detune of detunes) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(detune, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(holdEnd + release + 0.03);
    }
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    volume: number,
    dest?: AudioNode
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest ?? ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playKeyClick(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, 680, 'square', ctx.currentTime, 0.045, 0.038);
  }

  public playBackspace(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, 360, 'triangle', ctx.currentTime, 0.06, 0.05);
  }

  public playCorrect(isFast: boolean): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = isFast ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
    notes.forEach((f, i) => {
      this.playTone(ctx, f, 'square', now + i * 0.055, 0.14, 0.05);
    });
  }

  public playAuraLevelUp(level: 1 | 2): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes =
      level === 2
        ? [440, 554.37, 659.25, 880, 1108.73, 1318.5]
        : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(ctx, f, 'sawtooth', now + i * 0.04, 0.16, 0.045);
      this.playTone(ctx, f * 0.5, 'triangle', now + i * 0.04, 0.2, 0.05);
    });
  }

  public playAuraAutoSkip(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 880, 1174.66, 1567.98].forEach((f, i) => {
      this.playTone(ctx, f, 'triangle', now + i * 0.04, 0.18, 0.08);
    });
  }

  public playMistake(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(ctx, 240, 'sawtooth', now, 0.16, 0.06);
    this.playTone(ctx, 185, 'sawtooth', now + 0.14, 0.24, 0.06);
  }

  public playVictory(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.28, 0.44, 0.54];
    fanfare.forEach((f, i) => {
      this.playTone(ctx, f, 'square', now + times[i], i === fanfare.length - 1 ? 0.42 : 0.14, 0.055);
    });
  }

  public playWeddingBells(): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bells = [
      { f: 523.25, t: 0, d: 0.28 },
      { f: 698.46, t: 0.24, d: 0.22 },
      { f: 698.46, t: 0.44, d: 0.18 },
      { f: 698.46, t: 0.62, d: 0.45 },
      { f: 587.33, t: 1.05, d: 0.25 },
      { f: 659.25, t: 1.28, d: 0.45 },
    ];
    bells.forEach((b) => {
      this.playTone(ctx, b.f, 'triangle', now + b.t, b.d, 0.09);
      this.playTone(ctx, b.f * 2, 'sine', now + b.t, b.d * 0.6, 0.03);
    });
  }
}

export const audioEngine = new ChiptuneAudioEngine();
