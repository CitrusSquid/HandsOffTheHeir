import React from 'react';
import { Crown, RotateCcw } from 'lucide-react';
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
      <div className="pixel-frame w-full bg-[#261724] p-5 sm:p-7">
        <div className="flex flex-col items-center text-center">
          <span className="font-[family-name:var(--font-pixel)] text-xs text-[#F2B8C9]">
            3 Mistakes · Wedding Bells Ring
          </span>
          <h1 className="mt-1.5 font-[family-name:var(--font-pixel)] text-2xl text-[#FAF0E6] sm:text-3xl [text-wrap:balance]">
            A Royal Wedding!
          </h1>

          {/* 16-Bit Pixel Art Royal Wedding Scene (No Bridal Veil) */}
          <div className="mt-4 w-full border-2 border-[#0E070D] bg-[#1A0F18] p-2">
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
          <div className="mt-4 w-full border-2 border-[#5E3B54] bg-[#332030] px-4 py-3.5 text-left">
            <p className="text-xs font-bold text-[#F3CF7A]">
              Groom: {summary.winningSuitor.fullName}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FAF0E6] sm:text-base">
              Princess: “{summary.lossRemark}”
            </p>
          </div>

          {/* Clean minimal summary metadata (no Best Streak / Aura Skips) */}
          <p className="mt-3.5 text-xs font-semibold text-[#CFAFB9] tabular-nums">
            Suitors Dismissed: {summary.suitorsDismissed}/{summary.totalSuitors} ·{' '}
            {summary.stage.name}
          </p>

          <div className="mt-5 flex w-full flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onPlayAgain}
              className="pixel-btn inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#F3CF7A] px-5 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              Try Again
            </button>
            <button
              type="button"
              onClick={onChooseStage}
              className="pixel-btn inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#4A253C] px-5 font-[family-name:var(--font-pixel)] text-xs text-[#FAF0E6] hover:bg-[#5C2F4B]"
            >
              <Crown className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
              Change Stage
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
