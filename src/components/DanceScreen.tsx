import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Calculator, Check, Heart, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { audioEngine } from '../game/audioEngine';
import {
  checkMathAnswer,
  createProblemProviderForStage,
  generateProceduralSuitor,
  pickRandomLossRemark,
  pickRandomLuxuryTheme,
  type MathProblemProvider,
} from '../game/mathEngine';
import { drawDanceScene } from '../game/pixelArt';
import type {
  AudioPrefs,
  DanceSummary,
  MathProblem,
  NumpadLayout,
  PrincessAppearance,
  StageDefinition,
  SuitorProfile,
} from '../game/types';
import { CustomNumpad } from './CustomNumpad';
import { GeometryDiagram } from './GeometryDiagram';
import { PixelCanvas } from './PixelCanvas';

interface DanceScreenProps {
  stage: StageDefinition;
  appearance: PrincessAppearance;
  audioPrefs: AudioPrefs;
  numpadLayout: NumpadLayout;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onFinish: (summary: DanceSummary) => void;
  onExit: () => void;
}

const MAX_MISTAKES = 3;
const FLEE_MS = 650;
const AUTOSKIP_MS = 640;
const MISTAKE_FLASH_MS = 3000;

export const DanceScreen: React.FC<DanceScreenProps> = ({
  stage,
  appearance,
  audioPrefs,
  numpadLayout,
  onToggleMusic,
  onToggleSfx,
  onFinish,
  onExit,
}) => {
  const engineRef = useRef<MathProblemProvider>(createProblemProviderForStage(stage));
  const usedBoastsRef = useRef<Set<string>>(new Set());
  const usesQuestionPanel = Boolean(stage.usesQuestionPanel);
  const isTimesTables = stage.wingId === 'times-tables';

  const [suitorsRemaining, setSuitorsRemaining] = useState(stage.suitorCount);
  const [suitorIndex, setSuitorIndex] = useState(1);
  const [currentSuitor, setCurrentSuitor] = useState<SuitorProfile>(() =>
    generateProceduralSuitor(1, usedBoastsRef.current)
  );
  const [currentProblem, setCurrentProblem] = useState<MathProblem>(() =>
    engineRef.current.nextProblem()
  );

  const [inputBuffer, setInputBuffer] = useState('');
  const [showingQuestion, setShowingQuestion] = useState<boolean>(usesQuestionPanel);

  // Inline right/wrong result shown next to the answer box without shifting layout
  const [answerResult, setAnswerResult] = useState<{
    status: 'correct' | 'wrong';
    answerText: string;
  } | null>(null);

  // Non-layout-shifting overlay toast inside the ballroom canvas for Aura events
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
  const [showHelperHint, setShowHelperHint] = useState(false);
  const [phase, setPhase] = useState<
    'waltzing' | 'suitor-fleeing' | 'aura-autoskip' | 'mistake-flash'
  >('waltzing');
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [paused, setPaused] = useState(false);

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
    currentProblem,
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
    currentProblem,
    phase,
    paused,
  };

  useEffect(() => {
    audioEngine.setTrack(stage.musicTrackId);
  }, [stage.musicTrackId]);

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
      const stars =
        !won || stage.isCustom ? 0 : finalMistakes === 0 ? 3 : finalMistakes === 1 ? 2 : 1;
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
      setCurrentSuitor(generateProceduralSuitor(nextIdx, usedBoastsRef.current));
      setCurrentProblem(engineRef.current.nextProblem());
      setInputBuffer('');
      setAnswerResult(null);
      setAuraOverlayText(null);
      setShowHelperHint(false);
      setShowingQuestion(usesQuestionPanel);
      setSuitorProgress(0);
      setPhase('waltzing');
      setPhaseProgress(0);
      setStreakCount(nextStreak);
      setBestStreak(nextBestStreak);
    },
    [concludeDance, stage.suitorCount, usesQuestionPanel]
  );

  const triggerMistake = useCallback(
    (reason: 'wrong' | 'timeout') => {
      const s = stateRef.current;
      if (s.phase !== 'waltzing' || finishedRef.current) return;

      void reason;
      audioEngine.playMistake();
      engineRef.current.recordMistake(s.currentProblem.canonicalKey);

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
      setAnswerResult({
        status: 'wrong',
        answerText: s.currentProblem.expectedAnswer,
      });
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
          setCurrentProblem(engineRef.current.nextProblem());
          setInputBuffer('');
          setAnswerResult(null);
          setShowHelperHint(false);
          setShowingQuestion(usesQuestionPanel);
          setSuitorProgress(0);
          setPhase('waltzing');
          setPhaseProgress(0);
        }
      }, MISTAKE_FLASH_MS);
    },
    [concludeDance, stage.suitorCount, usesQuestionPanel]
  );

  const triggerMistakeRef = useRef(triggerMistake);
  triggerMistakeRef.current = triggerMistake;

  // Steady accumulated rAF loop so the suitor bar always fills smoothly & reliably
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

          // Times-tables Adagio-only 1-heart helper dancer whispers the answer after 15 seconds (only if guests are still present!)
          if (!isTimesTables || s.auraLevel === 2 || scatterProgressRef.current >= 0.25) {
            setShowHelperHint(false);
          } else if (stage.difficulty === 'adagio' && s.mistakes === 2 && elapsedMsRef.current >= 15000) {
            setShowHelperHint(true);
          }

          if (pct >= 100) {
            triggerMistakeRef.current('timeout');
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
  }, [isTimesTables, stage.difficulty, stage.suitorThinkMs]);

  // Debug shortcut: double left-click on princess -> increase Aura level & reset prince timer to 0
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

  const handleDigit = useCallback((digit: string) => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    audioEngine.playKeyClick();
    setInputBuffer((prev) => (prev.length >= 7 ? prev : prev + digit));
  }, []);

  const handleDecimal = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused || !stage.allowDecimal) {
      return;
    }
    audioEngine.playKeyClick();
    setInputBuffer((prev) => {
      if (prev.includes('.') || prev.length >= 6) return prev;
      return prev === '' || prev === '-' ? `${prev}0.` : `${prev}.`;
    });
  }, [stage.allowDecimal]);

  const handleSlash = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused || !stage.allowFraction) {
      return;
    }
    audioEngine.playKeyClick();
    setInputBuffer((prev) => {
      if (prev.length === 0 || prev === '-' || prev.includes('/') || prev.length >= 6) return prev;
      return `${prev}/`;
    });
  }, [stage.allowFraction]);

  const handleToggleSign = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused || !stage.allowNegative) {
      return;
    }
    audioEngine.playKeyClick();
    setInputBuffer((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`));
  }, [stage.allowNegative]);

  const handleBackspace = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    audioEngine.playBackspace();
    setInputBuffer((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    if (stateRef.current.phase !== 'waltzing' || stateRef.current.paused) return;
    audioEngine.playBackspace();
    setInputBuffer('');
  }, []);

  const handleSubmit = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== 'waltzing' || s.paused || inputBuffer.length === 0) return;

    const elapsedMs = Math.max(200, elapsedMsRef.current);

    if (checkMathAnswer(s.currentProblem, inputBuffer)) {
      const isFast = elapsedMs <= s.currentProblem.fastThresholdMs;
      engineRef.current.recordCorrect(s.currentProblem.canonicalKey);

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
      setAnswerResult({
        status: 'correct',
        answerText: s.currentProblem.expectedAnswer,
      });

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
          const skippedSuitor = generateProceduralSuitor(nextSuitorIdx, usedBoastsRef.current);
          const nextSkippedTotal = stateRef.current.suitorsSkipped + 1;
          phaseElapsedMsRef.current = 0;
          setSuitorsRemaining(remainingAfterSolved);
          setSuitorIndex(nextSuitorIdx);
          setCurrentSuitor(skippedSuitor);
          setSuitorsSkipped(nextSkippedTotal);
          setInputBuffer('');
          setAnswerResult(null);
          setSuitorProgress(0);
          setPhase('aura-autoskip');
          setPhaseProgress(0);
          audioEngine.playAuraAutoSkip();
          setAuraOverlayText(`Aura Skip! ${skippedSuitor.title} blown away!`);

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
    } else {
      triggerMistake('wrong');
    }
  }, [concludeDance, inputBuffer, spawnInteractiveSuitor, stage.suitorCount, triggerMistake]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPaused((p) => !p);
        return;
      }
      if (stateRef.current.paused || stateRef.current.phase !== 'waltzing') return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        if (usesQuestionPanel && showingQuestion) setShowingQuestion(false);
        handleDigit(e.key);
      } else if (e.key === '.' && stage.allowDecimal) {
        e.preventDefault();
        if (usesQuestionPanel && showingQuestion) setShowingQuestion(false);
        handleDecimal();
      } else if (e.key === '/' && stage.allowFraction) {
        e.preventDefault();
        if (usesQuestionPanel && showingQuestion) setShowingQuestion(false);
        handleSlash();
      } else if (e.key === '-' && stage.allowNegative) {
        e.preventDefault();
        handleToggleSign();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleBackspace,
    handleDecimal,
    handleDigit,
    handleSlash,
    handleSubmit,
    handleToggleSign,
    showingQuestion,
    stage.allowDecimal,
    stage.allowFraction,
    stage.allowNegative,
    usesQuestionPanel,
  ]);

  const showCalcIcon = Boolean(
    stage.calculatorRecommended || currentProblem.calculatorRecommended
  );

  // Render answer text or inline correct/wrong feedback directly inside the answer box (zero layout shift!)
  const renderAnswerBoxContent = (showUnit = false) => {
    if (answerResult?.status === 'correct') {
      return (
        <span
          aria-live="polite"
          className="inline-flex items-center justify-center gap-1 text-[#68D391]"
        >
          <Check className="h-4 w-4 sm:h-5 sm:w-5 stroke-[3] shrink-0" aria-label="Correct" />
          <span>{answerResult.answerText}</span>
        </span>
      );
    }
    if (answerResult?.status === 'wrong') {
      return (
        <span
          aria-live="polite"
          className="inline-flex items-center justify-center gap-1 text-[#FC8181]"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5 stroke-[3] shrink-0" aria-label="Incorrect" />
          <span>{answerResult.answerText}</span>
        </span>
      );
    }
    return (
      <>
        <span>{inputBuffer || <span className="text-[var(--t-ink)]/25">?</span>}</span>
        {showUnit && currentProblem.unit && (
          <span className="text-[11px] font-semibold text-[var(--t-muted)]">{currentProblem.unit}</span>
        )}
      </>
    );
  };

  return (
    <main className="mx-auto flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden px-2.5 py-1.5 sm:px-5 sm:py-2.5">
      {/* Ultra-Compact Slim Stage Bar */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--t-border-soft)]/70 pb-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate font-[family-name:var(--font-pixel)] text-[11px] sm:text-xs text-[var(--t-accent)]">
            {stage.name}
          </span>
          {showCalcIcon && (
            <Calculator
              className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]"
              aria-label="Calculator permitted"
            />
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={audioPrefs.musicEnabled ? 'Mute music' : 'Unmute music'}
            className="pixel-btn inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-[var(--t-btn)] text-[var(--t-ink)] cursor-pointer"
          >
            {audioPrefs.musicEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[var(--t-accent)]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[var(--t-muted)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPaused(true)}
            aria-label="Pause game"
            className="pixel-btn inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-[var(--t-secondary)] text-[var(--t-ink)] cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Single-Screen Portrait & Landscape Arena */}
      <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-1 gap-2 landscape:grid-cols-12 landscape:items-center landscape:gap-3 md:grid-cols-12 md:items-center md:gap-5">
        {/* Left Column: Ballroom Display with Overlaid Suitors (10/10) & Hearts */}
        <section className="flex min-h-0 flex-col justify-center landscape:col-span-6 md:col-span-6">
          <div className="pixel-frame relative mx-auto w-full max-w-[330px] landscape:max-w-none md:max-w-none bg-[var(--t-card)] p-1">
            <div
              ref={canvasBoxRef}
              onDoubleClick={handleCanvasDoubleClick}
              className="relative cursor-pointer select-none overflow-hidden border-2 border-[var(--t-outline)]"
            >
              <PixelCanvas
                width={192}
                height={128}
                ariaLabel={`Animated 16-bit pixel art ballroom for ${stage.name}`}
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
                className="pointer-events-none absolute top-1.5 left-1.5 border border-[var(--t-outline)] bg-[var(--t-bg)]/85 px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[var(--t-accent)] tabular-nums"
              >
                {suitorsRemaining}/{stage.suitorCount}
              </div>

              {/* Top-Right Overlay: 3 Hearts */}
              <div
                aria-label={`Lives remaining: ${MAX_MISTAKES - mistakes} of ${MAX_MISTAKES}`}
                className="pointer-events-none absolute top-1.5 right-1.5 flex items-center gap-1 border border-[var(--t-outline)] bg-[var(--t-bg)]/85 px-1.5 py-0.5"
              >
                {[0, 1, 2].map((i) => {
                  const lost = i < mistakes;
                  return (
                    <Heart
                      key={i}
                      className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                        lost ? 'text-[var(--t-ink)]/20' : 'fill-[#E07A9B] text-[#FAF0E6]'
                      }`}
                      aria-hidden="true"
                    />
                  );
                })}
              </div>

              {/* Times Tables Adagio 1-Heart Helpful Background Dancer Speech Bubble (hidden when Aura Level 2 clears the floor) */}
              {isTimesTables && showHelperHint && auraLevel < 2 && phase === 'waltzing' && stage.difficulty === 'adagio' && (
                <div
                  role="status"
                  className="pointer-events-none absolute top-[18%] left-[8%] max-w-[65%] border-2 border-[#0E070D] bg-[#FAF0E6] px-2 py-1 text-[10px] sm:text-xs font-extrabold text-[#1A0F18] shadow-[2px_2px_0_#0E070D]"
                >
                  Psst… {currentProblem.answerLabel ? 'x = ' : ''}
                  {currentProblem.expectedAnswer}!
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-4 h-2.5 w-2.5 rotate-45 border-r-2 border-b-2 border-[#0E070D] bg-[#FAF0E6]"
                  />
                </div>
              )}

              {/* Non-layout-shifting Aura Overlay Banner */}
              {auraOverlayText && (
                <div
                  role="status"
                  className="pointer-events-none absolute inset-x-2 bottom-1.5 border border-[var(--t-accent-deep)] bg-[var(--t-bg)]/90 px-2 py-0.5 text-center font-[family-name:var(--font-pixel)] text-[10px] text-[var(--t-accent)]"
                >
                  {auraOverlayText}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Right Column: Fixed-Height Suitor & Answer Strip + Fixed-Height Lower Pad/Question Box */}
        <section className="flex min-h-0 flex-col justify-center gap-1.5 landscape:col-span-6 md:col-span-6">
          <div
            className={`pixel-frame bg-[var(--t-card)] px-3 py-1.5 sm:p-2.5 ${
              phase === 'mistake-flash' ? 'animate-shake' : ''
            }`}
          >
            {/* Full-Width Suitor Name & 2-Line Boast */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate font-[family-name:var(--font-pixel)] text-[11px] sm:text-xs text-[var(--t-accent)]">
                  {currentSuitor.fullName}
                </h2>
                <span
                  className={`shrink-0 font-[family-name:var(--font-pixel)] text-[9px] uppercase ${
                    stage.difficulty === 'allegro' ? 'text-[#5CC8FF]' : 'text-[#F3CF7A]'
                  }`}
                >
                  {stage.difficulty}
                </span>
              </div>
              <p className="mt-0.5 line-clamp-2 h-[1.85rem] text-[11px] leading-tight sm:text-xs italic text-[var(--t-muted)]">
                “{currentSuitor.boast}”
              </p>

              {/* Slightly Thicker Suitor Progress Bar with "Prince Calculating" inside */}
              <div className="relative mt-1 h-4 w-full overflow-hidden border border-[var(--t-outline)] bg-[var(--t-bg)]">
                <div
                  className="h-full"
                  style={{
                    width: `${suitorProgress}%`,
                    backgroundColor: suitorProgress > 75 ? '#F56565' : 'var(--t-progress)',
                  }}
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-[family-name:var(--font-pixel)] text-[9px] leading-none tracking-wide text-[#FAF0E6] drop-shadow-[1px_1px_0_#140912]">
                  Prince Calculating
                </span>
              </div>
            </div>

            {/* Fixed-Height Equation / Question-Answer Strip (Answer box flush right, zero layout shift!) */}
            <div className="mt-1.5 flex h-10 w-full items-center border-t border-[var(--t-border-soft)]/60 pt-1.5">
              {usesQuestionPanel ? (
                <div className="flex w-full items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowingQuestion((prev) => !prev)}
                    className={`pixel-btn inline-flex h-9 min-w-[96px] shrink-0 items-center justify-center px-3 font-[family-name:var(--font-pixel)] text-[11px] cursor-pointer ${
                      showingQuestion
                        ? 'bg-[var(--t-accent)] text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)]'
                        : 'bg-[var(--t-secondary)] text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)]'
                    }`}
                  >
                    {showingQuestion ? 'Answer' : 'Question'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowingQuestion(false)}
                    aria-label="Current answer input"
                    className={`flex h-9 min-w-[96px] sm:min-w-[108px] shrink-0 items-center justify-center gap-1 border-2 bg-[var(--t-bg)] px-2.5 font-[family-name:var(--font-sans)] text-lg font-bold text-[var(--t-accent)] tabular-nums cursor-pointer ${
                      answerResult?.status === 'correct'
                        ? 'border-[#68D391]'
                        : answerResult?.status === 'wrong'
                          ? 'border-[#FC8181]'
                          : 'border-[var(--t-border)]'
                    }`}
                  >
                    {renderAnswerBoxContent(true)}
                  </button>
                </div>
              ) : currentProblem.answerLabel ? (
                <div className="flex w-full items-center justify-between gap-4">
                  <span className="min-w-0 truncate font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums">
                    {currentProblem.prompt}
                  </span>
                  <div className="flex shrink-0 items-center gap-2 pl-2">
                    <span className="font-[family-name:var(--font-sans)] text-base sm:text-lg font-bold text-[var(--t-soft)] whitespace-nowrap">
                      {currentProblem.answerLabel}
                    </span>
                    <div
                      className={`flex h-9 min-w-[84px] sm:min-w-[96px] items-center justify-center border-2 bg-[var(--t-bg)] px-2.5 font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-accent)] tabular-nums ${
                        answerResult?.status === 'correct'
                          ? 'border-[#68D391]'
                          : answerResult?.status === 'wrong'
                            ? 'border-[#FC8181]'
                            : 'border-[var(--t-border)]'
                      }`}
                    >
                      {renderAnswerBoxContent(false)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="min-w-0 truncate font-[family-name:var(--font-sans)] text-2xl landscape:text-xl sm:text-3xl font-bold tracking-tight text-[var(--t-ink)] tabular-nums">
                    {currentProblem.prompt} <span className="text-[var(--t-accent)]">=</span>
                  </span>
                  <div
                    className={`flex h-9 min-w-[92px] sm:min-w-[104px] shrink-0 items-center justify-center border-2 bg-[var(--t-bg)] px-2.5 font-[family-name:var(--font-sans)] text-2xl landscape:text-xl sm:text-2xl font-bold text-[var(--t-accent)] tabular-nums ${
                      answerResult?.status === 'correct'
                        ? 'border-[#68D391]'
                        : answerResult?.status === 'wrong'
                          ? 'border-[#FC8181]'
                          : 'border-[var(--t-border)]'
                    }`}
                  >
                    {renderAnswerBoxContent(false)}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Exact Fixed-Height Lower Panel: ZERO vertical movement between Question & Answer! */}
          <div className="pixel-frame h-[228px] landscape:h-[188px] sm:h-[264px] bg-[var(--t-card)] p-2 sm:p-2.5">
            {usesQuestionPanel && showingQuestion ? (
              <div className="flex h-full flex-col justify-center gap-2 overflow-y-auto px-1.5 py-1">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="font-[family-name:var(--font-pixel)] text-[var(--t-soft)]">
                    {currentProblem.category ?? 'Geometry'}
                  </span>
                  {showCalcIcon && (
                    <Calculator
                      className="h-4 w-4 shrink-0 text-[var(--t-accent)]"
                      aria-label="Calculator permitted"
                    />
                  )}
                </div>

                {currentProblem.diagram && (
                  <div className="flex justify-center border border-[var(--t-border-soft)]/60 bg-[var(--t-bg)] py-1">
                    <GeometryDiagram diagram={currentProblem.diagram} />
                  </div>
                )}

                <p className="text-xs sm:text-sm font-semibold leading-snug text-[var(--t-ink)]">
                  {currentProblem.prompt}
                </p>
              </div>
            ) : (
              <CustomNumpad
                value={inputBuffer}
                disabled={phase !== 'waltzing' || paused}
                layout={numpadLayout}
                allowDecimal={Boolean(stage.allowDecimal)}
                allowNegative={Boolean(stage.allowNegative)}
                allowFraction={Boolean(stage.allowFraction)}
                onDigit={handleDigit}
                onDecimal={handleDecimal}
                onSlash={handleSlash}
                onToggleSign={handleToggleSign}
                onBackspace={handleBackspace}
                onClear={handleClear}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        </section>
      </div>

      {/* Pause Overlay Modal */}
      {paused && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--t-overlay)] p-4"
        >
          <div className="pixel-frame w-full max-w-sm bg-[var(--t-card)] p-6">
            <div className="flex items-center justify-between">
              <h2
                id="pause-title"
                className="font-[family-name:var(--font-pixel)] text-base text-[var(--t-ink)]"
              >
                Ballroom Paused
              </h2>
              <button
                type="button"
                onClick={() => setPaused(false)}
                aria-label="Resume game"
                className="inline-flex h-10 w-10 items-center justify-center text-[var(--t-muted)] hover:text-[var(--t-ink)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="pixel-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[var(--t-accent)] font-[family-name:var(--font-pixel)] text-sm text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Resume Dance
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="pixel-btn min-h-[44px] bg-[var(--t-secondary)] text-xs font-bold text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)] cursor-pointer"
                >
                  Music: {audioPrefs.musicEnabled ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={onToggleSfx}
                  className="pixel-btn min-h-[44px] bg-[var(--t-secondary)] text-xs font-bold text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)] cursor-pointer"
                >
                  SFX: {audioPrefs.sfxEnabled ? 'On' : 'Off'}
                </button>
              </div>

              <button
                type="button"
                onClick={onExit}
                className="pixel-btn min-h-[44px] w-full bg-[var(--t-secondary)] text-xs font-bold text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)] cursor-pointer"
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
