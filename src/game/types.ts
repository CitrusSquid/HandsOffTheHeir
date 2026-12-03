export type GameScreen =
  | 'TITLE'
  | 'INTRO'
  | 'STAGES'
  | 'DANCE'
  | 'PLAY_24'
  | 'VICTORY'
  | 'WEDDING'
  | 'WARDROBE';

export type DanceSpeed = 'relaxed' | 'standard' | 'brisk';

export type StageThemeId =
  | 'tea-parlor'
  | 'rose-conservatory'
  | 'gilded-ballroom'
  | 'grand-gala'
  | 'card-parlor';

export type MusicTrackId =
  | 'title'
  | 'tea-parlor'
  | 'rose-conservatory'
  | 'gilded-ballroom'
  | 'grand-gala'
  | 'game-24';

export type Game24Mode = 'classic' | 'possible-only';

export type QuestionBankKind =
  | 'times-tables'
  | 'linear-equations'
  | 'basic-geometry'
  | 'advanced-geometry';

export type WardrobeCategory = 'skin' | 'hairStyle' | 'hairColor' | 'dress' | 'accessory';

export interface PrincessAppearance {
  skinToneId: string;
  hairStyleId: string;
  hairColorId: string;
  dressId: string;
  accessoryId: string;
}

export interface SkinToneOption {
  id: string;
  name: string;
  base: string;
  shadow: string;
  blush: string;
}

export interface HairStyleOption {
  id: string;
  name: string;
  starter: boolean;
  unlockHint?: string;
}

export interface HairColorOption {
  id: string;
  name: string;
  base: string;
  highlight: string;
  shadow: string;
  starter: boolean;
  unlockHint?: string;
}

export interface DressOption {
  id: string;
  name: string;
  primary: string;
  shade: string;
  trim: string;
  accent: string;
  starter: boolean;
  unlockHint?: string;
}

export interface AccessoryOption {
  id: string;
  name: string;
  color: string;
  accent: string;
  starter: boolean;
  unlockHint?: string;
}

export interface StageDefinition {
  id: string;
  name: string;
  subtitle: string;
  themeId: StageThemeId;
  musicTrackId: MusicTrackId;
  tables: number[];
  suitorCount: number;
  speed: DanceSpeed;
  suitorThinkMs: number;
  fastAnswerMs: number;
  isCustom?: boolean;
  game24Mode?: Game24Mode;
  questionKind?: QuestionBankKind;
  usesQuestionPanel?: boolean;
  allowDecimal?: boolean;
  allowNegative?: boolean;
  calculatorRecommended?: boolean;
}

export interface CustomBallConfig {
  tables: number[];
  suitorCount: number;
  speed: DanceSpeed;
}

export interface QuestionDiagram {
  kind:
    | 'rectangle'
    | 'triangle'
    | 'straight-line'
    | 'triangle-angles'
    | 'parallel'
    | 'perpendicular'
    | 'right-triangle'
    | 'circle-radius'
    | 'circle-diameter'
    | 'pythag';
  a?: string;
  b?: string;
  c?: string;
}

export interface MathProblem {
  id: string;
  topicId: string;
  category?: string;
  prompt: string;
  answerLabel?: string;
  unit?: string;
  expectedAnswer: string;
  numericAnswer?: number;
  canonicalKey: string;
  answerType: 'integer' | 'signed-decimal' | 'fraction';
  fastThresholdMs: number;
  explanation: string;
  calculatorRecommended?: boolean;
  diagram?: QuestionDiagram;
}

export interface MathTopicModule {
  id: string;
  name: string;
  summary: string;
  status: 'active' | 'coming-soon';
}

export interface SuitorProfile {
  id: string;
  fullName: string;
  title: string;
  boast: string;
  coatColor: string;
  coatShade: string;
  sashColor: string;
  hairColor: string;
  skinTone: string;
  skinShadow: string;
  hasMonocle: boolean;
  hasMustache: boolean;
}

export interface StageRecord {
  cleared: boolean;
  bestStars: number;
  bestAccuracy: number;
  bestStreak: number;
}

export interface AudioPrefs {
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export interface PlayerProfile {
  appearance: PrincessAppearance;
  unlockedIds: string[];
  stageRecords: Record<string, StageRecord>;
  totalSuitorsDismissed: number;
  highestStreakEver: number;
  totalWins: number;
  hasSeenIntro: boolean;
  audioPrefs: AudioPrefs;
}

export interface DanceSummary {
  stage: StageDefinition;
  won: boolean;
  suitorsDismissed: number;
  suitorsSkipped: number;
  totalSuitors: number;
  mistakes: number;
  correctCount: number;
  attemptedCount: number;
  bestStreak: number;
  averageMs: number;
  stars: number;
  winningSuitor: SuitorProfile;
  lossRemark: string;
  newlyUnlockedNames: string[];
}
