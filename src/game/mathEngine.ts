import questionsData from '../data/questions.json';
import suitorsData from '../data/suitors.json';
import type {
  CustomBallConfig,
  DanceSpeed,
  Game24Mode,
  MathProblem,
  MathTopicModule,
  QuestionBankKind,
  QuestionDiagram,
  StageDefinition,
  SuitorProfile,
} from './types';

export const MATH_TOPICS: MathTopicModule[] = questionsData.topics as MathTopicModule[];

export const SPEED_TIMINGS: Record<
  DanceSpeed,
  { label: string; suitorThinkMs: number; fastAnswerMs: number; description: string }
> = {
  relaxed: {
    label: 'Relaxed Waltz',
    suitorThinkMs: 11500,
    fastAnswerMs: 4200,
    description: 'Generous thinking time for building confidence',
  },
  standard: {
    label: 'Royal Tempo',
    suitorThinkMs: 8500,
    fastAnswerMs: 3200,
    description: 'Balanced ballroom rhythm for sharp recall',
  },
  brisk: {
    label: 'Grand Allegro',
    suitorThinkMs: 6500,
    fastAnswerMs: 2500,
    description: 'Fast-paced gala for quick aura streaks',
  },
};

export const BALLROOM_STAGES: StageDefinition[] = [
  {
    id: 'tea-parlor',
    name: 'The Tea Parlor',
    subtitle: '2×, 3×, and 4× Tables',
    themeId: 'tea-parlor',
    musicTrackId: 'tea-parlor',
    tables: [2, 3, 4],
    suitorCount: 10,
    speed: 'relaxed',
    suitorThinkMs: SPEED_TIMINGS.relaxed.suitorThinkMs,
    fastAnswerMs: SPEED_TIMINGS.relaxed.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'rose-conservatory',
    name: 'The Rose Conservatory',
    subtitle: '5×, 6×, and 7× Tables',
    themeId: 'rose-conservatory',
    musicTrackId: 'rose-conservatory',
    tables: [5, 6, 7],
    suitorCount: 12,
    speed: 'standard',
    suitorThinkMs: SPEED_TIMINGS.standard.suitorThinkMs,
    fastAnswerMs: SPEED_TIMINGS.standard.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'gilded-ballroom',
    name: 'The Gilded Ballroom',
    subtitle: '8×, 9×, and 10× Tables',
    themeId: 'gilded-ballroom',
    musicTrackId: 'gilded-ballroom',
    tables: [8, 9, 10],
    suitorCount: 14,
    speed: 'standard',
    suitorThinkMs: SPEED_TIMINGS.standard.suitorThinkMs,
    fastAnswerMs: SPEED_TIMINGS.standard.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'grand-gala',
    name: 'The Grand Royal Gala',
    subtitle: 'Full 2× through 12× Mastery',
    themeId: 'grand-gala',
    musicTrackId: 'grand-gala',
    tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    suitorCount: 16,
    speed: 'brisk',
    suitorThinkMs: SPEED_TIMINGS.brisk.suitorThinkMs,
    fastAnswerMs: SPEED_TIMINGS.brisk.fastAnswerMs,
    questionKind: 'times-tables',
  },
];

export const HIGHER_MATH_STAGES: StageDefinition[] = [
  {
    id: 'linear-salon',
    name: 'The Algebra Salon',
    subtitle: 'Linear Equations (Solve for x)',
    themeId: 'rose-conservatory',
    musicTrackId: 'rose-conservatory',
    tables: [],
    suitorCount: 10,
    speed: 'relaxed',
    suitorThinkMs: 22000,
    fastAnswerMs: 8000,
    questionKind: 'linear-equations',
    usesQuestionPanel: false,
    allowDecimal: true,
    allowNegative: true,
    calculatorRecommended: false,
  },
  {
    id: 'geometry-gallery',
    name: 'The Geometry Gallery',
    subtitle: 'Area, Angles, Parallel & Perpendicular Lines',
    themeId: 'gilded-ballroom',
    musicTrackId: 'gilded-ballroom',
    tables: [],
    suitorCount: 10,
    speed: 'relaxed',
    suitorThinkMs: 30000,
    fastAnswerMs: 11000,
    questionKind: 'basic-geometry',
    usesQuestionPanel: true,
    allowDecimal: true,
    allowNegative: false,
    calculatorRecommended: false,
  },
  {
    id: 'circles-pythagoras',
    name: 'The Celestial Observatory',
    subtitle: 'Circles, Radius, Diameter & Pythagoras (1 d.p.)',
    themeId: 'grand-gala',
    musicTrackId: 'grand-gala',
    tables: [],
    suitorCount: 10,
    speed: 'relaxed',
    suitorThinkMs: 42000,
    fastAnswerMs: 15000,
    questionKind: 'advanced-geometry',
    usesQuestionPanel: true,
    allowDecimal: true,
    allowNegative: false,
    calculatorRecommended: true,
  },
];

export function build24Stage(mode: Game24Mode): StageDefinition {
  return {
    id: mode === 'classic' ? 'game24-classic' : 'game24-possible',
    name: mode === 'classic' ? '24 Parlor: Classic' : '24 Parlor: Possible Only',
    subtitle:
      mode === 'classic'
        ? '4 Cards · Make 24 or call Impossible'
        : '4 Cards · Every hand is guaranteed solvable',
    themeId: 'card-parlor',
    musicTrackId: 'game-24',
    tables: [],
    suitorCount: 8,
    speed: 'relaxed',
    suitorThinkMs: 42000,
    fastAnswerMs: 16000,
    game24Mode: mode,
  };
}

export function buildCustomStage(config: CustomBallConfig): StageDefinition {
  const cleanTables = [...new Set(config.tables)]
    .filter((n) => n >= 1 && n <= 12)
    .sort((a, b) => a - b);
  const tables = cleanTables.length > 0 ? cleanTables : [2, 3, 4, 5];
  const timing = SPEED_TIMINGS[config.speed];
  const tableLabel =
    tables.length === 12
      ? 'All 1×–12× Tables'
      : tables.length <= 4
        ? tables.map((n) => `${n}×`).join(', ') + ' Tables'
        : `${tables.length} Selected Tables (${tables[0]}×–${tables[tables.length - 1]}×)`;

  return {
    id: 'custom-ball',
    name: 'Custom Royal Ball',
    subtitle: tableLabel,
    themeId: 'grand-gala',
    musicTrackId: 'gilded-ballroom',
    tables,
    suitorCount: config.suitorCount,
    speed: config.speed,
    suitorThinkMs: timing.suitorThinkMs,
    fastAnswerMs: timing.fastAnswerMs,
    isCustom: true,
    questionKind: 'times-tables',
  };
}

/**
 * Validates player input against a MathProblem.
 * For decimal/geometry/circles/Pythagoras questions, accepts answers accurate to 1 decimal place!
 */
export function checkMathAnswer(problem: MathProblem, rawInput: string): boolean {
  const cleaned = rawInput.trim();
  if (!cleaned || cleaned === '-' || cleaned === '.' || cleaned === '-.') return false;

  const parsed = Number(cleaned);
  if (Number.isNaN(parsed)) return false;

  if (problem.answerType === 'integer') {
    return String(parsed) === problem.expectedAnswer;
  }

  const target = problem.numericAnswer ?? Number(problem.expectedAnswer);
  if (Number.isNaN(target)) return false;

  // Accept exact 1-decimal-place match OR within ±0.06 tolerance (handles both 1 d.p. rounded and more exact entries)
  const rounded1dpMatch = Math.round(parsed * 10) === Math.round(target * 10);
  const closeEnough = Math.abs(parsed - target) <= 0.06;
  return rounded1dpMatch || closeEnough;
}

export interface MathProblemProvider {
  nextProblem(): MathProblem;
  recordMistake(canonicalKey: string): void;
  recordCorrect(canonicalKey: string): void;
}

export class ProceduralTimesTablesEngine implements MathProblemProvider {
  private tables: number[];
  private fastThresholdMs: number;
  private recentKeys: string[] = [];
  private missedWeights: Map<string, number> = new Map();
  private counter = 0;

  constructor(tables: number[], fastThresholdMs: number) {
    this.tables = tables.length > 0 ? [...tables] : [2, 3, 4];
    this.fastThresholdMs = fastThresholdMs;
  }

  public recordMistake(canonicalKey: string): void {
    const prev = this.missedWeights.get(canonicalKey) ?? 1;
    this.missedWeights.set(canonicalKey, Math.min(prev + 2.5, 6));
  }

  public recordCorrect(canonicalKey: string): void {
    const prev = this.missedWeights.get(canonicalKey);
    if (prev !== undefined) {
      const next = prev - 1;
      if (next <= 1) {
        this.missedWeights.delete(canonicalKey);
      } else {
        this.missedWeights.set(canonicalKey, next);
      }
    }
  }

  public nextProblem(): MathProblem {
    this.counter += 1;

    const candidates: Array<{ a: number; b: number; canonicalKey: string; weight: number }> = [];
    const seenCanonical = new Set<string>();

    for (const table of this.tables) {
      for (let m = 1; m <= 12; m++) {
        const lo = Math.min(table, m);
        const hi = Math.max(table, m);
        const canonicalKey = `${lo}x${hi}`;
        if (seenCanonical.has(canonicalKey)) continue;
        seenCanonical.add(canonicalKey);

        let baseWeight = m === 1 && this.tables.length > 1 ? 0.35 : 1.0;
        if (lo >= 3 && hi >= 4 && lo !== 10 && hi !== 10) {
          baseWeight *= 1.25;
        }
        const mistakeBoost = this.missedWeights.get(canonicalKey) ?? 1;
        candidates.push({
          a: table,
          b: m,
          canonicalKey,
          weight: baseWeight * mistakeBoost,
        });
      }
    }

    const windowSize = Math.min(6, Math.max(1, Math.floor(candidates.length * 0.4)));
    const recentSet = new Set(this.recentKeys.slice(-windowSize));
    const eligible = candidates.filter((c) => !recentSet.has(c.canonicalKey));
    const pool = eligible.length > 0 ? eligible : candidates;

    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let roll = Math.random() * totalWeight;
    let picked = pool[pool.length - 1];
    for (const item of pool) {
      roll -= item.weight;
      if (roll <= 0) {
        picked = item;
        break;
      }
    }

    this.recentKeys.push(picked.canonicalKey);
    if (this.recentKeys.length > 18) {
      this.recentKeys.shift();
    }

    const swap = Math.random() < 0.5;
    const left = swap ? picked.b : picked.a;
    const right = swap ? picked.a : picked.b;
    const product = left * right;

    return {
      id: `prob-${Date.now()}-${this.counter}-${Math.floor(Math.random() * 10000)}`,
      topicId: 'times-tables',
      prompt: `${left} × ${right}`,
      expectedAnswer: String(product),
      numericAnswer: product,
      canonicalKey: picked.canonicalKey,
      answerType: 'integer',
      fastThresholdMs: this.fastThresholdMs,
      explanation: `${left} × ${right} = ${product}`,
    };
  }
}

interface RawBankItem {
  id: string;
  category?: string;
  prompt?: string;
  question?: string;
  answer: number;
  unit?: string;
  calculatorRecommended?: boolean;
  diagram?: QuestionDiagram;
  explanation: string;
}

/**
 * JSON-backed Question Bank Engine for Linear Equations, Basic Geometry, and Circles & Pythagoras.
 * Shuffles without immediate repetition and increases weight of missed items for mastery.
 */
export class JsonQuestionBankEngine implements MathProblemProvider {
  private kind: Exclude<QuestionBankKind, 'times-tables'>;
  private fastThresholdMs: number;
  private items: RawBankItem[];
  private recentIds: string[] = [];
  private missedWeights: Map<string, number> = new Map();
  private counter = 0;

  constructor(kind: Exclude<QuestionBankKind, 'times-tables'>, fastThresholdMs: number) {
    this.kind = kind;
    this.fastThresholdMs = fastThresholdMs;

    if (kind === 'linear-equations') {
      this.items = questionsData.linearEquations as RawBankItem[];
    } else if (kind === 'basic-geometry') {
      this.items = questionsData.basicGeometry as RawBankItem[];
    } else {
      this.items = questionsData.advancedGeometry as RawBankItem[];
    }
  }

  public recordMistake(canonicalKey: string): void {
    const prev = this.missedWeights.get(canonicalKey) ?? 1;
    this.missedWeights.set(canonicalKey, Math.min(prev + 2.5, 5));
  }

  public recordCorrect(canonicalKey: string): void {
    this.missedWeights.delete(canonicalKey);
  }

  public nextProblem(): MathProblem {
    this.counter += 1;
    const windowSize = Math.min(10, Math.floor(this.items.length * 0.55));
    const recentSet = new Set(this.recentIds.slice(-windowSize));
    const eligible = this.items.filter((item) => !recentSet.has(item.id));
    const pool = eligible.length > 0 ? eligible : this.items;

    const totalWeight = pool.reduce((sum, item) => sum + (this.missedWeights.get(item.id) ?? 1), 0);
    let roll = Math.random() * totalWeight;
    let picked = pool[pool.length - 1];
    for (const item of pool) {
      roll -= this.missedWeights.get(item.id) ?? 1;
      if (roll <= 0) {
        picked = item;
        break;
      }
    }

    this.recentIds.push(picked.id);
    if (this.recentIds.length > 20) {
      this.recentIds.shift();
    }

    const isLinear = this.kind === 'linear-equations';
    return {
      id: `${picked.id}-${Date.now()}-${this.counter}`,
      topicId: this.kind,
      category: picked.category ?? (isLinear ? 'Linear Equation' : 'Geometry'),
      prompt: picked.prompt ?? picked.question ?? '',
      answerLabel: isLinear ? 'x =' : undefined,
      unit: picked.unit,
      expectedAnswer: String(picked.answer),
      numericAnswer: picked.answer,
      canonicalKey: picked.id,
      answerType: 'signed-decimal',
      fastThresholdMs: this.fastThresholdMs,
      explanation: picked.explanation,
      calculatorRecommended: Boolean(picked.calculatorRecommended),
      diagram: picked.diagram,
    };
  }
}

export function createProblemProviderForStage(stage: StageDefinition): MathProblemProvider {
  const kind = stage.questionKind ?? 'times-tables';
  if (kind === 'times-tables') {
    return new ProceduralTimesTablesEngine(stage.tables, stage.fastAnswerMs);
  }
  return new JsonQuestionBankEngine(kind, stage.fastAnswerMs);
}

const SUITOR_COATS = [
  { coat: '#4D6B9E', shade: '#31476E', sash: '#F3CF7A' },
  { coat: '#7B4A6D', shade: '#522C47', sash: '#F5D8E0' },
  { coat: '#3F7A68', shade: '#255042', sash: '#F3CF7A' },
  { coat: '#9E4B5B', shade: '#6E2E3B', sash: '#FDF6EE' },
  { coat: '#5C5A8F', shade: '#3A3861', sash: '#F3CF7A' },
  { coat: '#8F6B42', shade: '#614424', sash: '#F5D8E0' },
];

const SUITOR_HAIR = ['#3D261C', '#C79948', '#231D29', '#8A3E2D', '#6D5C54'];
const SUITOR_SKIN = [
  { base: '#FCE1D2', shadow: '#DFB6A1' },
  { base: '#F1C6A8', shadow: '#CF9A79' },
  { base: '#D49A73', shadow: '#AE724B' },
  { base: '#8B573B', shadow: '#653A23' },
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function pickRandomLossRemark(): string {
  return pickRandom(suitorsData.lossRemarks);
}

export function generateProceduralSuitor(index: number): SuitorProfile {
  const title = pickRandom(suitorsData.titles);
  const first = pickRandom(suitorsData.firstNames);
  const last = pickRandom(suitorsData.surnames);
  const suffix = Math.random() < 0.8 ? ` ${pickRandom(suitorsData.suffixes)}` : '';
  const palette = pickRandom(SUITOR_COATS);
  const skin = pickRandom(SUITOR_SKIN);

  return {
    id: `suitor-${Date.now()}-${index}-${Math.floor(Math.random() * 9999)}`,
    title,
    fullName: `${title} ${first} ${last}${suffix}`,
    boast: pickRandom(suitorsData.statements),
    coatColor: palette.coat,
    coatShade: palette.shade,
    sashColor: palette.sash,
    hairColor: pickRandom(SUITOR_HAIR),
    skinTone: skin.base,
    skinShadow: skin.shadow,
    hasMonocle: Math.random() < 0.45,
    hasMustache: Math.random() < 0.55,
  };
}
