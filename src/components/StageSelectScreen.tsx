import React, { useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Compass,
  Crown,
  Play,
  SlidersHorizontal,
  Spade,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BALLROOM_STAGES,
  build24Stage,
  buildCustomStage,
  HIGHER_MATH_STAGES,
  SPEED_TIMINGS,
} from '../game/mathEngine';
import type { CustomBallConfig, DanceSpeed, PlayerProfile, StageDefinition } from '../game/types';

interface StageSelectScreenProps {
  profile: PlayerProfile;
  onStartStage: (stage: StageDefinition) => void;
  onOpenWardrobe: () => void;
  onBack: () => void;
}

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const StageSelectScreen: React.FC<StageSelectScreenProps> = ({
  profile,
  onStartStage,
  onOpenWardrobe,
  onBack,
}) => {
  const [customConfig, setCustomConfig] = useState<CustomBallConfig>({
    tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    suitorCount: 12,
    speed: 'standard',
  });
  const [customError, setCustomError] = useState<string | null>(null);

  const stage24Classic = build24Stage('classic');
  const stage24Possible = build24Stage('possible-only');

  const toggleTable = (n: number) => {
    setCustomError(null);
    setCustomConfig((prev) => {
      const exists = prev.tables.includes(n);
      const next = exists
        ? prev.tables.filter((t) => t !== n)
        : [...prev.tables, n].sort((a, b) => a - b);
      return { ...prev, tables: next };
    });
  };

  const handleLaunchCustom = () => {
    if (customConfig.tables.length === 0) {
      setCustomError('Please select at least one times table.');
      return;
    }
    onStartStage(buildCustomStage(customConfig));
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-5 sm:px-6 lg:py-7">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#5E3B54]/60 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="pixel-btn inline-flex min-h-[44px] items-center gap-1.5 bg-[#2E1C2B] px-3.5 py-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            Title
          </button>
          <h1 className="font-[family-name:var(--font-pixel)] text-lg sm:text-xl text-[#FAF0E6]">
            Royal Ball Schedule
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenWardrobe}
          className="pixel-btn inline-flex min-h-[44px] items-center gap-2 bg-[#4A253C] px-4 py-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#5C2F4B] whitespace-nowrap shrink-0"
        >
          <Sparkles className="h-4 w-4 text-[#F3CF7A] shrink-0" aria-hidden="true" />
          Wardrobe
        </button>
      </header>

      {/* 01. Times Tables Ballroom Stages */}
      <section className="mt-6" aria-labelledby="themed-balls-heading">
        <h2
          id="themed-balls-heading"
          className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]"
        >
          01. Times Tables Ballrooms
        </h2>

        <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {BALLROOM_STAGES.map((stage) => {
            const record = profile.stageRecords[stage.id];
            const stars = record?.bestStars ?? 0;
            const speedInfo = SPEED_TIMINGS[stage.speed];

            return (
              <article
                key={stage.id}
                className="pixel-frame flex flex-col justify-between bg-[#261724] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#FAF0E6]">
                      {stage.name}
                    </h3>
                    <div
                      className="flex items-center gap-1 shrink-0"
                      aria-label={`${stars} of 3 stars earned`}
                    >
                      {[1, 2, 3].map((idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx <= stars
                              ? 'fill-[#F3CF7A] text-[#F3CF7A]'
                              : 'text-[#FAF0E6]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-bold text-[#F3CF7A]">{stage.subtitle}</p>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#CFAFB9] tabular-nums">
                    <span>{stage.suitorCount} Suitors</span>
                    <span aria-hidden="true">·</span>
                    <span>{speedInfo.label}</span>
                    {record?.cleared && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Best: {record.bestAccuracy}%</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#5E3B54]/50 pt-3">
                  <span className="text-xs font-medium text-[#F2B8C9]">
                    {record?.cleared ? 'Cleared' : 'Ready to Dance'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartStage(stage)}
                    className="pixel-btn inline-flex min-h-[42px] items-center gap-2 bg-[#F3CF7A] px-4 py-2 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94] whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    Dance
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 02. Algebra, Geometry, Circles & Pythagoras */}
      <section className="mt-8" aria-labelledby="higher-math-heading">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#F2B8C9] shrink-0" aria-hidden="true" />
          <h2
            id="higher-math-heading"
            className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]"
          >
            02. Algebra, Geometry &amp; Circles
          </h2>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HIGHER_MATH_STAGES.map((stage) => {
            const record = profile.stageRecords[stage.id];
            const stars = record?.bestStars ?? 0;

            return (
              <article
                key={stage.id}
                className="pixel-frame flex flex-col justify-between bg-[#251A2E] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-[family-name:var(--font-pixel)] text-sm text-[#FAF0E6]">
                        {stage.name}
                      </h3>
                      {stage.calculatorRecommended && (
                        <span
                          title="Calculator recommended · Answer to 1 decimal place"
                          className="inline-flex shrink-0 items-center text-[#F3CF7A]"
                        >
                          <Calculator className="h-4 w-4" aria-label="Calculator recommended" />
                        </span>
                      )}
                    </div>
                    <div
                      className="flex items-center gap-0.5 shrink-0"
                      aria-label={`${stars} of 3 stars earned`}
                    >
                      {[1, 2, 3].map((idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx <= stars
                              ? 'fill-[#F3CF7A] text-[#F3CF7A]'
                              : 'text-[#FAF0E6]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#F2B8C9]">
                    {stage.subtitle}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#CFAFB9] tabular-nums">
                    <span>{stage.suitorCount} Suitors</span>
                    {stage.calculatorRecommended && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#F3CF7A]">
                          <Calculator className="h-3 w-3" aria-hidden="true" />
                          Calculator · 1 d.p.
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#5E3B54]/50 pt-3">
                  <span className="text-xs font-medium text-[#CFAFB9]">
                    {record?.cleared ? 'Cleared' : 'Ready'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartStage(stage)}
                    className="pixel-btn inline-flex min-h-[42px] items-center gap-1.5 bg-[#F3CF7A] px-3.5 py-2 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94] whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    Dance
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 03. 24 Card Parlor Mode */}
      <section className="mt-8" aria-labelledby="game24-heading">
        <div className="flex items-center gap-2">
          <Spade className="h-4 w-4 text-[#68D391] shrink-0" aria-hidden="true" />
          <h2
            id="game24-heading"
            className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]"
          >
            03. 24 Card Parlor
          </h2>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[stage24Classic, stage24Possible].map((stage24) => {
            const record = profile.stageRecords[stage24.id];
            const stars = record?.bestStars ?? 0;
            const isClassic = stage24.game24Mode === 'classic';

            return (
              <article
                key={stage24.id}
                className="pixel-frame flex flex-col justify-between bg-[#1D2B24] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-pixel)] text-sm sm:text-base text-[#FAF0E6]">
                      {stage24.name}
                    </h3>
                    <div
                      className="flex items-center gap-1 shrink-0"
                      aria-label={`${stars} of 3 stars earned`}
                    >
                      {[1, 2, 3].map((idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx <= stars
                              ? 'fill-[#F3CF7A] text-[#F3CF7A]'
                              : 'text-[#FAF0E6]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-bold text-[#68D391]">{stage24.subtitle}</p>
                  <p className="mt-1.5 text-xs text-[#CFAFB9]">
                    {isClassic
                      ? 'Combine 4 playing cards with +, −, ×, ÷ to reach 24. Some hands cannot be solved—spot them and press Impossible!'
                      : 'Combine 4 playing cards with +, −, ×, ÷ to reach 24. Every dealt hand is mathematically guaranteed to have a solution.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#4E6B58]/50 pt-3">
                  <span className="text-xs font-medium text-[#B8DFC6] tabular-nums">
                    {stage24.suitorCount} Suitors · {record?.cleared ? 'Cleared' : 'Card Duel'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartStage(stage24)}
                    className="pixel-btn inline-flex min-h-[42px] items-center gap-2 bg-[#F3CF7A] px-4 py-2 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94] whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    Deal Cards
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 04. Custom Royal Ball Picker */}
      <section className="mt-8 pb-4" aria-labelledby="custom-ball-heading">
        <div className="pixel-frame bg-[#261724] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#F3CF7A] shrink-0" aria-hidden="true" />
              <h2
                id="custom-ball-heading"
                className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]"
              >
                04. Custom Times Tables Ball
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCustomError(null);
                  setCustomConfig((p) => ({ ...p, tables: [...ALL_TABLES] }));
                }}
                className="min-h-[36px] px-2.5 text-xs font-bold text-[#F3CF7A] underline-offset-4 hover:underline"
              >
                All 1×–12×
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomError(null);
                  setCustomConfig((p) => ({ ...p, tables: [6, 7, 8, 9, 11, 12] }));
                }}
                className="min-h-[36px] px-2.5 text-xs font-bold text-[#F3CF7A] underline-offset-4 hover:underline"
              >
                Tricky Tables
              </button>
              <button
                type="button"
                onClick={() => setCustomConfig((p) => ({ ...p, tables: [] }))}
                className="min-h-[36px] px-2.5 text-xs font-bold text-[#CFAFB9] underline-offset-4 hover:underline"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-12">
            {ALL_TABLES.map((num) => {
              const active = customConfig.tables.includes(num);
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => toggleTable(num)}
                  aria-pressed={active}
                  className={`pixel-btn min-h-[42px] font-[family-name:var(--font-pixel)] text-sm tabular-nums ${
                    active
                      ? 'bg-[#C46F8B] text-[#1A0F18]'
                      : 'bg-[#332030] text-[#CFAFB9] hover:bg-[#3F283B]'
                  }`}
                >
                  {num}×
                </button>
              );
            })}
          </div>

          {customError && (
            <p className="mt-2.5 text-xs font-bold text-[#F56565]" role="alert">
              {customError}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#5E3B54]/50 pt-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <span className="block text-xs font-bold text-[#FAF0E6]">Number of Suitors</span>
              <div className="mt-2 flex items-center gap-2">
                {[8, 12, 20].map((count) => {
                  const active = customConfig.suitorCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setCustomConfig((p) => ({ ...p, suitorCount: count }))}
                      aria-pressed={active}
                      className={`pixel-btn min-h-[42px] flex-1 px-3 py-2 text-xs font-bold tabular-nums ${
                        active ? 'bg-[#F3CF7A] text-[#1A0F18]' : 'bg-[#332030] text-[#CFAFB9]'
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-5">
              <span className="block text-xs font-bold text-[#FAF0E6]">Dance Tempo</span>
              <div className="mt-2 flex items-center gap-2">
                {(['relaxed', 'standard', 'brisk'] as DanceSpeed[]).map((spd) => {
                  const active = customConfig.speed === spd;
                  const shortLabel =
                    spd === 'relaxed' ? 'Relaxed' : spd === 'standard' ? 'Standard' : 'Brisk';
                  return (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setCustomConfig((p) => ({ ...p, speed: spd }))}
                      aria-pressed={active}
                      className={`pixel-btn min-h-[42px] flex-1 px-3 py-2 text-xs font-bold whitespace-nowrap ${
                        active ? 'bg-[#F3CF7A] text-[#1A0F18]' : 'bg-[#332030] text-[#CFAFB9]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-3">
              <button
                type="button"
                onClick={handleLaunchCustom}
                className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#F3CF7A] px-4 py-2 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94] whitespace-nowrap"
              >
                <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
                Start Custom
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
