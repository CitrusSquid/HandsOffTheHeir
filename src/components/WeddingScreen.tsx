import React from 'react';
import { drawWeddingScene } from '../game/pixelArt';
import type { DanceSummary, PrincessAppearance } from '../game/types';
import { PixelCanvas } from './PixelCanvas';

interface WeddingScreenProps {
  summary: DanceSummary;
  appearance: PrincessAppearance;
  onPlayAgain: () => void;
  onChooseStage: () => void;
}

export const WeddingScreen: React.FC<WeddingScreenProps> = ({
  summary,
  appearance,
  onPlayAgain,
  onChooseStage,
}) => {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-4 py-6 sm:px-6">
      <div className="pixel-frame w-full bg-[var(--t-card)] p-5 sm:p-7">
        <div className="flex flex-col items-center text-center">
          <span className="font-[family-name:var(--font-pixel)] text-xs text-[var(--t-soft)]">
            3 Mistakes · Wedding Bells Ring
          </span>
          <h1 className="mt-1.5 font-[family-name:var(--font-pixel)] text-2xl text-[var(--t-ink)] sm:text-3xl [text-wrap:balance]">
            A Royal Wedding!
          </h1>

          {/* 16-Bit Pixel Art Royal Wedding Scene (No Bridal Veil) */}
          <div className="mt-4 w-full border-2 border-[var(--t-outline)] bg-[var(--t-bg)] p-2">
            <PixelCanvas
              width={192}
              height={116}
              ariaLabel={`16-bit pixel art royal wedding scene featuring ${summary.winningSuitor.fullName} as the groom and the princess smiling wryly beside him`}
              className="aspect-[192/116] w-full"
              onDraw={(ctx, frame) =>
                drawWeddingScene(ctx, appearance, summary.winningSuitor, frame)
              }
            />
          </div>

          {/* Princess's Varied "Oh Well" Remark from suitors.json */}
          <div className="mt-4 w-full border-2 border-[var(--t-border-soft)] bg-[var(--t-elevated)] px-4 py-3.5 text-left">
            <p className="text-xs font-bold text-[var(--t-accent)]">
              Groom: {summary.winningSuitor.fullName}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--t-ink)] sm:text-base">
              Princess: “{summary.lossRemark}”
            </p>
          </div>

          {/* Clean minimal summary metadata (no Best Streak / Aura Skips) */}
          <p className="mt-3.5 text-xs font-semibold text-[var(--t-muted)] tabular-nums">
            Suitors Dismissed: {summary.suitorsDismissed}/{summary.totalSuitors} ·{' '}
            {summary.stage.name}
          </p>

          <div className="mt-5 flex w-full flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onPlayAgain}
              className="pixel-btn inline-flex min-h-[48px] flex-1 items-center justify-center bg-[var(--t-accent)] px-5 font-[family-name:var(--font-pixel)] text-xs text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={onChooseStage}
              className="pixel-btn inline-flex min-h-[48px] flex-1 items-center justify-center bg-[var(--t-secondary)] px-5 font-[family-name:var(--font-pixel)] text-xs text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)] cursor-pointer"
            >
              Ballroom
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
