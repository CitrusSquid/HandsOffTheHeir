import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Ban,
  Check,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { audioEngine } from '../game/audioEngine';
import {
  applyRationalOp,
  dealHand24,
  formatRational,
  isTwentyFour,
  type CardItem24,
  type Hand24,
  type Op24,
} from '../game/game24Engine';
import { generateProceduralSuitor, pickRandomLossRemark } from '../game/mathEngine';
import { drawDanceScene } from '../game/pixelArt';
import type {
  AudioPrefs,
  DanceSummary,
  PrincessAppearance,
  StageDefinition,
  SuitorProfile,
} from '../game/types';
import { PixelCanvas } from './PixelCanvas';

interface Game24ScreenProps {
  stage: StageDefinition;
  appearance: PrincessAppearance;
  audioPrefs: AudioPrefs;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onFinish: (summary: DanceSummary) => void;
  onExit: () => void;
}

interface SlotCard24 extends CardItem24 {
  formula?: string;
}

type FourSlots = [
  SlotCard24 | null,
  SlotCard24 | null,
  SlotCard24 | null,
  SlotCard24 | null,
];

const MAX_MISTAKES = 3;
const FLEE_MS = 650;
const AUTOSKIP_MS = 640;
const MISTAKE_FLASH_MS = 1600;
const OPS: Op24[] = ['+', '-', '×', '÷'];

function handToSlots(hand: Hand24): FourSlots {
  return [hand.cards[0] ?? null, hand.cards[1] ?? null, hand.cards[2] ?? null, hand.cards[3] ?? null];
}

export const Game24Screen: React.FC<Game24ScreenProps> = ({
  stage,
  appearance,
  audioPrefs,
  onToggleMusic,
  onToggleSfx,
  onFinish,
  onExit,
}) => {
  const mode = stage.game24Mode ?? 'classic';

  const [suitorsRemaining, setSuitorsRemaining] = useState(stage.suitorCount);
  const [suitorIndex, setSuitorIndex] = useState(1);
  const [currentSuitor, setCurrentSuitor] = useState<SuitorProfile>(() =>
    generateProceduralSuitor(1)
  );
  const [hand, setHand] = useState<Hand24>(() => dealHand24(mode, 1));
  const [slots, setSlots] = useState<FourSlots>(() => handToSlots(hand));
  const [history, setHistory] = useState<FourSlots[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedOp, setSelectedOp] = useState<Op24 | null>(null);

  // Non-layout-shifting status shown directly inside the fixed-height Equation Staging Bar
  const [stageResult, setStageResult] = useState<{
    status: 'correct' | 'wrong' | 'warn';
    text: string;
  } | null>(null);
  const [auraOverlayText, setAuraOverlayText] = useState<string | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);
  const [suitorsSkipped, setSuitorsSkipped] = useState(0);
  const [totalAnswerMs, setTotalAnswerMs] = useState(0);

  const [auraLevel, setAuraLevel] = useState<0 | 1 | 2>(0);
  const [fastStreak, setFastStreak] = useState(0);

  const [suitorProgress, setSuitorProgress] = useState(0);
  const [phase, setPhase] = useState<
    'waltzing' | 'suitor-fleeing' | 'aura-autoskip' | 'mistake-flash'
  >('waltzing');
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const handCounterRef = useRef<number>(1);
  const elapsedMsRef = useRef<number>(0);
  const phaseElapsedMsRef = useRef<number>(0);
  const scatterProgressRef = useRef<number>(0);
  const finishedRef = useRef<boolean>(false);
  const canvasBoxRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    mistakes,
    suitorsRemaining,
    suitorIndex,
    streakCount,
    bestStreak,
    correctCount,
    attemptedCount,
    suitorsSkipped,
    totalAnswerMs,
    auraLevel,
    fastStreak,
    currentSuitor,
    hand,
    slots,
    selectedSlot,
    selectedOp,
    phase,
    paused,
  });
  stateRef.current = {
    mistakes,
    suitorsRemaining,
    suitorIndex,
    streakCount,
    bestStreak,
    correctCount,
    attemptedCount,
    suitorsSkipped,
    totalAnswerMs,
    auraLevel,
    fastStreak,
    currentSuitor,
    hand,
    slots,
    selectedSlot,
    selectedOp,
    phase,
    paused,
  };

  useEffect(() => {
    audioEngine.setTrack(stage.musicTrackId);
  }, [stage.musicTrackId]);

  const dealFreshHand = useCallback(() => {
    handCounterRef.current += 1;
    const nextHand = dealHand24(mode, handCounterRef.current);
    setHand(nextHand);
    setSlots(handToSlots(nextHand));
    setHistory([]);
    setSelectedSlot(null);
    setSelectedOp(null);
    setStageResult(null);
  }, [mode]);

  const concludeDance = useCallback(
    (
      won: boolean,
      finalMistakes: number,
      finalDismissed: number,
      finalSkipped: number,
      finalCorrect: number,
      finalAttempted: number,
      finalBestStreak: number,
      finalTotalMs: number,
      suitor: SuitorProfile
    ) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const stars = !won ? 0 : finalMistakes === 0 ? 3 : finalMistakes === 1 ? 2 : 1;
      const avgMs = finalCorrect > 0 ? Math.round(finalTotalMs / finalCorrect) : 0;

      if (won) {
        audioEngine.playVictory();
      } else {
        audioEngine.playWeddingBells();
      }

      onFinish({
        stage,
        won,
        suitorsDismissed: finalDismissed,
        suitorsSkipped: finalSkipped,
        totalSuitors: stage.suitorCount,
        mistakes: finalMistakes,
        correctCount: finalCorrect,
        attemptedCount: finalAttempted,
        bestStreak: finalBestStreak,
        averageMs: avgMs,
        stars,
        winningSuitor: suitor,
        lossRemark: pickRandomLossRemark(),
        newlyUnlockedNames: [],
      });
    },
    [onFinish, stage]
  );

  const spawnInteractiveSuitor = useCallback(
    (
      remainingCount: number,
      nextIdx: number,
      nextStreak: number,
      nextBestStreak: number,
      nextCorrect: number,
      nextAttempted: number,
      nextSkipped: number,
      nextTotalMs: number
    ) => {
      if (finishedRef.current) return;
      if (remainingCount <= 0) {
        concludeDance(
          true,
          stateRef.current.mistakes,
          stage.suitorCount,
          nextSkipped,
          nextCorrect,
          nextAttempted,
          nextBestStreak,
          nextTotalMs,
          stateRef.current.currentSuitor
        );
        return;
      }

      elapsedMsRef.current = 0;
      phaseElapsedMsRef.current = 0;
      setSuitorsRemaining(remainingCount);
      setSuitorIndex(nextIdx);
      setCurrentSuitor(generateProceduralSuitor(nextIdx));
      dealFreshHand();
      setAuraOverlayText(null);
      setSuitorProgress(0);
      setPhase('waltzing');
      setPhaseProgress(0);
      setStreakCount(nextStreak);
      setBestStreak(nextBestStreak);
    },
    [concludeDance, dealFreshHand, stage.suitorCount]
  );

  const triggerMistake = useCallback(
    (message: string) => {
      const s = stateRef.current;
      if (s.phase !== 'waltzing' || finishedRef.current) return;

      audioEngine.playMistake();

      const nextMistakes = s.mistakes + 1;
      const nextAttempted = s.attemptedCount + 1;
      phaseElapsedMsRef.current = 0;
      setMistakes(nextMistakes);
      setAttemptedCount(nextAttempted);
      setStreakCount(0);
      setFastStreak(0);
      setAuraLevel(0);
      setAuraOverlayText(null);
      setSelectedSlot(null);
      setSelectedOp(null);
      setStageResult({ status: 'wrong', text: message });
      setPhase('mistake-flash');
      setPhaseProgress(0);

      window.setTimeout(() => {
        if (finishedRef.current) return;
        if (nextMistakes >= MAX_MISTAKES) {
          const dismissed = stage.suitorCount - stateRef.current.suitorsRemaining;
          concludeDance(
            false,
            nextMistakes,
            dismissed,
            stateRef.current.suitorsSkipped,
            stateRef.current.correctCount,
            nextAttempted,
            stateRef.current.bestStreak,
            stateRef.current.totalAnswerMs,
            stateRef.current.currentSuitor
          );
        } else {
          elapsedMsRef.current = 0;
          phaseElapsedMsRef.current = 0;
          dealFreshHand();
          setSuitorProgress(0);
          setPhase('waltzing');
          setPhaseProgress(0);
        }
      }, MISTAKE_FLASH_MS);
    },
    [concludeDance, dealFreshHand, stage.suitorCount]
  );

  const triggerMistakeRef = useRef(triggerMistake);
  triggerMistakeRef.current = triggerMistake;

  const handleCorrectClear = useCallback(
    (winLabel: string) => {
      const s = stateRef.current;
      if (s.phase !== 'waltzing' || finishedRef.current) return;

      const elapsedMs = Math.max(400, elapsedMsRef.current);
      const isFast = elapsedMs <= stage.fastAnswerMs;

      const nextCorrect = s.correctCount + 1;
      const nextAttempted = s.attemptedCount + 1;
      const nextStreak = s.streakCount + 1;
      const nextBestStreak = Math.max(s.bestStreak, nextStreak);
      const nextTotalMs = s.totalAnswerMs + elapsedMs;

      setCorrectCount(nextCorrect);
      setAttemptedCount(nextAttempted);
      setStreakCount(nextStreak);
      setBestStreak(nextBestStreak);
      setTotalAnswerMs(nextTotalMs);

      let nextAuraLevel: 0 | 1 | 2 = s.auraLevel;
      const nextFastStreak = isFast ? s.fastStreak + 1 : 0;

      if (isFast) {
        if (s.auraLevel === 0 && nextFastStreak >= 2) {
          nextAuraLevel = 1;
          audioEngine.playAuraLevelUp(1);
          setAuraOverlayText('Royal Aura Level 1!');
        } else if (s.auraLevel === 1 && nextFastStreak >= 4) {
          nextAuraLevel = 2;
          audioEngine.playAuraLevelUp(2);
          setAuraOverlayText('MAX ROYAL AURA!');
        } else {
          audioEngine.playCorrect(true);
        }
      } else {
        if (s.auraLevel === 2) {
          nextAuraLevel = 1;
        } else if (s.auraLevel === 1) {
          nextAuraLevel = 0;
        }
        audioEngine.playCorrect(false);
      }

      setAuraLevel(nextAuraLevel);
      setFastStreak(nextFastStreak);
      setStageResult({ status: 'correct', text: winLabel });

      phaseElapsedMsRef.current = 0;
      setPhase('suitor-fleeing');
      setPhaseProgress(0);

      const remainingAfterSolved = s.suitorsRemaining - 1;
      const nextSuitorIdx = s.suitorIndex + 1;

      window.setTimeout(() => {
        if (finishedRef.current) return;

        if (remainingAfterSolved <= 0) {
          concludeDance(
            true,
            stateRef.current.mistakes,
            stage.suitorCount,
            stateRef.current.suitorsSkipped,
            nextCorrect,
            nextAttempted,
            nextBestStreak,
            nextTotalMs,
            s.currentSuitor
          );
          return;
        }

        const shouldAutoSkipNext = isFast && nextAuraLevel >= 1 && remainingAfterSolved >= 1;
        if (shouldAutoSkipNext) {
          const skippedSuitor = generateProceduralSuitor(nextSuitorIdx);
          const nextSkippedTotal = stateRef.current.suitorsSkipped + 1;
          phaseElapsedMsRef.current = 0;
          setSuitorsRemaining(remainingAfterSolved);
          setSuitorIndex(nextSuitorIdx);
          setCurrentSuitor(skippedSuitor);
          setSuitorsSkipped(nextSkippedTotal);
          setSuitorProgress(0);
          setPhase('aura-autoskip');
          setPhaseProgress(0);
          audioEngine.playAuraAutoSkip();
          setAuraOverlayText(`Aura Skip! ${skippedSuitor.title} swept away!`);

          window.setTimeout(() => {
            if (finishedRef.current) return;
            spawnInteractiveSuitor(
              remainingAfterSolved - 1,
              nextSuitorIdx + 1,
              nextStreak,
              nextBestStreak,
              nextCorrect,
              nextAttempted,
              nextSkippedTotal,
              nextTotalMs
            );
          }, AUTOSKIP_MS);
        } else {
          spawnInteractiveSuitor(
            remainingAfterSolved,
            nextSuitorIdx,
            nextStreak,
            nextBestStreak,
            nextCorrect,
            nextAttempted,
            stateRef.current.suitorsSkipped,
            nextTotalMs
          );
        }
      }, FLEE_MS);
    },
    [concludeDance, spawnInteractiveSuitor, stage.fastAnswerMs, stage.suitorCount]
  );

  // Steady accumulated rAF loop
  useEffect(() => {
    let rafId = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(100, now - lastTick));
      lastTick = now;
      const s = stateRef.current;

      if (!s.paused && !finishedRef.current) {
        const targetScatter = s.auraLevel === 2 ? 1 : 0;
        if (scatterProgressRef.current < targetScatter) {
          scatterProgressRef.current = Math.min(1, scatterProgressRef.current + dt / 580);
        } else if (scatterProgressRef.current > targetScatter) {
          scatterProgressRef.current = Math.max(0, scatterProgressRef.current - dt / 850);
        }

        if (s.phase === 'waltzing') {
          elapsedMsRef.current += dt;
          const pct = Math.max(0, Math.min(100, (elapsedMsRef.current / stage.suitorThinkMs) * 100));
          setSuitorProgress(pct);

          if (pct >= 100) {
            const h = s.hand;
            const note = h.solvable ? `${h.sampleSolution} = 24` : 'Impossible!';
            triggerMistakeRef.current(note);
          }
        } else {
          phaseElapsedMsRef.current += dt;
          const duration =
            s.phase === 'mistake-flash'
              ? MISTAKE_FLASH_MS
              : s.phase === 'aura-autoskip'
                ? AUTOSKIP_MS
                : FLEE_MS;
          const prog = Math.max(0, Math.min(1, phaseElapsedMsRef.current / duration));
          setPhaseProgress(prog);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage.suitorThinkMs]);

  const handleCanvasDoubleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || stateRef.current.paused || finishedRef.current) return;
    const box = canvasBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const lx = ((e.clientX - rect.left) / rect.width) * 192;
    const ly = ((e.clientY - rect.top) / rect.height) * 128;

    if (lx >= 50 && lx <= 114 && ly >= 54 && ly <= 124) {
      const current = stateRef.current.auraLevel;
      const nextLevel = (current < 2 ? current + 1 : 2) as 0 | 1 | 2;
      setAuraLevel(nextLevel);
      if (nextLevel >= 1) {
        audioEngine.playAuraLevelUp(nextLevel === 2 ? 2 : 1);
      }
      elapsedMsRef.current = 0;
      setSuitorProgress(0);
    }
  }, []);

  const handleSlotClick = useCallback(
    (slotIdx: number) => {
      const s = stateRef.current;
      if (s.phase !== 'waltzing' || s.paused) return;
      const clickedCard = s.slots[slotIdx];
      if (!clickedCard) return;

      audioEngine.playKeyClick();
      setStageResult(null);

      // Clicking the currently selected slot deselects it
      if (s.selectedSlot === slotIdx) {
        setSelectedSlot(null);
        setSelectedOp(null);
        return;
      }

      // If Slot A and Operator are chosen, combine Slot A (op) Slot B into Slot B!
      if (s.selectedSlot !== null && s.selectedOp !== null) {
        const firstCard = s.slots[s.selectedSlot];
        if (!firstCard) {
          setSelectedSlot(slotIdx);
          return;
        }

        const result = applyRationalOp(firstCard.value, s.selectedOp, clickedCard.value);
        if (!result) {
          setStageResult({ status: 'warn', text: 'Cannot divide by 0' });
          setSelectedOp(null);
          return;
        }

        const opChar = s.selectedOp === '-' ? '−' : s.selectedOp;
        const newCard: SlotCard24 = {
          id: `comb-${Date.now()}-${Math.random()}`,
          value: result,
          label: formatRational(result),
          formula: `${firstCard.label}${opChar}${clickedCard.label}`,
          isCombined: true,
        };

        const nextSlots: FourSlots = [...s.slots] as FourSlots;
        nextSlots[s.selectedSlot] = null; // Consumed slot stays anchored as empty recessed slot!
        nextSlots[slotIdx] = newCard;

        setHistory((prev) => [...prev, s.slots]);
        setSlots(nextSlots);
        setSelectedOp(null);

        const remainingCards = nextSlots.filter((c): c is SlotCard24 => c !== null);
        if (remainingCards.length === 1) {
          setSelectedSlot(null);
          if (isTwentyFour(newCard.value)) {
            handleCorrectClear('24!');
          } else {
            setStageResult({
              status: 'warn',
              text: `= ${formatRational(newCard.value)} (Need 24)`,
            });
          }
        } else {
          // Auto-select the newly created card so chaining operations is effortless!
          setSelectedSlot(slotIdx);
        }
        return;
      }

      // Otherwise select this slot as Card A
      setSelectedSlot(slotIdx);
    },
    [handleCorrectClear]
  );

  const handleOpClick = useCallback((op: Op24) => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused) return;
    if (s.selectedSlot === null) {
      setStageResult({ status: 'warn', text: 'Pick a card first' });
      return;
    }
    audioEngine.playKeyClick();
    setStageResult(null);
    setSelectedOp((prev) => (prev === op ? null : op));
  }, []);

  const handleUndo = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    setHistory((h) => {
      if (h.length === 0) return h;
      audioEngine.playBackspace();
      const prevSlots = h[h.length - 1];
      setSlots(prevSlots);
      setSelectedSlot(null);
      setSelectedOp(null);
      setStageResult(null);
      return h.slice(0, -1);
    });
  }, []);

  const handleResetHand = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused) return;
    audioEngine.playBackspace();
    setSlots(handToSlots(s.hand));
    setHistory([]);
    setSelectedSlot(null);
    setSelectedOp(null);
    setStageResult(null);
  }, []);

  const handleCallImpossible = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused || mode !== 'classic') return;
    if (!s.hand.solvable) {
      handleCorrectClear('Impossible!');
    } else {
      triggerMistake(`${s.hand.sampleSolution} = 24`);
    }
  }, [handleCorrectClear, mode, triggerMistake]);

  // Desktop keyboard support: 1-4 selects slot, + - * / selects op, Backspace undoes, R resets
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPaused((p) => !p);
        return;
      }
      if (stateRef.current.paused || stateRef.current.phase !== 'waltzing') return;

      if (e.key >= '1' && e.key <= '4') {
        e.preventDefault();
        handleSlotClick(Number(e.key) - 1);
      } else if (e.key === '+') {
        e.preventDefault();
        handleOpClick('+');
      } else if (e.key === '-') {
        e.preventDefault();
        handleOpClick('-');
      } else if (e.key === '*' || e.key.toLowerCase() === 'x') {
        e.preventDefault();
        handleOpClick('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleOpClick('÷');
      } else if (e.key === 'Backspace' || e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        handleResetHand();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleOpClick, handleResetHand, handleSlotClick, handleUndo]);

  const activeCardA = selectedSlot !== null ? slots[selectedSlot] : null;
  const opDisplay = selectedOp === '-' ? '−' : selectedOp;

  return (
    <main className="mx-auto flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden px-2.5 py-1.5 sm:px-5 sm:py-2.5">
      {/* Ultra-Compact Slim Stage Bar */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[#5E3B54]/70 pb-1">
        <span className="truncate font-[family-name:var(--font-pixel)] text-[11px] sm:text-xs text-[#F3CF7A]">
          {stage.name}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={audioPrefs.musicEnabled ? 'Mute music' : 'Unmute music'}
            className="pixel-btn inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-[#2E1C2B] text-[#FAF0E6]"
          >
            {audioPrefs.musicEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#F3CF7A]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#CFAFB9]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPaused(true)}
            aria-label="Pause game"
            className="pixel-btn inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-[#4A253C] text-[#FAF0E6]"
          >
            <Pause className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Single-Screen Portrait & Landscape Layout */}
      <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-1 gap-2 landscape:grid-cols-12 landscape:items-center landscape:gap-3 md:grid-cols-12 md:items-center md:gap-5">
        {/* Left Column: Ballroom Card Parlor Display */}
        <section className="flex min-h-0 flex-col justify-center landscape:col-span-6 md:col-span-6">
          <div className="pixel-frame relative mx-auto w-full max-w-[330px] landscape:max-w-none md:max-w-none bg-[#261724] p-1">
            <div
              ref={canvasBoxRef}
              onDoubleClick={handleCanvasDoubleClick}
              className="relative cursor-pointer select-none overflow-hidden border-2 border-[#0E070D]"
            >
              <PixelCanvas
                width={192}
                height={128}
                ariaLabel="Animated 16-bit pixel art velvet card parlor ballroom"
                className="aspect-[192/128] w-full"
                onDraw={(ctx, frame) =>
                  drawDanceScene(ctx, appearance, currentSuitor, {
                    frame,
                    themeId: stage.themeId,
                    auraLevel,
                    scatterProgress: scatterProgressRef.current,
                    phase,
                    phaseProgress,
                  })
                }
              />

              {/* Top-Left Overlay: Suitors Remaining */}
              <div
                aria-label={`Suitors remaining: ${suitorsRemaining} of ${stage.suitorCount}`}
                className="pointer-events-none absolute top-1.5 left-1.5 border border-[#0E070D] bg-[#1A0F18]/85 px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[#F3CF7A] tabular-nums"
              >
                {suitorsRemaining}/{stage.suitorCount}
              </div>

              {/* Top-Right Overlay: 3 Hearts */}
              <div
                aria-label={`Lives remaining: ${MAX_MISTAKES - mistakes} of ${MAX_MISTAKES}`}
                className="pointer-events-none absolute top-1.5 right-1.5 flex items-center gap-1 border border-[#0E070D] bg-[#1A0F18]/85 px-1.5 py-0.5"
              >
                {[0, 1, 2].map((i) => {
                  const lost = i < mistakes;
                  return (
                    <Heart
                      key={i}
                      className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                        lost ? 'text-[#FAF0E6]/20' : 'fill-[#E07A9B] text-[#FAF0E6]'
                      }`}
                      aria-hidden="true"
                    />
                  );
                })}
              </div>

              {auraOverlayText && (
                <div
                  role="status"
                  className="pointer-events-none absolute inset-x-2 bottom-1.5 border border-[#D49B38] bg-[#1A0F18]/90 px-2 py-0.5 text-center font-[family-name:var(--font-pixel)] text-[10px] text-[#F3CF7A]"
                >
                  {auraOverlayText}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Right Column: Reworked Crisp 24 Card Parlor Interface */}
        <section className="flex min-h-0 flex-col justify-center gap-2 landscape:col-span-6 md:col-span-6">
          {/* Suitor Name + 2-Line Boast + Reliable Timer Bar */}
          <div
            className={`pixel-frame bg-[#261724] px-3 py-2 sm:p-3 ${
              phase === 'mistake-flash' ? 'animate-shake' : ''
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="truncate font-[family-name:var(--font-pixel)] text-[11px] sm:text-xs text-[#F3CF7A]">
                {currentSuitor.fullName}
              </h2>
              <span className="shrink-0 font-[family-name:var(--font-pixel)] text-[10px] text-[#68D391]">
                Target: 24
              </span>
            </div>
            <p className="mt-0.5 line-clamp-2 h-[2rem] text-[11px] leading-snug sm:text-xs italic text-[#CFAFB9]">
              “{currentSuitor.boast}”
            </p>
            <div className="mt-1.5 h-2 w-full overflow-hidden border border-[#0E070D] bg-[#1A0F18]">
              <div
                className={`h-full ${suitorProgress > 75 ? 'bg-[#F56565]' : 'bg-[#68D391]'}`}
                style={{ width: `${suitorProgress}%` }}
              />
            </div>

            {/* Live Equation Staging Strip (Fixed Height — NEVER moves up/down!) */}
            <div className="mt-2 flex h-10 items-center justify-center border-t border-[#5E3B54]/60 pt-2">
              {stageResult?.status === 'correct' ? (
                <div className="inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#68D391]">
                  <Check className="h-4 w-4 stroke-[3] shrink-0" aria-label="Correct" />
                  <span>{stageResult.text}</span>
                </div>
              ) : stageResult?.status === 'wrong' ? (
                <div className="inline-flex max-w-full items-center gap-1.5 truncate text-xs sm:text-sm font-bold text-[#FC8181]">
                  <X className="h-4 w-4 stroke-[3] shrink-0" aria-label="Incorrect" />
                  <span className="truncate">{stageResult.text}</span>
                </div>
              ) : stageResult?.status === 'warn' ? (
                <span className="text-xs font-bold text-[#F3CF7A]">{stageResult.text}</span>
              ) : (
                <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold tabular-nums">
                  <span
                    className={`inline-flex h-7 min-w-[44px] items-center justify-center border px-2 ${
                      activeCardA
                        ? 'border-[#F3CF7A] bg-[#362233] text-[#F3CF7A]'
                        : 'border-[#5E3B54] bg-[#1A0F18] text-[#CFAFB9]/50'
                    }`}
                  >
                    {activeCardA ? activeCardA.label : '1st'}
                  </span>
                  <span
                    className={`inline-flex h-7 min-w-[34px] items-center justify-center border px-1.5 ${
                      opDisplay
                        ? 'border-[#F2B8C9] bg-[#4A253C] text-[#FAF0E6]'
                        : 'border-[#5E3B54] bg-[#1A0F18] text-[#CFAFB9]/50'
                    }`}
                  >
                    {opDisplay ?? 'op'}
                  </span>
                  <span className="inline-flex h-7 min-w-[44px] items-center justify-center border border-[#5E3B54] bg-[#1A0F18] px-2 text-[#CFAFB9]/50">
                    2nd
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Fixed-Height Felt Card Table Workspace */}
          <div className="pixel-frame flex h-[228px] landscape:h-[188px] sm:h-[264px] flex-col justify-between gap-2 bg-[#162C22] p-2 sm:p-3">
            {/* Anchored 4-Slot Playing Card Row (slots NEVER shift position!) */}
            <div className="grid flex-1 grid-cols-4 gap-2">
              {slots.map((card, slotIdx) => {
                if (!card) {
                  return (
                    <div
                      key={`empty-${slotIdx}`}
                      aria-hidden="true"
                      className="flex h-full items-center justify-center border-2 border-dashed border-[#345947] bg-[#102119]/60"
                    />
                  );
                }

                const isSelected = selectedSlot === slotIdx;
                const isRedSuit = card.suit === '♥' || card.suit === '♦';
                const isTargetable = selectedSlot !== null && selectedOp !== null && !isSelected;

                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={phase !== 'waltzing' || paused}
                    onClick={() => handleSlotClick(slotIdx)}
                    aria-pressed={isSelected}
                    className={`pixel-btn relative flex h-full w-full flex-col items-center justify-center px-1 transition-transform ${
                      card.isCombined
                        ? isSelected
                          ? 'bg-[#FFE082] text-[#1A0F18] -translate-y-1 ring-2 ring-[#FAF0E6]'
                          : isTargetable
                            ? 'bg-[#F3CF7A] text-[#1A0F18] ring-2 ring-[#68D391]'
                            : 'bg-[#F3CF7A] text-[#1A0F18] hover:bg-[#F7DC94]'
                        : isSelected
                          ? 'bg-[#FFFDF9] text-[#1A0F18] -translate-y-1 ring-2 ring-[#F3CF7A]'
                          : isTargetable
                            ? 'bg-[#FAF0E6] text-[#1A0F18] ring-2 ring-[#68D391]'
                            : 'bg-[#FAF0E6] text-[#1A0F18] hover:bg-[#FFFDF9]'
                    }`}
                  >
                    {/* Top-left card corner suit/rank OR combined indicator */}
                    {!card.isCombined && card.suit ? (
                      <span
                        className={`absolute top-1 left-1.5 text-[10px] sm:text-xs font-bold leading-none ${
                          isRedSuit ? 'text-[#C43C54]' : 'text-[#1A0F18]'
                        }`}
                      >
                        {card.rankLabel}
                        {card.suit}
                      </span>
                    ) : (
                      <span className="absolute top-1 inset-x-1 truncate text-center text-[9px] font-bold text-[#6E4762]">
                        {card.formula}
                      </span>
                    )}

                    {/* Bold centered numeric value */}
                    <span
                      className={`font-[family-name:var(--font-sans)] font-extrabold tabular-nums ${
                        card.label.length >= 4
                          ? 'text-base sm:text-xl'
                          : 'text-2xl landscape:text-xl sm:text-3xl'
                      } ${!card.isCombined && isRedSuit ? 'text-[#B82F47]' : 'text-[#1A0F18]'}`}
                    >
                      {card.label}
                    </span>

                    {/* Bottom-right mirrored suit for authentic playing card look */}
                    {!card.isCombined && card.suit && (
                      <span
                        className={`absolute right-1.5 bottom-1 text-[10px] sm:text-xs font-bold leading-none ${
                          isRedSuit ? 'text-[#C43C54]' : 'text-[#1A0F18]'
                        }`}
                      >
                        {card.suit}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Crisp Operator Buttons (+, −, ×, ÷) */}
            <div className="grid h-11 landscape:h-9 sm:h-12 shrink-0 grid-cols-4 gap-2">
              {OPS.map((op) => {
                const active = selectedOp === op;
                const ready = selectedSlot !== null;
                return (
                  <button
                    key={op}
                    type="button"
                    disabled={phase !== 'waltzing' || paused}
                    onClick={() => handleOpClick(op)}
                    aria-pressed={active}
                    className={`pixel-btn flex h-full items-center justify-center font-[family-name:var(--font-sans)] text-xl sm:text-2xl font-extrabold ${
                      active
                        ? 'bg-[#F3CF7A] text-[#1A0F18]'
                        : ready
                          ? 'bg-[#362233] text-[#FAF0E6] hover:bg-[#4A2F46]'
                          : 'bg-[#241622] text-[#CFAFB9]/70'
                    }`}
                  >
                    {op === '-' ? '−' : op}
                  </button>
                );
              })}
            </div>

            {/* Bottom Utility Row: Undo, Reset, and Impossible (Classic) */}
            <div className="flex h-10 landscape:h-9 sm:h-11 shrink-0 items-center gap-2">
              <button
                type="button"
                disabled={phase !== 'waltzing' || paused || history.length === 0}
                onClick={handleUndo}
                className="pixel-btn inline-flex h-full flex-1 items-center justify-center gap-1.5 bg-[#2B1928] px-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2236]"
              >
                <Undo2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Undo
              </button>

              <button
                type="button"
                disabled={phase !== 'waltzing' || paused || history.length === 0}
                onClick={handleResetHand}
                className="pixel-btn inline-flex h-full flex-1 items-center justify-center gap-1.5 bg-[#2B1928] px-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2236]"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Reset
              </button>

              {mode === 'classic' && (
                <button
                  type="button"
                  disabled={phase !== 'waltzing' || paused}
                  onClick={handleCallImpossible}
                  className="pixel-btn inline-flex h-full flex-[1.5] items-center justify-center gap-1.5 bg-[#8C2F4D] px-3 font-[family-name:var(--font-pixel)] text-[11px] text-[#FAF0E6] hover:bg-[#A63A5D] whitespace-nowrap"
                >
                  <Ban className="h-3.5 w-3.5 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
                  Impossible
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Pause Overlay Modal */}
      {paused && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-24-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/80 p-4"
        >
          <div className="pixel-frame w-full max-w-sm bg-[#261724] p-6">
            <div className="flex items-center justify-between">
              <h2
                id="pause-24-title"
                className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]"
              >
                Card Parlor Paused
              </h2>
              <button
                type="button"
                onClick={() => setPaused(false)}
                aria-label="Resume game"
                className="inline-flex h-10 w-10 items-center justify-center text-[#CFAFB9] hover:text-[#FAF0E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="pixel-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#F3CF7A] font-[family-name:var(--font-pixel)] text-sm text-[#1A0F18]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Resume Parlor
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="pixel-btn min-h-[44px] bg-[#332030] text-xs font-bold text-[#FAF0E6]"
                >
                  Music: {audioPrefs.musicEnabled ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={onToggleSfx}
                  className="pixel-btn min-h-[44px] bg-[#332030] text-xs font-bold text-[#FAF0E6]"
                >
                  SFX: {audioPrefs.sfxEnabled ? 'On' : 'Off'}
                </button>
              </div>

              <button
                type="button"
                onClick={onExit}
                className="pixel-btn min-h-[44px] w-full bg-[#4A253C] text-xs font-bold text-[#FAF0E6]"
              >
                Return to Stage Select
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
