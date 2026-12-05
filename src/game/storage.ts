import { COLOR_SCHEME_IDS } from './themes';
import type { ColorSchemeId, NumpadLayout, PlayerProfile, StageRecord } from './types';
import { DEFAULT_APPEARANCE, getStarterUnlockedIds } from './wardrobeData';

const STORAGE_KEY = 'hands_off_the_heir_profile_v1';

function parseNumpadLayout(value: unknown): NumpadLayout {
  return value === 'alternative' ? 'alternative' : 'default';
}

function parseColorScheme(value: unknown): ColorSchemeId {
  return typeof value === 'string' && COLOR_SCHEME_IDS.includes(value as ColorSchemeId)
    ? (value as ColorSchemeId)
    : 'royal-velvet';
}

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
    numpadLayout: 'default',
    colorScheme: 'royal-velvet',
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

    // Migrate legacy bestStars records seamlessly into adagioStars
    const migratedRecords: Record<string, StageRecord> = {};
    if (parsed.stageRecords) {
      for (const [key, rec] of Object.entries(parsed.stageRecords)) {
        const legacy = rec as Partial<StageRecord> & { bestStars?: number };
        migratedRecords[key] = {
          cleared: Boolean(legacy.cleared),
          adagioStars:
            typeof legacy.adagioStars === 'number'
              ? legacy.adagioStars
              : typeof legacy.bestStars === 'number'
                ? legacy.bestStars
                : 0,
          allegroStars: typeof legacy.allegroStars === 'number' ? legacy.allegroStars : 0,
          bestStreak: typeof legacy.bestStreak === 'number' ? legacy.bestStreak : 0,
        };
      }
    }

    return {
      appearance: {
        ...DEFAULT_APPEARANCE,
        ...(parsed.appearance ?? {}),
      },
      unlockedIds: mergedUnlocked,
      stageRecords: migratedRecords,
      totalSuitorsDismissed:
        typeof parsed.totalSuitorsDismissed === 'number' ? parsed.totalSuitorsDismissed : 0,
      highestStreakEver:
        typeof parsed.highestStreakEver === 'number' ? parsed.highestStreakEver : 0,
      totalWins: typeof parsed.totalWins === 'number' ? parsed.totalWins : 0,
      hasSeenIntro: Boolean(parsed.hasSeenIntro),
      audioPrefs: {
        musicEnabled: parsed.audioPrefs?.musicEnabled ?? true,
        sfxEnabled: parsed.audioPrefs?.sfxEnabled ?? true,
      },
      numpadLayout: parseNumpadLayout(parsed.numpadLayout),
      colorScheme: parseColorScheme(parsed.colorScheme),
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
