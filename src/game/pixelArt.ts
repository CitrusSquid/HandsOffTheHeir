import type { PrincessAppearance, StageThemeId, SuitorProfile } from './types';
import { getAppearanceColors } from './wardrobeData';

const INK = '#140912';
const CREAM = '#FAF0E6';
const ROSE_LIGHT = '#F5C7D6';
const ROSE_MID = '#D88AA5';
const ROSE_DARK = '#A84E6F';
const GOLD_BRIGHT = '#F7D97E';
const GOLD_MID = '#D49B38';
const GOLD_DARK = '#8C5E14';

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, big = false) {
  px(ctx, x, y, 1, 1, color);
  px(ctx, x - 1, y, 1, 1, color);
  px(ctx, x + 1, y, 1, 1, color);
  px(ctx, x, y - 1, 1, 1, color);
  px(ctx, x, y + 1, 1, 1, color);
  if (big) {
    px(ctx, x - 2, y, 1, 1, color);
    px(ctx, x + 2, y, 1, 1, color);
    px(ctx, x, y - 2, 1, 1, color);
    px(ctx, x, y + 2, 1, 1, color);
  }
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  px(ctx, x + 1, y, 2, 1, color);
  px(ctx, x + 4, y, 2, 1, color);
  px(ctx, x, y + 1, 7, 2, color);
  px(ctx, x + 1, y + 3, 5, 1, color);
  px(ctx, x + 2, y + 4, 3, 1, color);
  px(ctx, x + 3, y + 5, 1, 1, color);
}

/**
 * Tiny 3x5 crisp pixel glyphs for legible equations on the Title Screen notepad!
 */
const MINI_GLYPHS: Record<string, string[]> = {
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  '5': ['111', '100', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '2': ['111', '001', '111', '100', '111'],
  'x': ['000', '101', '010', '101', '000'],
  '=': ['000', '111', '000', '111', '000'],
};

function drawMiniPixelText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string
) {
  let cursor = x;
  for (const ch of text) {
    const g = MINI_GLYPHS[ch];
    if (g) {
      for (let r = 0; r < g.length; r++) {
        for (let c = 0; c < g[r].length; c++) {
          if (g[r][c] === '1') {
            px(ctx, cursor + c, y + r, 1, 1, color);
          }
        }
      }
      cursor += 4;
    } else {
      cursor += 2;
    }
  }
}

/**
 * Draws a crisp pixel rose (for Level 2 Aura whirlwind & conservatory vines!)
 */
function drawPixelRose(ctx: CanvasRenderingContext2D, x: number, y: number, bright = false) {
  const cx = Math.round(x);
  const cy = Math.round(y);
  // Green leaf
  px(ctx, cx - 2, cy + 1, 2, 2, '#3E8E5A');
  px(ctx, cx + 2, cy - 1, 2, 1, '#54AD72');
  // Rose blossom
  px(ctx, cx - 1, cy - 1, 3, 3, bright ? '#E54B75' : '#C93860');
  px(ctx, cx, cy - 1, 2, 2, bright ? '#FF8FB0' : '#F28AA8');
  px(ctx, cx, cy, 1, 1, '#FFF0F5');
}

/**
 * Draws the cute 3/4-view full-body Princess sprite
 */
export function drawPrincessFront(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  appearance: PrincessAppearance,
  opts: {
    mood?: 'confident' | 'amused' | 'bored' | 'happy' | 'annoyed' | 'fierce';
    bouquet?: boolean;
    dancing?: boolean;
    bob?: number;
    dressSway?: number;
    windHair?: boolean;
    frame?: number;
  } = {}
) {
  const { skin, hairStyle, hairColor, dress, accessory } = getAppearanceColors(appearance);
  const y = Math.round(topY + (opts.bob ?? 0));
  const x = Math.round(cx);
  const sway = Math.round(opts.dressSway ?? 0);
  const frame = opts.frame ?? 0;
  const hairLift = opts.windHair ? (Math.floor(frame / 4) % 2 === 0 ? -2 : -1) : 0;

  // Ground shadow
  px(ctx, x - 12, y + 39, 24, 3, 'rgba(10, 4, 9, 0.5)');

  // Back hair layer (billows upward slightly when Level 2 DBZ Aura wind blows!)
  if (hairStyle.id === 'hair-waves') {
    px(ctx, x - 10, y + 5 + hairLift, 20, 16, INK);
    px(ctx, x - 9, y + 6 + hairLift, 18, 14, hairColor.shadow);
    px(ctx, x - 8, y + 6 + hairLift, 16, 12, hairColor.base);
  } else if (hairStyle.id === 'hair-ringlets') {
    px(ctx, x - 11, y + 6 + hairLift, 22, 18, INK);
    px(ctx, x - 10, y + 7 + hairLift, 20, 16, hairColor.base);
    px(ctx, x - 9, y + 12 + hairLift, 3, 10, hairColor.highlight);
    px(ctx, x + 6, y + 12 + hairLift, 3, 10, hairColor.highlight);
  } else if (hairStyle.id === 'hair-braid') {
    px(ctx, x - 8, y + 5 + hairLift, 16, 12, INK);
    px(ctx, x - 7, y + 6 + hairLift, 14, 10, hairColor.base);
    px(ctx, x + 5, y + 14 + hairLift, 5, 11, INK);
    px(ctx, x + 6, y + 15 + hairLift, 3, 9, hairColor.base);
    px(ctx, x + 6, y + 17 + hairLift, 2, 1, hairColor.highlight);
    px(ctx, x + 6, y + 20 + hairLift, 2, 1, hairColor.highlight);
    px(ctx, x + 6, y + 23 + hairLift, 3, 2, dress.accent);
  } else if (hairStyle.id === 'hair-bun') {
    px(ctx, x - 5, y - 2 + hairLift, 10, 6, INK);
    px(ctx, x - 4, y - 1 + hairLift, 8, 5, hairColor.base);
    px(ctx, x - 3, y + hairLift, 5, 2, hairColor.highlight);
  } else if (hairStyle.id === 'hair-twinbuns') {
    px(ctx, x - 12, y + 1 + hairLift, 6, 6, INK);
    px(ctx, x - 11, y + 2 + hairLift, 4, 4, hairColor.base);
    px(ctx, x - 10, y + 2 + hairLift, 2, 2, hairColor.highlight);
    px(ctx, x + 6, y + 1 + hairLift, 6, 6, INK);
    px(ctx, x + 7, y + 2 + hairLift, 4, 4, hairColor.base);
    px(ctx, x + 8, y + 2 + hairLift, 2, 2, hairColor.highlight);
  }

  // Gown skirt
  px(ctx, x - 11 + sway, y + 25, 22, 15, INK);
  px(ctx, x - 13 + sway, y + 31, 26, 10, INK);
  px(ctx, x - 10 + sway, y + 26, 20, 13, dress.primary);
  px(ctx, x - 12 + sway, y + 32, 24, 8, dress.primary);
  px(ctx, x - 9 + sway, y + 28, 3, 11, dress.shade);
  px(ctx, x + 6 + sway, y + 28, 3, 11, dress.shade);
  px(ctx, x - 1 + sway, y + 29, 2, 10, dress.shade);
  px(ctx, x - 12 + sway, y + 38, 24, 2, dress.trim);
  px(ctx, x - 6, y + 25, 12, 2, dress.accent);

  // Bodice & puffed sleeves
  px(ctx, x - 7, y + 17, 14, 9, INK);
  px(ctx, x - 6, y + 18, 12, 7, dress.primary);
  px(ctx, x - 4, y + 18, 8, 2, dress.trim);
  px(ctx, x - 1, y + 20, 2, 3, dress.accent);
  px(ctx, x - 10, y + 18, 4, 5, INK);
  px(ctx, x - 9, y + 19, 3, 3, dress.trim);
  px(ctx, x + 6, y + 18, 4, 5, INK);
  px(ctx, x + 6, y + 19, 3, 3, dress.trim);

  if (opts.dancing) {
    px(ctx, x - 11, y + 22, 3, 4, skin.base);
    px(ctx, x + 8, y + 20, 6, 3, skin.base);
  } else {
    px(ctx, x - 9, y + 23, 3, 4, skin.base);
    px(ctx, x + 6, y + 23, 3, 4, skin.base);
  }

  // Neck & Head
  px(ctx, x - 2, y + 15, 4, 3, skin.shadow);
  px(ctx, x - 7, y + 5, 14, 11, INK);
  px(ctx, x - 6, y + 6, 12, 9, skin.base);
  px(ctx, x - 6, y + 13, 12, 2, skin.shadow);

  // Hair bangs
  px(ctx, x - 8, y + 3, 16, 5, INK);
  px(ctx, x - 7, y + 4, 14, 4, hairColor.base);
  px(ctx, x - 5, y + 4, 8, 2, hairColor.highlight);
  px(ctx, x - 7, y + 7, 2, 4, hairColor.base);
  px(ctx, x + 5, y + 7, 2, 4, hairColor.base);

  // Eyes (fierce glowing gold-sparkle eyes on Level 2 Aura!)
  px(ctx, x - 4, y + 9, 2, 2, INK);
  px(ctx, x + 2, y + 9, 2, 2, INK);
  px(ctx, x - 4, y + 9, 1, 1, opts.mood === 'fierce' ? GOLD_BRIGHT : '#FFFFFF');
  px(ctx, x + 2, y + 9, 1, 1, opts.mood === 'fierce' ? GOLD_BRIGHT : '#FFFFFF');
  px(ctx, x - 5, y + 11, 2, 1, skin.blush);
  px(ctx, x + 3, y + 11, 2, 1, skin.blush);

  if (opts.mood === 'amused') {
    px(ctx, x - 1, y + 12, 3, 1, INK);
    px(ctx, x + 2, y + 11, 1, 1, INK);
  } else if (opts.mood === 'happy') {
    px(ctx, x - 2, y + 12, 4, 1, INK);
    px(ctx, x - 1, y + 13, 2, 1, '#C96B88');
  } else if (opts.mood === 'annoyed') {
    px(ctx, x - 5, y + 8, 3, 1, INK);
    px(ctx, x + 2, y + 8, 3, 1, INK);
    px(ctx, x - 2, y + 13, 4, 1, INK);
  } else if (opts.mood === 'fierce') {
    px(ctx, x - 5, y + 7, 3, 1, INK);
    px(ctx, x + 2, y + 7, 3, 1, INK);
    px(ctx, x - 2, y + 12, 4, 1, INK);
    px(ctx, x + 2, y + 11, 1, 1, INK);
  } else {
    px(ctx, x - 1, y + 12, 3, 1, INK);
    px(ctx, x + 2, y + 11, 1, 1, INK);
  }

  // Accessory
  if (accessory.id === 'acc-tiara') {
    px(ctx, x - 5, y + 2, 10, 2, INK);
    px(ctx, x - 4, y + 2, 8, 2, accessory.color);
    px(ctx, x - 1, y, 2, 2, accessory.color);
    px(ctx, x - 1, y + 2, 2, 1, accessory.accent);
  } else if (accessory.id === 'acc-ribbon') {
    px(ctx, x - 6, y + 2, 4, 3, accessory.color);
    px(ctx, x + 2, y + 2, 4, 3, accessory.color);
    px(ctx, x - 2, y + 2, 4, 2, accessory.accent);
  } else if (accessory.id === 'acc-glasses') {
    px(ctx, x - 5, y + 8, 4, 4, accessory.color);
    px(ctx, x + 1, y + 8, 4, 4, accessory.color);
    px(ctx, x - 4, y + 9, 2, 2, accessory.accent);
    px(ctx, x + 2, y + 9, 2, 2, accessory.accent);
    px(ctx, x - 4, y + 9, 1, 1, INK);
    px(ctx, x + 2, y + 9, 1, 1, INK);
    px(ctx, x - 1, y + 9, 2, 1, accessory.color);
  } else if (accessory.id === 'acc-pearls') {
    px(ctx, x - 4, y + 2, 2, 2, accessory.color);
    px(ctx, x - 1, y + 1, 2, 2, accessory.color);
    px(ctx, x + 2, y + 2, 2, 2, accessory.color);
    px(ctx, x - 3, y + 3, 6, 1, accessory.accent);
  } else if (accessory.id === 'acc-starburst') {
    px(ctx, x - 6, y + 1, 12, 3, INK);
    px(ctx, x - 5, y + 2, 10, 2, accessory.color);
    px(ctx, x - 4, y, 2, 2, accessory.color);
    px(ctx, x - 1, y - 1, 2, 3, accessory.color);
    px(ctx, x + 2, y, 2, 2, accessory.color);
    px(ctx, x - 1, y + 2, 2, 1, accessory.accent);
  }

  if (opts.bouquet) {
    px(ctx, x - 4, y + 23, 8, 5, '#4A8E62');
    px(ctx, x - 3, y + 22, 3, 3, ROSE_DARK);
    px(ctx, x + 1, y + 22, 3, 3, '#FFF4E8');
    px(ctx, x - 1, y + 24, 3, 2, ROSE_MID);
  }
}

/**
 * Draws a cute 3/4-view full-body Prince / Suitor sprite
 */
export function drawSuitorFront(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  suitor: SuitorProfile,
  opts: {
    pose?: 'smarmy' | 'groom' | 'waltzing' | 'fleeing';
    bob?: number;
    frame?: number;
  } = {}
) {
  const x = Math.round(cx);
  const y = Math.round(topY + (opts.bob ?? 0));
  const frame = opts.frame ?? 0;

  px(ctx, x - 10, y + 39, 20, 3, 'rgba(10, 4, 9, 0.5)');

  if (opts.pose === 'fleeing') {
    const stride = Math.floor(frame / 3) % 2 === 0 ? 3 : -3;
    px(ctx, x - 6 + stride, y + 29, 4, 10, INK);
    px(ctx, x + 2 - stride, y + 29, 4, 10, INK);
    px(ctx, x - 5 + stride, y + 30, 3, 7, '#ECE2D6');
    px(ctx, x + 2 - stride, y + 30, 3, 7, '#ECE2D6');
    px(ctx, x - 5 + stride, y + 36, 3, 3, '#23131C');
    px(ctx, x + 2 - stride, y + 36, 3, 3, '#23131C');
    px(ctx, x - 15, y + 36, 4, 3, '#CFAFB9');
    px(ctx, x - 20, y + 38, 3, 2, '#9A7989');
  } else {
    px(ctx, x - 5, y + 29, 4, 11, INK);
    px(ctx, x + 1, y + 29, 4, 11, INK);
    px(ctx, x - 4, y + 30, 3, 8, '#ECE2D6');
    px(ctx, x + 1, y + 30, 3, 8, '#ECE2D6');
    px(ctx, x - 4, y + 37, 3, 3, '#23131C');
    px(ctx, x + 1, y + 37, 3, 3, '#23131C');
  }

  px(ctx, x - 8, y + 16, 16, 14, INK);
  px(ctx, x - 7, y + 17, 14, 12, suitor.coatColor);
  px(ctx, x - 7, y + 25, 14, 4, suitor.coatShade);

  for (let i = 0; i < 9; i++) {
    px(ctx, x - 5 + i, y + 18 + i, 3, 2, suitor.sashColor);
  }
  px(ctx, x - 9, y + 16, 4, 3, GOLD_BRIGHT);
  px(ctx, x + 5, y + 16, 4, 3, GOLD_BRIGHT);

  if (opts.pose === 'smarmy') {
    px(ctx, x - 11, y + 19, 3, 6, suitor.coatColor);
    px(ctx, x - 10, y + 24, 3, 2, suitor.skinTone);
    px(ctx, x + 8, y + 17, 5, 3, suitor.coatColor);
    px(ctx, x + 12, y + 16, 3, 3, suitor.skinTone);
    px(ctx, x + 13, y + 12, 1, 5, '#3E7C52');
    px(ctx, x + 12, y + 10, 3, 3, '#D6455D');
    px(ctx, x + 13, y + 11, 1, 1, ROSE_LIGHT);
  } else if (opts.pose === 'waltzing') {
    px(ctx, x - 13, y + 19, 6, 3, suitor.coatColor);
    px(ctx, x - 15, y + 20, 3, 2, suitor.skinTone);
    px(ctx, x + 7, y + 18, 3, 7, suitor.coatColor);
    px(ctx, x + 7, y + 24, 2, 2, suitor.skinTone);
  } else if (opts.pose === 'fleeing') {
    const armY = Math.floor(frame / 4) % 2 === 0 ? -3 : 1;
    px(ctx, x - 11, y + 14 + armY, 4, 3, suitor.coatColor);
    px(ctx, x - 13, y + 13 + armY, 2, 3, suitor.skinTone);
    px(ctx, x + 7, y + 14 - armY, 4, 3, suitor.coatColor);
    px(ctx, x + 11, y + 13 - armY, 2, 3, suitor.skinTone);
    px(ctx, x - 1, y - 8, 2, 5, '#F56565');
    px(ctx, x - 1, y - 2, 2, 1, '#F56565');
  } else {
    px(ctx, x - 10, y + 18, 3, 9, suitor.coatColor);
    px(ctx, x + 7, y + 18, 3, 9, suitor.coatColor);
    px(ctx, x - 9, y + 26, 2, 2, suitor.skinTone);
    px(ctx, x + 7, y + 26, 2, 2, suitor.skinTone);
    px(ctx, x + 3, y + 19, 2, 2, '#FFFFFF');
    px(ctx, x + 3, y + 21, 1, 1, '#3E7C52');
  }

  px(ctx, x - 2, y + 14, 4, 3, suitor.skinShadow);
  px(ctx, x - 7, y + 4, 14, 11, INK);
  px(ctx, x - 6, y + 5, 12, 9, suitor.skinTone);
  px(ctx, x - 6, y + 12, 12, 2, suitor.skinShadow);

  px(ctx, x - 8, y + 1, 16, 5, INK);
  px(ctx, x - 7, y + 2, 14, 4, suitor.hairColor);
  px(ctx, x - 5, y, 9, 3, suitor.hairColor);
  px(ctx, x - 4, y + 1, 5, 1, '#FFFFFF44');

  if (opts.pose === 'fleeing') {
    px(ctx, x - 5, y + 7, 3, 3, '#FFFFFF');
    px(ctx, x + 2, y + 7, 3, 3, '#FFFFFF');
    px(ctx, x - 4, y + 8, 1, 1, INK);
    px(ctx, x + 3, y + 8, 1, 1, INK);
    px(ctx, x - 2, y + 11, 4, 3, INK);
    px(ctx, x - 9, y + 6, 2, 3, '#7CC6F2');
  } else {
    px(ctx, x - 5, y + 7, 3, 1, INK);
    px(ctx, x + 2, y + 6, 3, 1, INK);
    px(ctx, x - 4, y + 8, 2, 2, INK);
    px(ctx, x + 2, y + 8, 2, 2, INK);
    px(ctx, x - 4, y + 8, 1, 1, '#FFFFFF');
    px(ctx, x + 2, y + 8, 1, 1, '#FFFFFF');

    if (suitor.hasMonocle) {
      px(ctx, x + 1, y + 7, 4, 4, GOLD_BRIGHT);
      px(ctx, x + 2, y + 8, 2, 2, '#D7F1FA');
      px(ctx, x + 2, y + 8, 1, 1, INK);
      px(ctx, x + 5, y + 10, 1, 4, GOLD_MID);
    }

    if (suitor.hasMustache) {
      px(ctx, x - 4, y + 11, 8, 1, suitor.hairColor);
      px(ctx, x - 5, y + 10, 2, 1, suitor.hairColor);
      px(ctx, x + 3, y + 10, 2, 1, suitor.hairColor);
    }

    px(ctx, x - 2, y + 12, 5, 1, INK);
    px(ctx, x - 1, y + 12, 3, 1, '#FFFFFF');
    px(ctx, x + 3, y + 11, 1, 1, INK);
  }
}

/**
 * STAGE-SPECIFIC ARCHITECTURAL BACKDROPS (Every stage looks genuinely distinct!)
 */
function drawStageBackdrop(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  floorY: number,
  themeId: StageThemeId,
  frame: number
) {
  const palettes: Record<
    StageThemeId,
    {
      wall: string;
      stripe: string;
      wainscot: string;
      drape: string;
      drapeHi: string;
      skyTop: string;
      skyBot: string;
      floorA: string;
      floorB: string;
      trim: string;
    }
  > = {
    'tea-parlor': {
      wall: '#2B1826',
      stripe: '#23121F',
      wainscot: '#1C0F19',
      drape: '#5E243F',
      drapeHi: '#7D3556',
      skyTop: '#161A36',
      skyBot: '#29244A',
      floorA: '#3B2432',
      floorB: '#2A1824',
      trim: GOLD_MID,
    },
    'rose-conservatory': {
      wall: '#142623',
      stripe: '#0E1C1A',
      wainscot: '#1A1320',
      drape: '#274E42',
      drapeHi: '#3A6E5E',
      skyTop: '#0F1F2E',
      skyBot: '#1B3A42',
      floorA: '#233330',
      floorB: '#182422',
      trim: '#A8D4B8',
    },
    'gilded-ballroom': {
      wall: '#33121A',
      stripe: '#260C13',
      wainscot: '#1F0B10',
      drape: '#6E1D2F',
      drapeHi: '#942A42',
      skyTop: '#1A1126',
      skyBot: '#331B36',
      floorA: '#3E251E',
      floorB: '#2B1813',
      trim: GOLD_BRIGHT,
    },
    'grand-gala': {
      wall: '#17142E',
      stripe: '#110E24',
      wainscot: '#0E0B1C',
      drape: '#3E2463',
      drapeHi: '#59368C',
      skyTop: '#0A0D24',
      skyBot: '#1F1B4A',
      floorA: '#282140',
      floorB: '#1B162E',
      trim: GOLD_BRIGHT,
    },
    'card-parlor': {
      wall: '#15241D',
      stripe: '#101B16',
      wainscot: '#211517',
      drape: '#5A1E2E',
      drapeHi: '#7D2C42',
      skyTop: '#12192E',
      skyBot: '#1D2940',
      floorA: '#29382E',
      floorB: '#1C2820',
      trim: GOLD_MID,
    },
  };

  const p = palettes[themeId];

  // Wall & damask stripes
  px(ctx, 0, 0, W, floorY, p.wall);
  for (let x = 0; x < W; x += 8) {
    px(ctx, x, 0, 2, floorY, p.stripe);
  }
  px(ctx, 0, floorY - 15, W, 15, p.wainscot);
  px(ctx, 0, floorY - 16, W, 2, p.trim);
  px(ctx, 0, floorY - 2, W, 2, INK);

  // Arched windows / glasshouse panes
  const windowXs = W >= 190 ? [18, 78, 138] : [16, 70, 124];
  for (const wx of windowXs) {
    px(ctx, wx, 9, 36, floorY - 26, INK);
    px(ctx, wx + 2, 11, 32, floorY - 30, p.skyTop);
    px(ctx, wx + 2, floorY - 30, 32, 11, p.skyBot);

    // Stars & optional crescent moon in Grand Gala
    const tw = Math.floor((frame + wx) / 16) % 2;
    px(ctx, wx + 7, 17, 1, 1, tw ? '#FFF8D6' : '#9AA4D6');
    px(ctx, wx + 25, 20, 1, 1, tw ? '#9AA4D6' : '#FFF8D6');
    px(ctx, wx + 15, 27, 1, 1, '#FFF8D6');
    if (themeId === 'grand-gala' && wx === 78) {
      px(ctx, wx + 22, 14, 5, 5, '#FFF5C4');
      px(ctx, wx + 24, 14, 4, 4, p.skyTop);
    }

    // Window mullions
    px(ctx, wx + 17, 11, 2, floorY - 30, p.trim);
    px(ctx, wx + 2, 24, 32, 2, p.trim);

    // Stage-specific side architectural detail
    if (themeId === 'gilded-ballroom') {
      // Fluted golden Corinthian columns!
      px(ctx, wx - 6, 7, 7, floorY - 22, GOLD_DARK);
      px(ctx, wx - 5, 8, 5, floorY - 24, GOLD_MID);
      px(ctx, wx - 4, 8, 2, floorY - 24, GOLD_BRIGHT);
      px(ctx, wx + 35, 7, 7, floorY - 22, GOLD_DARK);
      px(ctx, wx + 36, 8, 5, floorY - 24, GOLD_MID);
    } else if (themeId === 'rose-conservatory') {
      // Climbing rose vines with pixel roses!
      px(ctx, wx - 3, 8, 4, floorY - 24, '#244F38');
      px(ctx, wx + 35, 8, 4, floorY - 24, '#244F38');
      drawPixelRose(ctx, wx - 1, 16, true);
      drawPixelRose(ctx, wx + 36, 28, false);
      drawPixelRose(ctx, wx - 1, 34, false);
    } else {
      // Velvet drapes
      px(ctx, wx - 4, 7, 7, floorY - 22, p.drape);
      px(ctx, wx + 33, 7, 7, floorY - 22, p.drape);
      px(ctx, wx - 2, 7, 2, floorY - 22, p.drapeHi);
      px(ctx, wx + 35, 7, 2, floorY - 22, p.drapeHi);
    }
  }

  // Card Parlor golden suit wall crests
  if (themeId === 'card-parlor') {
    for (const cx of [62, 126]) {
      px(ctx, cx, 18, 8, 10, GOLD_DARK);
      px(ctx, cx + 1, 19, 6, 8, '#26141A');
      px(ctx, cx + 3, 21, 2, 4, GOLD_BRIGHT);
      px(ctx, cx + 2, 22, 4, 2, GOLD_BRIGHT);
    }
  }

  // Chandelier(s)
  const flicker = Math.floor(frame / 9) % 2;
  const chandXs = themeId === 'grand-gala' ? [56, 136] : [Math.round(W / 2)];
  for (const cx of chandXs) {
    px(ctx, cx - 1, 0, 2, 6, GOLD_DARK);
    px(ctx, cx - 14, 6, 28, 3, GOLD_MID);
    px(ctx, cx - 9, 9, 18, 2, GOLD_BRIGHT);
    if (themeId === 'gilded-ballroom') {
      // Extra crystal drops!
      px(ctx, cx - 7, 11, 2, 3, '#E8F7FF');
      px(ctx, cx - 1, 11, 2, 4, '#FFFFFF');
      px(ctx, cx + 5, 11, 2, 3, '#E8F7FF');
    }
    for (const dx of [-11, -4, 4, 11]) {
      px(ctx, cx + dx - 1, 3, 2, 3, CREAM);
      px(ctx, cx + dx - 1, 1 - flicker, 2, 2, flicker ? '#FFF8C4' : GOLD_BRIGHT);
    }
  }

  // Polished checkerboard ballroom floor (3/4 perspective rows)
  const tileH = 9;
  for (let row = 0; floorY + row * tileH < H; row++) {
    const ty = floorY + row * tileH;
    const tileW = 14 + row * 2;
    for (let col = -1; col * tileW < W + tileW; col++) {
      const tx = col * tileW - (row % 2) * 3;
      const even = (row + col) % 2 === 0;
      px(ctx, tx, ty, tileW, tileH, even ? p.floorA : p.floorB);
    }
  }

  // Subtle floor runner / candlelight highlight
  const midX = Math.round(W / 2);
  px(ctx, midX - 48, floorY + 8, 96, H - floorY - 14, 'rgba(243, 207, 122, 0.05)');
}

/**
 * DETAILED 16-BIT BACKGROUND NOBLE COUPLES (Makes it feel like a bustling grand royal ball!)
 */
function drawDetailedNobleCouple(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cfg: {
    dress: string;
    dressShade: string;
    trim: string;
    coat: string;
    sash: string;
    hairLady: string;
    hairGent: string;
    skinLady: string;
    skinGent: string;
    hasTiara: boolean;
  },
  bob: number,
  scurrying: boolean,
  frame: number
) {
  const bx = Math.round(x);
  const by = Math.round(y + bob);
  const stepOff = scurrying ? (Math.floor(frame / 3) % 2 === 0 ? 2 : -2) : 0;

  // Floor shadow
  px(ctx, bx - 13, by + 27, 26, 2, 'rgba(10, 4, 9, 0.45)');

  // --- NOBLE LADY (Left of couple) ---
  const lx = bx - 7;
  // Layered ballgown with trim & bustle shading
  px(ctx, lx - 6, by + 15, 13, 12, INK);
  px(ctx, lx - 5, by + 16, 11, 10, cfg.dress);
  px(ctx, lx - 4, by + 18, 3, 8, cfg.dressShade);
  px(ctx, lx + 2, by + 18, 3, 8, cfg.dressShade);
  px(ctx, lx - 5, by + 24, 11, 2, cfg.trim); // lace hem
  // Bodice & puffed sleeves
  px(ctx, lx - 4, by + 10, 9, 6, INK);
  px(ctx, lx - 3, by + 11, 7, 5, cfg.dress);
  px(ctx, lx - 5, by + 11, 2, 3, cfg.trim);
  px(ctx, lx + 4, by + 11, 2, 3, cfg.trim);
  // Head & detailed updo
  px(ctx, lx - 3, by + 2, 7, 8, INK);
  px(ctx, lx - 2, by + 3, 5, 6, cfg.skinLady);
  px(ctx, lx - 3, by + 1, 7, 4, cfg.hairLady);
  px(ctx, lx - 2, by - 1, 5, 2, cfg.hairLady); // updo bun
  if (cfg.hasTiara) {
    px(ctx, lx - 1, by, 3, 1, GOLD_BRIGHT);
  }
  // Tiny eyes
  px(ctx, lx - 1, by + 6, 1, 1, INK);
  px(ctx, lx + 1, by + 6, 1, 1, INK);

  // --- NOBLE GENTLEMAN (Right of couple) ---
  const gx = bx + 6;
  // Trousers & boots
  px(ctx, gx - 3 + stepOff, by + 20, 3, 7, INK);
  px(ctx, gx + 1 - stepOff, by + 20, 3, 7, INK);
  px(ctx, gx - 2 + stepOff, by + 21, 2, 4, '#DDD2C8');
  px(ctx, gx + 1 - stepOff, by + 21, 2, 4, '#DDD2C8');
  // Tailcoat, gold sash & cravat
  px(ctx, gx - 4, by + 10, 9, 11, INK);
  px(ctx, gx - 3, by + 11, 7, 9, cfg.coat);
  px(ctx, gx - 2, by + 11, 2, 2, CREAM); // cravat
  px(ctx, gx - 2, by + 13, 5, 2, cfg.sash);
  px(ctx, gx - 4, by + 10, 2, 2, GOLD_BRIGHT);
  px(ctx, gx + 3, by + 10, 2, 2, GOLD_BRIGHT);
  // Head & hair
  px(ctx, gx - 3, by + 2, 7, 8, INK);
  px(ctx, gx - 2, by + 3, 5, 6, cfg.skinGent);
  px(ctx, gx - 3, by + 1, 7, 4, cfg.hairGent);
  px(ctx, gx - 1, by + 6, 1, 1, INK);
  px(ctx, gx + 1, by + 6, 1, 1, INK);

  // Joined waltzing hands between them
  px(ctx, bx - 2, by + 14, 5, 2, cfg.skinLady);
}

/**
 * DRAMATIC DBZ-STYLE CRISP PIXEL AURA (NO BLUR OR BLOOM!)
 * Level 1: Jagged flickering golden ki flames hugging the princess + rising energy sparks.
 * Level 2: HUGE over-the-top DBZ pixel pillar + crackling lightning + wind & roses whirlwind!
 */
function drawPrincessAuraBack(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  auraLevel: 0 | 1 | 2,
  frame: number
) {
  if (auraLevel === 0) return;
  const x = Math.round(cx);
  const footY = Math.round(topY + 40);

  if (auraLevel === 1) {
    // LEVEL 1: Crisp jagged DBZ golden flame aura hugging her silhouette!
    const flicker = frame % 4;
    for (let dy = 0; dy < 44; dy += 2) {
      const t = dy / 44; // 0 = top, 1 = feet
      const wave = Math.round(Math.sin(dy * 0.45 - frame * 0.45) * 2.5);
      const halfW = Math.round(8 + t * 11 + (flicker === dy % 4 ? 2 : 0));
      const y = footY - 42 + dy;
      // Outer crisp gold-amber jagged flame border
      px(ctx, x - halfW + wave, y, halfW * 2, 2, '#D49B38');
      // Bright yellow-gold flame body
      if (halfW > 3) {
        px(ctx, x - halfW + 2 + wave, y, (halfW - 2) * 2, 2, '#F7D97E');
      }
      // Hot ivory-white core
      if (halfW > 6) {
        px(ctx, x - halfW + 5 + wave, y, (halfW - 5) * 2, 2, '#FFFCE8');
      }
    }
    // Flame tips leaping above her head!
    for (let k = -2; k <= 2; k++) {
      const tipH = 4 + ((frame * 2 + Math.abs(k) * 5) % 9);
      px(ctx, x + k * 4 - 1, topY - tipH, 2, tipH + 4, k % 2 === 0 ? '#F7D97E' : '#FFFCE8');
    }
    // Blazing floor pixel ring
    px(ctx, x - 18, footY - 1, 36, 3, '#D49B38');
    px(ctx, x - 14, footY, 28, 2, '#FFFCE8');
    return;
  }

  // LEVEL 2: HUGE OVER-THE-TOP DBZ SUPER-HEIR PIXEL GLOW!
  // Massive roaring golden + rose-gold stepped pixel flame pillar!
  for (let dy = 0; dy < 66; dy += 2) {
    const t = dy / 66;
    const y = footY - 62 + dy;
    const jagged = Math.round(Math.sin(dy * 0.4 - frame * 0.65) * 4);
    const pulse = (frame + dy) % 6 < 3 ? 3 : 0;
    const outerHalf = Math.round(14 + t * 18 + pulse);

    // Outermost rose-gold energy flare
    px(ctx, x - outerHalf - 2 + jagged, y, (outerHalf + 2) * 2, 2, '#E07A9B');
    // Second tier blazing burnished gold
    px(ctx, x - outerHalf + jagged, y, outerHalf * 2, 2, '#D49B38');
    // Third tier radiant bright DBZ yellow-gold
    if (outerHalf > 5) {
      px(ctx, x - outerHalf + 4 + jagged, y, (outerHalf - 4) * 2, 2, '#F7D97E');
    }
    // Innermost blinding pixel-white core
    if (outerHalf > 10) {
      px(ctx, x - outerHalf + 9 + jagged, y, (outerHalf - 9) * 2, 2, '#FFFFFF');
    }
  }

  // Dramatic shooting flame spikes above the pillar
  for (let k = -4; k <= 4; k++) {
    const spikeH = 7 + ((frame * 3 + (k + 5) * 7) % 16);
    const sx = x + k * 5;
    px(ctx, sx - 1, footY - 60 - spikeH, 3, spikeH + 4, k % 2 === 0 ? '#F7D97E' : '#F2B8C9');
    px(ctx, sx, footY - 60 - spikeH + 2, 1, spikeH, '#FFFFFF');
  }

  // Floor crater energy shock-ring (crisp pixels)
  px(ctx, x - 34, footY - 2, 68, 4, '#E07A9B');
  px(ctx, x - 28, footY - 1, 56, 3, '#F7D97E');
  px(ctx, x - 20, footY, 40, 2, '#FFFFFF');

  // Back half of swirling pixel wind ribbons & roses behind the princess!
  for (let i = 0; i < 6; i++) {
    const angle = frame * 0.14 + (i * Math.PI) / 3;
    if (Math.sin(angle) < 0) {
      const orbitR = 26 + (i % 3) * 12;
      const rx = x + Math.cos(angle) * orbitR;
      const ry = topY + 34 - ((i * 9 + frame * 0.5) % 44);
      // Wind streak pixel arc
      px(ctx, rx - 5, ry, 10, 1, '#FFF6DA');
      px(ctx, rx - 3, ry + 1, 6, 1, '#F2B8C9');
      drawPixelRose(ctx, rx, ry - 1, false);
    }
  }
}

/**
 * Foreground pixel effects for DBZ Aura (rising ki sparks, lightning crackles, front roses & wind!)
 */
function drawPrincessAuraFront(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  auraLevel: 0 | 1 | 2,
  frame: number
) {
  if (auraLevel === 0) return;
  const x = Math.round(cx);

  // Rising vertical ki sparks
  const sparkCount = auraLevel === 2 ? 12 : 6;
  for (let s = 0; s < sparkCount; s++) {
    const seed = s * 17;
    const sx = x + ((seed % 34) - 17) * (auraLevel === 2 ? 1.5 : 1);
    const sy = topY + 40 - ((frame * (2 + (s % 2)) + seed * 3) % (auraLevel === 2 ? 64 : 44));
    px(ctx, sx, sy, 1, auraLevel === 2 ? 4 : 3, s % 2 === 0 ? '#FFFFFF' : '#F7D97E');
  }

  if (auraLevel === 2) {
    // Crisp stepped pixel lightning crackles snapping around her!
    if (frame % 6 < 3) {
      const side = frame % 12 < 6 ? -1 : 1;
      const lx = x + side * 20;
      const ly = topY + 4;
      px(ctx, lx, ly, 2, 4, '#FFFFFF');
      px(ctx, lx + side * 2, ly + 4, 2, 4, '#F7D97E');
      px(ctx, lx - side, ly + 8, 2, 5, '#FFFFFF');
      px(ctx, lx + side, ly + 13, 2, 4, '#F2B8C9');
    }

    // Front half of swirling whirlwind wind streaks & pixel roses orbiting in front of princess!
    for (let i = 0; i < 8; i++) {
      const angle = frame * 0.16 + (i * Math.PI) / 4;
      if (Math.sin(angle) >= 0) {
        const orbitR = 24 + (i % 3) * 14;
        const rx = x + Math.cos(angle) * orbitR;
        const ry = topY + 36 - ((i * 8 + frame * 0.65) % 46);
        // Sweeping crisp pixel wind ribbon
        px(ctx, rx - 7, ry, 14, 1, '#FFFFFF');
        px(ctx, rx - 5, ry + 1, 10, 1, '#F7D97E');
        px(ctx, rx - 2, ry + 2, 5, 1, '#F2B8C9');
        // Detailed swirling pixel rose!
        drawPixelRose(ctx, rx + 3, ry - 1, true);
      }
    }
  }
}

/**
 * REDESIGNED TITLE SCREEN ART (192x112) — "Show, Don't Tell":
 * - Left: Gleaming royal gold treasury chest on a crimson-carpeted royal dais.
 * - Center-Left: Customized Princess standing proudly in front of her fortune, radiating a dramatic
 *   crisp pixel math-aura crest (floating pixel ×, ÷, +, = sparks) and holding up a firm "stop" aura wave!
 * - Right: A comical queue of 3 smarmy princes—the front prince dramatically down on one knee holding out
 *   a giant sparkling diamond ring with floating hearts, while two rival princes crowd behind him!
 */
export function drawTitleScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  frame: number
) {
  const W = 192;
  const H = 112;

  // Grand candlelit royal palace hall backdrop
  drawStageBackdrop(ctx, W, H, 70, 'grand-gala', frame);

  // Crimson & gold royal dais carpet on the left side (her throne/fortune territory)
  px(ctx, 0, 74, 96, 38, '#5E1E36');
  px(ctx, 0, 74, 96, 3, GOLD_MID);
  px(ctx, 94, 74, 3, 38, GOLD_MID);
  px(ctx, 0, 77, 94, 2, '#852D4E');
  // Raised gilded step edge
  px(ctx, 0, 108, 96, 4, '#36101F');

  // Gleaming Royal Treasure Chest & Crowned Gold Coins behind her (the "Heir's Fortune"!)
  const chestX = 10;
  const chestY = 66;
  // Open treasure chest base
  px(ctx, chestX, chestY + 8, 28, 16, INK);
  px(ctx, chestX + 1, chestY + 9, 26, 14, '#703D22');
  px(ctx, chestX + 1, chestY + 13, 26, 2, GOLD_MID);
  px(ctx, chestX + 12, chestY + 11, 4, 5, GOLD_BRIGHT);
  px(ctx, chestX + 13, chestY + 13, 2, 2, INK);
  // Open chest lid angled back
  px(ctx, chestX - 1, chestY, 30, 9, INK);
  px(ctx, chestX, chestY + 1, 28, 7, '#8C4E2B');
  px(ctx, chestX, chestY + 2, 28, 2, GOLD_MID);
  // Overflowing pile of gold coins & gems!
  px(ctx, chestX + 3, chestY + 5, 22, 5, GOLD_MID);
  px(ctx, chestX + 5, chestY + 4, 18, 4, GOLD_BRIGHT);
  px(ctx, chestX + 8, chestY + 3, 12, 3, '#FFF8D6');
  px(ctx, chestX + 9, chestY + 6, 3, 2, '#E0567C'); // ruby
  px(ctx, chestX + 18, chestY + 5, 3, 2, '#6FE2FF'); // diamond
  // Spilled coins on dais floor
  px(ctx, chestX + 26, chestY + 22, 4, 2, GOLD_BRIGHT);
  px(ctx, chestX + 31, chestY + 24, 3, 2, GOLD_MID);
  px(ctx, chestX + 2, chestY + 24, 4, 2, GOLD_BRIGHT);
  if (Math.floor(frame / 10) % 2 === 0) {
    drawSparkle(ctx, chestX + 11, chestY + 2, '#FFFFFF', false);
    drawSparkle(ctx, chestX + 24, chestY + 6, GOLD_BRIGHT, false);
  } else {
    drawSparkle(ctx, chestX + 20, chestY + 1, '#FFFFFF', false);
    drawSparkle(ctx, chestX + 6, chestY + 6, GOLD_BRIGHT, false);
  }

  // Dramatic Princess Aura Back-Glow & crisp pixel math-force barrier pushing the suitors back!
  const pX = 64;
  const pY = 58;
  drawPrincessAuraBack(ctx, pX, pY, 1, frame);

  // Subtle curved golden pixel barrier arc between the princess and the kneeling suitor
  const waveShift = Math.floor(frame / 6) % 4;
  for (let i = -3; i <= 3; i++) {
    const wy = 78 + i * 6;
    const wx = 92 + Math.round((9 - i * i) * 0.65) + (waveShift > 1 ? 1 : 0);
    px(ctx, wx, wy, 2, 4, i % 2 === 0 ? GOLD_BRIGHT : ROSE_LIGHT);
    if (i === 0 || i === -2 || i === 2) {
      px(ctx, wx + 2, wy + 1, 1, 2, '#FFFFFF');
    }
  }

  // Floating crisp pixel math sparks around the princess (purely visual!)
  const floatA = Math.round(Math.sin(frame * 0.08) * 2);
  const floatB = Math.round(Math.cos(frame * 0.08) * 2);
  // Crisp pixel "×" spark
  px(ctx, 42, 40 + floatA, 2, 2, GOLD_BRIGHT);
  px(ctx, 46, 40 + floatA, 2, 2, GOLD_BRIGHT);
  px(ctx, 44, 42 + floatA, 2, 2, '#FFFFFF');
  px(ctx, 42, 44 + floatA, 2, 2, GOLD_BRIGHT);
  px(ctx, 46, 44 + floatA, 2, 2, GOLD_BRIGHT);
  // Crisp pixel "+" spark
  px(ctx, 84, 44 + floatB, 2, 6, ROSE_LIGHT);
  px(ctx, 82, 46 + floatB, 6, 2, ROSE_LIGHT);
  px(ctx, 84, 46 + floatB, 2, 2, '#FFFFFF');
  // Crisp pixel "=" spark
  px(ctx, 76, 34 - floatA, 6, 2, GOLD_BRIGHT);
  px(ctx, 76, 38 - floatA, 6, 2, GOLD_BRIGHT);

  // Hero Princess standing tall, fierce & confident on the dais guarding her fortune
  const pBob = Math.sin(frame * 0.09) > 0.35 ? -1 : 0;
  drawPrincessFront(ctx, pX, pY, appearance, {
    mood: 'fierce',
    bob: pBob,
    windHair: true,
    frame,
  });

  // RIGHT SIDE: Comical queue of 3 eager smarmy suitors trying to woo her!
  const suitor3: SuitorProfile = {
    id: 'title-s3',
    title: 'Duke',
    fullName: 'Duke Reginald',
    boast: '',
    coatColor: '#7B4A6D',
    coatShade: '#522C47',
    sashColor: GOLD_BRIGHT,
    hairColor: '#3D261C',
    skinTone: '#F1C6A8',
    skinShadow: '#CF9A79',
    hasMonocle: false,
    hasMustache: true,
  };
  const suitor2: SuitorProfile = {
    id: 'title-s2',
    title: 'Baron',
    fullName: 'Baron Barnaby',
    boast: '',
    coatColor: '#3F7A68',
    coatShade: '#255042',
    sashColor: ROSE_LIGHT,
    hairColor: '#8A3E2D',
    skinTone: '#D49A73',
    skinShadow: '#AE724B',
    hasMonocle: true,
    hasMustache: false,
  };

  // Back two queueing suitors peering eagerly over shoulders
  drawSuitorFront(ctx, 178, 56, suitor3, {
    pose: 'smarmy',
    bob: Math.sin(frame * 0.1 + 1.4) > 0.3 ? -1 : 0,
    frame,
  });
  drawSuitorFront(ctx, 154, 60, suitor2, {
    pose: 'smarmy',
    bob: Math.sin(frame * 0.1 + 0.6) > 0.3 ? -1 : 0,
    frame,
  });

  // Front Prince: DRAMATICALLY DOWN ON ONE KNEE presenting a giant sparkling ring!
  const kX = 122;
  const kY = 74;
  const kneelBob = Math.sin(frame * 0.1) > 0.4 ? -1 : 0;
  // Shadow
  px(ctx, kX - 11, kY + 26, 24, 4, 'rgba(14, 7, 13, 0.45)');
  // Kneeling legs (front knee up, back knee on floor)
  px(ctx, kX - 8, kY + 18, 7, 10, INK);
  px(ctx, kX - 7, kY + 19, 5, 8, '#FAF0E6');
  px(ctx, kX - 9, kY + 25, 7, 3, INK); // front boot
  px(ctx, kX + 1, kY + 22, 11, 6, INK);
  px(ctx, kX + 2, kY + 23, 8, 4, '#E8DCE2');
  px(ctx, kX + 10, kY + 23, 4, 5, INK); // back boot
  // Royal blue tailcoat torso leaning slightly forward toward princess
  px(ctx, kX - 7, kY + 4 + kneelBob, 15, 16, INK);
  px(ctx, kX - 6, kY + 5 + kneelBob, 13, 14, '#5674AD');
  px(ctx, kX + 2, kY + 5 + kneelBob, 5, 14, '#354C78');
  // Gold sash & epaulets
  px(ctx, kX - 5, kY + 6 + kneelBob, 3, 2, GOLD_BRIGHT);
  px(ctx, kX - 3, kY + 8 + kneelBob, 3, 2, GOLD_BRIGHT);
  px(ctx, kX - 1, kY + 10 + kneelBob, 3, 2, GOLD_BRIGHT);
  px(ctx, kX + 1, kY + 12 + kneelBob, 3, 2, GOLD_BRIGHT);
  px(ctx, kX - 8, kY + 4 + kneelBob, 4, 3, GOLD_BRIGHT);
  px(ctx, kX + 5, kY + 4 + kneelBob, 4, 3, GOLD_BRIGHT);
  // Smarmy head looking left toward the princess
  px(ctx, kX - 7, kY - 12 + kneelBob, 14, 16, INK);
  px(ctx, kX - 6, kY - 11 + kneelBob, 12, 14, '#FCE1D2');
  px(ctx, kX + 2, kY - 11 + kneelBob, 4, 14, '#DEB49D');
  // Swept golden hair + pompadour curl
  px(ctx, kX - 8, kY - 16 + kneelBob, 16, 7, INK);
  px(ctx, kX - 7, kY - 15 + kneelBob, 14, 5, '#DFB15B');
  px(ctx, kX - 9, kY - 14 + kneelBob, 4, 3, '#F7D97E');
  // Eyes & smug grin + monocle + handlebar mustache
  px(ctx, kX - 5, kY - 6 + kneelBob, 2, 2, INK);
  px(ctx, kX - 1, kY - 6 + kneelBob, 2, 2, INK);
  px(ctx, kX - 2, kY - 7 + kneelBob, 4, 4, GOLD_BRIGHT); // monocle rim
  px(ctx, kX - 1, kY - 6 + kneelBob, 2, 2, '#D9F4FF');
  px(ctx, kX - 5, kY - 2 + kneelBob, 6, 1, '#B3802E'); // smug mustache
  px(ctx, kX - 4, kY - 1 + kneelBob, 4, 1, '#A84E6F'); // grin
  // Outstretched arm holding velvet ring box + GIANT SPARKLING DIAMOND RING!
  px(ctx, kX - 16, kY + 7 + kneelBob, 10, 4, INK);
  px(ctx, kX - 15, kY + 8 + kneelBob, 9, 2, '#5674AD');
  px(ctx, kX - 18, kY + 7 + kneelBob, 3, 3, '#FCE1D2');
  // Velvet ring box
  px(ctx, kX - 22, kY + 4 + kneelBob, 7, 6, INK);
  px(ctx, kX - 21, kY + 5 + kneelBob, 5, 4, '#9E2A4B');
  // Sparkling ring sticking up
  px(ctx, kX - 20, kY + 1 + kneelBob, 4, 4, GOLD_BRIGHT);
  px(ctx, kX - 19, kY + 2 + kneelBob, 2, 2, '#9E2A4B');
  px(ctx, kX - 20, kY - 2 + kneelBob, 4, 3, '#7FE3FF');
  px(ctx, kX - 19, kY - 1 + kneelBob, 2, 1, '#FFFFFF');
  if (Math.floor(frame / 8) % 2 === 0) {
    drawSparkle(ctx, kX - 18, kY - 4 + kneelBob, '#FFFFFF', true);
  }

  // Animated pixel hearts floating up from the kneeling prince
  const heartLift = Math.floor(frame / 4) % 14;
  drawHeart(ctx, kX - 10, kY - 24 - Math.floor(heartLift * 0.4), '#E85D7A');
  drawHeart(ctx, kX + 12, kY - 18 - ((heartLift + 6) % 10), '#F2B8C9');
}

export interface DanceCanvasState {
  frame: number;
  themeId: StageThemeId;
  auraLevel: 0 | 1 | 2;
  scatterProgress: number; // 0 = all nobles dancing, 1 = scattered off left/right edges!
  phase: 'waltzing' | 'suitor-fleeing' | 'aura-autoskip' | 'mistake-flash';
  phaseProgress: number; // 0..1
}

const NOBLE_COUPLES = [
  {
    side: -1,
    baseX: 22,
    y: 44,
    ph: 0.0,
    cfg: {
      dress: '#D98CA8',
      dressShade: '#9C516D',
      trim: CREAM,
      coat: '#536A96',
      sash: GOLD_BRIGHT,
      hairLady: '#6B3E2E',
      hairGent: '#2A1D24',
      skinLady: '#F3C9AC',
      skinGent: '#FCE1D2',
      hasTiara: true,
    },
  },
  {
    side: -1,
    baseX: 54,
    y: 50,
    ph: 1.9,
    cfg: {
      dress: '#9AB8E8',
      dressShade: '#5C7DB3',
      trim: GOLD_BRIGHT,
      coat: '#4A7362',
      sash: ROSE_LIGHT,
      hairLady: '#DFB15B',
      hairGent: '#4A2E20',
      skinLady: '#FCE1D2',
      skinGent: '#D9A077',
      hasTiara: false,
    },
  },
  {
    side: -1,
    baseX: 34,
    y: 62,
    ph: 3.6,
    cfg: {
      dress: '#B59AD9',
      dressShade: '#795EA1',
      trim: CREAM,
      coat: '#7D425A',
      sash: GOLD_BRIGHT,
      hairLady: '#2B2030',
      hairGent: '#8C4339',
      skinLady: '#D9A077',
      skinGent: '#F3C9AC',
      hasTiara: true,
    },
  },
  {
    side: 1,
    baseX: 170,
    y: 44,
    ph: 1.1,
    cfg: {
      dress: '#95C4AE',
      dressShade: '#598C74',
      trim: GOLD_BRIGHT,
      coat: '#764B6B',
      sash: CREAM,
      hairLady: '#8C4339',
      hairGent: '#231926',
      skinLady: '#FCE1D2',
      skinGent: '#F1C6A8',
      hasTiara: true,
    },
  },
  {
    side: 1,
    baseX: 138,
    y: 50,
    ph: 2.7,
    cfg: {
      dress: '#F0C78A',
      dressShade: '#B88948',
      trim: CREAM,
      coat: '#8A485B',
      sash: GOLD_BRIGHT,
      hairLady: '#523024',
      hairGent: '#C79948',
      skinLady: '#B5774F',
      skinGent: '#FCE1D2',
      hasTiara: false,
    },
  },
  {
    side: 1,
    baseX: 158,
    y: 62,
    ph: 4.8,
    cfg: {
      dress: '#E68BA0',
      dressShade: '#AD536A',
      trim: GOLD_BRIGHT,
      coat: '#485A82',
      sash: ROSE_LIGHT,
      hairLady: '#DFB15B',
      hairGent: '#3D261C',
      skinLady: '#F3C9AC',
      skinGent: '#8B573B',
      hasTiara: true,
    },
  },
];

/**
 * GRAND 3/4-VIEW PIXEL BALLROOM DANCE SCENE (192x128)
 * - Stage-specific architecture
 * - 6 detailed noble couples (who quickly dance off to the left & right on Aura Level 2!)
 * - Dramatic DBZ-style crisp pixel Aura (Level 0, Level 1, Level 2 with wind & roses whirlwind!)
 */
export function drawDanceScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  suitor: SuitorProfile,
  state: DanceCanvasState
) {
  const W = 192;
  const H = 128;
  const { frame, themeId, auraLevel, scatterProgress, phase, phaseProgress } = state;

  drawStageBackdrop(ctx, W, H, 64, themeId, frame);

  // 6 Detailed Background Noble Couples (dance briskly off left/right when Level 2 Aura activates!)
  const t = frame * 0.06;
  const scurrying = scatterProgress > 0.02 && scatterProgress < 0.98;
  for (const couple of NOBLE_COUPLES) {
    const waltzDrift = Math.sin(t * 0.8 + couple.ph) * 4;
    const scatterOffset = couple.side * scatterProgress * 92;
    const bx = couple.baseX + waltzDrift + scatterOffset;
    const bob = scurrying
      ? Math.floor(frame / 3) % 2 === 0
        ? -2
        : 0
      : Math.sin(t * 1.6 + couple.ph) > 0.25
        ? -1
        : 0;
    if (bx > -22 && bx < W + 22) {
      drawDetailedNobleCouple(ctx, bx, couple.y, couple.cfg, bob, scurrying, frame);
    }
  }

  // Center Hero Couple
  const waltzSway = Math.sin(t * 1.1) * 7;
  const waltzBob = Math.abs(Math.sin(t * 2.2)) > 0.65 ? -2 : 0;
  const dressSway = Math.sin(t * 1.1) > 0.25 ? 1 : Math.sin(t * 1.1) < -0.25 ? -1 : 0;

  const princessX = 82 + (phase === 'waltzing' ? waltzSway : 0);
  const princessY = 74;

  let suitorX = princessX + 26;
  let suitorY = 74;
  let suitorPose: 'waltzing' | 'fleeing' | 'smarmy' = 'waltzing';
  let princessMood: 'confident' | 'happy' | 'annoyed' | 'fierce' =
    auraLevel === 2 ? 'fierce' : 'confident';

  if (phase === 'suitor-fleeing' || phase === 'aura-autoskip') {
    suitorPose = 'fleeing';
    princessMood = auraLevel === 2 ? 'fierce' : 'happy';
    const eased = phaseProgress * phaseProgress;
    suitorX = princessX + 28 + eased * 120;
    suitorY = 74 - Math.abs(Math.sin(phaseProgress * Math.PI * 5)) * 5;
  } else if (phase === 'mistake-flash') {
    suitorPose = 'smarmy';
    princessMood = 'annoyed';
    suitorX = princessX + 25;
  }

  // 1. Back layer of dramatic DBZ Pixel Aura (behind the princess)
  drawPrincessAuraBack(ctx, princessX, princessY, auraLevel, frame);

  // 2. Auto-skip golden whirlwind blast wave pushing the skipped suitor straight off!
  if (phase === 'aura-autoskip') {
    const waveR = 14 + phaseProgress * 84;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      px(
        ctx,
        princessX + Math.cos(a) * waveR,
        princessY + 20 + Math.sin(a) * waveR * 0.65,
        2,
        2,
        i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? GOLD_BRIGHT : ROSE_LIGHT
      );
    }
  }

  // 3. Princess & Suitor
  drawPrincessFront(ctx, princessX, princessY, appearance, {
    mood: princessMood,
    dancing: phase === 'waltzing',
    bob: phase === 'waltzing' ? waltzBob : -1,
    dressSway: phase === 'waltzing' ? dressSway : 0,
    windHair: auraLevel === 2,
    frame,
  });

  if (suitorX < W + 24) {
    drawSuitorFront(ctx, suitorX, suitorY, suitor, {
      pose: suitorPose,
      bob: phase === 'waltzing' ? waltzBob : 0,
      frame,
    });
  }

  // 4. Front layer of DBZ Pixel Aura (sparks, pixel lightning, swirling roses & wind streaks!)
  drawPrincessAuraFront(ctx, princessX, princessY, auraLevel, frame);

  if (phase === 'mistake-flash') {
    drawHeart(ctx, suitorX - 3, suitorY - 9, ROSE_MID);
  }
}

/**
 * 4-PANEL PIXEL ART INTRO CUTSCENE (176x104)
 */
export function drawIntroCutscenePanel(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  panelIndex: number,
  frame: number
) {
  const W = 176;
  const H = 104;

  px(ctx, 0, 0, W, H, '#251422');
  px(ctx, 0, 72, W, 32, '#351F30');
  px(ctx, 0, 71, W, 2, INK);

  if (panelIndex === 0) {
    px(ctx, 0, 0, W, 71, '#231320');
    px(ctx, 50, 8, 76, 63, '#341D2F');
    px(ctx, 50, 8, 76, 2, GOLD_MID);
    for (const cx of [12, 134]) {
      px(ctx, cx, 56, 30, 18, INK);
      px(ctx, cx + 2, 58, 26, 14, '#7E4A28');
      px(ctx, cx + 2, 62, 26, 3, GOLD_MID);
      px(ctx, cx + 5, 52, 20, 6, GOLD_BRIGHT);
      px(ctx, cx + 8, 49, 14, 4, GOLD_MID);
      if (Math.floor(frame / 12) % 2 === 0) {
        drawSparkle(ctx, cx + 14, 46, '#FFFFFF');
      }
    }
    drawPrincessFront(ctx, 88, 36, appearance, {
      mood: 'happy',
      bob: Math.sin(frame * 0.1) > 0 ? -1 : 0,
    });
  } else if (panelIndex === 1) {
    px(ctx, 0, 0, W, 71, '#291524');
    const king: SuitorProfile = {
      id: 'king',
      title: 'King',
      fullName: 'King',
      boast: '',
      coatColor: '#8B3A57',
      coatShade: '#5C2238',
      sashColor: GOLD_BRIGHT,
      hairColor: '#CFC6C0',
      skinTone: '#F3C9AC',
      skinShadow: '#D39E7E',
      hasMonocle: false,
      hasMustache: true,
    };
    drawSuitorFront(ctx, 46, 34, king, { pose: 'groom' });
    px(ctx, 41, 30, 10, 4, GOLD_BRIGHT);
    px(ctx, 42, 28, 2, 2, GOLD_BRIGHT);
    px(ctx, 45, 27, 2, 3, GOLD_BRIGHT);
    px(ctx, 48, 28, 2, 2, GOLD_BRIGHT);

    px(ctx, 72, 26, 32, 42, INK);
    px(ctx, 74, 28, 28, 38, CREAM);
    px(ctx, 70, 24, 36, 4, GOLD_MID);
    px(ctx, 70, 66, 36, 4, GOLD_MID);
    drawHeart(ctx, 84, 34, ROSE_DARK);
    px(ctx, 78, 44, 20, 2, INK);
    px(ctx, 78, 49, 16, 2, INK);
    px(ctx, 78, 54, 18, 2, GOLD_DARK);

    drawPrincessFront(
      ctx,
      130,
      34,
      {
        skinToneId: appearance.skinToneId,
        hairStyleId: 'hair-bun',
        hairColorId: 'hcol-chestnut',
        dressId: 'dress-plum',
        accessoryId: 'acc-starburst',
      },
      { mood: 'happy' }
    );
  } else if (panelIndex === 2) {
    drawStageBackdrop(ctx, W, H, 72, 'gilded-ballroom', frame);
    const lineup: SuitorProfile[] = [
      {
        id: 's1',
        title: 'Duke',
        fullName: '',
        boast: '',
        coatColor: '#4D6B9E',
        coatShade: '#31476E',
        sashColor: GOLD_BRIGHT,
        hairColor: '#C79948',
        skinTone: '#FCE1D2',
        skinShadow: '#DFB6A1',
        hasMonocle: true,
        hasMustache: false,
      },
      {
        id: 's2',
        title: 'Baron',
        fullName: '',
        boast: '',
        coatColor: '#3F7A68',
        coatShade: '#255042',
        sashColor: ROSE_LIGHT,
        hairColor: '#3D261C',
        skinTone: '#D49A73',
        skinShadow: '#AE724B',
        hasMonocle: false,
        hasMustache: true,
      },
      {
        id: 's3',
        title: 'Lord',
        fullName: '',
        boast: '',
        coatColor: '#7B4A6D',
        coatShade: '#522C47',
        sashColor: GOLD_BRIGHT,
        hairColor: '#231D29',
        skinTone: '#F1C6A8',
        skinShadow: '#CF9A79',
        hasMonocle: true,
        hasMustache: true,
      },
    ];
    lineup.forEach((s, i) => {
      const bob = Math.floor((frame + i * 7) / 14) % 2 === 0 ? 0 : -1;
      drawSuitorFront(ctx, 42 + i * 44, 34, s, { pose: 'smarmy', bob });
    });
  } else {
    px(ctx, 0, 0, W, 71, '#261322');
    drawPrincessAuraBack(ctx, 88, 32, 2, frame);
    drawPrincessFront(ctx, 88, 32, appearance, {
      mood: 'fierce',
      bob: Math.sin(frame * 0.14) > 0 ? -1 : 0,
      windHair: true,
      frame,
    });
    drawPrincessAuraFront(ctx, 88, 32, 2, frame);
  }
}

/**
 * ROYAL WEDDING DEFEAT SCREEN (192x116) — NO BRIDAL VEIL!
 */
export function drawWeddingScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  groom: SuitorProfile,
  frame: number
) {
  const W = 192;
  const H = 116;

  px(ctx, 0, 0, W, 78, '#281525');
  px(ctx, 0, 78, W, 38, '#361E31');
  px(ctx, 48, 14, 96, 66, '#3B2338');
  px(ctx, 64, 78, 64, 38, '#7A2E4B');
  px(ctx, 66, 78, 2, 38, GOLD_BRIGHT);
  px(ctx, 124, 78, 2, 38, GOLD_BRIGHT);

  px(ctx, 44, 12, 8, 68, GOLD_MID);
  px(ctx, 140, 12, 8, 68, GOLD_MID);
  px(ctx, 44, 10, 104, 8, GOLD_MID);
  px(ctx, 48, 12, 96, 4, GOLD_BRIGHT);

  for (let gx = 48; gx <= 140; gx += 10) {
    px(ctx, gx, 11, 5, 5, ROSE_DARK);
    px(ctx, gx + 1, 12, 2, 2, ROSE_LIGHT);
    px(ctx, gx + 5, 14, 4, 3, '#4E8F64');
  }

  const bellSwing = Math.sin(frame * 0.14) * 2;
  px(ctx, 91 + bellSwing, 20, 10, 9, GOLD_MID);
  px(ctx, 93 + bellSwing, 21, 6, 7, GOLD_BRIGHT);
  px(ctx, 94 + bellSwing, 29, 4, 2, GOLD_DARK);

  // Groom & Princess (NO bridal veil!)
  drawSuitorFront(ctx, 76, 44, groom, { pose: 'groom', bob: 0 });
  drawPrincessFront(ctx, 114, 44, appearance, {
    mood: 'amused',
    bouquet: true,
    bob: 0,
  });

  const heartBob = Math.round(Math.sin(frame * 0.12) * 2);
  drawHeart(ctx, 92, 36 + heartBob, ROSE_MID);

  for (let p = 0; p < 14; p++) {
    const pxPos = (p * 17 + frame * (p % 2 === 0 ? 0.45 : 0.3)) % W;
    const pyPos = (p * 23 + frame * 0.65) % H;
    px(ctx, pxPos, pyPos, 3, 2, p % 3 === 0 ? ROSE_LIGHT : p % 3 === 1 ? ROSE_MID : GOLD_BRIGHT);
  }
}

/**
 * WARDROBE LIVE PREVIEW (128x88)
 */
export function drawWardrobePreview(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  frame: number
) {
  const W = 128;
  const H = 88;
  px(ctx, 0, 0, W, H, '#21121E');

  px(ctx, 6, 6, 54, 76, GOLD_DARK);
  px(ctx, 8, 8, 50, 72, GOLD_BRIGHT);
  px(ctx, 11, 11, 44, 66, '#331E2F');
  px(ctx, 14, 14, 6, 2, 'rgba(255,255,255,0.22)');
  px(ctx, 14, 18, 3, 2, 'rgba(255,255,255,0.18)');

  const bob = Math.sin(frame * 0.08) > 0.35 ? -1 : 0;
  drawPrincessFront(ctx, 33, 25, appearance, { mood: 'confident', bob });

  px(ctx, 66, 8, 56, 72, INK);
  px(ctx, 68, 10, 52, 38, '#2B1826');
  px(ctx, 68, 48, 52, 30, '#2A1824');
  for (let c = 0; c < 4; c++) {
    px(ctx, 68 + c * 13, 48, 13, 15, c % 2 === 0 ? '#3B2432' : '#2A1824');
    px(ctx, 68 + c * 13, 63, 13, 15, c % 2 === 1 ? '#3B2432' : '#2A1824');
  }

  const danceSway = Math.sin(frame * 0.1) * 4;
  const dressSway = Math.sin(frame * 0.1) > 0.3 ? 1 : Math.sin(frame * 0.1) < -0.3 ? -1 : 0;
  drawPrincessFront(ctx, 94 + danceSway, 28, appearance, {
    mood: 'happy',
    dancing: true,
    bob: Math.abs(Math.sin(frame * 0.2)) > 0.65 ? -1 : 0,
    dressSway,
  });

  if (Math.floor(frame / 14) % 2 === 0) {
    drawSparkle(ctx, 112, 22, GOLD_BRIGHT);
    drawSparkle(ctx, 76, 30, ROSE_LIGHT);
  }
}

/**
 * SUITOR DIALOGUE PORTRAIT (36x36)
 */
export function drawSuitorPortrait(
  ctx: CanvasRenderingContext2D,
  suitor: SuitorProfile,
  mood: 'smug' | 'flustered' | 'triumphant',
  frame: number
) {
  const W = 36;
  const H = 36;
  px(ctx, 0, 0, W, H, '#241321');
  px(ctx, 1, 1, W - 2, H - 2, '#352031');

  px(ctx, 6, 26, 24, 10, INK);
  px(ctx, 7, 27, 22, 9, suitor.coatColor);
  px(ctx, 12, 27, 6, 9, suitor.sashColor);

  px(ctx, 10, 9, 16, 17, INK);
  px(ctx, 11, 10, 14, 15, suitor.skinTone);
  px(ctx, 11, 22, 14, 3, suitor.skinShadow);

  px(ctx, 9, 5, 18, 7, INK);
  px(ctx, 10, 6, 16, 6, suitor.hairColor);
  px(ctx, 12, 4, 11, 3, suitor.hairColor);

  if (mood === 'flustered') {
    px(ctx, 13, 14, 3, 3, '#FFFFFF');
    px(ctx, 20, 14, 3, 3, '#FFFFFF');
    px(ctx, 14, 15, 1, 1, INK);
    px(ctx, 21, 15, 1, 1, INK);
    px(ctx, 16, 20, 4, 3, INK);
    px(ctx, 25, 11 + (Math.floor(frame / 8) % 2), 2, 4, '#7CC6F2');
  } else {
    px(ctx, 13, 13, 3, 1, INK);
    px(ctx, 20, 12, 3, 1, INK);
    px(ctx, 14, 15, 2, 2, INK);
    px(ctx, 20, 15, 2, 2, INK);
    if (suitor.hasMonocle) {
      px(ctx, 19, 14, 4, 4, GOLD_BRIGHT);
      px(ctx, 20, 15, 2, 2, '#D7F1FA');
      px(ctx, 20, 15, 1, 1, INK);
    }
    if (suitor.hasMustache) {
      px(ctx, 13, 19, 10, 1, suitor.hairColor);
    }
    px(ctx, 15, 21, 6, 1, INK);
    px(ctx, 16, 21, 4, 1, '#FFFFFF');
    if (mood === 'triumphant') {
      drawSparkle(ctx, 6, 8, GOLD_MID);
      drawSparkle(ctx, 30, 10, GOLD_BRIGHT);
    }
  }
}

/**
 * FORTUNE SECURED VICTORY SCENE (192x112):
 * Customized Princess celebrating amidst absurd, unmistakable pixel-art symbols of immense wealth:
 * - Grand illuminated mansion estate in the twilight background
 * - Framed fine art masterpieces on gilded easels
 * - Majestic white royal horse on the left
 * - Gleaming ruby-red sports car + sparkling holographic graded sports cards!
 * - Towering piles of gold coins & jewels
 * - A magnificent pyramid of royal toilet paper rolls on the right!
 */
export function drawVictoryWealthScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  frame: number
) {
  const W = 192;
  const H = 112;

  // Starry twilight velvet sky behind her grand estate
  px(ctx, 0, 0, W, 62, '#1A1026');
  px(ctx, 0, 0, W, 24, '#130B1D');
  const stars = [
    [12, 8], [34, 14], [58, 6], [88, 12], [118, 7], [148, 15], [176, 9], [164, 24], [22, 26],
  ];
  stars.forEach(([sx, sy], i) => {
    const twinkle = Math.floor(frame / 14 + i) % 3 === 0;
    px(ctx, sx, sy, 1, 1, twinkle ? GOLD_BRIGHT : '#F2D8E6');
  });

  // 1. GRAND ROYAL MANSION ESTATE (Background center-left to center-right)
  px(ctx, 42, 24, 108, 40, '#2C1B33');
  px(ctx, 40, 22, 112, 4, '#472B52');
  // Central gabled roof & turrets
  px(ctx, 74, 10, 44, 14, '#3A2242');
  px(ctx, 84, 4, 24, 8, '#4E2F59');
  px(ctx, 95, 1, 2, 4, GOLD_BRIGHT); // spire
  // Left & right palace towers
  px(ctx, 42, 12, 16, 12, '#3D2547');
  px(ctx, 45, 7, 10, 5, '#5E3466');
  px(ctx, 134, 12, 16, 12, '#3D2547');
  px(ctx, 137, 7, 10, 5, '#5E3466');
  // Warm glowing golden mansion windows
  for (let wx = 47; wx <= 141; wx += 11) {
    if (wx > 84 && wx < 104) continue;
    px(ctx, wx, 29, 5, 8, GOLD_BRIGHT);
    px(ctx, wx + 2, 29, 1, 8, '#3D2547');
    px(ctx, wx, 42, 5, 8, '#F5C469');
  }
  // Grand arched mansion doorway
  px(ctx, 88, 34, 16, 26, '#1A0F18');
  px(ctx, 90, 36, 12, 24, GOLD_MID);
  px(ctx, 92, 38, 8, 22, '#FFE8A3');

  // Opulent marble terrace floor
  px(ctx, 0, 60, W, 52, '#382135');
  px(ctx, 0, 60, W, 2, GOLD_MID);
  for (let gx = 0; gx < W; gx += 16) {
    px(ctx, gx, 62, 1, 50, '#2A1727');
  }

  // 2. FRAMED FINE ART MASTERPIECE ON AN EASEL (Mid-left, x=8..36)
  // Easel legs
  px(ctx, 14, 52, 2, 22, '#6B3E26');
  px(ctx, 28, 52, 2, 22, '#6B3E26');
  // Ornate gold frame
  px(ctx, 9, 30, 26, 24, INK);
  px(ctx, 10, 31, 24, 22, GOLD_BRIGHT);
  px(ctx, 12, 33, 20, 18, '#263B63'); // starry masterpiece canvas
  px(ctx, 14, 36, 6, 4, '#F7D97E'); // moon swirl
  px(ctx, 13, 44, 18, 7, '#3E6B5C'); // painted hills
  px(ctx, 24, 37, 4, 8, '#D98AA5'); // tiny Mona-Lisa-like portrait figure
  px(ctx, 25, 35, 2, 2, '#FCE1D2');

  // 3. MAJESTIC WHITE ROYAL HORSE (Left-Midground, x=34..68)
  const horseBob = Math.floor(frame / 18) % 2;
  const hx = 40;
  const hy = 52 + horseBob;
  // Legs
  px(ctx, hx + 2, hy + 14, 3, 12, INK);
  px(ctx, hx + 3, hy + 14, 2, 11, '#E8E0E5');
  px(ctx, hx + 8, hy + 14, 3, 12, INK);
  px(ctx, hx + 9, hy + 14, 2, 11, '#FAF5F8');
  px(ctx, hx + 18, hy + 14, 3, 12, INK);
  px(ctx, hx + 19, hy + 14, 2, 11, '#E8E0E5');
  px(ctx, hx + 23, hy + 14, 3, 12, INK);
  px(ctx, hx + 24, hy + 14, 2, 11, '#FAF5F8');
  // Body & royal rose saddle blanket
  px(ctx, hx + 1, hy + 4, 26, 12, INK);
  px(ctx, hx + 2, hy + 5, 24, 10, '#FFFFFF');
  px(ctx, hx + 2, hy + 12, 24, 3, '#E0D5DC');
  px(ctx, hx + 9, hy + 5, 10, 7, '#A83256'); // velvet saddle
  px(ctx, hx + 9, hy + 11, 10, 1, GOLD_BRIGHT);
  // Flowing tail
  px(ctx, hx - 3, hy + 6, 4, 10, '#E8DFD5');
  px(ctx, hx - 2, hy + 8, 2, 9, '#FFFFFF');
  // Proud neck, head & golden mane
  px(ctx, hx + 21, hy - 6, 8, 12, INK);
  px(ctx, hx + 22, hy - 5, 6, 11, '#FFFFFF');
  px(ctx, hx + 26, hy - 6, 8, 6, INK);
  px(ctx, hx + 26, hy - 5, 7, 4, '#FFFFFF');
  px(ctx, hx + 28, hy - 4, 1, 1, INK); // eye
  px(ctx, hx + 20, hy - 5, 3, 10, GOLD_BRIGHT); // golden mane
  px(ctx, hx + 24, hy - 9, 2, 3, '#FFFFFF'); // ear

  // 4. SLEEK RUBY-RED PIXEL SPORTS CAR (Mid-Right, x=132..182, y=62..78)
  const cx = 134;
  const cy = 62;
  // Car body
  px(ctx, cx + 10, cy, 24, 7, INK);
  px(ctx, cx + 11, cy + 1, 22, 6, '#D92B4B'); // sleek roof
  px(ctx, cx + 13, cy + 2, 8, 4, '#9AE6FF'); // windshield
  px(ctx, cx + 23, cy + 2, 7, 4, '#7CC6F2'); // side window
  px(ctx, cx + 1, cy + 6, 44, 9, INK);
  px(ctx, cx + 2, cy + 7, 42, 7, '#E63956'); // red chassis
  px(ctx, cx + 2, cy + 10, 42, 2, GOLD_BRIGHT); // gold racing stripe!
  px(ctx, cx + 2, cy + 7, 4, 3, '#FFF6B8'); // glowing headlight
  px(ctx, cx + 41, cy + 4, 5, 3, '#A81E38'); // rear spoiler!
  // Chrome wheels
  px(ctx, cx + 7, cy + 12, 8, 7, INK);
  px(ctx, cx + 9, cy + 14, 4, 3, '#DCE3EB');
  px(ctx, cx + 31, cy + 12, 8, 7, INK);
  px(ctx, cx + 33, cy + 14, 4, 3, '#DCE3EB');

  // 5. TOWERING PYRAMID OF PRISTINE ROYAL TOILET PAPER ROLLS! (Foreground Right, x=148..188)
  const drawTPRoll = (tx: number, ty: number) => {
    px(ctx, tx, ty, 10, 9, INK);
    px(ctx, tx + 1, ty + 1, 8, 7, '#FFFFFF');
    px(ctx, tx + 1, ty + 6, 8, 2, '#E2DCE6');
    // Top ellipse + cardboard tube hole!
    px(ctx, tx + 2, ty + 1, 6, 2, '#EAE4EE');
    px(ctx, tx + 4, ty + 1, 2, 2, '#8F6A56');
    // Loose sheet flap
    px(ctx, tx + 8, ty + 3, 2, 5, '#F5F0F7');
  };
  // Base row of 3 rolls
  drawTPRoll(152, 95);
  drawTPRoll(162, 95);
  drawTPRoll(172, 95);
  // Second row of 2 rolls
  drawTPRoll(157, 87);
  drawTPRoll(167, 87);
  // Crowned top roll!
  drawTPRoll(162, 79);

  // 6. SPARKLING GRADED RARE SPORTS CARDS SLABS! (Foreground Left, x=6..40)
  const drawRareSportsCard = (rx: number, ry: number, bg: string, jersey: string) => {
    px(ctx, rx, ry, 14, 19, INK);
    px(ctx, rx + 1, ry + 1, 12, 17, '#DDF6FF'); // acrylic PSA-style grading case
    px(ctx, rx + 2, ry + 2, 10, 3, '#C43C54'); // red "GEM MT 10" top label
    px(ctx, rx + 4, ry + 3, 6, 1, '#FFFFFF');
    px(ctx, rx + 2, ry + 6, 10, 11, bg); // holographic card art
    // Tiny pixel athlete silhouette with jersey + ball
    px(ctx, rx + 5, ry + 8, 3, 3, '#F1C6A8');
    px(ctx, rx + 4, ry + 11, 5, 4, jersey);
    px(ctx, rx + 9, ry + 10, 2, 2, GOLD_BRIGHT);
    // Shimmer diagonal
    if (Math.floor(frame / 9) % 2 === 0) {
      px(ctx, rx + 3, ry + 7, 2, 1, '#FFFFFF');
      px(ctx, rx + 8, ry + 14, 2, 1, '#FFFFFF');
    }
  };
  drawRareSportsCard(8, 84, '#2A4D8F', GOLD_BRIGHT);
  drawRareSportsCard(23, 88, '#5E2A6E', '#68D391');

  // 7. GIANT SPARKLING PILES OF GOLD COINS & JEWELS (Surrounding her left & right!)
  const drawGoldMound = (gx: number, gy: number, w: number) => {
    px(ctx, gx, gy + 6, w, 12, GOLD_DARK);
    px(ctx, gx + 2, gy + 3, w - 4, 13, GOLD_MID);
    px(ctx, gx + 5, gy, w - 10, 12, GOLD_BRIGHT);
    px(ctx, gx + 8, gy + 2, w - 16, 4, '#FFF8D6');
    // Scattered gems embedded in the gold pile
    px(ctx, gx + 6, gy + 8, 3, 2, '#E0567C');
    px(ctx, gx + Math.floor(w * 0.6), gy + 5, 3, 2, '#6FE2FF');
    px(ctx, gx + Math.floor(w * 0.4), gy + 11, 3, 2, '#5CE68A');
  };
  drawGoldMound(36, 92, 42);
  drawGoldMound(112, 92, 40);

  // 8. CENTER HERO: CUSTOMIZED PRINCESS CELEBRATING TRIUMPHANTLY!
  const pX = 96;
  const pY = 58;
  drawPrincessAuraBack(ctx, pX, pY, 1, frame);
  drawPrincessFront(ctx, pX, pY, appearance, {
    mood: 'happy',
    bob: Math.sin(frame * 0.14) > 0 ? -2 : 0,
    frame,
  });

  // Animated gold & jewel sparkles across her entire empire of wealth
  const sparkSpots = [
    [18, 32], [54, 48], [96, 42], [148, 60], [167, 76], [52, 92], [128, 92], [16, 82],
  ];
  sparkSpots.forEach(([sx, sy], i) => {
    if (Math.floor(frame / 8 + i) % 2 === 0) {
      drawSparkle(ctx, sx, sy, i % 2 === 0 ? '#FFFFFF' : GOLD_BRIGHT, i % 3 === 0);
    }
  });
}
