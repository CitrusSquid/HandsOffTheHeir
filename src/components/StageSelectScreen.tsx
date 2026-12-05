import React, { useState } from 'react';
import { ArrowLeft, Calculator, Star } from 'lucide-react';
import {
  buildCustomStage,
  getStagesForWing,
  getTimingsForWing,
  STAGE_WINGS,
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
  const [customTables, setCustomTables] = useState<number[]>([6, 7, 8, 9]);
  const [customSuitors, setCustomSuitors] = useState<number>(12);

  const toggleTable = (num: number) => {
    setCustomTables((prev) =>
      prev.includes(num)
        ? prev.filter((n) => n !== num)
        : [...prev, num].sort((a, b) => a - b)
    );
  };

  const handleStartCustom = (difficulty: DanceDifficulty) => {
    if (customTables.length === 0) return;
    const stage = buildCustomStage({
      tables: customTables,
      suitorCount: customSuitors,
      difficulty,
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

          <h2 className="font-pixel text-sm sm:text-lg text-[var(--t-ink)] leading-tight text-center">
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
                  onClick={() => setSelectedWing(wing.id)}
                  className="pixel-panel p-4 sm:p-5 text-left transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer flex items-center justify-between gap-3"
                >
                  <h3 className="font-pixel text-sm sm:text-base text-[var(--t-ink)] leading-snug">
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
            {/* Compact Timing Legend */}
            {activeWingTimings && (
              <div className="bg-[var(--t-subtle)] border-2 border-[var(--t-border-card)] px-3 py-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[11px] sm:text-xs text-[var(--t-muted)]">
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
                          <h3 className="font-pixel text-xs sm:text-sm text-[var(--t-ink)] leading-snug">
                            {stage.name}
                          </h3>
                          <p className="text-xs font-semibold text-[var(--t-soft)] mt-0.5">
                            {stage.subtitle}
                          </p>
                        </div>
                        <SuperimposedStars record={record} />
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-[11px] text-[var(--t-muted)] font-semibold">
                        <span>{stage.suitorCount} Suitors</span>
                        {stage.calculatorRecommended && (
                          <span className="inline-flex items-center gap-1 text-[var(--t-accent)]">
                            · <Calculator className="w-3 h-3" /> Calculator permitted
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Adagio & Allegro Launch Buttons (No stars) */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--t-border-card)]">
                      <button
                        type="button"
                        onClick={() => onStartStage(withDifficulty(stage, 'adagio'))}
                        className="pixel-btn pixel-btn-gold py-2 px-2.5 text-xs font-extrabold flex items-center justify-center cursor-pointer"
                      >
                        Adagio
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartStage(withDifficulty(stage, 'allegro'))}
                        className="pixel-btn py-2 px-2.5 text-xs font-extrabold flex items-center justify-center cursor-pointer bg-[#3A84B8] text-[#FAF0E6] hover:bg-[#4995CA]"
                      >
                        Allegro
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Times Tables Ball — Permanently Expanded inside Multiplication Wing */}
            {selectedWing === 'times-tables' && (
              <div className="pixel-panel p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-pixel text-xs sm:text-sm text-[var(--t-ink)]">
                    Custom Times Tables Ball
                  </h3>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCustomTables([...ALL_TABLES])}
                      className="text-xs font-bold text-[var(--t-accent)] underline cursor-pointer"
                    >
                      All
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomTables([])}
                      className="text-xs font-bold text-[var(--t-soft)] underline cursor-pointer"
                    >
                      Clear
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
                            ? 'bg-[var(--t-chip)] text-[#FAF0E6] border-[var(--t-ink)]'
                            : 'bg-[var(--t-subtle)] text-[var(--t-muted)] border-[var(--t-border)]'
                        }`}
                      >
                        {n}×
                      </button>
                    );
                  })}
                </div>

                <div>
                  <span className="block text-xs font-bold text-[var(--t-ink)] mb-1.5">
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
                            ? 'bg-[var(--t-accent)] text-[var(--t-accent-ink)] border-[var(--t-ink)]'
                            : 'bg-[var(--t-subtle)] text-[var(--t-muted)] border-[var(--t-border)]'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct Adagio & Allegro Launch Buttons (No stars) */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--t-border-card)]">
                  <button
                    type="button"
                    disabled={customTables.length === 0}
                    onClick={() => handleStartCustom('adagio')}
                    className="pixel-btn pixel-btn-gold py-2 px-2.5 text-xs font-extrabold flex items-center justify-center cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    Adagio
                  </button>
                  <button
                    type="button"
                    disabled={customTables.length === 0}
                    onClick={() => handleStartCustom('allegro')}
                    className="pixel-btn py-2 px-2.5 text-xs font-extrabold flex items-center justify-center cursor-pointer bg-[#3A84B8] text-[#FAF0E6] hover:bg-[#4995CA] disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    Allegro
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
