import type {
  AccessoryOption,
  LuxuryThemeId,
  PrincessAppearance,
  StageThemeId,
  SuitorProfile,
} from './types';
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
  } else if (hairStyle.id === 'hair-afro') {
    px(ctx, x - 12, y - 1 + hairLift, 24, 17, INK);
    px(ctx, x - 11, y + hairLift, 22, 15, hairColor.shadow);
    px(ctx, x - 10, y + 1 + hairLift, 20, 13, hairColor.base);
    px(ctx, x - 8, y + 1 + hairLift, 4, 3, hairColor.highlight);
    px(ctx, x + 4, y + 2 + hairLift, 4, 3, hairColor.highlight);
    px(ctx, x - 2, y - 1 + hairLift, 5, 2, hairColor.highlight);
  } else if (hairStyle.id === 'hair-bob') {
    px(ctx, x - 9, y + 4 + hairLift, 18, 12, INK);
    px(ctx, x - 8, y + 5 + hairLift, 16, 10, hairColor.base);
    px(ctx, x - 8, y + 13 + hairLift, 16, 2, hairColor.shadow);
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
  } else if (hairStyle.id === 'hair-ponytail') {
    px(ctx, x - 4, y - 2 + hairLift, 8, 5, INK);
    px(ctx, x - 3, y - 1 + hairLift, 6, 4, hairColor.base);
    px(ctx, x + 4, y + 1 + hairLift, 7, 17, INK);
    px(ctx, x + 5, y + 2 + hairLift, 5, 15, hairColor.base);
    px(ctx, x + 6, y + 4 + hairLift, 2, 10, hairColor.highlight);
    px(ctx, x + 3, y + 1 + hairLift, 3, 2, dress.accent);
  } else if (hairStyle.id === 'hair-twinbuns') {
    px(ctx, x - 12, y + 1 + hairLift, 6, 6, INK);
    px(ctx, x - 11, y + 2 + hairLift, 4, 4, hairColor.base);
    px(ctx, x - 10, y + 2 + hairLift, 2, 2, hairColor.highlight);
    px(ctx, x + 6, y + 1 + hairLift, 6, 6, INK);
    px(ctx, x + 7, y + 2 + hairLift, 4, 4, hairColor.base);
    px(ctx, x + 8, y + 2 + hairLift, 2, 2, hairColor.highlight);
  } else if (hairStyle.id === 'hair-locs') {
    px(ctx, x - 11, y + 4 + hairLift, 22, 21, INK);
    for (let lx = -10; lx <= 8; lx += 3) {
      px(ctx, x + lx, y + 5 + hairLift, 2, 19, lx % 2 === 0 ? hairColor.base : hairColor.shadow);
      px(ctx, x + lx, y + 22 + hairLift, 2, 2, GOLD_BRIGHT);
    }
  } else if (hairStyle.id === 'hair-cascade') {
    px(ctx, x - 12, y + 5 + hairLift, 24, 26, INK);
    px(ctx, x - 11, y + 6 + hairLift, 22, 24, hairColor.shadow);
    px(ctx, x - 10, y + 6 + hairLift, 20, 22, hairColor.base);
    px(ctx, x - 8, y + 10 + hairLift, 3, 16, hairColor.highlight);
    px(ctx, x + 5, y + 10 + hairLift, 3, 16, hairColor.highlight);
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

  // Accessory (All 12 headwear & jewelry options!)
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
  } else if (accessory.id === 'acc-roses') {
    px(ctx, x - 6, y + 2, 12, 2, accessory.accent);
    px(ctx, x - 5, y + 1, 3, 3, accessory.color);
    px(ctx, x - 1, y, 3, 3, accessory.color);
    px(ctx, x + 3, y + 1, 3, 3, accessory.color);
    px(ctx, x, y + 1, 1, 1, '#FFF0F5');
  } else if (accessory.id === 'acc-beret') {
    px(ctx, x - 8, y, 15, 5, INK);
    px(ctx, x - 7, y + 1, 13, 3, accessory.color);
    px(ctx, x - 5, y, 9, 2, accessory.color);
    px(ctx, x + 3, y + 2, 2, 2, accessory.accent);
  } else if (accessory.id === 'acc-butterfly') {
    // Twin gilded butterfly hairpins
    px(ctx, x - 7, y + 1, 4, 3, accessory.color);
    px(ctx, x - 6, y + 2, 2, 1, accessory.accent);
    px(ctx, x + 3, y + 1, 4, 3, accessory.color);
    px(ctx, x + 4, y + 2, 2, 1, accessory.accent);
  } else if (accessory.id === 'acc-fascinator') {
    px(ctx, x + 1, y, 7, 4, INK);
    px(ctx, x + 2, y + 1, 5, 2, accessory.color);
    px(ctx, x + 4, y - 3, 3, 4, accessory.accent);
    px(ctx, x + 6, y - 4, 2, 2, '#FFFFFF');
  } else if (accessory.id === 'acc-cat-ears') {
    px(ctx, x - 6, y - 2, 4, 5, INK);
    px(ctx, x - 5, y - 1, 2, 3, accessory.color);
    px(ctx, x - 5, y, 1, 2, accessory.accent);
    px(ctx, x + 2, y - 2, 4, 5, INK);
    px(ctx, x + 3, y - 1, 2, 3, accessory.color);
    px(ctx, x + 4, y, 1, 2, accessory.accent);
  } else if (accessory.id === 'acc-tophat') {
    px(ctx, x - 7, y + 1, 14, 2, INK);
    px(ctx, x - 5, y - 5, 10, 6, INK);
    px(ctx, x - 4, y - 4, 8, 5, accessory.color);
    px(ctx, x - 4, y, 8, 1, accessory.accent);
  } else if (accessory.id === 'acc-starburst') {
    px(ctx, x - 6, y + 1, 12, 3, INK);
    px(ctx, x - 5, y + 2, 10, 2, accessory.color);
    px(ctx, x - 4, y, 2, 2, accessory.color);
    px(ctx, x - 1, y - 1, 2, 3, accessory.color);
    px(ctx, x + 2, y, 2, 2, accessory.color);
    px(ctx, x - 1, y + 2, 2, 1, accessory.accent);
  } else if (accessory.id === 'acc-halo') {
    px(ctx, x - 6, y - 2, 12, 2, accessory.accent);
    px(ctx, x - 5, y - 3, 10, 1, accessory.color);
    px(ctx, x - 1, y - 5, 2, 2, GOLD_BRIGHT);
  }

  if (opts.bouquet) {
    px(ctx, x - 4, y + 23, 8, 5, '#4A8E62');
    px(ctx, x - 3, y + 22, 3, 3, ROSE_DARK);
    px(ctx, x + 1, y + 22, 3, 3, '#FFF4E8');
    px(ctx, x - 1, y + 24, 3, 2, ROSE_MID);
  }
}

/**
 * 24x24 PIXEL PREVIEW ICON FOR EACH WARDROBE ACCESSORY / HEADGEAR ITEM
 * Shows the actual pixel-art clothing/headgear silhouette instead of color dots!
 */
export function drawAccessoryIcon(ctx: CanvasRenderingContext2D, accessory: AccessoryOption) {
  px(ctx, 0, 0, 24, 24, '#1B0E18');
  px(ctx, 1, 1, 22, 22, '#281524');

  const c = accessory.color;
  const a = accessory.accent;

  if (accessory.id === 'acc-tiara') {
    px(ctx, 3, 14, 18, 4, INK);
    px(ctx, 4, 15, 16, 2, c);
    px(ctx, 6, 11, 3, 4, c);
    px(ctx, 10, 8, 4, 7, c);
    px(ctx, 15, 11, 3, 4, c);
    px(ctx, 11, 11, 2, 2, a);
    px(ctx, 7, 13, 1, 1, a);
    px(ctx, 16, 13, 1, 1, a);
  } else if (accessory.id === 'acc-ribbon') {
    px(ctx, 3, 8, 7, 8, INK);
    px(ctx, 14, 8, 7, 8, INK);
    px(ctx, 4, 9, 6, 6, c);
    px(ctx, 14, 9, 6, 6, c);
    px(ctx, 9, 10, 6, 4, INK);
    px(ctx, 10, 11, 4, 2, a);
    px(ctx, 8, 14, 3, 5, c);
    px(ctx, 13, 14, 3, 5, c);
  } else if (accessory.id === 'acc-glasses') {
    px(ctx, 2, 8, 9, 8, INK);
    px(ctx, 13, 8, 9, 8, INK);
    px(ctx, 3, 9, 7, 6, c);
    px(ctx, 14, 9, 7, 6, c);
    px(ctx, 4, 10, 5, 4, a);
    px(ctx, 15, 10, 5, 4, a);
    px(ctx, 5, 11, 2, 1, '#FFFFFF');
    px(ctx, 16, 11, 2, 1, '#FFFFFF');
    px(ctx, 10, 11, 4, 2, c);
  } else if (accessory.id === 'acc-pearls') {
    px(ctx, 5, 14, 14, 2, a);
    for (const dx of [6, 9, 12, 15]) {
      px(ctx, dx, 16, 1, 4, a);
    }
    px(ctx, 5, 10, 4, 4, c);
    px(ctx, 10, 8, 4, 4, c);
    px(ctx, 15, 10, 4, 4, c);
    px(ctx, 11, 9, 1, 1, '#FFFFFF');
  } else if (accessory.id === 'acc-roses') {
    px(ctx, 3, 12, 18, 3, a);
    px(ctx, 4, 9, 5, 5, c);
    px(ctx, 10, 7, 5, 5, c);
    px(ctx, 15, 9, 5, 5, c);
    px(ctx, 5, 10, 2, 2, '#FF9EBB');
    px(ctx, 11, 8, 2, 2, '#FF9EBB');
    px(ctx, 16, 10, 2, 2, '#FF9EBB');
  } else if (accessory.id === 'acc-beret') {
    px(ctx, 3, 9, 18, 8, INK);
    px(ctx, 4, 10, 16, 6, c);
    px(ctx, 6, 8, 12, 3, c);
    px(ctx, 11, 6, 2, 2, c);
    px(ctx, 15, 12, 3, 3, a);
  } else if (accessory.id === 'acc-butterfly') {
    px(ctx, 4, 7, 6, 6, c);
    px(ctx, 14, 7, 6, 6, c);
    px(ctx, 5, 13, 5, 5, c);
    px(ctx, 14, 13, 5, 5, c);
    px(ctx, 11, 8, 2, 9, a);
    px(ctx, 6, 9, 2, 2, '#FFFFFF');
    px(ctx, 16, 9, 2, 2, '#FFFFFF');
  } else if (accessory.id === 'acc-fascinator') {
    px(ctx, 5, 13, 14, 5, INK);
    px(ctx, 6, 14, 12, 3, c);
    px(ctx, 12, 6, 5, 8, a);
    px(ctx, 15, 4, 4, 4, '#FFFFFF');
    px(ctx, 8, 12, 4, 3, a);
  } else if (accessory.id === 'acc-cat-ears') {
    px(ctx, 4, 14, 16, 3, c);
    px(ctx, 4, 7, 6, 8, INK);
    px(ctx, 5, 8, 4, 6, c);
    px(ctx, 6, 10, 2, 3, a);
    px(ctx, 14, 7, 6, 8, INK);
    px(ctx, 15, 8, 4, 6, c);
    px(ctx, 16, 10, 2, 3, a);
  } else if (accessory.id === 'acc-tophat') {
    px(ctx, 3, 16, 18, 3, INK);
    px(ctx, 4, 17, 16, 1, c);
    px(ctx, 6, 6, 12, 11, INK);
    px(ctx, 7, 7, 10, 9, c);
    px(ctx, 7, 14, 10, 2, a);
  } else if (accessory.id === 'acc-starburst') {
    px(ctx, 3, 14, 18, 4, INK);
    px(ctx, 4, 15, 16, 2, c);
    px(ctx, 5, 9, 3, 6, c);
    px(ctx, 10, 5, 4, 10, c);
    px(ctx, 16, 9, 3, 6, c);
    px(ctx, 11, 11, 2, 3, a);
    drawSparkle(ctx, 12, 5, '#FFFFFF');
  } else {
    // acc-halo
    px(ctx, 4, 11, 16, 4, a);
    px(ctx, 6, 12, 12, 2, '#281524');
    px(ctx, 5, 10, 14, 1, c);
    drawSparkle(ctx, 12, 7, GOLD_BRIGHT, true);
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

  // Princess standing tall & composed on the dais guarding her fortune (NO aura on menu screen!)
  const pX = 64;
  const pY = 58;

  const pBob = Math.sin(frame * 0.09) > 0.35 ? -1 : 0;
  drawPrincessFront(ctx, pX, pY, appearance, {
    mood: 'confident',
    bob: pBob,
    windHair: false,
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

// Metallic 24k Gold Palette & Helpers for unmistakable gleaming bullion ingots & coins
const GOLD_SPEC = '#FFFBE0';
const GOLD_24K = '#FFE135';
const GOLD_FACE = '#F0AE19';
const GOLD_SIDE = '#B8720C';
const GOLD_DEEP = '#6E3E05';

function drawGoldBar(ctx: CanvasRenderingContext2D, x: number, y: number, w = 16, h = 7) {
  // Crisp dark outline trapezoidal ingot silhouette
  px(ctx, x + 2, y, w - 4, 1, INK);
  px(ctx, x + 1, y + 1, w - 2, h - 2, INK);
  px(ctx, x, y + h - 2, w, 2, INK);

  // Gleaming sloped top face (bright 24k yellow-gold + white specular ridge)
  px(ctx, x + 2, y + 1, w - 4, 2, GOLD_24K);
  px(ctx, x + 3, y + 1, Math.max(2, w - 8), 1, GOLD_SPEC);

  // Sloped angled front face (warm metallic amber-gold + embossed glint)
  px(ctx, x + 1, y + 3, w - 2, Math.max(1, h - 4), GOLD_FACE);
  // Diagonal metallic sheen across the ingot
  px(ctx, x + 4, y + 2, 2, 1, GOLD_SPEC);
  px(ctx, x + 3, y + 3, 2, Math.max(1, h - 5), GOLD_24K);
  // Right shaded bevel + deep base shadow
  px(ctx, x + w - 4, y + 2, 2, Math.max(1, h - 3), GOLD_SIDE);
  px(ctx, x + 1, y + h - 2, w - 2, 1, GOLD_DEEP);
}

function drawGoldCoin(ctx: CanvasRenderingContext2D, x: number, y: number) {
  px(ctx, x + 1, y, 3, 1, INK);
  px(ctx, x, y + 1, 5, 2, INK);
  px(ctx, x + 1, y + 3, 3, 1, INK);
  px(ctx, x + 1, y + 1, 3, 2, GOLD_24K);
  px(ctx, x + 1, y + 1, 2, 1, GOLD_SPEC);
  px(ctx, x + 2, y + 2, 2, 1, GOLD_FACE);
}

function drawGoldPyramid(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  baseY: number,
  rows: number,
  barW = 15,
  barH = 7
) {
  for (let r = 0; r < rows; r++) {
    const count = rows - r;
    const rowY = baseY - r * (barH - 1);
    const startX = baseX + Math.round((r * (barW - 1)) / 2);
    for (let c = 0; c < count; c++) {
      drawGoldBar(ctx, startX + c * (barW - 1), rowY, barW, barH);
    }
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

  if (panelIndex === 0) {
    // Panel 1: Luminous Royal Treasury Hall (bright sapphire stained-glass, cream marble, crimson rug & gleaming 24k gold!)
    px(ctx, 0, 0, W, 72, '#2B4A6E'); // royal sapphire-blue fresco wall
    // Wainscoting & marble paneling
    px(ctx, 0, 50, W, 22, '#DFD2C5');
    px(ctx, 0, 49, W, 2, GOLD_24K);
    px(ctx, 0, 51, W, 1, GOLD_SIDE);
    for (let pxCol = 0; pxCol < W; pxCol += 22) {
      px(ctx, pxCol + 2, 54, 18, 14, '#CBBAA9');
      px(ctx, pxCol + 3, 55, 16, 12, '#E9DDD1');
    }

    // Two tall arched stained-glass palace windows with bright sky light
    for (const wx of [18, 130]) {
      px(ctx, wx - 2, 8, 32, 38, GOLD_SIDE);
      px(ctx, wx - 1, 9, 30, 36, GOLD_24K);
      px(ctx, wx, 10, 28, 34, '#6EC5F5');
      px(ctx, wx + 2, 12, 24, 18, '#B6E6FF');
      // Window mullions & stained-glass rosette
      px(ctx, wx + 13, 10, 2, 34, GOLD_SIDE);
      px(ctx, wx, 24, 28, 2, GOLD_SIDE);
      px(ctx, wx + 10, 14, 8, 8, '#F6C65B');
      px(ctx, wx + 12, 16, 4, 4, '#FFFBE0');
    }

    // Grand central ivory arch with crimson velvet drapes framing the princess
    px(ctx, 56, 4, 64, 68, '#EDE2D6');
    px(ctx, 58, 6, 60, 66, '#C8B6A6');
    px(ctx, 62, 10, 52, 62, '#1E3554');
    // Royal crimson velvet drapes on left and right of arch
    px(ctx, 62, 10, 10, 56, '#8F2243');
    px(ctx, 64, 10, 4, 54, '#B9355D');
    px(ctx, 71, 10, 1, 56, GOLD_24K);
    px(ctx, 104, 10, 10, 56, '#8F2243');
    px(ctx, 108, 10, 4, 54, '#B9355D');
    px(ctx, 104, 10, 1, 56, GOLD_24K);
    // Warm sunlit skylight strip inside arch
    px(ctx, 74, 12, 28, 34, '#4C8EC4');
    px(ctx, 78, 15, 20, 22, '#9AD7FA');

    // Polished cream & rose-marble checkered floor
    px(ctx, 0, 71, W, 2, INK);
    for (let fy = 73; fy < H; fy += 8) {
      for (let fx = 0; fx < W; fx += 12) {
        const even = (Math.floor(fx / 12) + Math.floor((fy - 73) / 8)) % 2 === 0;
        px(ctx, fx, fy, 12, 8, even ? '#EFE4D8' : '#C9B1BE');
      }
    }
    // Royal crimson carpet runner with 24k gold trim
    px(ctx, 60, 73, 56, 31, '#8D2345');
    px(ctx, 62, 73, 2, 31, GOLD_24K);
    px(ctx, 112, 73, 2, 31, GOLD_24K);

    // Left & Right overflowing treasure chests + unmistakable stacked 24k gold bullion bars & coins!
    for (const cx of [8, 134]) {
      // Ornate open treasure chest behind gold stacks
      px(ctx, cx + 2, 54, 30, 19, INK);
      px(ctx, cx + 3, 55, 28, 17, '#7A3E1D');
      px(ctx, cx + 3, 61, 28, 3, GOLD_FACE);
      px(ctx, cx + 3, 61, 28, 1, GOLD_24K);
      px(ctx, cx + 15, 59, 4, 6, GOLD_24K);
      px(ctx, cx + 16, 61, 2, 2, INK);
      // Overflowing 24k gold coins & jewels spilling from lid
      drawGoldCoin(ctx, cx + 5, 51);
      drawGoldCoin(ctx, cx + 10, 49);
      drawGoldCoin(ctx, cx + 15, 48);
      drawGoldCoin(ctx, cx + 20, 49);
      drawGoldCoin(ctx, cx + 24, 51);
      drawGoldCoin(ctx, cx + 8, 52);
      drawGoldCoin(ctx, cx + 18, 52);
      px(ctx, cx + 13, 51, 3, 2, '#FF3E75'); // ruby
      px(ctx, cx + 21, 52, 3, 2, '#5EE6FF'); // diamond
    }

    // Gleaming stacked 3D 24k Gold Bullion Pyramids on the marble floor!
    drawGoldPyramid(ctx, 8, 86, 3, 14, 7);
    drawGoldPyramid(ctx, 126, 86, 3, 14, 7);
    // Scattered stamped 24k coins in foreground
    drawGoldCoin(ctx, 48, 90);
    drawGoldCoin(ctx, 53, 94);
    drawGoldCoin(ctx, 120, 91);
    drawGoldCoin(ctx, 115, 95);

    // Princess standing happily amidst her dazzling treasury
    drawPrincessFront(ctx, 88, 36, appearance, {
      mood: 'happy',
      bob: Math.sin(frame * 0.1) > 0 ? -1 : 0,
    });

    // Animated metallic glints on the gold bars & coins
    const glintSpots = [
      [18, 72],
      [34, 80],
      [138, 72],
      [152, 82],
      [22, 47],
      [148, 47],
    ];
    glintSpots.forEach(([sx, sy], i) => {
      if (Math.floor(frame / 8 + i) % 2 === 0) {
        drawSparkle(ctx, sx, sy, '#FFFFFF', i % 2 === 0);
      }
    });
  } else if (panelIndex === 1) {
    // Panel 2: Bright Aristocratic Royal Salon (emerald/teal paneling, sunlit sky windows, cream marble & chandelier)
    px(ctx, 0, 0, W, 72, '#2B5B63'); // rich emerald-teal royal wallpaper
    // Delicate vertical wallpaper stripes
    for (let sx = 0; sx < W; sx += 8) {
      px(ctx, sx, 0, 3, 52, '#346B73');
    }
    // Ivory & gold dado rail / wainscoting
    px(ctx, 0, 50, W, 22, '#E8DDD0');
    px(ctx, 0, 49, W, 2, GOLD_24K);
    px(ctx, 0, 51, W, 1, GOLD_SIDE);
    for (let wx = 4; wx < W; wx += 22) {
      px(ctx, wx, 54, 18, 14, '#D5C6B6');
      px(ctx, wx + 1, 55, 16, 12, '#F2E8DC');
    }

    // Two bright arched daylight palace windows behind King & Queen
    for (const wx of [12, 134]) {
      px(ctx, wx - 2, 8, 32, 38, '#F2E8DC');
      px(ctx, wx, 10, 28, 34, '#79C9F5');
      px(ctx, wx + 2, 12, 24, 16, '#C4ECFF');
      px(ctx, wx + 13, 10, 2, 34, '#F2E8DC');
      px(ctx, wx, 25, 28, 2, '#F2E8DC');
      // Crimson velvet window curtains
      px(ctx, wx - 2, 8, 6, 38, '#962848');
      px(ctx, wx + 26, 8, 6, 38, '#962848');
      px(ctx, wx - 2, 7, 34, 4, GOLD_24K);
    }

    // Gilded chandelier hanging in center top
    px(ctx, 87, 0, 2, 9, GOLD_SIDE);
    px(ctx, 76, 9, 24, 2, GOLD_24K);
    px(ctx, 80, 11, 16, 2, GOLD_FACE);
    for (const cx of [77, 87, 97]) {
      px(ctx, cx, 6, 2, 3, '#FFFBE0');
      if ((frame + cx) % 10 < 7) px(ctx, cx, 4, 2, 2, GOLD_24K);
    }

    // Warm cream & sky-slate checkered marble floor + royal blue carpet
    px(ctx, 0, 71, W, 2, INK);
    for (let fy = 73; fy < H; fy += 8) {
      for (let fx = 0; fx < W; fx += 12) {
        const even = (Math.floor(fx / 12) + Math.floor((fy - 73) / 8)) % 2 === 0;
        px(ctx, fx, fy, 12, 8, even ? '#F0E6D8' : '#C5CFD4');
      }
    }
    px(ctx, 26, 77, 124, 22, '#2B4C7E');
    px(ctx, 28, 79, 120, 18, '#3B64A1');
    px(ctx, 27, 78, 122, 1, GOLD_24K);
    px(ctx, 27, 97, 122, 1, GOLD_24K);

    // King (left)
    const king: SuitorProfile = {
      id: 'king',
      title: 'King',
      fullName: 'King',
      boast: '',
      coatColor: '#8B3A57',
      coatShade: '#5C2238',
      sashColor: GOLD_24K,
      hairColor: '#CFC6C0',
      skinTone: '#F3C9AC',
      skinShadow: '#D39E7E',
      hasMonocle: false,
      hasMustache: true,
    };
    drawSuitorFront(ctx, 44, 34, king, { pose: 'groom' });
    px(ctx, 39, 30, 10, 4, GOLD_24K);
    px(ctx, 40, 28, 2, 2, GOLD_24K);
    px(ctx, 43, 27, 2, 3, GOLD_24K);
    px(ctx, 46, 28, 2, 2, GOLD_24K);

    // Royal Matchmaking Scroll in center
    px(ctx, 72, 26, 32, 42, INK);
    px(ctx, 74, 28, 28, 38, CREAM);
    px(ctx, 70, 24, 36, 4, GOLD_FACE);
    px(ctx, 71, 24, 34, 1, GOLD_24K);
    px(ctx, 70, 66, 36, 4, GOLD_FACE);
    px(ctx, 71, 66, 34, 1, GOLD_24K);
    drawHeart(ctx, 84, 34, ROSE_DARK);
    px(ctx, 78, 44, 20, 2, INK);
    px(ctx, 78, 49, 16, 2, INK);
    px(ctx, 78, 54, 18, 2, GOLD_SIDE);

    // Queen (right)
    drawPrincessFront(
      ctx,
      132,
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
    // Panel 4: NO aura — confident princess standing tall while a flustered prince flees mid-sprint!
    drawStageBackdrop(ctx, W, H, 72, 'tea-parlor', frame);
    drawPrincessFront(ctx, 56, 36, appearance, {
      mood: 'amused',
      bob: Math.sin(frame * 0.1) > 0.3 ? -1 : 0,
      windHair: false,
      frame,
    });
    // Speed lines behind the fleeing prince
    const dashShift = frame % 6;
    px(ctx, 94 - dashShift, 48, 12, 2, GOLD_BRIGHT);
    px(ctx, 90 - dashShift, 56, 16, 2, ROSE_LIGHT);
    px(ctx, 96 - dashShift, 64, 10, 2, '#FFFFFF');

    const fleeingPrince: SuitorProfile = {
      id: 'intro-flee',
      title: 'Duke',
      fullName: 'Duke Percy',
      boast: '',
      coatColor: '#4D6B9E',
      coatShade: '#31476E',
      sashColor: GOLD_BRIGHT,
      hairColor: '#C79948',
      skinTone: '#FCE1D2',
      skinShadow: '#DFB6A1',
      hasMonocle: true,
      hasMustache: true,
    };
    const fleeX = 128 + Math.round(Math.sin(frame * 0.22) * 5);
    const fleeBob = Math.floor(frame / 4) % 2 === 0 ? -3 : 0;
    drawSuitorFront(ctx, fleeX, 38, fleeingPrince, {
      pose: 'fleeing',
      bob: fleeBob,
      frame,
    });
  }
}

/**
 * ROYAL WEDDING DEFEAT SCREEN (192x116) — NO BRIDAL VEIL, NO AURA!
 * Features a multi-tier royal wedding cake and watching wedding guests in the pews.
 */
export function drawWeddingScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  groom: SuitorProfile,
  frame: number
) {
  const W = 192;
  const H = 116;

  // Sunlit Royal Garden Sky
  px(ctx, 0, 0, W, 20, '#72BFE5');
  px(ctx, 0, 20, W, 20, '#9AD4F0');
  px(ctx, 0, 40, W, 24, '#CBEAF8');

  // Soft drifting garden clouds
  const cloudDrift = Math.floor(frame * 0.08) % (W + 44);
  for (const [cx0, cy0, cw] of [
    [16, 10, 26],
    [122, 8, 30],
    [168, 16, 20],
  ]) {
    const cx = ((cx0 + cloudDrift) % (W + 40)) - 20;
    px(ctx, cx, cy0, cw, 5, '#F5FBFF');
    px(ctx, cx + 4, cy0 - 2, cw - 8, 3, '#FFFFFF');
    px(ctx, cx + 2, cy0 + 4, cw - 4, 2, '#D8EEFA');
  }

  // Distant rolling garden hills
  for (let x = 0; x < W; x += 2) {
    const hFar = Math.round(Math.sin(x * 0.032) * 5 + 48);
    px(ctx, x, hFar, 2, 66 - hFar, '#5C9668');
    const hNear = Math.round(Math.cos(x * 0.045 + 1.1) * 4 + 54);
    px(ctx, x, hNear, 2, 66 - hNear, '#427D4E');
  }

  // Lush garden trees, cypresses & flowering rose hedges framing left and right
  const drawGardenTree = (tx: number, ty: number, r: number, dark: string, mid: string, hi: string) => {
    px(ctx, tx - 2, ty + r - 2, 4, 14, '#593A27');
    px(ctx, tx - r, ty, r * 2, r + 3, dark);
    px(ctx, tx - r + 2, ty - 3, r * 2 - 4, r + 3, mid);
    px(ctx, tx - r + 4, ty - 4, Math.max(4, r - 2), Math.max(4, r - 3), hi);
  };
  drawGardenTree(10, 32, 13, '#235232', '#347345', '#52995E');
  drawGardenTree(28, 38, 11, '#1F4A2D', '#2F6B3F', '#4A8E56');
  drawGardenTree(182, 32, 13, '#235232', '#347345', '#52995E');
  drawGardenTree(164, 38, 11, '#1F4A2D', '#2F6B3F', '#4A8E56');

  // Sculpted garden rose hedges along the back lawn
  px(ctx, 0, 52, W, 14, '#2A5E39');
  px(ctx, 0, 50, W, 4, '#3B7D4B');
  for (let hx = 4; hx < W; hx += 12) {
    px(ctx, hx, 53 + (hx % 3), 3, 2, hx % 24 === 0 ? '#FFF2F6' : ROSE_LIGHT);
    px(ctx, hx + 6, 57, 2, 2, ROSE_MID);
  }

  // Sunlit emerald garden lawn & central stone/crimson wedding aisle
  px(ctx, 0, 64, W, 52, '#3D7E4A');
  px(ctx, 0, 64, W, 2, '#539B5E');
  for (let gy = 70; gy < H; gy += 8) {
    for (let gx = 4; gx < W; gx += 18) {
      px(ctx, gx + (gy % 6), gy, 4, 1, '#4C9358');
    }
  }
  // Stone garden aisle with royal crimson runner
  px(ctx, 64, 65, 64, 51, '#E6DDD2');
  px(ctx, 68, 65, 56, 51, '#8C2B4B');
  px(ctx, 70, 65, 2, 51, GOLD_24K);
  px(ctx, 120, 65, 2, 51, GOLD_24K);

  // Grand Curved Stone & Ivy Floral Garden Wedding Arch framing the couple!
  const archLeft = 48;
  const archRight = 144;
  // Left & right ivory garden stone columns
  px(ctx, archLeft - 4, 28, 9, 44, INK);
  px(ctx, archLeft - 3, 28, 7, 43, '#EAE0D5');
  px(ctx, archLeft - 3, 28, 2, 43, '#FFF9F2');
  px(ctx, archLeft + 2, 28, 2, 43, '#C4B6A8');
  px(ctx, archLeft - 5, 68, 11, 4, '#D9CEC2');

  px(ctx, archRight - 5, 28, 9, 44, INK);
  px(ctx, archRight - 4, 28, 7, 43, '#EAE0D5');
  px(ctx, archRight - 4, 28, 2, 43, '#FFF9F2');
  px(ctx, archRight + 1, 28, 2, 43, '#C4B6A8');
  px(ctx, archRight - 6, 68, 11, 4, '#D9CEC2');

  // True curved semi-elliptical stone & floral garden arch top
  const archCx = 96;
  const archCy = 30;
  for (let angle = 0; angle <= 180; angle += 4) {
    const rad = (angle * Math.PI) / 180;
    const ax = Math.round(archCx - Math.cos(rad) * 48);
    const ay = Math.round(archCy - Math.sin(rad) * 21);
    px(ctx, ax - 3, ay - 3, 7, 7, '#295C37');
    px(ctx, ax - 2, ay - 2, 5, 5, '#EAE0D5');
    px(ctx, ax - 2, ay - 3, 5, 2, '#438A53');
  }
  // Climbing ivy & blooming garden rose clusters up both pillars and across the arch!
  for (let iy = 32; iy <= 64; iy += 7) {
    const sway = iy % 14 === 0 ? 1 : -1;
    px(ctx, archLeft - 3 + sway, iy, 5, 4, '#327042');
    px(ctx, archLeft - 2 + sway, iy + 1, 3, 2, iy % 14 === 0 ? ROSE_LIGHT : ROSE_MID);
    px(ctx, archRight - 2 - sway, iy, 5, 4, '#327042');
    px(ctx, archRight - 1 - sway, iy + 1, 3, 2, iy % 14 === 0 ? '#FFF5F8' : ROSE_LIGHT);
  }
  for (let angle = 10; angle <= 170; angle += 16) {
    const rad = (angle * Math.PI) / 180;
    const fx = Math.round(archCx - Math.cos(rad) * 48);
    const fy = Math.round(archCy - Math.sin(rad) * 21);
    px(ctx, fx - 3, fy - 2, 6, 4, '#387D49');
    px(ctx, fx - 2, fy - 2, 4, 3, angle % 32 === 10 ? ROSE_DARK : ROSE_MID);
    px(ctx, fx - 1, fy - 1, 2, 2, angle % 32 === 10 ? ROSE_LIGHT : '#FFF5F8');
  }

  // Swinging golden wedding bell hanging from the center of the garden arch
  const bellSwing = Math.sin(frame * 0.14) * 2;
  px(ctx, 95, 11, 2, 6, GOLD_SIDE);
  px(ctx, 91 + bellSwing, 16, 10, 9, GOLD_FACE);
  px(ctx, 93 + bellSwing, 17, 6, 7, GOLD_24K);
  px(ctx, 94 + bellSwing, 25, 4, 2, GOLD_SIDE);

  // Groom & Princess under the floral garden arch (NO bridal veil, NO aura!)
  drawSuitorFront(ctx, 78, 39, groom, { pose: 'groom', bob: 0 });
  drawPrincessFront(ctx, 114, 39, appearance, {
    mood: 'amused',
    bouquet: true,
    bob: 0,
  });

  const heartBob = Math.round(Math.sin(frame * 0.12) * 2);
  drawHeart(ctx, 92, 31 + heartBob, ROSE_MID);

  // FULL-SIZE WATCHING GARDEN WEDDING SPECTATORS (same head & torso scale as Princess & Groom!)
  const drawGuest = (
    gx: number,
    gy: number,
    coat: string,
    coatShade: string,
    hair: string,
    skin: string,
    hatColor: string | null,
    idx: number,
    lookRight: boolean
  ) => {
    const cheerBob = Math.floor((frame + idx * 7) / 14) % 2 === 0 ? 0 : -1;
    const y = gy + cheerBob;
    const eyeShift = lookRight ? 1 : -1;

    // Full-scale shoulders & formal coat/gown (18px wide, matching main characters)
    px(ctx, gx - 9, y + 13, 18, 22, INK);
    px(ctx, gx - 8, y + 14, 16, 20, coat);
    px(ctx, gx - 8, y + 14, 3, 20, coatShade);
    px(ctx, gx + 5, y + 14, 3, 20, coatShade);
    // Crisp shirt collar & bowtie / pearl necklace accent
    px(ctx, gx - 3, y + 14, 6, 4, CREAM);
    px(ctx, gx - 1, y + 16, 2, 2, hatColor ?? GOLD_24K);

    // Neck
    px(ctx, gx - 2, y + 11, 4, 3, skin);

    // Full-scale Head (14x11 — exact same size as Princess & Groom!)
    px(ctx, gx - 7, y + 1, 14, 11, INK);
    px(ctx, gx - 6, y + 2, 12, 9, skin);
    // Styled hair framing head
    px(ctx, gx - 8, y, 16, 5, INK);
    px(ctx, gx - 7, y + 1, 14, 4, hair);
    px(ctx, gx - 7, y + 4, 2, 5, hair);
    px(ctx, gx + 5, y + 4, 2, 5, hair);
    // Expressive eyes looking toward the couple + warm smile & rosy cheeks
    px(ctx, gx - 4 + eyeShift, y + 6, 2, 2, INK);
    px(ctx, gx + 2 + eyeShift, y + 6, 2, 2, INK);
    px(ctx, gx - 4 + eyeShift, y + 6, 1, 1, '#FFFFFF');
    px(ctx, gx + 2 + eyeShift, y + 6, 1, 1, '#FFFFFF');
    px(ctx, gx - 5, y + 8, 2, 1, ROSE_LIGHT);
    px(ctx, gx + 3, y + 8, 2, 1, ROSE_LIGHT);
    px(ctx, gx - 2, y + 9, 4, 1, '#9E4D5E');

    // Optional royal garden sun hat / fascinator
    if (hatColor) {
      px(ctx, gx - 9, y - 1, 18, 2, INK);
      px(ctx, gx - 8, y - 1, 16, 2, hatColor);
      px(ctx, gx - 5, y - 4, 10, 3, INK);
      px(ctx, gx - 4, y - 3, 8, 2, hatColor);
      px(ctx, gx + 1, y - 3, 3, 2, ROSE_MID);
    }
  };

  // Back row — Left full-size spectators (3 guests standing behind front row)
  drawGuest(12, 62, '#4C6B9E', '#354D75', '#3A231B', '#F1C6A8', null, 0, true);
  drawGuest(32, 62, '#9E3E68', '#75294B', '#C79948', '#FCE1D2', '#F7C6D9', 1, true);
  drawGuest(52, 62, '#3D7A62', '#295745', '#261E2B', '#8B573B', null, 2, true);

  // Back row — Right full-size spectators (3 guests standing behind cake & right aisle)
  drawGuest(140, 62, '#587854', '#3D573A', '#C79948', '#FCE1D2', null, 3, false);
  drawGuest(160, 62, '#B34D6E', '#82324D', '#231D29', '#D49A73', '#C9E7FF', 4, false);
  drawGuest(180, 62, '#4B5B91', '#34406B', '#6D5C54', '#F1C6A8', null, 5, false);

  // Front row — Left full-size spectators (4 guests shoulder-to-shoulder in foreground)
  drawGuest(8, 84, '#7A4C8A', '#563363', '#8A3E2D', '#D49A73', '#FCE39C', 6, true);
  drawGuest(26, 85, '#3B5C8C', '#284066', '#CFC6C0', '#FCE1D2', null, 7, true);
  drawGuest(44, 84, '#C45B7A', '#943D58', '#3D261C', '#F1C6A8', ROSE_LIGHT, 8, true);
  drawGuest(60, 86, '#2F6F6D', '#1E4D4B', '#1E1A24', '#8B573B', null, 9, true);

  // Front row — Right full-size spectator beside the aisle next to the wedding cake
  drawGuest(134, 86, '#8E3B5C', '#63263F', '#3A231B', '#F1C6A8', '#F5D88C', 10, false);

  // Grand 3-Tier Frosted Royal Wedding Cake on a Gilded Garden Table (Right Foreground)
  const cakeX = 152;
  const cakeBaseY = 104;
  px(ctx, cakeX - 3, cakeBaseY, 34, 12, INK);
  px(ctx, cakeX - 2, cakeBaseY + 1, 32, 10, '#FAF0E6');
  px(ctx, cakeX - 2, cakeBaseY + 2, 32, 2, ROSE_LIGHT);
  px(ctx, cakeX + 2, cakeBaseY - 2, 24, 3, GOLD_FACE);
  px(ctx, cakeX + 4, cakeBaseY - 2, 20, 1, GOLD_24K);
  // Bottom Tier
  px(ctx, cakeX + 2, cakeBaseY - 11, 24, 9, INK);
  px(ctx, cakeX + 3, cakeBaseY - 10, 22, 7, '#FFFDF7');
  px(ctx, cakeX + 3, cakeBaseY - 5, 22, 2, ROSE_LIGHT);
  px(ctx, cakeX + 3, cakeBaseY - 10, 22, 2, '#F7DCE5');
  for (let rx = cakeX + 5; rx <= cakeX + 21; rx += 5) {
    px(ctx, rx, cakeBaseY - 7, 2, 2, ROSE_DARK);
  }
  // Middle Tier
  px(ctx, cakeX + 5, cakeBaseY - 19, 18, 8, INK);
  px(ctx, cakeX + 6, cakeBaseY - 18, 16, 6, '#FFFDF7');
  px(ctx, cakeX + 6, cakeBaseY - 14, 16, 2, GOLD_24K);
  px(ctx, cakeX + 8, cakeBaseY - 16, 2, 2, ROSE_MID);
  px(ctx, cakeX + 13, cakeBaseY - 16, 2, 2, ROSE_MID);
  px(ctx, cakeX + 18, cakeBaseY - 16, 2, 2, ROSE_MID);
  // Top Tier
  px(ctx, cakeX + 8, cakeBaseY - 26, 12, 7, INK);
  px(ctx, cakeX + 9, cakeBaseY - 25, 10, 5, '#FFFDF7');
  px(ctx, cakeX + 9, cakeBaseY - 22, 10, 2, ROSE_LIGHT);
  // Tiny golden crown/heart cake topper
  px(ctx, cakeX + 12, cakeBaseY - 30, 4, 4, GOLD_24K);
  px(ctx, cakeX + 13, cakeBaseY - 31, 2, 2, ROSE_DARK);
  if (Math.floor(frame / 10) % 2 === 0) {
    drawSparkle(ctx, cakeX + 6, cakeBaseY - 26, '#FFFFFF', false);
    drawSparkle(ctx, cakeX + 23, cakeBaseY - 16, GOLD_24K, false);
  }

  // Falling garden rose petals
  for (let p = 0; p < 16; p++) {
    const pxPos = (p * 15 + frame * (p % 2 === 0 ? 0.45 : 0.3)) % W;
    const pyPos = (p * 21 + frame * 0.65) % H;
    px(ctx, pxPos, pyPos, 3, 2, p % 3 === 0 ? '#FFF5F8' : p % 3 === 1 ? ROSE_LIGHT : ROSE_MID);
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
 * 7 DISTINCT LUXURY VICTORY SCENES (192x112) — NO AURA ON PRINCESS!
 * Each scene showcases ONE signature symbol of her untouched royal fortune:
 * gold | horses | jewels | cars | mansion | jets | toilet-paper
 */
export function drawLuxuryVictoryScene(
  ctx: CanvasRenderingContext2D,
  appearance: PrincessAppearance,
  luxuryTheme: LuxuryThemeId,
  frame: number
) {
  const W = 192;
  const H = 112;
  const pBob = Math.sin(frame * 0.12) > 0.25 ? -1 : 0;

  if (luxuryTheme === 'gold') {
    // ROYAL TREASURY CHAMBER: Vaulted stone treasury with giant vault door & true depth perspective!
    px(ctx, 0, 0, W, 62, '#20192E'); // deep vaulted stone ceiling/wall
    // Stone ashlar masonry blocks across the treasury wall
    for (let by = 2; by < 60; by += 8) {
      const offset = (by / 8) % 2 === 0 ? 0 : 8;
      for (let bx = -offset; bx < W; bx += 16) {
        px(ctx, bx, by, 15, 7, '#2B223D');
        px(ctx, bx, by, 15, 1, '#3A2F52');
      }
    }
    // Receding vaulted stone treasury arches on left, center, and right
    for (const ax of [12, 146]) {
      px(ctx, ax, 14, 34, 48, '#171224');
      px(ctx, ax + 4, 10, 26, 52, '#171224');
      px(ctx, ax - 2, 14, 3, 48, '#5E5375');
      px(ctx, ax + 33, 14, 3, 48, '#5E5375');
      // Royal crimson treasury banners hanging in alcoves
      px(ctx, ax + 11, 16, 12, 24, '#7E1E3C');
      px(ctx, ax + 12, 17, 10, 20, '#9E294C');
      px(ctx, ax + 15, 22, 4, 4, GOLD_24K);
      px(ctx, ax + 11, 39, 12, 2, GOLD_24K);
    }
    // Grand Armored Round Royal Vault Door in the center back wall
    px(ctx, 70, 8, 52, 54, '#3D344F');
    px(ctx, 74, 12, 44, 50, '#272236');
    // Circular iron-and-gold vault door plate
    px(ctx, 82, 17, 28, 28, INK);
    px(ctx, 84, 15, 24, 32, INK);
    px(ctx, 84, 18, 24, 26, '#5A6275');
    px(ctx, 86, 16, 20, 30, '#6F788F');
    px(ctx, 88, 20, 16, 22, '#4A5266');
    // Brass vault rim rivets & spoked locking wheel
    px(ctx, 86, 18, 2, 2, GOLD_24K);
    px(ctx, 104, 18, 2, 2, GOLD_24K);
    px(ctx, 86, 42, 2, 2, GOLD_24K);
    px(ctx, 104, 42, 2, 2, GOLD_24K);
    px(ctx, 95, 23, 2, 16, GOLD_24K);
    px(ctx, 89, 30, 14, 2, GOLD_24K);
    px(ctx, 93, 28, 6, 6, GOLD_FACE);
    px(ctx, 94, 29, 4, 4, GOLD_SPEC);

    // Flickering golden treasury wall sconces flanking the vault door
    const flameFlicker = Math.floor(frame / 5) % 2;
    for (const tx of [60, 130]) {
      px(ctx, tx, 28, 3, 9, GOLD_SIDE);
      px(ctx, tx - 1, 27, 5, 2, GOLD_24K);
      px(ctx, tx - 1, 22 - flameFlicker, 5, 5 + flameFlicker, '#FF9B3D');
      px(ctx, tx, 23, 3, 3, '#FFF6B8');
      px(ctx, tx - 4, 19, 11, 11, 'rgba(255, 214, 102, 0.14)');
    }

    // Perspective stone/marble treasury floor + royal crimson runner
    px(ctx, 0, 62, W, 50, '#2A1D30');
    px(ctx, 0, 61, W, 2, GOLD_SIDE);
    for (let fy = 64; fy < H; fy += 8) {
      const rowH = fy > 86 ? 10 : 8;
      const tileW = fy > 86 ? 20 : fy > 74 ? 14 : 10;
      for (let fx = 0; fx < W; fx += tileW) {
        const even = (Math.floor(fx / tileW) + Math.floor((fy - 64) / 8)) % 2 === 0;
        px(ctx, fx, fy, tileW, rowH, even ? '#3E2B45' : '#2E1E36');
      }
    }
    // Tapering perspective crimson runner (narrower at back, wider in foreground)
    for (let ry = 63; ry < H; ry++) {
      const t = (ry - 63) / (H - 63);
      const halfW = Math.round(16 + t * 18);
      px(ctx, 96 - halfW, ry, halfW * 2, 1, '#872242');
      px(ctx, 96 - halfW + 1, ry, 2, 1, GOLD_24K);
      px(ctx, 96 + halfW - 3, ry, 2, 1, GOLD_24K);
    }

    // TRUE PERSPECTIVE GOLD BULLION PILES:
    // 1. Far distant stacks tucked in back treasury alcoves (SMALL bars: 8x4)
    drawGoldPyramid(ctx, 14, 64, 4, 8, 4);
    drawGoldPyramid(ctx, 150, 64, 4, 8, 4);
    drawGoldPyramid(ctx, 48, 65, 3, 8, 4);
    drawGoldPyramid(ctx, 124, 65, 3, 8, 4);
    // Subtle distance atmospheric shade over the far back stacks
    px(ctx, 10, 48, 66, 20, 'rgba(20, 14, 34, 0.28)');
    px(ctx, 118, 48, 68, 20, 'rgba(20, 14, 34, 0.28)');

    // 2. Mid-ground treasury bullion stacks (MEDIUM bars: 12x6)
    drawGoldPyramid(ctx, 12, 81, 3, 12, 6);
    drawGoldPyramid(ctx, 145, 81, 3, 12, 6);

    // 3. Hero FOREGROUND 24k bullion pyramids (LARGE, heavy, gleaming bars: 20x9!)
    drawGoldPyramid(ctx, 2, 101, 3, 20, 9);
    drawGoldPyramid(ctx, 132, 101, 3, 20, 9);

    // Gleaming stamped 24k gold coins scattered near the big foreground ingots
    drawGoldCoin(ctx, 62, 98);
    drawGoldCoin(ctx, 68, 103);
    drawGoldCoin(ctx, 57, 105);
    drawGoldCoin(ctx, 122, 99);
    drawGoldCoin(ctx, 128, 104);
    drawGoldCoin(ctx, 117, 105);

    drawPrincessFront(ctx, 96, 56, appearance, { mood: 'happy', bob: pBob, frame });

    // Lively metallic specular glints across the foreground & mid gold bars
    [
      [28, 86],
      [14, 96],
      [44, 98],
      [162, 86],
      [146, 98],
      [176, 96],
      [96, 42],
    ].forEach(([sx, sy], i) => {
      if (Math.floor(frame / 6 + i) % 2 === 0) {
        drawSparkle(ctx, sx, sy, '#FFFFFF', i % 2 === 0);
      }
    });
    return;
  }

  if (luxuryTheme === 'horses') {
    // ROYAL CHAMPIONSHIP PASTURES: Sunlit Rolling Hills, Lush Trees & Graceful Thoroughbreds!
    // Bright golden-afternoon countryside sky gradient
    px(ctx, 0, 0, W, 16, '#508ECF');
    px(ctx, 0, 16, W, 18, '#7AB5E3');
    px(ctx, 0, 34, W, 18, '#B6DDF5');
    px(ctx, 0, 52, W, 10, '#E3F0DF');

    // Drifting sunlit cumulus clouds
    const cloudShift = Math.floor(frame * 0.08) % (W + 46);
    for (const [cx0, cy0, cw] of [
      [18, 9, 28],
      [92, 6, 34],
      [156, 13, 24],
    ]) {
      const cx = ((cx0 + cloudShift) % (W + 46)) - 24;
      px(ctx, cx, cy0, cw, 5, '#F7FCFF');
      px(ctx, cx + 5, cy0 - 2, cw - 10, 3, '#FFFFFF');
      px(ctx, cx + 2, cy0 + 4, cw - 4, 2, '#D3E9F8');
    }

    // Far misty blue-green rolling hills
    for (let x = 0; x < W; x += 2) {
      const farY = Math.round(Math.sin(x * 0.024 + 0.6) * 8 + Math.cos(x * 0.011) * 4 + 34);
      px(ctx, x, farY, 2, 58 - farY, '#689A8C');
      px(ctx, x, farY, 2, 2, '#7DB0A0');
    }

    // Mid-ground lush sunlit rolling emerald hills
    for (let x = 0; x < W; x += 2) {
      const midY = Math.round(Math.sin(x * 0.032 + 2.4) * 6 + 44);
      px(ctx, x, midY, 2, 60 - midY, '#428252');
      px(ctx, x, midY, 2, 2, '#5CA066');
    }

    // Tiny distant royal stable manor tucked on the sunlit hilltop to the left of the princess
    px(ctx, 58, 33, 16, 7, '#F0E4D8');
    px(ctx, 56, 31, 20, 3, '#8F354C');
    px(ctx, 64, 27, 4, 4, '#F0E4D8');
    px(ctx, 63, 26, 6, 2, '#8F354C');
    px(ctx, 61, 36, 2, 3, '#4E3B4A');
    px(ctx, 69, 36, 2, 3, '#4E3B4A');

    // Lush pixel-art oak & cypress trees dotting the hills & meadow edge
    const drawPastureTree = (tx: number, ty: number, r: number) => {
      px(ctx, tx - 1, ty + r - 2, 3, Math.max(6, Math.round(r * 0.9)), '#5C3B26');
      px(ctx, tx - r, ty, r * 2, r + 2, '#245232');
      px(ctx, tx - r + 2, ty - 2, r * 2 - 4, r + 1, '#377847');
      px(ctx, tx - r + 3, ty - 3, Math.max(3, r - 1), Math.max(3, r - 3), '#5EA663');
    };
    drawPastureTree(12, 34, 10);
    drawPastureTree(28, 39, 7);
    drawPastureTree(44, 41, 6);
    drawPastureTree(136, 41, 7);
    drawPastureTree(164, 38, 8);
    drawPastureTree(182, 33, 11);

    // Sunlit green meadow paddock + subtle grass tufts & wildflower specks
    px(ctx, 0, 56, W, 56, '#347342');
    px(ctx, 0, 56, W, 4, '#478E53');
    px(ctx, 0, 86, W, 26, '#2B6137');
    for (let gx = 6; gx < W; gx += 16) {
      px(ctx, gx, 64 + (gx % 12), 4, 1, '#58A360');
      px(ctx, gx + 7, 94 + (gx % 9), 3, 1, '#41804B');
      if (gx % 32 === 6) {
        px(ctx, gx + 2, 101, 2, 2, '#FFF3A8');
      } else if (gx % 32 === 22) {
        px(ctx, gx + 3, 98, 2, 2, '#FFFFFF');
      }
    }

    // Crisp white royal wooden post-and-rail paddock fence
    px(ctx, 0, 49, W, 2, '#F7F3EE');
    px(ctx, 0, 54, W, 2, '#E5DDD5');
    for (let fx = 6; fx < W; fx += 22) {
      px(ctx, fx, 46, 3, 13, '#DFD7CE');
      px(ctx, fx, 46, 2, 13, '#FFFFFF');
    }

    // Graceful, anatomically proportioned 16-bit thoroughbred horse helper!
    const drawHorse = (
      hx: number,
      hy: number,
      body: string,
      shade: string,
      hi: string,
      mane: string,
      saddle: string,
      flip: boolean
    ) => {
      const bob = Math.floor((frame + hx) / 18) % 2;
      const tailSway = Math.floor((frame + hx) / 14) % 2;
      const y = hy + bob;
      // Helper to mirror coordinates cleanly around a 36px-wide sprite box
      const rx = (ox: number, w: number) => (flip ? hx + 36 - ox - w : hx + ox);

      // Soft grass ground shadow under hooves
      px(ctx, hx + 2, hy + 30, 32, 3, 'rgba(14, 34, 18, 0.45)');

      // Flowing sculpted tail curving from croup
      px(ctx, rx(0, 5), y + 7, 5, 4, INK);
      px(ctx, rx(-2 + tailSway, 5), y + 10, 5, 11, INK);
      px(ctx, rx(1, 4), y + 8, 4, 3, mane);
      px(ctx, rx(-1 + tailSway, 3), y + 11, 3, 9, mane);

      // Far-side slender legs (back & front, shaded for depth)
      // Far hind leg
      px(ctx, rx(8, 4), y + 15, 4, 7, INK);
      px(ctx, rx(7, 3), y + 21, 3, 9, INK);
      px(ctx, rx(9, 2), y + 16, 2, 6, shade);
      px(ctx, rx(8, 2), y + 22, 2, 6, shade);
      px(ctx, rx(7, 3), y + 28, 3, 2, '#2B2429'); // hoof
      // Far foreleg (poised gracefully!)
      px(ctx, rx(24, 3), y + 16, 3, 14, INK);
      px(ctx, rx(25, 2), y + 17, 2, 11, shade);
      px(ctx, rx(24, 3), y + 28, 3, 2, '#2B2429');

      // Muscular curved barrel, rounded hindquarters & tapered chest
      px(ctx, rx(4, 24), y + 7, 24, 11, INK);
      px(ctx, rx(6, 20), y + 6, 20, 13, INK);
      px(ctx, rx(5, 22), y + 8, 22, 9, body);
      px(ctx, rx(7, 18), y + 7, 18, 10, body);
      // Sunlit back/croup highlight & belly shading
      px(ctx, rx(7, 17), y + 7, 17, 2, hi);
      px(ctx, rx(7, 18), y + 15, 18, 2, shade);
      px(ctx, rx(5, 4), y + 12, 4, 4, shade); // hindquarter contour

      // Near-side slender jointed legs with fetlocks & hooves
      // Near hind leg (muscular gaskin tapering to cannon bone)
      px(ctx, rx(4, 5), y + 14, 5, 7, INK);
      px(ctx, rx(4, 4), y + 15, 4, 6, body);
      px(ctx, rx(3, 3), y + 20, 3, 10, INK);
      px(ctx, rx(4, 2), y + 21, 2, 7, body);
      px(ctx, rx(4, 2), y + 26, 2, 2, '#FAF5F0'); // white sock
      px(ctx, rx(3, 3), y + 28, 3, 2, '#1E181E'); // hoof
      // Near foreleg
      px(ctx, rx(21, 4), y + 15, 4, 6, INK);
      px(ctx, rx(22, 2), y + 16, 2, 5, body);
      px(ctx, rx(22, 3), y + 20, 3, 10, INK);
      px(ctx, rx(23, 2), y + 21, 2, 7, body);
      px(ctx, rx(23, 2), y + 26, 2, 2, '#FAF5F0'); // white sock
      px(ctx, rx(22, 3), y + 28, 3, 2, '#1E181E'); // hoof

      // Royal velvet saddle cloth with gold trim & sculpted saddle
      px(ctx, rx(10, 11), y + 7, 11, 8, saddle);
      px(ctx, rx(10, 11), y + 14, 11, 1, GOLD_24K);
      px(ctx, rx(12, 7), y + 6, 7, 4, '#5A3220');
      px(ctx, rx(13, 5), y + 6, 5, 2, '#7D4A32');

      // Gracefully arched equine neck rising forward
      px(ctx, rx(23, 8), y + 1, 8, 12, INK);
      px(ctx, rx(25, 7), y - 4, 7, 9, INK);
      px(ctx, rx(24, 6), y + 2, 6, 11, body);
      px(ctx, rx(26, 5), y - 3, 5, 8, body);
      px(ctx, rx(28, 2), y - 2, 2, 10, hi); // sunlit neck throat
      // Flowing sculpted mane along crest of neck
      px(ctx, rx(22, 4), y - 3, 4, 11, mane);
      px(ctx, rx(24, 3), y - 5, 3, 4, mane);

      // Defined equine head: pointed ears, sloped forehead, tapered muzzle & bridle!
      px(ctx, rx(27, 2), y - 8, 2, 4, INK);
      px(ctx, rx(29, 2), y - 8, 2, 4, INK);
      px(ctx, rx(28, 1), y - 7, 1, 2, body);
      px(ctx, rx(30, 1), y - 7, 1, 2, body);
      px(ctx, rx(27, 9), y - 5, 9, 6, INK);
      px(ctx, rx(32, 6), y - 3, 6, 5, INK);
      px(ctx, rx(28, 7), y - 4, 7, 4, body);
      px(ctx, rx(32, 5), y - 2, 5, 3, body);
      px(ctx, rx(35, 2), y - 1, 2, 2, shade); // soft tapered muzzle/nostril
      // Expressive eye + golden royal bridle & reins
      px(ctx, rx(31, 2), y - 3, 2, 2, INK);
      px(ctx, rx(31, 1), y - 3, 1, 1, '#FFFFFF');
      px(ctx, rx(34, 1), y - 2, 1, 3, GOLD_24K);
      px(ctx, rx(29, 5), y - 1, 5, 1, GOLD_SIDE);
    };

    // White Arabian Steed (left) & Chestnut Royal Thoroughbred (right)
    drawHorse(14, 62, '#FAF8FA', '#CFC8D4', '#FFFFFF', '#E8D5A8', '#9E294D', false);
    drawHorse(142, 62, '#9E5230', '#6B341C', '#C4744B', '#2B1710', '#2E5B94', true);
    drawPrincessFront(ctx, 96, 58, appearance, { mood: 'happy', bob: pBob, frame });
    return;
  }

  if (luxuryTheme === 'jewels') {
    // CROWN JEWEL GALLERY: Velvet pedestals with giant faceted rubies, diamonds, sapphires & emeralds
    px(ctx, 0, 0, W, 64, '#1B0E24');
    px(ctx, 0, 64, W, 48, '#2C1733');
    px(ctx, 0, 62, W, 2, GOLD_BRIGHT);
    const drawPedestalGem = (gx: number, gy: number, main: string, hi: string, dark: string) => {
      // Velvet column pedestal
      px(ctx, gx - 2, gy + 16, 20, 26, INK);
      px(ctx, gx, gy + 17, 16, 24, '#5A1E3A');
      px(ctx, gx - 2, gy + 16, 20, 3, GOLD_BRIGHT);
      // Giant faceted jewel floating above cushion
      const lift = Math.round(Math.sin(frame * 0.1 + gx) * 1.5);
      px(ctx, gx + 2, gy + 2 + lift, 12, 12, INK);
      px(ctx, gx + 4, gy + lift, 8, 16, INK);
      px(ctx, gx + 3, gy + 3 + lift, 10, 10, main);
      px(ctx, gx + 5, gy + 1 + lift, 6, 14, main);
      px(ctx, gx + 5, gy + 2 + lift, 4, 5, hi);
      px(ctx, gx + 9, gy + 8 + lift, 4, 5, dark);
      px(ctx, gx + 6, gy + 3 + lift, 2, 2, '#FFFFFF');
    };
    drawPedestalGem(16, 58, '#E03E68', '#FF94B2', '#8F193B'); // Giant Ruby
    drawPedestalGem(48, 66, '#52C8FF', '#C4F0FF', '#2074A8'); // Giant Diamond
    drawPedestalGem(126, 66, '#3CC77C', '#9EF7C4', '#1B7545'); // Giant Emerald
    drawPedestalGem(158, 58, '#5C6BE0', '#A8B5FF', '#2D358A'); // Giant Sapphire
    drawPrincessFront(ctx, 96, 58, appearance, { mood: 'happy', bob: pBob, frame });
    [[24, 56], [56, 64], [134, 64], [166, 56]].forEach(([sx, sy], i) => {
      if (Math.floor(frame / 6 + i) % 2 === 0) drawSparkle(ctx, sx, sy, '#FFFFFF', true);
    });
    return;
  }

  if (luxuryTheme === 'cars') {
    // PRIVATE SUPERCAR GARAGE: Marble showroom with twin luxury hypercars!
    px(ctx, 0, 0, W, 62, '#1B1526');
    px(ctx, 0, 62, W, 50, '#2B2238');
    // Showroom overhead spotlights
    for (const lx of [36, 96, 156]) {
      px(ctx, lx - 10, 0, 20, 4, GOLD_BRIGHT);
      px(ctx, lx - 14, 4, 28, 58, 'rgba(247, 217, 126, 0.06)');
    }
    const drawSupercar = (cx: number, cy: number, color: string, shade: string, stripe: string) => {
      px(ctx, cx + 10, cy, 30, 8, INK);
      px(ctx, cx + 11, cy + 1, 28, 7, color);
      px(ctx, cx + 14, cy + 2, 10, 5, '#9AE6FF');
      px(ctx, cx + 26, cy + 2, 9, 5, '#7CC6F2');
      px(ctx, cx + 1, cy + 7, 52, 10, INK);
      px(ctx, cx + 2, cy + 8, 50, 8, color);
      px(ctx, cx + 2, cy + 11, 50, 2, stripe);
      px(ctx, cx + 2, cy + 8, 5, 3, '#FFF6B8');
      px(ctx, cx + 48, cy + 4, 6, 4, shade); // rear aero wing
      // Chrome rims
      px(ctx, cx + 8, cy + 14, 10, 8, INK);
      px(ctx, cx + 10, cy + 16, 6, 4, '#E8EFF5');
      px(ctx, cx + 36, cy + 14, 10, 8, INK);
      px(ctx, cx + 38, cy + 16, 6, 4, '#E8EFF5');
    };
    drawSupercar(8, 76, '#E63956', '#9E1A32', GOLD_BRIGHT);
    drawSupercar(130, 76, '#4876D6', '#284A94', '#FFFFFF');
    drawPrincessFront(ctx, 96, 58, appearance, { mood: 'happy', bob: pBob, frame });
    return;
  }

  if (luxuryTheme === 'mansion') {
    // GRAND PRIVATE CHATEAU ESTATE WITH FOUNTAIN & GARDENS
    px(ctx, 0, 0, W, 62, '#140F29');
    px(ctx, 0, 62, W, 50, '#24362D');
    px(ctx, 64, 62, 64, 50, '#3D2B3D'); // marble drive
    // Twinkling stars
    [[14, 10], [32, 18], [158, 12], [178, 22], [120, 8]].forEach(([sx, sy], i) => {
      px(ctx, sx, sy, 1, 1, Math.floor(frame / 10 + i) % 2 === 0 ? GOLD_BRIGHT : '#FFFFFF');
    });
    // Colossal Palace Chateau
    px(ctx, 22, 22, 148, 42, '#33203D');
    px(ctx, 20, 20, 152, 4, '#543563');
    px(ctx, 66, 8, 60, 14, '#442A52');
    px(ctx, 84, 2, 24, 8, '#663E7A');
    px(ctx, 95, 0, 2, 3, GOLD_BRIGHT);
    // Flanking turrets
    px(ctx, 22, 10, 18, 12, '#442A52');
    px(ctx, 26, 4, 10, 6, GOLD_MID);
    px(ctx, 152, 10, 18, 12, '#442A52');
    px(ctx, 156, 4, 10, 6, GOLD_MID);
    // Glowing golden windows
    for (let wx = 28; wx <= 158; wx += 11) {
      if (wx > 82 && wx < 106) continue;
      px(ctx, wx, 27, 6, 9, GOLD_BRIGHT);
      px(ctx, wx + 2, 27, 1, 9, '#33203D');
      px(ctx, wx, 42, 6, 9, '#F5C469');
    }
    // Closed grand dark-wood double doorway (high contrast behind the princess & headgear)
    px(ctx, 85, 35, 22, 29, '#24142B');
    px(ctx, 86, 36, 20, 28, INK);
    px(ctx, 88, 38, 16, 26, '#4A281B');
    // Recessed dark walnut door panels & center seam
    px(ctx, 90, 40, 5, 10, '#361C12');
    px(ctx, 97, 40, 5, 10, '#361C12');
    px(ctx, 90, 52, 5, 9, '#361C12');
    px(ctx, 97, 52, 5, 9, '#361C12');
    px(ctx, 95, 38, 2, 26, INK);
    // Small brass doorknobs
    px(ctx, 94, 51, 1, 2, GOLD_SIDE);
    px(ctx, 97, 51, 1, 2, GOLD_SIDE);
    // Ornate multi-tiered sculpted marble chateau fountains with cascading water arcs!
    const drawChateauFountain = (cx: number, baseY: number) => {
      const anim = Math.floor(frame / 4) % 3;
      // Wide sculpted stone ground basin + shadow
      px(ctx, cx - 18, baseY + 6, 36, 3, 'rgba(10, 6, 16, 0.45)');
      px(ctx, cx - 17, baseY - 2, 34, 9, INK);
      px(ctx, cx - 16, baseY - 1, 32, 7, '#B9A6C4');
      px(ctx, cx - 16, baseY - 1, 32, 2, '#EFE6F5'); // bright carved marble rim
      px(ctx, cx - 16, baseY + 4, 32, 2, '#82708F'); // shaded lower rim
      // Shimmering turquoise basin pool + animated ripples
      px(ctx, cx - 14, baseY, 28, 4, '#2E8FCC');
      px(ctx, cx - 12, baseY + 1, 24, 2, '#69C9FA');
      px(ctx, cx - 10 + anim * 2, baseY + 1, 5, 1, '#D8F5FF');
      px(ctx, cx + 4 - anim * 2, baseY + 2, 5, 1, '#FFFFFF');

      // Sculpted central marble pedestal & middle saucer bowl
      px(ctx, cx - 3, baseY - 11, 6, 12, INK);
      px(ctx, cx - 2, baseY - 10, 4, 11, '#D9CCE3');
      px(ctx, cx - 2, baseY - 10, 2, 11, '#F5EFFA');
      px(ctx, cx - 9, baseY - 13, 18, 4, INK);
      px(ctx, cx - 8, baseY - 12, 16, 2, '#EAE0F2');
      px(ctx, cx - 6, baseY - 10, 12, 1, '#9E8CAB');
      // Upper finial bowl
      px(ctx, cx - 4, baseY - 19, 8, 4, INK);
      px(ctx, cx - 3, baseY - 18, 6, 2, '#F5EFFA');
      px(ctx, cx - 1, baseY - 16, 2, 4, '#D9CCE3');

      // Animated high central water plume & frothy crest
      const plumeH = 8 + (anim === 1 ? 1 : 0);
      px(ctx, cx - 1, baseY - 19 - plumeH, 2, plumeH, '#8CE0FF');
      px(ctx, cx - 3, baseY - 19 - plumeH, 6, 2, '#FFFFFF');
      px(ctx, cx - 4, baseY - 18 - plumeH + (anim % 2), 2, 2, '#B8EEFF');
      px(ctx, cx + 2, baseY - 18 - plumeH + (anim % 2), 2, 2, '#B8EEFF');

      // Graceful parabolic water jets from upper bowl into middle saucer
      for (const dir of [-1, 1]) {
        px(ctx, cx + dir * 3, baseY - 21 + (anim % 2), 2, 2, '#B8EEFF');
        px(ctx, cx + dir * 5, baseY - 19, 2, 3, '#7BD5FA');
        px(ctx, cx + dir * 6, baseY - 16 + (anim % 2), 2, 4, '#C8F4FF');
      }

      // Cascading wider water arcs pouring from middle bowl into the ground pool
      for (const dir of [-1, 1]) {
        px(ctx, cx + dir * 8, baseY - 11, 2, 3, '#A6E6FF');
        px(ctx, cx + dir * 10, baseY - 9, 2, 4, '#6ECDF7');
        px(ctx, cx + dir * 11, baseY - 5, 2, 5, '#A6E6FF');
        // Animated splash foam where streams hit the pool
        px(ctx, cx + dir * 10, baseY - (anim === 0 ? 1 : 0), 4, 2, '#FFFFFF');
        px(ctx, cx + dir * 5, baseY - 10, 2, 10, 'rgba(184, 238, 255, 0.7)');
      }
    };
    drawChateauFountain(32, 88);
    drawChateauFountain(160, 88);

    drawPrincessFront(ctx, 96, 62, appearance, { mood: 'happy', bob: pBob, frame });
    return;
  }

  if (luxuryTheme === 'jets') {
    // MODERN F-35 LIGHTNING II STEALTH FIGHTER JET WITH PRINCESS IN FORWARD-HINGED OPEN COCKPIT!
    // Dramatic twilight-sunset airfield sky
    px(ctx, 0, 0, W, 22, '#111833');
    px(ctx, 0, 22, W, 18, '#1E2C54');
    px(ctx, 0, 40, W, 14, '#394673');
    px(ctx, 0, 54, W, 12, '#785B78');
    px(ctx, 0, 62, W, 4, '#C48379');

    // Twinkling twilight stars
    [[14, 9], [44, 14], [78, 7], [136, 10], [168, 16], [184, 7]].forEach(([sx, sy], i) => {
      px(ctx, sx, sy, 1, 1, Math.floor(frame / 10 + i) % 2 === 0 ? GOLD_BRIGHT : '#FFFFFF');
    });

    // Distant airfield hangar & control tower silhouette on the horizon
    px(ctx, 6, 52, 34, 14, '#242A40');
    px(ctx, 8, 50, 30, 3, '#333B57');
    px(ctx, 14, 56, 18, 10, '#171B2B');
    px(ctx, 44, 42, 8, 24, '#242A40');
    px(ctx, 42, 40, 12, 5, '#333B57');
    px(ctx, 44, 41, 8, 2, '#8CE0FF');
    if (Math.floor(frame / 12) % 2 === 0) {
      px(ctx, 47, 37, 2, 2, '#FF5C73');
    }

    // Wide concrete airfield tarmac & runway markings
    px(ctx, 0, 66, W, 46, '#292E3D');
    px(ctx, 0, 66, W, 2, '#4A526B');
    for (let tx = 0; tx < W; tx += 32) {
      px(ctx, tx, 68, 1, 44, 'rgba(15, 18, 28, 0.35)');
    }
    for (let rx = 4; rx < W; rx += 22) {
      px(ctx, rx, 102, 12, 2, GOLD_BRIGHT);
    }

    // Wide dark tarmac shadow beneath the parked F-35
    px(ctx, 18, 92, 152, 5, 'rgba(8, 10, 18, 0.62)');
    px(ctx, 28, 95, 132, 3, 'rgba(8, 10, 18, 0.4)');

    // Retractable Tricycle Landing Gear (F-35 rugged struts & tyres on tarmac)
    px(ctx, 66, 77, 5, 14, '#6E7A8F');
    px(ctx, 63, 87, 10, 7, INK);
    px(ctx, 65, 89, 6, 3, '#8D9AAF');
    px(ctx, 136, 77, 4, 14, '#6E7A8F');
    px(ctx, 134, 88, 8, 6, INK);
    px(ctx, 136, 90, 4, 2, '#8D9AAF');

    // F-35 Canted Twin Stealth Vertical Stabilizers (Far tail peeking behind near tail!)
    // Far canted tail stabilizer (darker stealth slate for depth)
    for (let row = 0; row < 28; row++) {
      const fy = 33 + row;
      const leftX = Math.round(28 + row * 0.25);
      const rightX = Math.round(42 + row * 0.68);
      px(ctx, leftX - 1, fy, rightX - leftX + 2, 1, INK);
      px(ctx, leftX, fy, rightX - leftX, 1, '#394150');
    }
    // Near canted trapezoidal stealth tail stabilizer
    for (let row = 0; row < 31; row++) {
      const fy = 30 + row;
      const leftX = Math.round(21 + row * 0.24);
      const rightX = Math.round(35 + row * 0.72);
      px(ctx, leftX - 1, fy, rightX - leftX + 2, 1, INK);
      px(ctx, leftX, fy, rightX - leftX, 1, row < 10 ? '#687385' : '#525B6B');
      px(ctx, rightX - 2, fy, 2, 1, '#8490A3'); // angled stealth RAM edge
    }
    // Low-vis royal gold crown emblem & burgundy tail flash on F-35 vertical tail
    px(ctx, 25, 37, 13, 3, '#8F2446');
    px(ctx, 25, 40, 14, 1, GOLD_24K);
    px(ctx, 29, 43, 6, 4, GOLD_24K);
    px(ctx, 30, 44, 4, 2, GOLD_SPEC);

    // F-35 Sawtooth Stealth Exhaust Nozzle + subtle idle heat shimmer
    px(ctx, 12, 62, 14, 13, INK);
    px(ctx, 13, 63, 12, 11, '#333A48');
    px(ctx, 14, 65, 10, 7, '#1D222D');
    // Sawtooth chevron exhaust petals
    px(ctx, 21, 63, 3, 2, '#596375');
    px(ctx, 22, 66, 3, 3, '#596375');
    px(ctx, 21, 70, 3, 3, '#596375');
    const shimmer = Math.floor(frame / 5) % 2;
    px(ctx, 7 + shimmer, 66, 5 - shimmer, 5, 'rgba(92, 200, 255, 0.45)');
    px(ctx, 9 + shimmer, 67, 3 - shimmer, 3, 'rgba(255, 240, 175, 0.65)');

    // Sleek continuous F-35 dorsal stealth spine sloping cleanly behind the cockpit (NO weird rear canopy bit!)
    for (let col = 0; col < 54; col++) {
      const sx = 44 + col;
      const topY = Math.round(60 - Math.min(6, col * 0.14));
      px(ctx, sx, topY - 1, 1, 61 - topY, INK);
      px(ctx, sx, topY, 1, 60 - topY, '#5A6373');
      px(ctx, sx, topY, 1, 2, '#788396');
    }

    // Recessed F-35 cockpit tub & stealth ejection seat headrest behind the Princess
    px(ctx, 98, 52, 34, 12, '#1A1F2B');
    px(ctx, 98, 46, 7, 14, '#2E3342');
    px(ctx, 99, 47, 5, 3, GOLD_24K);

    // PRINCESS SEATED INSIDE THE OPEN F-35 COCKPIT (Head, hair, crown & shoulders clearly visible!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, 61);
    ctx.clip();
    drawPrincessFront(ctx, 113, 39, appearance, { mood: 'happy', bob: pBob, frame });
    ctx.restore();

    // AUTHENTIC F-35 FORWARD-HINGED OPEN CANOPY (hinged cleanly at front x=144, lifted smoothly up & forward!)
    // Tinted gold-amber stealth canopy arch lifting cleanly ahead of the Princess
    for (let step = 0; step < 26; step++) {
      const cx = 124 + step;
      const t = step / 25;
      const topY = Math.round(37 + t * 22 - Math.sin(t * Math.PI) * 7);
      const thickness = Math.max(3, Math.round(Math.sin(t * Math.PI) * 7 + 3));
      px(ctx, cx, topY, 2, 2, INK);
      px(ctx, cx, topY + 2, 2, thickness, 'rgba(247, 212, 124, 0.42)');
      px(ctx, cx, topY + 2, 2, 1, 'rgba(255, 252, 230, 0.85)'); // stealth gold-coated glass sheen
    }
    // Crisp dark lower rim & forward hinge strut connecting canopy cleanly to cockpit front
    for (let step = 0; step < 22; step++) {
      const lx = 125 + step;
      const ly = Math.round(44 + step * 0.72);
      px(ctx, lx, ly, 2, 2, '#2B3240');
    }
    px(ctx, 134, 51, 2, 10, '#6E7A8F'); // neat internal canopy actuator strut

    // Main F-35 Stealth Fuselage (Faceted matte charcoal-grey RAM body + sharp chine edge!)
    px(ctx, 25, 59, 125, 20, INK);
    px(ctx, 26, 60, 123, 18, '#535C6D');
    px(ctx, 26, 60, 123, 4, '#6F7A8E'); // upper stealth facet
    px(ctx, 26, 73, 123, 5, '#353C4A'); // shaded stealth weapons-bay belly
    // Crisp light-grey F-35 stealth chine crease & low-vis RAM panel tape
    px(ctx, 26, 66, 123, 2, '#8A96AB');
    px(ctx, 50, 61, 12, 1, '#788499');
    px(ctx, 74, 61, 14, 1, '#788499');
    // Royal burgundy & gold accent band along fuselage side
    px(ctx, 26, 68, 123, 2, '#8F2446');
    px(ctx, 26, 67, 123, 1, GOLD_24K);

    // Sleek cockpit rim collar framing the Princess
    px(ctx, 97, 58, 36, 4, INK);
    px(ctx, 98, 59, 34, 3, '#3B4354');
    px(ctx, 98, 59, 34, 1, GOLD_24K);

    // Signature F-35 Forward-Swept Diverterless Supersonic Intake (DSI) right below cockpit
    px(ctx, 106, 68, 26, 10, INK);
    px(ctx, 107, 69, 24, 8, '#464F60');
    px(ctx, 107, 69, 24, 2, '#788499');
    // Dark angled DSI inlet opening
    for (let r = 0; r < 8; r++) {
      px(ctx, 126 + Math.floor(r * 0.4), 69 + r, 5, 1, '#161A24');
    }

    // Faceted Diamond-Chined F-35 Stealth Radome Nose Cone (clean sharp stealth tip, no pitot probe!)
    for (let col = 0; col < 34; col++) {
      const nx = 149 + col;
      const halfH = Math.max(1, Math.round((1 - col / 34) * 9));
      const ny = 69 - halfH;
      const isRadome = col > 14;
      px(ctx, nx, ny - 1, 1, halfH * 2 + 2, INK);
      px(ctx, nx, ny, 1, halfH * 2, isRadome ? '#3C4454' : col < 3 ? GOLD_24K : '#5B6475');
      if (halfH > 2) {
        px(ctx, nx, ny, 1, 2, isRadome ? '#555F73' : '#7C879C');
      }
      // Sharp F-35 horizontal stealth chine running cleanly to the tip
      px(ctx, nx, 68, 1, 1, '#8E9BB0');
    }
    // Small F-35 EOTS electro-optical diamond sensor prism under the chin!
    px(ctx, 156, 75, 5, 3, INK);
    px(ctx, 157, 75, 3, 2, '#7CE6FF');

    // Trapezoidal Cropped-Delta F-35 Stealth Main Wing
    for (let row = 0; row < 15; row++) {
      const wy = 70 + row;
      const wx1 = Math.round(44 - row * 0.35);
      const wx2 = Math.round(102 - row * 2.2);
      if (wx2 > wx1) {
        px(ctx, wx1 - 1, wy, wx2 - wx1 + 2, 1, INK);
        px(ctx, wx1, wy, wx2 - wx1, 1, row < 4 ? '#6C778A' : '#4A5363');
      }
    }
    px(ctx, 45, 74, 34, 2, '#8F2446');
    px(ctx, 45, 76, 30, 1, GOLD_24K);

    // Swept F-35 stealth horizontal stabilator
    px(ctx, 16, 70, 22, 5, INK);
    px(ctx, 17, 71, 20, 3, '#5A6375');
    px(ctx, 17, 71, 20, 1, '#7F8BA0');

    // Subtle glints on cockpit crown & stealth nose
    if (Math.floor(frame / 8) % 2 === 0) {
      drawSparkle(ctx, 113, 35, '#FFFFFF', false);
      drawSparkle(ctx, 154, 62, GOLD_24K, false);
    }
    return;
  }

  // 'toilet-paper' — CAVERN-DEEP ROYAL TOILET PAPER STOREROOM WITH RECEDING PILES!
  px(ctx, 0, 0, W, 62, '#211428');
  // Vaulted stone & oak storeroom walls with receding arches
  for (let by = 2; by < 60; by += 8) {
    const off = (by / 8) % 2 === 0 ? 0 : 8;
    for (let bx = -off; bx < W; bx += 16) {
      px(ctx, bx, by, 15, 7, '#2C1B34');
      px(ctx, bx, by, 15, 1, '#392442');
    }
  }
  // Wooden storeroom shelves lining the back & side walls packed with tiny distant rolls!
  for (const sy of [20, 34, 48]) {
    px(ctx, 6, sy, 180, 3, '#5C3824');
    px(ctx, 6, sy + 2, 180, 1, '#382014');
    for (let rx = 10; rx < 180; rx += 7) {
      if (rx > 76 && rx < 112 && sy > 30) continue; // open center archway
      px(ctx, rx, sy - 5, 6, 5, '#EAE2EE');
      px(ctx, rx + 1, sy - 5, 4, 4, '#FFFFFF');
      px(ctx, rx + 2, sy - 5, 2, 1, '#9E7860');
    }
  }
  // Receding wooden storeroom posts & hanging warm royal lanterns
  for (const pxCol of [6, 56, 132, 182]) {
    px(ctx, pxCol, 0, 4, 62, '#4A2B1D');
    px(ctx, pxCol + 1, 0, 1, 62, '#6E4430');
  }
  for (const lx of [32, 96, 160]) {
    px(ctx, lx, 0, 2, 9, '#1A0F18');
    px(ctx, lx - 3, 9, 8, 7, INK);
    px(ctx, lx - 2, 10, 6, 5, GOLD_24K);
    px(ctx, lx - 1, 11, 4, 3, '#FFF9D6');
    px(ctx, lx - 6, 7, 14, 12, 'rgba(255, 224, 130, 0.14)');
  }

  // Perspective storeroom stone floor & crimson royal aisle runner
  px(ctx, 0, 62, W, 50, '#361E36');
  px(ctx, 0, 61, W, 2, '#5C3824');
  for (let ry = 63; ry < H; ry++) {
    const t = (ry - 63) / (H - 63);
    const halfW = Math.round(14 + t * 18);
    px(ctx, 96 - halfW, ry, halfW * 2, 1, '#78203F');
    px(ctx, 96 - halfW + 1, ry, 1, 1, GOLD_24K);
    px(ctx, 96 + halfW - 2, ry, 1, 1, GOLD_24K);
  }

  // Scalable plush 5-ply toilet paper roll helper (distant small -> mid -> foreground large!)
  const drawTPRoll = (tx: number, ty: number, rw = 12, rh = 10, withTail = false) => {
    px(ctx, tx, ty, rw, rh, INK);
    px(ctx, tx + 1, ty + 1, rw - 2, rh - 2, '#FFFFFF');
    px(ctx, tx + 1, ty + rh - 3, rw - 2, 2, '#DFD8E6');
    px(ctx, tx + 2, ty + 1, rw - 4, 2, '#EAE4F0');
    const tubeW = Math.max(2, Math.floor(rw / 4));
    px(ctx, tx + Math.floor((rw - tubeW) / 2), ty + 1, tubeW, Math.min(2, rh - 4), '#8F6A56');
    if (rw >= 11) {
      // Subtle quilted 5-ply emboss dots on foreground rolls
      px(ctx, tx + 3, ty + 4, 1, 1, '#DDD6E4');
      px(ctx, tx + rw - 4, ty + 5, 1, 1, '#DDD6E4');
    }
    if (withTail) {
      px(ctx, tx + rw - 2, ty + 4, 3, 6, '#F7F3FA');
      px(ctx, tx + rw - 2, ty + 9, 3, 1, '#D5CDE0');
    }
  };

  const drawTPPyramid = (baseX: number, baseY: number, rows: number, rw: number, rh: number) => {
    for (let r = 0; r < rows; r++) {
      const count = rows - r;
      const rowY = baseY - r * (rh - 1);
      const startX = baseX + Math.round((r * (rw - 1)) / 2);
      for (let c = 0; c < count; c++) {
        drawTPRoll(startX + c * (rw - 1), rowY, rw, rh, rw >= 12 && r === 0 && c === count - 1);
      }
    }
  };

  // 1. Far distant storeroom piles packed across the background (SMALL: 7x6)
  drawTPPyramid(6, 65, 4, 7, 6);
  drawTPPyramid(40, 66, 3, 7, 6);
  drawTPPyramid(126, 66, 3, 7, 6);
  drawTPPyramid(156, 65, 4, 7, 6);
  // Subtle depth shading on distant stacks
  px(ctx, 4, 44, 62, 28, 'rgba(30, 16, 38, 0.22)');
  px(ctx, 124, 44, 64, 28, 'rgba(30, 16, 38, 0.22)');

  // 2. Mid-ground storeroom pyramids (MEDIUM: 10x8)
  drawTPPyramid(12, 81, 3, 10, 8);
  drawTPPyramid(148, 81, 3, 10, 8);

  // 3. Colossal FOREGROUND 5-ply quilted pyramids flanking the Princess (LARGE: 13x11!)
  drawTPPyramid(4, 98, 4, 13, 11);
  drawTPPyramid(134, 98, 4, 13, 11);

  drawPrincessFront(ctx, 96, 58, appearance, { mood: 'happy', bob: pBob, frame });
  [[32, 62], [160, 62], [20, 88], [170, 88], [96, 42]].forEach(([sx, sy], i) => {
    if (Math.floor(frame / 7 + i) % 2 === 0) drawSparkle(ctx, sx, sy, GOLD_BRIGHT, true);
  });
}
