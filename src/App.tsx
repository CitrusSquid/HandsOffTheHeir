import { useEffect, useState } from 'react';
import { DanceScreen } from './components/DanceScreen';
import { Game24Screen } from './components/Game24Screen';
import { IntroCutscene } from './components/IntroCutscene';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StageSelectScreen } from './components/StageSelectScreen';
import { TitleScreen } from './components/TitleScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { WardrobeScreen } from './components/WardrobeScreen';
import { WeddingScreen } from './components/WeddingScreen';
import { audioEngine, pickRandomMusicTrack } from './game/audioEngine';
import { BALLROOM_STAGES } from './game/mathEngine';
import { createDefaultProfile, loadProfile, saveProfile } from './game/storage';
import { getColorSchemeOption } from './game/themes';
import type {
  ColorSchemeId,
  DanceSummary,
  GameScreen,
  PlayerProfile,
  PrincessAppearance,
  StageDefinition,
} from './game/types';
import { evaluateUnlocks } from './game/wardrobeData';

/**
 * Enables click-and-drag vertical scrolling on desktop without visible scrollbars
 * (touch devices naturally scroll via swipe).
 */
function useClickDragScroll() {
  useEffect(() => {
    let dragging = false;
    let moved = false;
    let startY = 0;
    let startScrollTop = 0;
    let scrollTarget: HTMLElement | null = null;

    const findScrollableAncestor = (el: HTMLElement | null): HTMLElement | null => {
      let cur = el;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const style = window.getComputedStyle(cur);
        const canScroll =
          (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
          cur.scrollHeight > cur.clientHeight + 2;
        if (canScroll) return cur;
        cur = cur.parentElement;
      }
      return null;
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a, input, select, textarea, canvas')) return;

      const ancestor = findScrollableAncestor(target);
      const pageScrollable = document.documentElement.scrollHeight > window.innerHeight + 2;
      if (!ancestor && !pageScrollable) return;

      dragging = true;
      moved = false;
      startY = e.clientY;
      scrollTarget = ancestor;
      startScrollTop = ancestor ? ancestor.scrollTop : window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 4) moved = true;
      if (!moved) return;

      if (scrollTarget) {
        scrollTarget.scrollTop = startScrollTop - dy;
      } else {
        window.scrollTo(0, startScrollTop - dy);
      }
    };

    const onMouseUp = () => {
      dragging = false;
      scrollTarget = null;
    };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseleave', onMouseUp);

    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseleave', onMouseUp);
    };
  }, []);
}

export default function App() {
  useClickDragScroll();

  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [wardrobeReturnScreen, setWardrobeReturnScreen] = useState<GameScreen>('TITLE');
  const [activeStage, setActiveStage] = useState<StageDefinition>(BALLROOM_STAGES[0]);
  const [sessionKey, setSessionKey] = useState(0);
  const [lastSummary, setLastSummary] = useState<DanceSummary | null>(null);

  useEffect(() => {
    audioEngine.setPrefs(profile.audioPrefs);
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    document.documentElement.dataset.theme = profile.colorScheme;
    const scheme = getColorSchemeOption(profile.colorScheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', scheme.metaThemeColor);
    }
  }, [profile.colorScheme]);

  useEffect(() => {
    if (screen === 'STAGES' || screen === 'WARDROBE' || screen === 'INTRO') {
      audioEngine.setTrack('royal-waltz');
    }
  }, [screen]);

  useEffect(() => {
    return () => {
      audioEngine.stopMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    setProfile((prev) => {
      const nextMusic = !prev.audioPrefs.musicEnabled;
      const nextPrefs = { ...prev.audioPrefs, musicEnabled: nextMusic };
      audioEngine.setPrefs(nextPrefs);
      if (nextMusic) {
        audioEngine.startMusic();
      } else {
        audioEngine.stopMusic();
      }
      return { ...prev, audioPrefs: nextPrefs };
    });
  };

  const handleToggleSfx = () => {
    setProfile((prev) => ({
      ...prev,
      audioPrefs: {
        ...prev.audioPrefs,
        sfxEnabled: !prev.audioPrefs.sfxEnabled,
      },
    }));
  };

  const handleCycleNumpadLayout = () => {
    audioEngine.playKeyClick();
    setProfile((prev) => ({
      ...prev,
      numpadLayout: prev.numpadLayout === 'default' ? 'alternative' : 'default',
    }));
  };

  const handleSelectColorScheme = (schemeId: ColorSchemeId) => {
    audioEngine.playKeyClick();
    setProfile((prev) => ({
      ...prev,
      colorScheme: schemeId,
    }));
  };

  const handleResetProgress = () => {
    const fresh = createDefaultProfile();
    fresh.audioPrefs = { ...profile.audioPrefs };
    fresh.numpadLayout = profile.numpadLayout;
    fresh.colorScheme = profile.colorScheme;
    setProfile(fresh);
    setLastSummary(null);
  };

  const handlePlayFromTitle = () => {
    audioEngine.unlockAndMaybeStartMusic('royal-waltz');
    setScreen('STAGES');
  };

  const handleIntroComplete = () => {
    audioEngine.unlockAndMaybeStartMusic('royal-waltz');
    setProfile((prev) => ({ ...prev, hasSeenIntro: true }));
    setScreen('TITLE');
  };

  const handleStartStage = (stage: StageDefinition) => {
    const randomTrack = pickRandomMusicTrack(audioEngine.getCurrentTrack());
    const stageWithRandomTrack: StageDefinition = {
      ...stage,
      musicTrackId: randomTrack,
    };
    audioEngine.unlockAndMaybeStartMusic(randomTrack);
    setActiveStage(stageWithRandomTrack);
    setSessionKey((k) => k + 1);
    setScreen(stageWithRandomTrack.game24Mode ? 'PLAY_24' : 'DANCE');
  };

  const handleDanceFinish = (rawSummary: DanceSummary) => {
    const nextTotalDismissed = profile.totalSuitorsDismissed + rawSummary.suitorsDismissed;
    const nextHighestStreak = Math.max(profile.highestStreakEver, rawSummary.bestStreak);
    const nextTotalWins = profile.totalWins + (rawSummary.won ? 1 : 0);

    const prevRecord = profile.stageRecords[rawSummary.stage.id];
    const isAllegro = rawSummary.stage.difficulty === 'allegro';

    const nextStageRecords = rawSummary.stage.isCustom
      ? profile.stageRecords
      : {
          ...profile.stageRecords,
          [rawSummary.stage.id]: {
            cleared: Boolean(prevRecord?.cleared || rawSummary.won),
            adagioStars: isAllegro
              ? (prevRecord?.adagioStars ?? 0)
              : Math.max(prevRecord?.adagioStars ?? 0, rawSummary.stars),
            allegroStars: isAllegro
              ? Math.max(prevRecord?.allegroStars ?? 0, rawSummary.stars)
              : (prevRecord?.allegroStars ?? 0),
            bestStreak: Math.max(prevRecord?.bestStreak ?? 0, rawSummary.bestStreak),
          },
        };

    const candidateProfile: PlayerProfile = {
      ...profile,
      totalSuitorsDismissed: nextTotalDismissed,
      highestStreakEver: nextHighestStreak,
      totalWins: nextTotalWins,
      stageRecords: nextStageRecords,
    };

    const unlockResult = evaluateUnlocks(candidateProfile);
    const finalProfile: PlayerProfile = {
      ...candidateProfile,
      unlockedIds: unlockResult.nextUnlockedIds,
    };

    setProfile(finalProfile);
    setLastSummary({
      ...rawSummary,
      newlyUnlockedNames: unlockResult.newlyUnlockedNames,
    });
    setScreen(rawSummary.won ? 'VICTORY' : 'WEDDING');
  };

  const handleUpdateAppearance = (nextAppearance: PrincessAppearance) => {
    audioEngine.playKeyClick();
    setProfile((prev) => ({
      ...prev,
      appearance: nextAppearance,
    }));
  };

  const handleOpenWardrobe = (from: GameScreen) => {
    audioEngine.unlockAndMaybeStartMusic('royal-waltz');
    setWardrobeReturnScreen(from);
    setScreen('WARDROBE');
  };

  return (
    <div className="min-h-screen bg-[var(--t-bg)] text-[var(--t-ink)]">
      {screen === 'TITLE' && (
        <TitleScreen
          profile={profile}
          onPlay={handlePlayFromTitle}
          onOpenWardrobe={() => handleOpenWardrobe('TITLE')}
          onWatchIntro={() => {
            audioEngine.unlockAndMaybeStartMusic('royal-waltz');
            setScreen('INTRO');
          }}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
          onCycleNumpadLayout={handleCycleNumpadLayout}
          onSelectColorScheme={handleSelectColorScheme}
          onResetProgress={handleResetProgress}
        />
      )}

      {screen === 'INTRO' && (
        <IntroCutscene appearance={profile.appearance} onComplete={handleIntroComplete} />
      )}

      {screen === 'STAGES' && (
        <StageSelectScreen
          profile={profile}
          onStartStage={handleStartStage}
          onBack={() => setScreen('TITLE')}
        />
      )}

      {screen === 'DANCE' && (
        <DanceScreen
          key={sessionKey}
          stage={activeStage}
          appearance={profile.appearance}
          audioPrefs={profile.audioPrefs}
          numpadLayout={profile.numpadLayout}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
          onFinish={handleDanceFinish}
          onExit={() => setScreen('STAGES')}
        />
      )}

      {screen === 'PLAY_24' && (
        <Game24Screen
          key={sessionKey}
          stage={activeStage}
          appearance={profile.appearance}
          audioPrefs={profile.audioPrefs}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
          onFinish={handleDanceFinish}
          onExit={() => setScreen('STAGES')}
        />
      )}

      {screen === 'VICTORY' && lastSummary && (
        <VictoryScreen
          summary={lastSummary}
          appearance={profile.appearance}
          onPlayAgain={() => handleStartStage(activeStage)}
          onChooseStage={() => setScreen('STAGES')}
          onOpenWardrobe={() => handleOpenWardrobe('STAGES')}
        />
      )}

      {screen === 'WEDDING' && lastSummary && (
        <WeddingScreen
          summary={lastSummary}
          appearance={profile.appearance}
          onPlayAgain={() => handleStartStage(activeStage)}
          onChooseStage={() => setScreen('STAGES')}
        />
      )}

      {screen === 'WARDROBE' && (
        <WardrobeScreen
          profile={profile}
          onUpdateAppearance={handleUpdateAppearance}
          onBack={() => setScreen(wardrobeReturnScreen)}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
