import questionsData from '../data/questions.json';
import suitorsData from '../data/suitors.json';
import type {
  CustomBallConfig,
  DanceDifficulty,
  Game24Mode,
  LuxuryThemeId,
  MathProblem,
  MathTopicModule,
  QuestionBankKind,
  QuestionDiagram,
  StageDefinition,
  StageWingId,
  SuitorProfile,
} from './types';

export const MATH_TOPICS: MathTopicModule[] = questionsData.topics as MathTopicModule[];

export const STANDARD_DIFFICULTY_TIMINGS: Record<
  DanceDifficulty,
  { label: string; shortTime: string; suitorThinkMs: number; fastAnswerMs: number }
> = {
  adagio: {
    label: 'Adagio',
    shortTime: '20s',
    suitorThinkMs: 20000,
    fastAnswerMs: 6500,
  },
  allegro: {
    label: 'Allegro',
    shortTime: '6s',
    suitorThinkMs: 6000,
    fastAnswerMs: 2800,
  },
};

export const EXTENDED_DIFFICULTY_TIMINGS: Record<
  DanceDifficulty,
  { label: string; shortTime: string; suitorThinkMs: number; fastAnswerMs: number }
> = {
  adagio: {
    label: 'Adagio',
    shortTime: '40s',
    suitorThinkMs: 40000,
    fastAnswerMs: 15000,
  },
  allegro: {
    label: 'Allegro',
    shortTime: '20s',
    suitorThinkMs: 20000,
    fastAnswerMs: 8000,
  },
};

export const GAME24_DIFFICULTY_TIMINGS: Record<
  DanceDifficulty,
  { label: string; shortTime: string; suitorThinkMs: number; fastAnswerMs: number }
> = {
  adagio: {
    label: 'Adagio',
    shortTime: '2 min',
    suitorThinkMs: 120000,
    fastAnswerMs: 32000,
  },
  allegro: {
    label: 'Allegro',
    shortTime: '1 min',
    suitorThinkMs: 60000,
    fastAnswerMs: 18000,
  },
};

export function getTimingsForWing(wingId: StageWingId) {
  if (wingId === 'game-24') return GAME24_DIFFICULTY_TIMINGS;
  if (wingId === 'fractions' || wingId === 'algebra' || wingId === 'geometry') {
    return EXTENDED_DIFFICULTY_TIMINGS;
  }
  return STANDARD_DIFFICULTY_TIMINGS;
}

export interface StageWingMeta {
  id: StageWingId;
  name: string;
  subtitle: string;
  accent: string;
}

export const STAGE_WINGS: StageWingMeta[] = [
  {
    id: 'times-tables',
    name: 'Multiplication Wing',
    subtitle: 'Times tables ballrooms & custom practice',
    accent: '#E07A9B',
  },
  {
    id: 'fractions',
    name: 'Fractions Wing',
    subtitle: 'Add, subtract, multiply, divide & fraction algebra',
    accent: '#68D391',
  },
  {
    id: 'algebra',
    name: 'Algebra Wing',
    subtitle: 'Linear equations & solving for x',
    accent: '#9A88C9',
  },
  {
    id: 'geometry',
    name: 'Geometry & Circles',
    subtitle: 'Area, angles, circles & Pythagoras',
    accent: '#5CC8FF',
  },
  {
    id: 'game-24',
    name: '24 Card Parlor',
    subtitle: 'Make 24 with 4 cards (1–10) & BODMAS',
    accent: '#F3CF7A',
  },
];

export const BALLROOM_STAGES: StageDefinition[] = [
  {
    id: 'tea-parlor',
    wingId: 'times-tables',
    name: 'The Tea Parlor',
    subtitle: '2×, 3×, and 4× Tables',
    themeId: 'tea-parlor',
    musicTrackId: 'minuet-in-g',
    tables: [2, 3, 4],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: STANDARD_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: STANDARD_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'rose-conservatory',
    wingId: 'times-tables',
    name: 'The Rose Conservatory',
    subtitle: '5×, 6×, and 7× Tables',
    themeId: 'rose-conservatory',
    musicTrackId: 'spring-vivaldi',
    tables: [5, 6, 7],
    suitorCount: 12,
    difficulty: 'adagio',
    suitorThinkMs: STANDARD_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: STANDARD_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'gilded-ballroom',
    wingId: 'times-tables',
    name: 'The Gilded Ballroom',
    subtitle: '8×, 9×, and 10× Tables',
    themeId: 'gilded-ballroom',
    musicTrackId: 'blue-danube',
    tables: [8, 9, 10],
    suitorCount: 14,
    difficulty: 'adagio',
    suitorThinkMs: STANDARD_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: STANDARD_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'times-tables',
  },
  {
    id: 'grand-gala',
    wingId: 'times-tables',
    name: 'The Grand Royal Gala',
    subtitle: 'Full 2× through 12× Mastery',
    themeId: 'grand-gala',
    musicTrackId: 'turkish-march',
    tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    suitorCount: 16,
    difficulty: 'adagio',
    suitorThinkMs: STANDARD_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: STANDARD_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'times-tables',
  },
];

export const FRACTION_STAGES: StageDefinition[] = [
  {
    id: 'fractions-add-sub',
    wingId: 'fractions',
    name: 'Adding & Subtracting Fractions',
    subtitle: 'Clean Sums & Differences',
    themeId: 'tea-parlor',
    musicTrackId: 'gymnopedie',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'fractions-add-sub',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: false,
    allowFraction: true,
    calculatorRecommended: false,
  },
  {
    id: 'fractions-mul',
    wingId: 'fractions',
    name: 'Multiplying Fractions',
    subtitle: 'Clean Products & Cancellation',
    themeId: 'rose-conservatory',
    musicTrackId: 'clair-de-lune',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'fractions-mul',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: false,
    allowFraction: true,
    calculatorRecommended: false,
  },
  {
    id: 'fractions-div',
    wingId: 'fractions',
    name: 'Dividing Fractions',
    subtitle: 'Invert, Multiply & Simplify',
    themeId: 'gilded-ballroom',
    musicTrackId: 'ode-to-joy',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'fractions-div',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: false,
    allowFraction: true,
    calculatorRecommended: false,
  },
  {
    id: 'fractions-algebra',
    wingId: 'fractions',
    name: 'Fraction Algebra',
    subtitle: 'Solve Fraction Equations for Whole x',
    themeId: 'grand-gala',
    musicTrackId: 'winter-vivaldi',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'fractions-algebra',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: true,
    allowFraction: false,
    calculatorRecommended: false,
  },
];

export const ALGEBRA_STAGES: StageDefinition[] = [
  {
    id: 'linear-salon',
    wingId: 'algebra',
    name: 'The Algebra Salon',
    subtitle: 'One & Two-Step Linear Equations',
    themeId: 'rose-conservatory',
    musicTrackId: 'fur-elise',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'linear-basic',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: true,
    calculatorRecommended: false,
  },
  {
    id: 'linear-conservatory',
    wingId: 'algebra',
    name: 'The Sovereign Equation Hall',
    subtitle: 'Multi-Step & Balanced Equations',
    themeId: 'gilded-ballroom',
    musicTrackId: 'moonlight-sonata',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'linear-advanced',
    usesQuestionPanel: false,
    allowDecimal: false,
    allowNegative: true,
    calculatorRecommended: false,
  },
];

export const GEOMETRY_STAGES: StageDefinition[] = [
  {
    id: 'geometry-gallery',
    wingId: 'geometry',
    name: 'The Geometry Gallery',
    subtitle: 'Area, Angles, Parallel & Perpendicular',
    themeId: 'gilded-ballroom',
    musicTrackId: 'canon-in-d',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'basic-geometry',
    usesQuestionPanel: true,
    allowDecimal: true,
    allowNegative: false,
    calculatorRecommended: false,
  },
  {
    id: 'circles-pythagoras',
    wingId: 'geometry',
    name: 'The Celestial Observatory',
    subtitle: 'Circles, Radius, Diameter & Pythagoras',
    themeId: 'grand-gala',
    musicTrackId: 'swan-lake',
    tables: [],
    suitorCount: 10,
    difficulty: 'adagio',
    suitorThinkMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: EXTENDED_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    questionKind: 'advanced-geometry',
    usesQuestionPanel: true,
    allowDecimal: true,
    allowNegative: false,
    calculatorRecommended: true,
  },
];

export const GAME24_STAGES: StageDefinition[] = [
  {
    id: 'game24-classic',
    wingId: 'game-24',
    name: '24 Parlor: Classic',
    subtitle: '4 Cards (1–10) · Reach 24 or call Impossible',
    themeId: 'card-parlor',
    musicTrackId: 'carmen-habanera',
    tables: [],
    suitorCount: 8,
    difficulty: 'adagio',
    suitorThinkMs: GAME24_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: GAME24_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    game24Mode: 'classic',
  },
  {
    id: 'game24-possible',
    wingId: 'game-24',
    name: '24 Parlor: Possible Only',
    subtitle: '4 Cards (1–10) · Every hand can make 24',
    themeId: 'card-parlor',
    musicTrackId: 'sugar-plum',
    tables: [],
    suitorCount: 8,
    difficulty: 'adagio',
    suitorThinkMs: GAME24_DIFFICULTY_TIMINGS.adagio.suitorThinkMs,
    fastAnswerMs: GAME24_DIFFICULTY_TIMINGS.adagio.fastAnswerMs,
    game24Mode: 'possible-only',
  },
];

export const ALL_STAGES: StageDefinition[] = [
  ...BALLROOM_STAGES,
  ...FRACTION_STAGES,
  ...ALGEBRA_STAGES,
  ...GEOMETRY_STAGES,
  ...GAME24_STAGES,
];

export function getStagesForWing(wingId: StageWingId): StageDefinition[] {
  return ALL_STAGES.filter((s) => s.wingId === wingId);
}

export function withDifficulty(stage: StageDefinition, difficulty: DanceDifficulty): StageDefinition {
  const timings = getTimingsForWing(stage.wingId)[difficulty];

  return {
    ...stage,
    difficulty,
    suitorThinkMs: timings.suitorThinkMs,
    fastAnswerMs: timings.fastAnswerMs,
  };
}

export function build24Stage(mode: Game24Mode, difficulty: DanceDifficulty = 'adagio'): StageDefinition {
  const base = GAME24_STAGES.find((s) => s.game24Mode === mode) ?? GAME24_STAGES[0];
  return withDifficulty(base, difficulty);
}

export function buildCustomStage(config: CustomBallConfig): StageDefinition {
  const cleanTables = [...new Set(config.tables)]
    .filter((n) => n >= 1 && n <= 12)
    .sort((a, b) => a - b);
  const tables = cleanTables.length > 0 ? cleanTables : [2, 3, 4, 5];
  const timing = STANDARD_DIFFICULTY_TIMINGS[config.difficulty];
  const tableLabel =
    tables.length === 12
      ? 'All 1×–12× Tables'
      : tables.length <= 4
        ? tables.map((n) => `${n}×`).join(', ') + ' Tables'
        : `${tables.length} Selected Tables (${tables[0]}×–${tables[tables.length - 1]}×)`;

  return {
    id: 'custom-ball',
    wingId: 'times-tables',
    name: 'Custom Times Tables Ball',
    subtitle: tableLabel,
    themeId: 'grand-gala',
    musicTrackId: 'eine-kleine',
    tables,
    suitorCount: config.suitorCount,
    difficulty: config.difficulty,
    suitorThinkMs: timing.suitorThinkMs,
    fastAnswerMs: timing.fastAnswerMs,
    isCustom: true,
    questionKind: 'times-tables',
  };
}

export interface LuxuryThemeCopy {
  id: LuxuryThemeId;
  headline: string;
  caption: string;
}

export const LUXURY_THEMES: LuxuryThemeCopy[] = [
  {
    id: 'gold',
    headline: 'Mountains of Sovereign Gold!',
    caption: 'Every suitor fled before midnight, leaving the royal treasury vaults gleaming and 100% yours.',
  },
  {
    id: 'horses',
    headline: 'Championship Royal Stables!',
    caption: 'No tedious prince required—you celebrated your fortune with an entire stable of prize-winning thoroughbreds.',
  },
  {
    id: 'jewels',
    headline: 'The Crown Jewel Collection!',
    caption: 'Sapphires, rubies, and museum-grade emeralds—bought outright with your own brilliantly guarded fortune.',
  },
  {
    id: 'cars',
    headline: 'Your Private Supercar Garage!',
    caption: 'While the dukes are still counting on their fingers, you just picked up a custom ruby-red hypercar.',
  },
  {
    id: 'mansion',
    headline: 'Your Grand Private Chateau!',
    caption: 'Forty-two bedrooms, zero unsolicited proposals, and a marble library all to yourself.',
  },
  {
    id: 'jets',
    headline: 'Your Own Squadron of Fighter Jets!',
    caption: 'Forget royal carriages—with your untouched inheritance, you commissioned supersonic golden fighter jets.',
  },
  {
    id: 'toilet-paper',
    headline: 'A Monumental Pyramid of Luxury 5-Ply!',
    caption: 'The ultimate flex of unbothered royal prosperity: a towering palace reserve of velvet-soft quilted toilet paper.',
  },
];

export function pickRandomLuxuryTheme(): LuxuryThemeId {
  return LUXURY_THEMES[Math.floor(Math.random() * LUXURY_THEMES.length)].id;
}

export function getLuxuryCopy(id: LuxuryThemeId): LuxuryThemeCopy {
  return LUXURY_THEMES.find((t) => t.id === id) ?? LUXURY_THEMES[0];
}

function parseRationalValue(raw: string): { n: number; d: number } | null {
  const s = raw.trim();
  if (!s || s === '-' || s === '.' || s === '-.' || s === '/') return null;

  if (s.includes('/')) {
    const parts = s.split('/');
    if (parts.length !== 2) return null;
    const [numStr, denStr] = parts;
    if (!/^-?\d+$/.test(numStr) || !/^\d+$/.test(denStr)) return null;
    const n = Number(numStr);
    const d = Number(denStr);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    return { n, d };
  }

  if (/^-?\d+$/.test(s)) {
    return { n: Number(s), d: 1 };
  }

  const dec = Number(s);
  if (Number.isNaN(dec)) return null;
  const [, frac = ''] = s.split('.');
  const scale = Math.pow(10, Math.min(6, frac.length));
  return { n: Math.round(dec * scale), d: scale };
}

/**
 * Validates player input against a MathProblem.
 * Supports exact integers, equivalent fractions (e.g. 1/2, 2/4, 0.5), and 1dp geometry decimals.
 */
export function checkMathAnswer(problem: MathProblem, rawInput: string): boolean {
  const cleaned = rawInput.trim();
  if (!cleaned || cleaned === '-' || cleaned === '.' || cleaned === '-.' || cleaned === '/') {
    return false;
  }

  if (problem.answerType === 'fraction') {
    const userRat = parseRationalValue(cleaned);
    const expectedRat = parseRationalValue(problem.expectedAnswer);
    if (!userRat || !expectedRat) return false;
    return userRat.n * expectedRat.d === expectedRat.n * userRat.d;
  }

  const parsed = Number(cleaned);
  if (Number.isNaN(parsed)) return false;

  if (problem.answerType === 'integer') {
    return Number.isInteger(parsed) && String(parsed) === problem.expectedAnswer;
  }

  const target = problem.numericAnswer ?? Number(problem.expectedAnswer);
  if (Number.isNaN(target)) return false;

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
  answer: number | string;
  unit?: string;
  calculatorRecommended?: boolean;
  diagram?: QuestionDiagram;
  explanation: string;
}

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

    const allLinear = questionsData.linearEquations as RawBankItem[];
    const mid = Math.ceil(allLinear.length / 2);

    if (kind === 'linear-basic') {
      this.items = allLinear.slice(0, mid);
    } else if (kind === 'linear-advanced') {
      this.items = allLinear.slice(mid);
    } else if (kind === 'fractions-add-sub') {
      this.items = questionsData.fractionsAddSub as RawBankItem[];
    } else if (kind === 'fractions-mul') {
      this.items = questionsData.fractionsMultiply as RawBankItem[];
    } else if (kind === 'fractions-div') {
      this.items = questionsData.fractionsDivide as RawBankItem[];
    } else if (kind === 'fractions-algebra') {
      this.items = questionsData.fractionsAlgebra as RawBankItem[];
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
    const windowSize = Math.min(8, Math.floor(this.items.length * 0.5));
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

    const isLinear = this.kind === 'linear-basic' || this.kind === 'linear-advanced';
    const isFractionAlgebra = this.kind === 'fractions-algebra';
    const isFractionArithmetic =
      this.kind === 'fractions-add-sub' ||
      this.kind === 'fractions-mul' ||
      this.kind === 'fractions-div';

    const answerStr = String(picked.answer);
    const parsedRat = parseRationalValue(answerStr);
    const numericVal =
      typeof picked.answer === 'number'
        ? picked.answer
        : parsedRat
          ? parsedRat.n / parsedRat.d
          : undefined;

    return {
      id: `${picked.id}-${Date.now()}-${this.counter}`,
      topicId: this.kind,
      category:
        picked.category ??
        (isLinear
          ? 'Linear Equation'
          : isFractionAlgebra
            ? 'Fraction Algebra'
            : isFractionArithmetic
              ? 'Fractions'
              : 'Geometry'),
      prompt: picked.prompt ?? picked.question ?? '',
      answerLabel: isLinear || isFractionAlgebra ? 'x =' : undefined,
      unit: picked.unit,
      expectedAnswer: answerStr,
      numericAnswer: numericVal,
      canonicalKey: picked.id,
      answerType: isFractionArithmetic
        ? 'fraction'
        : isLinear || isFractionAlgebra
          ? 'integer'
          : 'signed-decimal',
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

export function generateProceduralSuitor(index: number, usedBoasts?: Set<string>): SuitorProfile {
  const title = pickRandom(suitorsData.titles);
  const first = pickRandom(suitorsData.firstNames);
  const last = pickRandom(suitorsData.surnames);
  const suffix = Math.random() < 0.8 ? ` ${pickRandom(suitorsData.suffixes)}` : '';
  const palette = pickRandom(SUITOR_COATS);
  const skin = pickRandom(SUITOR_SKIN);

  let pool = suitorsData.statements;
  if (usedBoasts) {
    const unused = suitorsData.statements.filter((s) => !usedBoasts.has(s));
    if (unused.length > 0) {
      pool = unused;
    } else {
      usedBoasts.clear();
    }
  }
  const boast = pickRandom(pool);
  if (usedBoasts) {
    usedBoasts.add(boast);
  }

  return {
    id: `suitor-${Date.now()}-${index}-${Math.floor(Math.random() * 9999)}`,
    title,
    fullName: `${title} ${first} ${last}${suffix}`,
    boast,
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
