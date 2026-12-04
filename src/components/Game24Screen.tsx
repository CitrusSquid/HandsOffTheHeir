import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Ban,
  Check,
  Delete,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { audioEngine } from '../game/audioEngine';
import {
  dealHand24,
  evaluateEquation24,
  formatRational,
  type Hand24,
} from '../game/game24Engine';
import {
  generateProceduralSuitor,
  pickRandomLossRemark,
  pickRandomLuxuryTheme,
} from '../game/mathEngine';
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

const MAX_MISTAKES = 3;
const FLEE_MS = 650;
const AUTOSKIP_MS = 640;
const MISTAKE_FLASH_MS = 1600;

type TokenKind = 'card' | 'op';

interface EquationToken {
  id: string;
  kind: TokenKind;
  text: string;
  cardIndex?: number;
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
  const [tokens, setTokens] = useState<EquationToken[]>([]);
  const [rawTyped, setRawTyped] = useState<string>('');

  const [stageResult, setStageResult] = useState<{
    status: 'correct' | 'wrong';
    text: string;
  } | null>(null);
  const [auraOverlayText, setAuraOverlayText] = useState<string | null>(null);
  const [showHelperHint, setShowHelperHint] = useState(false);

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

  // Unified expression string (supports both tapping cards/buttons and free keyboard typing!)
  const expression = useMemo(() => {
    if (rawTyped.length > 0) return rawTyped;
    return tokens.map((t) => t.text).join('');
  }, [rawTyped, tokens]);

  const cardValues = useMemo(() => hand.cards.map((c) => c.value), [hand.cards]);

  // Silent BODMAS evaluation on every single edit — NEVER penalizes wrong/incomplete sequences!
  const evalResult = useMemo(
    () => evaluateEquation24(expression, cardValues),
    [expression, cardValues]
  );

  // Track which card slots are currently used in token mode (or matched by value in keyboard mode)
  const usedCardIndices = useMemo(() => {
    const used = new Set<number>();
    if (rawTyped.length === 0) {
      for (const tok of tokens) {
        if (tok.kind === 'card' && tok.cardIndex !== undefined) {
          used.add(tok.cardIndex);
        }
      }
      return used;
    }
    const nums = rawTyped.match(/\d+/g)?.map(Number) ?? [];
    for (const num of nums) {
      const idx = hand.cards.findIndex((c, i) => !used.has(i) && c.value === num);
      if (idx !== -1) used.add(idx);
    }
    return used;
  }, [hand.cards, rawTyped, tokens]);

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
    setTokens([]);
    setRawTyped('');
    setStageResult(null);
    setShowHelperHint(false);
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
        luxuryTheme: pickRandomLuxuryTheme(),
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
      setShowHelperHint(false);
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
      setShowHelperHint(false);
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

  // Silent Auto-Pass: the moment the player's BODMAS equation uses all 4 cards and equals 24, PASS!
  useEffect(() => {
    if (phase === 'waltzing' && !paused && evalResult.isSolved24) {
      handleCorrectClear(`${expression} = 24`);
    }
  }, [evalResult.isSolved24, expression, handleCorrectClear, paused, phase]);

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

          // Adagio-only 1-heart helper dancer whispers the solution after 15 seconds (only if guests are still present!)
          if (s.auraLevel === 2 || scatterProgressRef.current >= 0.25) {
            setShowHelperHint(false);
          } else if (stage.difficulty === 'adagio' && s.mistakes === 2 && elapsedMsRef.current >= 15000) {
            setShowHelperHint(true);
          }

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
  }, [stage.difficulty, stage.suitorThinkMs]);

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
      if (nextLevel === 2) {
        setShowHelperHint(false);
      }
      if (nextLevel >= 1) {
        audioEngine.playAuraLevelUp(nextLevel === 2 ? 2 : 1);
      }
      elapsedMsRef.current = 0;
      setSuitorProgress(0);
    }
  }, []);

  const appendCardToken = useCallback((cardIndex: number) => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused) return;
    const card = s.hand.cards[cardIndex];
    if (!card) return;

    audioEngine.playKeyClick();
    if (rawTyped.length > 0) {
      setRawTyped((prev) => (prev.length >= 28 ? prev : prev + String(card.value)));
      return;
    }
    setTokens((prev) => {
      if (prev.some((t) => t.kind === 'card' && t.cardIndex === cardIndex)) {
        return prev;
      }
      return [
        ...prev,
        {
          id: `tok-${Date.now()}-${Math.random()}`,
          kind: 'card',
          text: String(card.value),
          cardIndex,
        },
      ];
    });
  }, [rawTyped.length]);

  const appendOpToken = useCallback((symbol: string) => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused) return;
    audioEngine.playKeyClick();
    if (rawTyped.length > 0) {
      setRawTyped((prev) => prev + symbol);
    } else {
      setTokens((prev) => [
        ...prev,
        { id: `op-${Date.now()}-${Math.random()}`, kind: 'op', text: symbol },
      ]);
    }
  }, [rawTyped.length]);

  const handleDelete = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    audioEngine.playBackspace();
    if (rawTyped.length > 0) {
      setRawTyped((prev) => prev.slice(0, -1));
    } else {
      setTokens((prev) => prev.slice(0, -1));
    }
  }, [rawTyped.length]);

  const handleClear = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    audioEngine.playBackspace();
    setTokens([]);
    setRawTyped('');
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

  // Full desktop keyboard typing support for BODMAS equations (0-9, + - * / x ( ), Backspace)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPaused((p) => !p);
        return;
      }
      if (stateRef.current.paused || stateRef.current.phase !== 'waltzing') return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleDelete();
        return;
      }

      if (/^[0-9+\-*/xX()]$/.test(e.key)) {
        e.preventDefault();
        audioEngine.playKeyClick();
        const mapped =
          e.key === '*' || e.key === 'x' || e.key === 'X'
            ? '×'
            : e.key === '/'
              ? '÷'
              : e.key === '-'
                ? '−'
                : e.key;
        setRawTyped((prev) => {
          const base = prev.length > 0 ? prev : tokens.map((t) => t.text).join('');
          return base.length >= 28 ? base : base + mapped;
        });
        setTokens([]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDelete, tokens]);

  const liveValueText =
    evalResult.validSyntax && evalResult.value !== null ? formatRational(evalResult.value) : null;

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

              {/* Adagio 1-Heart Helpful Background Dancer Speech Bubble (hidden when Aura Level 2 clears the floor) */}
              {showHelperHint && auraLevel < 2 && phase === 'waltzing' && stage.difficulty === 'adagio' && (
                <div
                  role="status"
                  className="pointer-events-none absolute top-[18%] left-[8%] max-w-[78%] border-2 border-[#0E070D] bg-[#FAF0E6] px-2 py-1 text-[10px] sm:text-xs font-extrabold text-[#1A0F18] shadow-[2px_2px_0_#0E070D]"
                >
                  Psst… {hand.solvable ? hand.sampleSolution : 'Impossible!'}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-4 h-2.5 w-2.5 rotate-45 border-r-2 border-b-2 border-[#0E070D] bg-[#FAF0E6]"
                  />
                </div>
              )}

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

        {/* Right Column: BODMAS 24 Equation Builder */}
        <section className="flex min-h-0 flex-col justify-center gap-1.5 landscape:col-span-6 md:col-span-6">
          {/* Suitor Name + 2-Line Boast + Prince Calculating Bar + Live BODMAS Equation Strip */}
          <div
            className={`pixel-frame bg-[#261724] px-3 py-1.5 sm:p-2.5 ${
              phase === 'mistake-flash' ? 'animate-shake' : ''
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="truncate font-[family-name:var(--font-pixel)] text-[11px] sm:text-xs text-[#F3CF7A]">
                {currentSuitor.fullName}
              </h2>
              <span
                className={`shrink-0 font-[family-name:var(--font-pixel)] text-[9px] uppercase ${
                  stage.difficulty === 'allegro' ? 'text-[#5CC8FF]' : 'text-[#F3CF7A]'
                }`}
              >
                {stage.difficulty} · Target 24
              </span>
            </div>
            <p className="mt-0.5 line-clamp-2 h-[1.85rem] text-[11px] leading-tight sm:text-xs italic text-[#CFAFB9]">
              “{currentSuitor.boast}”
            </p>

            {/* Thicker Progress Bar with "Prince Calculating" inside */}
            <div className="relative mt-1 h-4 w-full overflow-hidden border border-[#0E070D] bg-[#1A0F18]">
              <div
                className={`h-full ${suitorProgress > 75 ? 'bg-[#F56565]' : 'bg-[#D88AA5]'}`}
                style={{ width: `${suitorProgress}%` }}
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-[family-name:var(--font-pixel)] text-[9px] leading-none tracking-wide text-[#FAF0E6] drop-shadow-[1px_1px_0_#140912]">
                Prince Calculating
              </span>
            </div>

            {/* Live Silently-Evaluated BODMAS Equation Bar (Fixed Height, Zero Penalties) */}
            <div className="mt-1.5 flex h-10 items-center justify-between gap-2 border-t border-[#5E3B54]/60 pt-1.5">
              {stageResult?.status === 'correct' ? (
                <div className="flex w-full items-center justify-center gap-1.5 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#68D391]">
                  <Check className="h-4 w-4 stroke-[3] shrink-0" aria-label="Correct" />
                  <span className="truncate">{stageResult.text}</span>
                </div>
              ) : stageResult?.status === 'wrong' ? (
                <div className="flex w-full items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-[#FC8181]">
                  <X className="h-4 w-4 stroke-[3] shrink-0" aria-label="Incorrect" />
                  <span className="truncate">{stageResult.text}</span>
                </div>
              ) : (
                <>
                  <div className="flex h-8 min-w-0 flex-1 items-center justify-center overflow-hidden border-2 border-[#6E4762] bg-[#1A0F18] px-2.5 font-[family-name:var(--font-sans)] text-base sm:text-lg font-extrabold tracking-wide text-[#FAF0E6] tabular-nums">
                    {expression ? (
                      <span className="truncate">{expression}</span>
                    ) : (
                      <span className="text-xs font-semibold text-[#CFAFB9]/50">
                        Tap cards &amp; ops to reach 24…
                      </span>
                    )}
                  </div>
                  <div
                    aria-live="polite"
                    className="flex h-8 min-w-[58px] shrink-0 items-center justify-center border border-[#5E3B54] bg-[#1A0F18] px-2 font-[family-name:var(--font-sans)] text-xs sm:text-sm font-extrabold tabular-nums text-[#F3CF7A]"
                  >
                    {liveValueText !== null ? `= ${liveValueText}` : '= ?'}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Fixed-Height Felt Card Table + BODMAS Keypad */}
          <div className="pixel-frame flex h-[232px] landscape:h-[192px] sm:h-[268px] flex-col justify-between gap-2 bg-[#162C22] p-2 sm:p-2.5">
            {/* 4 Playing Cards (Strictly 1–10, no face cards!) */}
            <div className="grid flex-1 grid-cols-4 gap-2">
              {hand.cards.map((card, idx) => {
                const used = usedCardIndices.has(idx);
                const isRedSuit = card.suit === '♥' || card.suit === '♦';
                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={phase !== 'waltzing' || paused || used}
                    onClick={() => appendCardToken(idx)}
                    className={`pixel-btn relative flex h-full w-full flex-col items-center justify-center px-1 transition-all ${
                      used
                        ? 'bg-[#253D31] text-[#8FB39E] opacity-55 cursor-default'
                        : 'bg-[#FAF0E6] text-[#1A0F18] hover:bg-[#FFFDF9] cursor-pointer'
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1.5 text-[10px] sm:text-xs font-bold leading-none ${
                        used ? 'text-[#8FB39E]' : isRedSuit ? 'text-[#C43C54]' : 'text-[#1A0F18]'
                      }`}
                    >
                      {card.label}
                      {card.suit}
                    </span>

                    <span
                      className={`font-[family-name:var(--font-sans)] text-2xl landscape:text-xl sm:text-3xl font-extrabold tabular-nums ${
                        used ? 'text-[#8FB39E]' : isRedSuit ? 'text-[#B82F47]' : 'text-[#1A0F18]'
                      }`}
                    >
                      {card.value}
                    </span>

                    <span
                      className={`absolute right-1.5 bottom-1 text-[10px] sm:text-xs font-bold leading-none ${
                        used ? 'text-[#8FB39E]' : isRedSuit ? 'text-[#C43C54]' : 'text-[#1A0F18]'
                      }`}
                    >
                      {card.suit}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* BODMAS Operator & Parentheses Row: +, −, ×, ÷, (, ) */}
            <div className="grid h-10 landscape:h-9 sm:h-11 shrink-0 grid-cols-6 gap-1.5">
              {['+', '−', '×', '÷', '(', ')'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  disabled={phase !== 'waltzing' || paused}
                  onClick={() => appendOpToken(sym)}
                  className="pixel-btn flex h-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-extrabold text-[#FAF0E6] hover:bg-[#4A2F46] cursor-pointer"
                >
                  {sym}
                </button>
              ))}
            </div>

            {/* Bottom Utility Row: Del, Clear, and Impossible (Classic Mode) */}
            <div className="flex h-10 landscape:h-8 sm:h-10 shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={phase !== 'waltzing' || paused || expression.length === 0}
                onClick={handleDelete}
                className="pixel-btn inline-flex h-full flex-1 items-center justify-center gap-1.5 bg-[#2B1928] px-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2236] cursor-pointer"
              >
                <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Del
              </button>

              <button
                type="button"
                disabled={phase !== 'waltzing' || paused || expression.length === 0}
                onClick={handleClear}
                className="pixel-btn inline-flex h-full flex-1 items-center justify-center gap-1.5 bg-[#2B1928] px-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2236] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Clear
              </button>

              {mode === 'classic' && (
                <button
                  type="button"
                  disabled={phase !== 'waltzing' || paused}
                  onClick={handleCallImpossible}
                  className="pixel-btn inline-flex h-full flex-[1.5] items-center justify-center gap-1.5 bg-[#8C2F4D] px-3 font-[family-name:var(--font-pixel)] text-[11px] text-[#FAF0E6] hover:bg-[#A63A5D] whitespace-nowrap cursor-pointer"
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
