export type GameScreen =
  | 'TITLE'
  | 'INTRO'
  | 'STAGES'
  | 'DANCE'
  | 'PLAY_24'
  | 'VICTORY'
  | 'WEDDING'
  | 'WARDROBE';

export type DanceDifficulty = 'adagio' | 'allegro';

export type StageWingId = 'times-tables' | 'fractions' | 'algebra' | 'geometry' | 'game-24';

export type StageThemeId =
  | 'tea-parlor'
  | 'rose-conservatory'
  | 'gilded-ballroom'
  | 'grand-gala'
  | 'card-parlor';

export type MusicTrackId =
  | 'royal-waltz'
  | 'adagio-for-strings'
  | 'vivaldi-a-minor'
  | 'spring-vivaldi'
  | 'summer-vivaldi'
  | 'autumn-vivaldi'
  | 'winter-vivaldi'
  | 'moonlight-sonata'
  | 'fur-elise'
  | 'canon-in-d'
  | 'turkish-march'
  | 'eine-kleine'
  | 'minuet-in-g'
  | 'toccata-fugue'
  | 'blue-danube'
  | 'swan-lake'
  | 'sugar-plum'
  | 'hall-mountain-king'
  | 'ode-to-joy'
  | 'clair-de-lune'
  | 'gymnopedie'
  | 'carmen-habanera'
  | 'william-tell'
  | 'hungarian-dance'
  | 'vivaldi-op3-no6-mvt1';

export type LuxuryThemeId =
  | 'gold'
  | 'horses'
  | 'jewels'
  | 'cars'
  | 'mansion'
  | 'jets'
  | 'toilet-paper';

export type Game24Mode = 'classic' | 'possible-only';

export type QuestionBankKind =
  | 'times-tables'
  | 'fractions-add-sub'
  | 'fractions-mul'
  | 'fractions-div'
  | 'fractions-algebra'
  | 'linear-basic'
  | 'linear-advanced'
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
  requiredStars?: number;
}

export interface HairColorOption {
  id: string;
  name: string;
  base: string;
  highlight: string;
  shadow: string;
  starter: boolean;
  requiredStars?: number;
}

export interface DressOption {
  id: string;
  name: string;
  primary: string;
  shade: string;
  trim: string;
  accent: string;
  starter: boolean;
  requiredStars?: number;
}

export interface AccessoryOption {
  id: string;
  name: string;
  color: string;
  accent: string;
  starter: boolean;
  requiredStars?: number;
}

export interface StageDefinition {
  id: string;
  wingId: StageWingId;
  name: string;
  subtitle: string;
  themeId: StageThemeId;
  musicTrackId: MusicTrackId;
  tables: number[];
  suitorCount: number;
  difficulty: DanceDifficulty;
  suitorThinkMs: number;
  fastAnswerMs: number;
  isCustom?: boolean;
  game24Mode?: Game24Mode;
  questionKind?: QuestionBankKind;
  usesQuestionPanel?: boolean;
  allowDecimal?: boolean;
  allowNegative?: boolean;
  allowFraction?: boolean;
  calculatorRecommended?: boolean;
}

export interface CustomBallConfig {
  tables: number[];
  suitorCount: number;
  difficulty: DanceDifficulty;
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
  adagioStars: number; // 0..3 (Yellow stars)
  allegroStars: number; // 0..3 (Blue stars, superimposed on yellow)
  bestStreak: number;
}

export interface AudioPrefs {
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export type NumpadLayout = 'default' | 'alternative';

export type ColorSchemeId =
  | 'royal-velvet'
  | 'obsidian'
  | 'cyberpunk'
  | 'emerald-court'
  | 'midnight-sapphire';

export interface PlayerProfile {
  appearance: PrincessAppearance;
  unlockedIds: string[];
  stageRecords: Record<string, StageRecord>;
  totalSuitorsDismissed: number;
  highestStreakEver: number;
  totalWins: number;
  hasSeenIntro: boolean;
  audioPrefs: AudioPrefs;
  numpadLayout: NumpadLayout;
  colorScheme: ColorSchemeId;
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
  luxuryTheme: LuxuryThemeId;
  newlyUnlockedNames: string[];
}
