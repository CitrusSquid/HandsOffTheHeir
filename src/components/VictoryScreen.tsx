import React from 'react';
import { Crown, RotateCcw, Sparkles, Star } from 'lucide-react';
import { getLuxuryCopy } from '../game/mathEngine';
import { drawLuxuryVictoryScene } from '../game/pixelArt';
import type { DanceSummary, PrincessAppearance } from '../game/types';
import { PixelCanvas } from './PixelCanvas';

interface VictoryScreenProps {
  summary: DanceSummary;
  appearance: PrincessAppearance;
  onPlayAgain: () => void;
  onChooseStage: () => void;
  onOpenWardrobe: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  summary,
  appearance,
  onPlayAgain,
  onChooseStage,
  onOpenWardrobe,
}) => {
  const accuracy =
    summary.attemptedCount > 0
      ? Math.round((summary.correctCount / summary.attemptedCount) * 100)
      : 100;

  const luxury = getLuxuryCopy(summary.luxuryTheme);
  const isAllegro = summary.stage.difficulty === 'allegro';

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col items-center justify-center px-4 py-4 sm:px-6 sm:py-6">
      <div className="pixel-frame w-full bg-[#261724] p-4 sm:p-6">
        <div className="flex flex-col items-center text-center">
          {/* Yellow Stars for Adagio, Blue Stars for Allegro (none for Custom Practice Ball) */}
          {!summary.stage.isCustom && (
            <div
              className="flex items-center gap-1.5"
              aria-label={`${summary.stars} of 3 ${isAllegro ? 'blue' : 'yellow'} stars`}
            >
              {[1, 2, 3].map((idx) => (
                <Star
                  key={idx}
                  className={`h-6 w-6 sm:h-7 sm:w-7 ${
                    idx <= summary.stars
                      ? isAllegro
                        ? 'fill-[#5CC8FF] text-[#5CC8FF]'
                        : 'fill-[#F3CF7A] text-[#F3CF7A]'
                      : 'text-[#FAF0E6]/20'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          )}

          <h1 className="mt-2 font-[family-name:var(--font-pixel)] text-lg text-[#FAF0E6] sm:text-2xl [text-wrap:balance]">
            {luxury.headline}
          </h1>
          <p className="mt-1 max-w-lg text-xs sm:text-sm text-[#CFAFB9]">{luxury.caption}</p>

          {/* Individual 16-Bit Luxury Victory Scene (NO Aura on Princess!) */}
          <div className="mt-3.5 w-full border-2 border-[#0E070D] bg-[#1A0F18] p-1.5">
            <PixelCanvas
              width={192}
              height={112}
              ariaLabel={`16-bit pixel art scene of the princess celebrating her fortune: ${luxury.headline}`}
              className="aspect-[192/112] w-full"
              onDraw={(ctx, frame) =>
                drawLuxuryVictoryScene(ctx, appearance, summary.luxuryTheme, frame)
              }
            />
          </div>

          {/* Unboxed Precision Metrics Strip */}
          <div className="mt-3.5 grid w-full grid-cols-2 gap-2 border-y-2 border-[#5E3B54]/60 py-3 sm:grid-cols-4 tabular-nums">
            <div>
              <span className="block text-[11px] text-[#CFAFB9]">Accuracy</span>
              <span className="font-[family-name:var(--font-pixel)] text-base text-[#68D391]">
                {accuracy}%
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#CFAFB9]">Best Streak</span>
              <span className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]">
                {summary.bestStreak}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#CFAFB9]">Aura Skips</span>
              <span className="font-[family-name:var(--font-pixel)] text-base text-[#F3CF7A]">
                {summary.suitorsSkipped}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#CFAFB9]">Avg Speed</span>
              <span className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]">
                {summary.averageMs > 0 ? `${(summary.averageMs / 1000).toFixed(1)}s` : '—'}
              </span>
            </div>
          </div>

          {/* Newly Unlocked Wardrobe Items Notification */}
          {summary.newlyUnlockedNames.length > 0 && (
            <div className="mt-3 w-full border-2 border-[#D49B38] bg-[#36261E] p-3 text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F3CF7A]">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>New Royal Wardrobe Unlocked!</span>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold text-[#FAF0E6]">
                {summary.newlyUnlockedNames.join(' · ')}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-4 flex w-full flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onPlayAgain}
              className="pixel-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#F3CF7A] px-4 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              Play Again
            </button>
            <button
              type="button"
              onClick={onChooseStage}
              className="pixel-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#4A253C] px-4 font-[family-name:var(--font-pixel)] text-xs text-[#FAF0E6] hover:bg-[#5C2F4B] cursor-pointer"
            >
              <Crown className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
              Ballroom Map
            </button>
            <button
              type="button"
              onClick={onOpenWardrobe}
              className="pixel-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#332030] px-4 text-xs font-bold text-[#FAF0E6] hover:bg-[#41283D] cursor-pointer"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
              Wardrobe
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
