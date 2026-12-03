import React, { useState } from 'react';
import { ArrowLeft, Calculator, Crown, SlidersHorizontal, Star } from 'lucide-react';
import {
  buildCustomStage,
  getStagesForWing,
  getTimingsForWing,
  STAGE_WINGS,
  STANDARD_DIFFICULTY_TIMINGS,
  withDifficulty,
} from '../game/mathEngine';
import type {
  DanceDifficulty,
  PlayerProfile,
  StageDefinition,
  StageRecord,
  StageWingId,
} from '../game/types';

interface StageSelectScreenProps {
  profile: PlayerProfile;
  onBack: () => void;
  onStartStage: (stage: StageDefinition) => void;
}

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

function SuperimposedStars({ record }: { record?: StageRecord }) {
  const yellow = record?.adagioStars ?? 0;
  const blue = record?.allegroStars ?? 0;

  return (
    <div
      className="flex items-center gap-0.5"
      title={`Adagio: ${yellow}/3 yellow · Allegro: ${blue}/3 blue`}
    >
      {[1, 2, 3].map((slot) => {
        const isBlue = slot <= blue;
        const isYellow = !isBlue && slot <= yellow;
        return (
          <Star
            key={slot}
            className={`w-4 h-4 ${
              isBlue
                ? 'fill-[#5CC8FF] text-[#5CC8FF]'
                : isYellow
                  ? 'fill-[#F3CF7A] text-[#F3CF7A]'
                  : 'text-[#FAF0E6]/18'
            }`}
          />
        );
      })}
    </div>
  );
}

export const StageSelectScreen: React.FC<StageSelectScreenProps> = ({
  profile,
  onBack,
  onStartStage,
}) => {
  const [selectedWing, setSelectedWing] = useState<StageWingId | null>(null);
  const [showCustom, setShowCustom] = useState(false);
  const [customTables, setCustomTables] = useState<number[]>([6, 7, 8, 9]);
  const [customSuitors, setCustomSuitors] = useState<number>(12);
  const [customDifficulty, setCustomDifficulty] = useState<DanceDifficulty>('adagio');

  const toggleTable = (num: number) => {
    setCustomTables((prev) =>
      prev.includes(num)
        ? prev.length > 1
          ? prev.filter((n) => n !== num)
          : prev
        : [...prev, num].sort((a, b) => a - b)
    );
  };

  const handleStartCustom = () => {
    const stage = buildCustomStage({
      tables: customTables,
      suitorCount: customSuitors,
      difficulty: customDifficulty,
    });
    onStartStage(stage);
  };

  const activeWingMeta = selectedWing
    ? STAGE_WINGS.find((w) => w.id === selectedWing) ?? null
    : null;
  const wingStages = selectedWing ? getStagesForWing(selectedWing) : [];
  const activeWingTimings = selectedWing ? getTimingsForWing(selectedWing) : null;

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center px-3 py-4 sm:py-5">
      <div className="w-full max-w-4xl flex flex-col gap-4">
        {/* Clean Top Bar: Back Arrow Only + Centered Title (No Subtitle, No Top-Right Stars) */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (selectedWing) {
                setSelectedWing(null);
                setShowCustom(false);
              } else {
                onBack();
              }
            }}
            aria-label={selectedWing ? 'Back to Palace Wings' : 'Back to Title'}
            title={selectedWing ? 'Back to Palace Wings' : 'Back to Title'}
            className="pixel-btn pixel-btn-cream inline-flex h-10 w-10 items-center justify-center shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <h2 className="font-pixel text-sm sm:text-lg text-[#FAF0E6] leading-tight text-center">
            {activeWingMeta ? activeWingMeta.name : 'Royal Ball Schedule'}
          </h2>

          {/* Matching spacer to keep the heading centered */}
          <div className="h-10 w-10 shrink-0" aria-hidden="true" />
        </div>

        {/* LEVEL 1: OVERARCHING PALACE WING LOCATIONS */}
        {!selectedWing ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {STAGE_WINGS.map((wing) => {
              const stages = getStagesForWing(wing.id);
              const wingYellow = stages.reduce(
                (acc, s) => acc + (profile.stageRecords[s.id]?.adagioStars ?? 0),
                0
              );
              const wingBlue = stages.reduce(
                (acc, s) => acc + (profile.stageRecords[s.id]?.allegroStars ?? 0),
                0
              );
              const maxPerMode = stages.length * 3;

              return (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() => {
                    setSelectedWing(wing.id);
                    setShowCustom(false);
                  }}
                  className="pixel-panel p-4 sm:p-5 text-left transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer flex items-center justify-between gap-3"
                >
                  <h3 className="font-pixel text-sm sm:text-base text-[#FAF0E6] leading-snug">
                    {wing.name}
                  </h3>

                  <div className="flex items-center gap-2.5 text-xs font-extrabold shrink-0">
                    <span className="inline-flex items-center gap-1 text-[#F3CF7A]">
                      <Star className="w-3.5 h-3.5 fill-[#F3CF7A] text-[#F3CF7A]" />
                      {wingYellow}/{maxPerMode}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5CC8FF]">
                      <Star className="w-3.5 h-3.5 fill-[#5CC8FF] text-[#5CC8FF]" />
                      {wingBlue}/{maxPerMode}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* LEVEL 2: DANCES WITHIN THE CHOSEN WING */
          <div className="flex flex-col gap-3">
            {/* Compact Timing Legend (No "Total Earned") */}
            {activeWingTimings && (
              <div className="bg-[#281524] border-2 border-[#522D48] px-3 py-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[11px] sm:text-xs text-[#E3C8D6]">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-[#F3CF7A] text-[#F3CF7A]" />
                  <strong className="text-[#F3CF7A]">Adagio</strong> ({activeWingTimings.adagio.shortTime}) — Yellow Stars
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-[#5CC8FF] text-[#5CC8FF]" />
                  <strong className="text-[#5CC8FF]">Allegro</strong> ({activeWingTimings.allegro.shortTime}) — Blue Stars
                </span>
              </div>
            )}

            {/* Stage Cards inside this Wing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {wingStages.map((stage) => {
                const record = profile.stageRecords[stage.id];

                return (
                  <div
                    key={stage.id}
                    className="pixel-panel p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-pixel text-xs sm:text-sm text-[#FAF0E6] leading-snug">
                            {stage.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#F2B8C9] mt-0.5">
                            {stage.subtitle}
                          </p>
                        </div>
                        <SuperimposedStars record={record} />
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-[11px] text-[#C7A6B8] font-semibold">
                        <span>{stage.suitorCount} Suitors</span>
                        {stage.calculatorRecommended && (
                          <span className="inline-flex items-center gap-1 text-[#F3CF7A]">
                            · <Calculator className="w-3 h-3" /> Calculator permitted
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Adagio & Allegro Launch Buttons (Seconds listed at top of wing) */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#522D48]">
                      <button
                        type="button"
                        onClick={() => onStartStage(withDifficulty(stage, 'adagio'))}
                        className="pixel-btn pixel-btn-gold py-2 px-2.5 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5 fill-[#2C1808] text-[#2C1808] shrink-0" />
                        <span>Adagio</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartStage(withDifficulty(stage, 'allegro'))}
                        className="pixel-btn py-2 px-2.5 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer bg-[#3A84B8] text-[#FAF0E6] hover:bg-[#4995CA]"
                      >
                        <Star className="w-3.5 h-3.5 fill-[#FAF0E6] text-[#FAF0E6] shrink-0" />
                        <span>Allegro</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Times Tables Ball — Lives inside the Multiplication Wing */}
            {selectedWing === 'times-tables' && (
              <div className="pixel-panel p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#F3CF7A] shrink-0" />
                    <div>
                      <h3 className="font-pixel text-xs sm:text-sm text-[#FAF0E6]">
                        Custom Times Tables Ball
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#D9B8C8]">
                        Pick any tables for targeted practice (no stars awarded)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCustom((v) => !v)}
                    className="pixel-btn pixel-btn-gold px-3 py-1.5 text-xs font-bold cursor-pointer shrink-0"
                  >
                    {showCustom ? 'Hide' : 'Configure'}
                  </button>
                </div>

                {showCustom && (
                  <div className="mt-3 pt-3 border-t border-[#522D48] flex flex-col gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-[#FAF0E6]">
                          Select Tables ({customTables.length} chosen)
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setCustomTables([...ALL_TABLES])}
                            className="text-xs font-bold text-[#F3CF7A] underline cursor-pointer"
                          >
                            All 1–12
                          </button>
                          <button
                            type="button"
                            onClick={() => setCustomTables([6, 7, 8, 9, 12])}
                            className="text-xs font-bold text-[#F2B8C9] underline cursor-pointer"
                          >
                            Tricky Ones
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                        {ALL_TABLES.map((n) => {
                          const active = customTables.includes(n);
                          return (
                            <button
                              key={n}
                              type="button"
                              onClick={() => toggleTable(n)}
                              className={`py-2 text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#C45D82] text-[#FAF0E6] border-[#FAF0E6]'
                                  : 'bg-[#281524] text-[#D9B8C8] border-[#6B3E5E]'
                              }`}
                            >
                              {n}×
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="block text-xs font-bold text-[#FAF0E6] mb-1.5">
                          Suitors to Outsmart
                        </span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[8, 12, 16, 20].map((count) => (
                            <button
                              key={count}
                              type="button"
                              onClick={() => setCustomSuitors(count)}
                              className={`py-1.5 text-xs font-bold border-2 cursor-pointer ${
                                customSuitors === count
                                  ? 'bg-[#E5B852] text-[#2C1808] border-[#FAF0E6]'
                                  : 'bg-[#281524] text-[#D9B8C8] border-[#6B3E5E]'
                              }`}
                            >
                              {count}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-bold text-[#FAF0E6] mb-1.5">
                          Difficulty Timing
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {(['adagio', 'allegro'] as DanceDifficulty[]).map((diff) => (
                            <button
                              key={diff}
                              type="button"
                              onClick={() => setCustomDifficulty(diff)}
                              className={`py-1.5 px-2 text-xs font-bold border-2 cursor-pointer ${
                                customDifficulty === diff
                                  ? diff === 'allegro'
                                    ? 'bg-[#3A84B8] text-[#FAF0E6] border-[#FAF0E6]'
                                    : 'bg-[#E5B852] text-[#2C1808] border-[#FAF0E6]'
                                  : 'bg-[#281524] text-[#D9B8C8] border-[#6B3E5E]'
                              }`}
                            >
                              {STANDARD_DIFFICULTY_TIMINGS[diff].label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartCustom}
                      className="pixel-btn pixel-btn-rose py-2.5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Crown className="w-4 h-4" />
                      Launch Custom Ball (No Stars)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
