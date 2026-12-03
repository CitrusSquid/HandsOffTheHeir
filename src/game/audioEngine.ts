import type { AudioPrefs, MusicTrackId } from './types';

const NOTE_FREQ: Record<string, number> = {
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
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
};

interface TrackScore {
  beatMs: number;
  melodyWave: OscillatorType;
  bassWave: OscillatorType;
  melody: Array<string | null>;
  bass: Array<string | null>;
  harmony?: Array<string | null>;
}

// 96-beat (32 full bars in 3/4) Grand Royal Salon Waltz — much longer initial & Tea Parlor track!
const ROYAL_SALON_WALTZ: TrackScore = {
  beatMs: 300,
  melodyWave: 'triangle',
  bassWave: 'sine',
  melody: [
    // Section A (Bars 1-8): Graceful C major royal waltz
    'E5', 'G5', 'C5',   'D5', 'F5', 'B4',   'C5', 'E5', 'G5',   'A5', 'G5', 'E5',
    'F5', 'A5', 'D5',   'E5', 'G5', 'C5',   'D5', 'E5', 'D5',   'C5', null, 'G4',
    // Section A' (Bars 9-16): Climbing ornate variation
    'E5', 'G5', 'C6',   'B5', 'A5', 'G5',   'A5', 'F5', 'D5',   'G5', 'E5', 'C5',
    'F5', 'D5', 'B4',   'E5', 'C5', 'A4',   'D5', 'G5', 'B4',   'C5', null, 'E5',
    // Section B (Bars 17-24): Expressive A minor / F major ballroom bridge
    'A5', 'E5', 'C5',   'B5', 'E5', 'Gs4',  'A5', 'G5', 'F5',   'E5', null, 'C5',
    'D5', 'F5', 'A5',   'G5', 'E5', 'C5',   'B4', 'D5', 'G5',   'E5', 'D5', 'C5',
    // Section C (Bars 25-32): Sparkling finale returning home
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
};

// Stage 2: Rose Conservatory — Moonlit Glasshouse Minuet (G Major / E Minor)
const ROSE_CONSERVATORY_MINUET: TrackScore = {
  beatMs: 280,
  melodyWave: 'sine',
  bassWave: 'triangle',
  melody: [
    'D5', 'G5', 'Fs5',  'G5', 'B5', 'D5',   'E5', 'G5', 'C5',   'B4', 'D5', 'G4',
    'A4', 'C5', 'E5',   'D5', 'Fs5', 'A5',  'G5', 'Fs5', 'E5',  'D5', null, 'B4',
    'E5', 'G5', 'B5',   'A5', 'G5', 'Fs5',  'G5', 'E5', 'B4',   'C5', 'E5', 'A4',
    'B4', 'D5', 'G5',   'A5', 'Fs5', 'D5',  'G5', 'D5', 'B4',   'G4', null, null,
  ],
  bass: [
    'G3', 'D4', 'D4',   'B2', 'G3', 'G3',   'C3', 'G3', 'G3',   'G3', 'D4', 'D4',
    'A2', 'E3', 'E3',   'D3', 'A3', 'A3',   'E3', 'B3', 'B3',   'D3', 'A3', 'Fs3',
    'E3', 'B3', 'B3',   'D3', 'A3', 'A3',   'E3', 'B3', 'B3',   'A2', 'E3', 'E3',
    'G3', 'D4', 'D4',   'D3', 'A3', 'A3',   'G3', 'D4', 'B3',   'G3', null, 'D3',
  ],
};

// Stage 3: Gilded Ballroom — Stately D Minor Baroque Gavotte
const GILDED_BALLROOM_GAVOTTE: TrackScore = {
  beatMs: 255,
  melodyWave: 'square',
  bassWave: 'triangle',
  melody: [
    'A5', 'F5', 'D5', 'A4',   'Bb4', 'D5', 'G5', 'F5',
    'E5', 'Cs5', 'A4', 'E5',  'F5', 'D5', 'A4', null,
    'D5', 'F5', 'A5', 'G5',   'F5', 'E5', 'D5', 'C5',
    'Bb4', 'D5', 'F5', 'E5',  'A4', 'Cs5', 'E5', null,
    'F5', 'A5', 'C6', 'A5',   'G5', 'Bb5', 'A5', 'G5',
    'F5', 'E5', 'D5', 'Cs5',  'D5', 'F5', 'A5', null,
  ],
  bass: [
    'D3', 'A3', 'F3', 'A3',   'G3', 'D4', 'Bb3', 'D4',
    'A2', 'E3', 'A3', 'E3',   'D3', 'A3', 'D3', 'A3',
    'D3', 'A3', 'F3', 'A3',   'C3', 'G3', 'E3', 'G3',
    'Bb2', 'F3', 'D3', 'F3',  'A2', 'E3', 'A3', 'E3',
    'F3', 'C4', 'A3', 'C4',   'G3', 'D4', 'Bb3', 'D4',
    'A2', 'E3', 'A3', 'E3',   'D3', 'A3', 'D3', null,
  ],
};

// Stage 4: Grand Royal Gala — Energetic A Minor Masquerade Allegro
const GRAND_GALA_ALLEGRO: TrackScore = {
  beatMs: 225,
  melodyWave: 'triangle',
  bassWave: 'square',
  melody: [
    'E5', 'A5', 'B5',   'C6', 'B5', 'A5',   'Gs5', 'B5', 'E5',  'A5', 'E5', 'C5',
    'D5', 'F5', 'A5',   'G5', 'E5', 'C5',   'B4', 'E5', 'Gs5',  'A5', null, 'E5',
    'C6', 'B5', 'A5',   'G5', 'F5', 'E5',   'F5', 'A5', 'D5',   'E5', 'G5', 'C5',
    'D5', 'B4', 'Gs4',  'E5', 'C5', 'A4',   'B4', 'E5', 'Gs5',  'A5', null, null,
  ],
  bass: [
    'A2', 'E3', 'A3',   'A2', 'E3', 'A3',   'E3', 'B3', 'Gs3',  'A2', 'E3', 'A3',
    'D3', 'A3', 'F3',   'C3', 'G3', 'E3',   'E3', 'B3', 'Gs3',  'A2', 'E3', 'A3',
    'A2', 'E3', 'A3',   'C3', 'G3', 'C4',   'D3', 'A3', 'F3',   'C3', 'G3', 'E3',
    'E3', 'B3', 'Gs3',  'A2', 'E3', 'A3',   'E3', 'B3', 'Gs3',  'A2', null, 'E3',
  ],
};

// 24 Card Parlor — Playful F Major Chamber Rag
const GAME24_PARLOR_THEME: TrackScore = {
  beatMs: 260,
  melodyWave: 'triangle',
  bassWave: 'sine',
  melody: [
    'C5', 'F5', 'A5', 'G5',   'F5', 'D5', 'C5', null,
    'D5', 'F5', 'Bb5', 'A5',  'G5', 'E5', 'C5', null,
    'A4', 'C5', 'F5', 'A5',   'G5', 'F5', 'E5', 'D5',
    'C5', 'E5', 'G5', 'Bb4',  'A4', 'C5', 'F5', null,
    'Bb5', 'A5', 'G5', 'F5',  'E5', 'G5', 'C5', null,
    'A5', 'G5', 'F5', 'D5',   'C5', 'G5', 'F5', null,
  ],
  bass: [
    'F3', 'C4', 'A3', 'C4',   'F3', 'C4', 'A3', 'C4',
    'Bb3', 'F4', 'D4', 'F4',  'C3', 'G3', 'E3', 'G3',
    'F3', 'C4', 'A3', 'C4',   'G3', 'D4', 'Bb3', 'D4',
    'C3', 'G3', 'E3', 'G3',   'F3', 'C4', 'F3', 'C4',
    'Bb3', 'F4', 'D4', 'F4',  'C3', 'G3', 'E3', 'G3',
    'D3', 'A3', 'Bb3', 'F3',  'C3', 'G3', 'F3', null,
  ],
};

const TRACKS: Record<MusicTrackId, TrackScore> = {
  title: ROYAL_SALON_WALTZ,
  'tea-parlor': ROYAL_SALON_WALTZ,
  'rose-conservatory': ROSE_CONSERVATORY_MINUET,
  'gilded-ballroom': GILDED_BALLROOM_GAVOTTE,
  'grand-gala': GRAND_GALA_ALLEGRO,
  'game-24': GAME24_PARLOR_THEME,
};

class ChiptuneAudioEngine {
  private ctx: AudioContext | null = null;
  private prefs: AudioPrefs = { musicEnabled: true, sfxEnabled: true };
  private waltzTimer: number | null = null;
  private step = 0;
  private currentTrack: MusicTrackId = 'title';
  private isRunning = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setPrefs(prefs: AudioPrefs): void {
    this.prefs = { ...prefs };
    if (!this.prefs.musicEnabled) {
      this.stopMusic();
    }
  }

  public setTrack(trackId: MusicTrackId): void {
    if (this.currentTrack === trackId) {
      if (this.prefs.musicEnabled && !this.isRunning && this.ctx) {
        this.startMusic();
      }
      return;
    }
    this.currentTrack = trackId;
    this.step = 0;
    if (this.isRunning) {
      this.stopMusic();
      if (this.prefs.musicEnabled) {
        this.startMusic();
      }
    }
  }

  public unlockAndMaybeStartMusic(trackId?: MusicTrackId): void {
    if (trackId) {
      this.currentTrack = trackId;
    }
    this.ensureContext();
    if (this.prefs.musicEnabled) {
      if (this.isRunning) {
        this.stopMusic();
      }
      this.startMusic();
    }
  }

  public startMusic(): void {
    if (!this.prefs.musicEnabled || this.isRunning) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const score = TRACKS[this.currentTrack] ?? ROYAL_SALON_WALTZ;
    this.isRunning = true;

    const tick = () => {
      if (!this.isRunning || !this.prefs.musicEnabled) return;
      const activeCtx = this.ctx;
      if (!activeCtx || activeCtx.state !== 'running') return;

      const idx = this.step % score.melody.length;
      const mel = score.melody[idx];
      const bass = score.bass[idx];
      const harm = score.harmony ? score.harmony[idx] : null;
      const now = activeCtx.currentTime;

      if (mel && NOTE_FREQ[mel]) {
        const vol = score.melodyWave === 'square' ? 0.032 : 0.052;
        this.playTone(activeCtx, NOTE_FREQ[mel], score.melodyWave, now, 0.23, vol);
      }
      if (bass && NOTE_FREQ[bass]) {
        const vol = score.bassWave === 'square' ? 0.024 : 0.045;
        this.playTone(activeCtx, NOTE_FREQ[bass], score.bassWave, now, 0.22, vol);
      }
      if (harm && NOTE_FREQ[harm]) {
        this.playTone(activeCtx, NOTE_FREQ[harm], 'sine', now, 0.18, 0.022);
      }

      this.step += 1;
    };

    tick();
    this.waltzTimer = window.setInterval(tick, score.beatMs);
  }

  public stopMusic(): void {
    this.isRunning = false;
    if (this.waltzTimer !== null) {
      window.clearInterval(this.waltzTimer);
      this.waltzTimer = null;
    }
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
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
