import React, { useEffect, useState } from 'react';
import {
  Calculator,
  Crown,
  Download,
  ExternalLink,
  HelpCircle,
  Music,
  Play,
  RotateCcw,
  Settings,
  Smartphone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { audioEngine, MUSIC_CATALOG } from '../game/audioEngine';
import { drawTitleScene } from '../game/pixelArt';
import type { MusicTrackId, PlayerProfile } from '../game/types';
import {
  ACCESSORIES,
  DRESSES,
  getTotalStars,
  HAIR_COLORS,
  HAIR_STYLES,
} from '../game/wardrobeData';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PixelCanvas } from './PixelCanvas';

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
  const [showMusicRoom, setShowMusicRoom] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [activeTrack, setActiveTrack] = useState<MusicTrackId>(() =>
    audioEngine.getCurrentTrack()
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const isStandaloneHtml =
    typeof __OFFLINE_SINGLEFILE__ !== 'undefined' && __OFFLINE_SINGLEFILE__ === true;

  const [offlineBlobUrl, setOfflineBlobUrl] = useState<string | null>(null);
  const [offlineFetchFailed, setOfflineFetchFailed] = useState(false);

  useEffect(() => {
    if (isStandaloneHtml) return;
    let active = true;
    let createdUrl: string | null = null;

    fetch('./hands-off-the-heir-offline.html', { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then((html) => {
        if (!active) return;
        // Guard against AI Studio proxy returning its cookie-auth HTML page instead of the real game
        if (!html.includes('<div id="root"></div>') || html.includes('Action required to load your app')) {
          setOfflineFetchFailed(true);
          return;
        }
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        createdUrl = URL.createObjectURL(blob);
        setOfflineBlobUrl(createdUrl);
        setOfflineFetchFailed(false);
      })
      .catch(() => {
        if (active) setOfflineFetchFailed(true);
      });

    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [isStandaloneHtml]);

  const totalWardrobe =
    HAIR_STYLES.length + HAIR_COLORS.length + DRESSES.length + ACCESSORIES.length;
  const unlockedCount = profile.unlockedIds.length;
  const { totalStars } = getTotalStars(profile);

  const handleSelectTrack = (trackId: MusicTrackId) => {
    setActiveTrack(trackId);
    if (!profile.audioPrefs.musicEnabled) {
      onToggleMusic();
    }
    audioEngine.playTrack(trackId);
  };

  const handleInstallButtonClick = async () => {
    setInstallFeedback(null);
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        setInstallFeedback('App installed! Launch Hands off the Heir anytime from your home screen.');
      }
      return;
    }
    setShowInstallModal(true);
  };

  const handleTriggerNativeInstall = async () => {
    const accepted = await install();
    if (accepted) {
      setInstallFeedback('App installed! Launch Hands off the Heir anytime from your home screen.');
    }
  };

  return (
    <main className="mx-auto flex h-[100dvh] w-full max-w-5xl flex-col justify-between overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
      {/* Main Centered Show-Don't-Tell Hero */}
      <section className="my-auto flex min-h-0 flex-1 flex-col items-center justify-center gap-4 landscape:grid landscape:grid-cols-12 landscape:items-center landscape:gap-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Title Artwork (NO Aura on Princess) */}
        <div className="w-full max-w-xl landscape:col-span-7 lg:col-span-7">
          <div className="pixel-frame overflow-hidden bg-[#261724] p-1.5 sm:p-2.5">
            <PixelCanvas
              width={192}
              height={112}
              ariaLabel="16-bit pixel art scene of the princess standing proudly beside her royal treasure chest while a queue of kneeling princes tries to propose"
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
              Stars: {totalStars} ★ · Wardrobe: {unlockedCount}/{totalWardrobe}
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
              className="pixel-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#F3CF7A] px-6 py-2.5 font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#1A0F18] hover:bg-[#F7DC94] cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current shrink-0" aria-hidden="true" />
              Enter the Ballroom
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenWardrobe}
                className="pixel-btn inline-flex min-h-[44px] items-center justify-center bg-[#2E1C2B] px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap cursor-pointer"
              >
                Wardrobe
              </button>

              <button
                type="button"
                onClick={onWatchIntro}
                className="pixel-btn inline-flex min-h-[44px] items-center justify-center bg-[#2E1C2B] px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap cursor-pointer"
              >
                Intro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Utility Bar: 4 Equal Horizontal-Width Icon-Only Buttons */}
      <footer className="mx-auto grid w-full max-w-md shrink-0 grid-cols-4 gap-2 border-t border-[#5E3B54]/60 pt-3">
        <button
          type="button"
          onClick={() => setShowHowToPlay(true)}
          aria-label="How to Play"
          title="How to Play"
          className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center bg-[#2E1C2B] text-[#FAF0E6] hover:bg-[#3A2437] cursor-pointer"
        >
          <HelpCircle className="h-5 w-5 text-[#F2B8C9]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTrack(audioEngine.getCurrentTrack());
            setShowMusicRoom(true);
          }}
          aria-label="Music"
          title="Music"
          className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center bg-[#2E1C2B] text-[#FAF0E6] hover:bg-[#3A2437] cursor-pointer"
        >
          <Music className="h-5 w-5 text-[#F3CF7A]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => void handleInstallButtonClick()}
          aria-label="Install App"
          title="Install App"
          className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center bg-[#2E1C2B] text-[#FAF0E6] hover:bg-[#3A2437] cursor-pointer"
        >
          <Download className="h-5 w-5 text-[#5CC8FF]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            setConfirmReset(false);
            setShowSettings(true);
          }}
          aria-label="Settings"
          title="Settings"
          className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center bg-[#2E1C2B] text-[#FAF0E6] hover:bg-[#3A2437] cursor-pointer"
        >
          <Settings className="h-5 w-5 text-[#F3CF7A]" aria-hidden="true" />
        </button>
      </footer>

      {/* Royal Music Room Modal (All 20 Classical Synth Tracks) */}
      {showMusicRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-room-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/85 p-4"
        >
          <div className="pixel-frame flex max-h-[85dvh] w-full max-w-lg flex-col bg-[#261724] p-5 sm:p-6">
            <div className="flex shrink-0 items-center justify-between border-b border-[#5E3B54]/60 pb-3">
              <div className="flex items-center gap-2">
                <Music className="h-4 w-4 text-[#F3CF7A]" aria-hidden="true" />
                <h2
                  id="music-room-title"
                  className="font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#F3CF7A]"
                >
                  Royal Music Room ({MUSIC_CATALOG.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowMusicRoom(false)}
                aria-label="Close Music Room"
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 flex-1 space-y-1.5 overflow-y-auto pr-1">
              {MUSIC_CATALOG.map((track, idx) => {
                const isCurrent = activeTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(track.id)}
                    className={`flex w-full items-center justify-between gap-3 border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#F3CF7A] bg-[#4E2841] text-[#FAF0E6]'
                        : 'border-[#522D48] bg-[#1E111D] text-[#E6CED9] hover:bg-[#311B2E]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-xs sm:text-sm font-bold">
                        {idx + 1}. {track.title}
                      </span>
                      <span className="block text-[11px] text-[#CFAFB9]">{track.composer}</span>
                    </div>
                    <span className="shrink-0 font-[family-name:var(--font-pixel)] text-[10px] text-[#F3CF7A]">
                      {isCurrent ? '♪ Playing' : 'Play'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex shrink-0 items-center justify-between gap-2 border-t border-[#5E3B54]/60 pt-3">
              <button
                type="button"
                onClick={onToggleMusic}
                className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[#332030] px-3.5 text-xs font-bold text-[#FAF0E6] cursor-pointer"
              >
                {profile.audioPrefs.musicEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#F3CF7A]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#CFAFB9]" />
                )}
                Music: {profile.audioPrefs.musicEnabled ? 'On' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => setShowMusicRoom(false)}
                className="pixel-btn min-h-[40px] bg-[#F3CF7A] px-5 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Install App / Offline HTML / GitHub Pages Modal */}
      {showInstallModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/85 p-4"
        >
          <div className="pixel-frame max-h-[88dvh] w-full max-w-md overflow-y-auto bg-[#261724] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#5E3B54]/60 pb-3">
              <h2
                id="install-modal-title"
                className="font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#5CC8FF]"
              >
                Install &amp; Offline Play
              </h2>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                aria-label="Close Install Dialog"
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs sm:text-sm text-[#CFAFB9]">
              {/* 1. Native PWA Install */}
              <div className="border-2 border-[#522D48] bg-[#1E111D] p-3.5">
                <div className="flex items-center gap-2 font-[family-name:var(--font-pixel)] text-xs text-[#FAF0E6]">
                  <Smartphone className="h-4 w-4 text-[#5CC8FF]" aria-hidden="true" />
                  1. Install as App (PWA)
                </div>

                {isInstalled ? (
                  <p className="mt-2 text-xs text-[#68D391] font-bold">
                    Already running as an installed app! Works completely offline.
                  </p>
                ) : isInstallable ? (
                  <button
                    type="button"
                    onClick={() => void handleTriggerNativeInstall()}
                    className="pixel-btn mt-2.5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#5CC8FF] px-4 font-[family-name:var(--font-pixel)] text-xs text-[#140912] cursor-pointer"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Install to Home Screen / Desktop
                  </button>
                ) : isIOS ? (
                  <p className="mt-2 text-xs leading-relaxed">
                    On iPhone or iPad Safari: tap the <strong className="text-[#FAF0E6]">Share</strong>{' '}
                    icon in Safari, then choose{' '}
                    <strong className="text-[#FAF0E6]">Add to Home Screen</strong>.
                  </p>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed">
                    If you are viewing inside Google AI Studio preview, the preview cookie gate blocks
                    standalone PWA windows. Host on{' '}
                    <strong className="text-[#FAF0E6]">GitHub Pages</strong> below for 1-tap PWA
                    install, or use the <strong className="text-[#FAF0E6]">All-in-One .html</strong>{' '}
                    file right away!
                  </p>
                )}

                {installFeedback && (
                  <p className="mt-2 text-xs font-bold text-[#68D391]" role="status">
                    {installFeedback}
                  </p>
                )}
              </div>

              {/* 2. All-in-One Standalone Offline HTML (Blob URL so Left-Click OR Right-Click -> Save Link As works inside AI Studio!) */}
              <div className="border-2 border-[#522D48] bg-[#1E111D] p-3.5">
                <div className="flex items-center gap-2 font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
                  <Download className="h-4 w-4 text-[#F3CF7A]" aria-hidden="true" />
                  2. All-in-One Offline .html
                </div>
                <p className="mt-1.5 text-xs leading-relaxed">
                  {isStandaloneHtml
                    ? 'You are already playing the self-contained single-file offline HTML!'
                    : 'Left-click to download — or right-click and choose "Save link as…" — to keep a single 100% offline .html file you can open anytime with zero internet.'}
                </p>
                {!isStandaloneHtml && (
                  offlineBlobUrl ? (
                    <a
                      href={offlineBlobUrl}
                      download="Hands-off-the-Heir-Offline.html"
                      className="pixel-btn mt-2.5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#F3CF7A] px-4 text-xs font-extrabold text-[#1A0F18] hover:bg-[#F7DC94]"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Download Hands-off-the-Heir-Offline.html
                    </a>
                  ) : (
                    <a
                      href="./hands-off-the-heir-offline.html"
                      download="Hands-off-the-Heir-Offline.html"
                      className="pixel-btn mt-2.5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#F3CF7A] px-4 text-xs font-extrabold text-[#1A0F18] hover:bg-[#F7DC94]"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {offlineFetchFailed
                        ? 'Download Offline .html (Open in New Tab if Blocked)'
                        : 'Preparing Offline .html…'}
                    </a>
                  )
                )}
              </div>

              {/* 3. GitHub Pages Setup Link */}
              <div className="border-2 border-[#522D48] bg-[#1E111D] p-3.5">
                <div className="flex items-center gap-2 font-[family-name:var(--font-pixel)] text-xs text-[#F2B8C9]">
                  <ExternalLink className="h-4 w-4 text-[#F2B8C9]" aria-hidden="true" />
                  3. GitHub Pages Hosting
                </div>
                <p className="mt-1.5 text-xs leading-relaxed">
                  A GitHub Actions workflow (<code className="text-[#FAF0E6]">deploy.yml</code>) is
                  pre-configured! Push this project to a GitHub repo, then open{' '}
                  <strong className="text-[#FAF0E6]">Settings → Pages → Source: GitHub Actions</strong>{' '}
                  to publish your installable PWA online for free.
                </p>
                <a
                  href="https://github.com/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn mt-2.5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#4A253C] px-4 text-xs font-bold text-[#FAF0E6] hover:bg-[#5C2F4B]"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
                  Create GitHub Repository for Pages
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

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
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#FAF0E6]">
              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#F2B8C9]">
                  1. Adagio (Slow) &amp; Allegro (Fast)
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Every dance can be played on <strong className="text-[#F3CF7A]">Adagio</strong>{' '}
                  (20s for Times Tables, 40s for Fractions, Algebra &amp; Geometry, earns Yellow
                  Stars) or <strong className="text-[#5CC8FF]">Allegro</strong> (6s for Times
                  Tables, 20s for Fractions, Algebra &amp; Geometry, earns Blue Stars layered over
                  your yellow stars!). In Times Tables Adagio, if you are down to your last heart, a
                  helpful background dancer whispers the answer after 15 seconds.
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
                  2. Royal Aura &amp; Automatic Skips
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Answer quickly in a row to ignite your glowing Royal Aura! While Aura is active,
                  every second suitor is automatically swept off the floor and counted as dismissed.
                  Earn stars across dances to unlock dozens of dresses, hairstyles, colors, and
                  accessories in the Royal Wardrobe!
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
                  4. 24 Card Parlor (BODMAS)
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Use all 4 dealt cards (numbers 1–10) with +, −, ×, ÷, and parentheses ( ) to make
                  24 following BODMAS order of operations (2 minutes on Adagio, 1 minute on Allegro).
                  Your equation is checked silently as you build it—editing wrong attempts never
                  penalises you! In Classic mode, tap{' '}
                  <strong className="text-[#FAF0E6]">Impossible</strong> if no solution exists.
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
                  <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  5. Algebra, Geometry, Circles &amp; Pythagoras
                </h3>
                <p className="mt-1 text-[#CFAFB9]">
                  Tap <strong className="text-[#FAF0E6]">Question</strong> /{' '}
                  <strong className="text-[#FAF0E6]">Answer</strong> to switch between the diagram
                  and number pad. Stages marked with a{' '}
                  <strong className="text-[#FAF0E6]">Calculator icon</strong> allow a calculator
                  (calculator permitted). All decimal answers only need{' '}
                  <strong className="text-[#FAF0E6]">1 decimal place accuracy</strong>.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowHowToPlay(false)}
              className="pixel-btn mt-5 min-h-[44px] w-full bg-[#F3CF7A] font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] cursor-pointer"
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
                className="inline-flex h-9 w-9 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6] cursor-pointer"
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
                  className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#332030] px-3 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D] cursor-pointer"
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
                  className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#332030] px-3 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D] cursor-pointer"
                >
                  SFX: {profile.audioPrefs.sfxEnabled ? 'On' : 'Off'}
                </button>
              </div>

              {!isStandaloneHtml && (
                <div className="border-t border-[#5E3B54]/50 pt-3 flex flex-col gap-2">
                  <a
                    href={offlineBlobUrl ?? './hands-off-the-heir-offline.html'}
                    download="Hands-off-the-Heir-Offline.html"
                    className="pixel-btn inline-flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#F3CF7A] px-3 text-xs font-extrabold text-[#1A0F18] hover:bg-[#F7DC94]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Save All-in-One Offline .html
                  </a>
                  <a
                    href="https://github.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn inline-flex min-h-[38px] w-full items-center justify-center gap-2 bg-[#332030] px-3 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
                    GitHub Pages Setup
                  </a>
                </div>
              )}

              <div className="border-t border-[#5E3B54]/50 pt-3">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#2B1928] px-4 text-xs font-bold text-[#FC8181] hover:bg-[#3A2034] cursor-pointer"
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
                        className="pixel-btn min-h-[38px] bg-[#9E354E] text-xs font-bold text-[#FAF0E6] cursor-pointer"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="pixel-btn min-h-[38px] bg-[#332030] text-xs font-bold text-[#FAF0E6] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-1">
                <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-wider text-[#B698A8]">
                  v1.0
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
