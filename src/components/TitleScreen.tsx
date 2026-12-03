import React, { useState } from 'react';
import {
  Calculator,
  Crown,
  Download,
  Film,
  HelpCircle,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { drawTitleScene } from '../game/pixelArt';
import type { PlayerProfile } from '../game/types';
import { ACCESSORIES, DRESSES, HAIR_COLORS, HAIR_STYLES } from '../game/wardrobeData';
import { PixelCanvas } from './PixelCanvas';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleScreenProps {
  profile: PlayerProfile;
  onPlay: () => void;
  onOpenWardrobe: () => void;
  onWatchIntro: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onResetProgress: () => void;
}

declare const __OFFLINE_SINGLEFILE__: boolean | undefined;

export const TitleScreen: React.FC<TitleScreenProps> = ({
  profile,
  onPlay,
  onOpenWardrobe,
  onWatchIntro,
  onToggleMusic,
  onToggleSfx,
  onResetProgress,
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const isStandaloneHtml =
    typeof __OFFLINE_SINGLEFILE__ !== 'undefined' && __OFFLINE_SINGLEFILE__ === true;

  const totalWardrobe =
    HAIR_STYLES.length + HAIR_COLORS.length + DRESSES.length + ACCESSORIES.length;
  const unlockedCount = profile.unlockedIds.length;

  const handleDownloadOffline = async () => {
    if (isStandaloneHtml) {
      setDownloadNote('You are already playing the self-contained offline HTML version.');
      return;
    }
    try {
      const res = await fetch('/hands-off-the-heir-offline.html');
      if (!res.ok) {
        setDownloadNote('Run "npm run build:offline" to generate the standalone HTML file.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hands-off-the-heir.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDownloadNote('Downloaded hands-off-the-heir.html — open it anytime with no internet.');
    } catch {
      setDownloadNote('Offline HTML file can be built anytime with "npm run build:offline".');
    }
  };

  return (
    <main className="mx-auto flex h-[100dvh] w-full max-w-5xl flex-col justify-between overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
      {/* Main Centered Show-Don't-Tell Hero */}
      <section className="my-auto flex min-h-0 flex-1 flex-col items-center justify-center gap-4 landscape:grid landscape:grid-cols-12 landscape:items-center landscape:gap-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Dramatic Visual Title Artwork (Show, Don't Tell) */}
        <div className="w-full max-w-xl landscape:col-span-7 lg:col-span-7">
          <div className="pixel-frame overflow-hidden bg-[#261724] p-1.5 sm:p-2.5">
            <PixelCanvas
              width={192}
              height={112}
              ariaLabel="16-bit pixel art scene of the princess standing proudly beside her royal treasure chest with a glowing math aura while a queue of kneeling princes tries to propose"
              className="aspect-[192/112] w-full border-2 border-[#0E070D]"
              onDraw={(ctx, frame) => drawTitleScene(ctx, profile.appearance, frame)}
            />
          </div>
        </div>

        {/* Clean Title + Core Action Stack */}
        <div className="flex w-full max-w-md flex-col items-center text-center landscape:col-span-5 landscape:items-start landscape:text-left lg:col-span-5 lg:items-start lg:text-left">
          <div className="flex items-center gap-2 text-[#F3CF7A]">
            <Crown className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wide text-[#F2B8C9] tabular-nums">
              Suitors Dismissed: {profile.totalSuitorsDismissed} · Wardrobe: {unlockedCount}/
              {totalWardrobe}
            </span>
          </div>

          <h1 className="mt-2 font-[family-name:var(--font-pixel)] text-3xl leading-tight text-[#FAF0E6] sm:text-4xl [text-wrap:balance]">
            Hands off the Heir
          </h1>

          <p className="mt-2.5 text-xs leading-relaxed text-[#CFAFB9] sm:text-sm">
            Your parents want you married off before midnight. The suitors have heard you love
            maths and want to impress you. Outcalculate them to intimidate them, resist your
            parents&apos; machinations, and keep your fortune all to yourself.
          </p>

          <div className="mt-4 flex w-full flex-col gap-2.5">
            <button
              type="button"
              onClick={onPlay}
              className="pixel-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#F3CF7A] px-6 py-2.5 font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#1A0F18] hover:bg-[#F7DC94]"
            >
              <Play className="h-5 w-5 fill-current shrink-0" aria-hidden="true" />
              Enter the Ballroom
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenWardrobe}
                className="pixel-btn inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#4A253C] px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF0E6] hover:bg-[#5C2F4B] whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
                Wardrobe
              </button>

              <button
                type="button"
                onClick={onWatchIntro}
                className="pixel-btn inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#2E1C2B] px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap"
              >
                <Film className="h-4 w-4 shrink-0 text-[#F2B8C9]" aria-hidden="true" />
                Watch Intro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Utility Bar: How to Play, Settings, Install PWA */}
      <footer className="flex shrink-0 flex-wrap items-center justify-center gap-2.5 border-t border-[#5E3B54]/60 pt-3">
        <button
          type="button"
          onClick={() => setShowHowToPlay(true)}
          className="pixel-btn inline-flex min-h-[40px] items-center gap-1.5 bg-[#2E1C2B] px-3.5 py-1.5 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap shrink-0"
        >
          <HelpCircle className="h-3.5 w-3.5 text-[#F2B8C9]" aria-hidden="true" />
          How to Play
        </button>

        <button
          type="button"
          onClick={() => {
            setConfirmReset(false);
            setShowSettings(true);
          }}
          className="pixel-btn inline-flex min-h-[40px] items-center gap-1.5 bg-[#2E1C2B] px-3.5 py-1.5 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap shrink-0"
        >
          <Settings className="h-3.5 w-3.5 text-[#F3CF7A]" aria-hidden="true" />
          Settings
        </button>

        <PWAInstallButton />
      </footer>

      {/* How to Play Modal */}
      {showHowToPlay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="howto-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/85 p-4"
        >
          <div className="pixel-frame max-h-[88dvh] w-full max-w-lg overflow-y-auto bg-[#261724] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#5E3B54]/60 pb-3">
              <h2
                id="howto-title"
                className="font-[family-name:var(--font-pixel)] text-base text-[#F3CF7A]"
              >
                How to Play
              </h2>
              <button
                type="button"
                onClick={() => setShowHowToPlay(false)}
                aria-label="Close How to Play"
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#FAF0E6]">
              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#F2B8C9]">
                  1. Outcalculate the Suitors
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Answer each suitor&apos;s math challenge before his bar fills up to send him
                  fleeing off the ballroom floor. Use the on-screen numpad or your keyboard.
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
                  2. Royal Aura &amp; Automatic Skips
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Answer quickly in a row to ignite your glowing Royal Aura! While Aura is active,
                  every second suitor is automatically swept off the floor and counted as dismissed.
                  Reach Level 2 Aura to unleash a rose-petal whirlwind that clears the whole crowd!
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#FC8181]">
                  3. Three Hearts — Avoid the Wedding
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Your 3 hearts appear in the top-right of the ballroom. Three mistakes means your
                  parents declare a Royal Wedding!
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#68D391]">
                  4. 24 Card Parlor
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Combine all 4 playing cards (A = 1, J = 11, Q = 12, K = 13) using +, −, ×, and ÷
                  to make 24. In Classic 24, some hands have no solution—tap{' '}
                  <strong className="text-[#FAF0E6]">Impossible</strong> to stump the prince!
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
                  <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  5. Algebra, Geometry, Circles &amp; Pythagoras
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  For Geometry, Circles, and Pythagoras stages, tap{' '}
                  <strong className="text-[#FAF0E6]">Question</strong> /{' '}
                  <strong className="text-[#FAF0E6]">Answer</strong> to switch between the full
                  question diagram and the number pad. Stages marked with a{' '}
                  <strong className="text-[#FAF0E6]">Calculator icon</strong> are designed to be
                  solved with a calculator. For all decimal answers, you only need to answer to{' '}
                  <strong className="text-[#FAF0E6]">1 decimal place accuracy</strong> (for example,
                  78.5).
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowHowToPlay(false)}
              className="pixel-btn mt-5 min-h-[44px] w-full bg-[#F3CF7A] font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18]"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/85 p-4"
        >
          <div className="pixel-frame w-full max-w-md bg-[#261724] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#5E3B54]/60 pb-3">
              <h2
                id="settings-title"
                className="font-[family-name:var(--font-pixel)] text-base text-[#F3CF7A]"
              >
                Settings
              </h2>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label="Close Settings"
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-pressed={profile.audioPrefs.musicEnabled}
                  className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#332030] px-3 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D]"
                >
                  {profile.audioPrefs.musicEnabled ? (
                    <Volume2 className="h-4 w-4 text-[#F3CF7A]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-[#CFAFB9]" aria-hidden="true" />
                  )}
                  Music: {profile.audioPrefs.musicEnabled ? 'On' : 'Off'}
                </button>

                <button
                  type="button"
                  onClick={onToggleSfx}
                  aria-pressed={profile.audioPrefs.sfxEnabled}
                  className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#332030] px-3 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D]"
                >
                  SFX: {profile.audioPrefs.sfxEnabled ? 'On' : 'Off'}
                </button>
              </div>

              <div className="border-t border-[#5E3B54]/50 pt-3">
                <button
                  type="button"
                  onClick={() => void handleDownloadOffline()}
                  className="pixel-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#4A253C] px-4 text-xs font-bold text-[#FAF0E6] hover:bg-[#5C2F4B]"
                >
                  <Download className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
                  Download Standalone Offline .html
                </button>
                {downloadNote && (
                  <p className="mt-2 text-xs text-[#CFAFB9]" role="status">
                    {downloadNote}
                  </p>
                )}
              </div>

              <div className="border-t border-[#5E3B54]/50 pt-3">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#2B1928] px-4 text-xs font-bold text-[#FC8181] hover:bg-[#3A2034]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Reset Saved Progress &amp; Wardrobe
                  </button>
                ) : (
                  <div className="border border-[#7B2D48] bg-[#1A0F18] p-3">
                    <p className="text-xs font-bold text-[#FAF0E6]">
                      Reset all stars, stats, and unlocked wardrobe items?
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                          setShowSettings(false);
                        }}
                        className="pixel-btn min-h-[38px] bg-[#9E354E] text-xs font-bold text-[#FAF0E6]"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="pixel-btn min-h-[38px] bg-[#332030] text-xs font-bold text-[#FAF0E6]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
