import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { drawIntroCutscenePanel } from '../game/pixelArt';
import type { PrincessAppearance } from '../game/types';
import { PixelCanvas } from './PixelCanvas';

interface IntroCutsceneProps {
  appearance: PrincessAppearance;
  onComplete: () => void;
}

const PANELS = [
  {
    chapter: 'Scene 1 of 4',
    title: 'An Heir to an Immense Fortune',
    caption:
      'Life in the royal palace is splendid—treasury vaults overflowing, peaceful evenings, and endless multiplication puzzles to keep a sharp mind busy.',
  },
  {
    chapter: 'Scene 2 of 4',
    title: 'A Royal Matchmaking Scheme',
    caption:
      'Her parents, however, have other plans. They have invited every eligible duke, baron, and prince in the realm to a grand ball to win her hand.',
  },
  {
    chapter: 'Scene 3 of 4',
    title: 'The Parade of Boastful Suitors',
    caption:
      'Convinced that mathematical flair will sweep her off her feet, the smug suitors line up to challenge her to rapid-fire arithmetic mid-waltz.',
  },
  {
    chapter: 'Scene 4 of 4',
    title: 'Hands off the Heir!',
    caption:
      'Answer faster than each prince to send him fleeing in defeat. Answer swiftly to ignite your Royal Aura and skip every second suitor—just avoid 3 total mistakes or the wedding bells will ring!',
  },
];

export const IntroCutscene: React.FC<IntroCutsceneProps> = ({ appearance, onComplete }) => {
  const [index, setIndex] = useState(0);
  const current = PANELS[index];
  const isFirst = index === 0;
  const isLast = index === PANELS.length - 1;

  const handlePrev = () => {
    if (isFirst) {
      onComplete();
    } else {
      setIndex((i) => i - 1);
    }
  };

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col items-center justify-center px-4 py-6 sm:px-6">
      <div className="pixel-frame w-full bg-[#261724] p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4 pb-3">
          <span className="font-[family-name:var(--font-pixel)] text-xs text-[#F3CF7A]">
            {current.chapter}
          </span>
        </div>

        <div className="border-2 border-[#0E070D] bg-[#1A0F18] p-2">
          <PixelCanvas
            width={176}
            height={104}
            ariaLabel={current.title}
            className="aspect-[176/104] w-full"
            onDraw={(ctx, frame) => drawIntroCutscenePanel(ctx, appearance, index, frame)}
          />
        </div>

        <div className="mt-5">
          <h1 className="font-[family-name:var(--font-pixel)] text-lg text-[#FAF0E6] sm:text-xl">
            {current.title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CFAFB9] sm:text-base">
            {current.caption}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-[#5E3B54]/60 pt-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={isFirst ? 'Return to Title' : 'Previous scene'}
            title={isFirst ? 'Return to Title' : 'Previous scene'}
            className="pixel-btn inline-flex h-11 w-12 items-center justify-center bg-[#3A2437] text-[#FAF0E6] hover:bg-[#4D3049] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2.5"
            aria-label={`Scene ${index + 1} of ${PANELS.length}`}
          >
            {PANELS.map((_, i) => (
              <span
                key={i}
                className={`h-3 w-3 border border-[#0E070D] ${
                  i === index ? 'bg-[#F3CF7A]' : i < index ? 'bg-[#C46F8B]' : 'bg-[#3A2437]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label={isLast ? 'Return to Title' : 'Next scene'}
            title={isLast ? 'Return to Title' : 'Next scene'}
            className="pixel-btn inline-flex h-11 w-12 items-center justify-center bg-[#F3CF7A] text-[#1A0F18] hover:bg-[#F7DC94] cursor-pointer"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
