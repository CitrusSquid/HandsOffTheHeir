import type { PlayerProfile } from './types';
import { DEFAULT_APPEARANCE, getStarterUnlockedIds } from './wardrobeData';

const STORAGE_KEY = 'hands_off_the_heir_profile_v1';

export function createDefaultProfile(): PlayerProfile {
  return {
    appearance: { ...DEFAULT_APPEARANCE },
    unlockedIds: getStarterUnlockedIds(),
    stageRecords: {},
    totalSuitorsDismissed: 0,
    highestStreakEver: 0,
    totalWins: 0,
    hasSeenIntro: false,
    audioPrefs: {
      musicEnabled: true,
      sfxEnabled: true,
    },
  };
}

export function loadProfile(): PlayerProfile {
  const fallback = createDefaultProfile();
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    const starterIds = getStarterUnlockedIds();
    const mergedUnlocked = Array.from(new Set([...starterIds, ...(parsed.unlockedIds ?? [])]));

    return {
      appearance: {
        ...DEFAULT_APPEARANCE,
        ...(parsed.appearance ?? {}),
      },
      unlockedIds: mergedUnlocked,
      stageRecords: parsed.stageRecords ?? {},
      totalSuitorsDismissed: typeof parsed.totalSuitorsDismissed === 'number' ? parsed.totalSuitorsDismissed : 0,
      highestStreakEver: typeof parsed.highestStreakEver === 'number' ? parsed.highestStreakEver : 0,
      totalWins: typeof parsed.totalWins === 'number' ? parsed.totalWins : 0,
      hasSeenIntro: Boolean(parsed.hasSeenIntro),
      audioPrefs: {
        musicEnabled: parsed.audioPrefs?.musicEnabled ?? true,
        sfxEnabled: parsed.audioPrefs?.sfxEnabled ?? true,
      },
    };
  } catch {
    return fallback;
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    }
  } catch {
    // Ignore private-browsing quota errors cleanly
  }
}
