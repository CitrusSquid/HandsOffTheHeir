import type {
  AccessoryOption,
  DressOption,
  HairColorOption,
  HairStyleOption,
  PlayerProfile,
  PrincessAppearance,
  SkinToneOption,
} from './types';

export const SKIN_TONES: SkinToneOption[] = [
  { id: 'skin-porcelain', name: 'Porcelain', base: '#FCE1D2', shadow: '#E2B7A3', blush: '#F29EB0' },
  { id: 'skin-peach', name: 'Warm Peach', base: '#F3C9AC', shadow: '#D39E7E', blush: '#E98D9C' },
  { id: 'skin-honey', name: 'Golden Honey', base: '#D9A077', shadow: '#B47952', blush: '#D97B88' },
  { id: 'skin-amber', name: 'Warm Amber', base: '#B5774F', shadow: '#8C5433', blush: '#C66674' },
  { id: 'skin-chestnut', name: 'Rich Chestnut', base: '#7E4A32', shadow: '#5B311E', blush: '#A85263' },
];

export const HAIR_STYLES: HairStyleOption[] = [
  { id: 'hair-waves', name: 'Royal Waves', starter: true },
  { id: 'hair-bun', name: 'Ballroom Updo', starter: true },
  { id: 'hair-braid', name: 'Crown Braid', starter: true },
  {
    id: 'hair-ringlets',
    name: 'Duchess Ringlets',
    starter: false,
    unlockHint: 'Clear The Tea Parlor (2x-4x)',
  },
  {
    id: 'hair-twinbuns',
    name: 'Starlight Twin Buns',
    starter: false,
    unlockHint: 'Reach a streak of 6 fast answers',
  },
];

export const HAIR_COLORS: HairColorOption[] = [
  { id: 'hcol-chestnut', name: 'Chestnut', base: '#6E3B2B', highlight: '#9B5B44', shadow: '#452117', starter: true },
  { id: 'hcol-honey', name: 'Champagne Blonde', base: '#DFB15B', highlight: '#F7D88B', shadow: '#A87C30', starter: true },
  { id: 'hcol-ebony', name: 'Midnight Ink', base: '#2C2233', highlight: '#4C3D59', shadow: '#17101C', starter: true },
  { id: 'hcol-auburn', name: 'Rosewood Auburn', base: '#A6423A', highlight: '#D16A5A', shadow: '#6E2420', starter: true },
  {
    id: 'hcol-rose',
    name: 'Pastel Rosewater',
    base: '#DF8EA8',
    highlight: '#F8BDD0',
    shadow: '#A75974',
    starter: false,
    unlockHint: 'Dismiss 25 suitors in total',
  },
  {
    id: 'hcol-lavender',
    name: 'Wisteria Mist',
    base: '#9A88C9',
    highlight: '#C4B7EC',
    shadow: '#655494',
    starter: false,
    unlockHint: 'Clear The Gilded Ballroom (8x-10x)',
  },
];

export const DRESSES: DressOption[] = [
  {
    id: 'dress-blush',
    name: 'Blush Rose Gown',
    primary: '#EE9DB4',
    shade: '#C96B88',
    trim: '#FDF6EE',
    accent: '#F3CF7A',
    starter: true,
  },
  {
    id: 'dress-champagne',
    name: 'Champagne Silk',
    primary: '#F3D287',
    shade: '#C99B3B',
    trim: '#FFF8EB',
    accent: '#E289A4',
    starter: true,
  },
  {
    id: 'dress-periwinkle',
    name: 'Sky Waltz Satin',
    primary: '#9AB8E8',
    shade: '#6385C0',
    trim: '#FDF6EE',
    accent: '#F3CF7A',
    starter: true,
  },
  {
    id: 'dress-mint',
    name: 'Conservatory Sage',
    primary: '#9AD4BA',
    shade: '#5E9F84',
    trim: '#FDF6EE',
    accent: '#F3CF7A',
    starter: false,
    unlockHint: 'Clear The Rose Conservatory (5x-7x)',
  },
  {
    id: 'dress-plum',
    name: 'Velvet Sovereign',
    primary: '#8B4A73',
    shade: '#5A2748',
    trim: '#F3CF7A',
    accent: '#F7D8E2',
    starter: false,
    unlockHint: 'Clear The Grand Royal Gala (2x-12x)',
  },
  {
    id: 'dress-ivory',
    name: 'Starlight Heirloom',
    primary: '#FFF4E8',
    shade: '#DFC5B0',
    trim: '#D49B38',
    accent: '#DF8EA8',
    starter: false,
    unlockHint: 'Win 3 balls in total',
  },
];

export const ACCESSORIES: AccessoryOption[] = [
  { id: 'acc-tiara', name: 'Golden Tiara', color: '#F3CF7A', accent: '#E27A9B', starter: true },
  { id: 'acc-ribbon', name: 'Silk Rose Bow', color: '#E27A9B', accent: '#FDF6EE', starter: true },
  { id: 'acc-glasses', name: 'Scholar Spectacles', color: '#D49B38', accent: '#C6E7F5', starter: true },
  {
    id: 'acc-pearls',
    name: 'Heirloom Pearl Comb',
    color: '#FFF9F2',
    accent: '#F3CF7A',
    starter: false,
    unlockHint: 'Clear The Tea Parlor (2x-4x)',
  },
  {
    id: 'acc-starburst',
    name: 'Sovereign Star Crown',
    color: '#F7D97E',
    accent: '#9A88C9',
    starter: false,
    unlockHint: 'Reach a streak of 10 fast answers',
  },
];

export const DEFAULT_APPEARANCE: PrincessAppearance = {
  skinToneId: 'skin-peach',
  hairStyleId: 'hair-waves',
  hairColorId: 'hcol-chestnut',
  dressId: 'dress-blush',
  accessoryId: 'acc-tiara',
};

export function getStarterUnlockedIds(): string[] {
  return [
    ...HAIR_STYLES.filter((x) => x.starter).map((x) => x.id),
    ...HAIR_COLORS.filter((x) => x.starter).map((x) => x.id),
    ...DRESSES.filter((x) => x.starter).map((x) => x.id),
    ...ACCESSORIES.filter((x) => x.starter).map((x) => x.id),
  ];
}

export function getAppearanceColors(appearance: PrincessAppearance) {
  const skin = SKIN_TONES.find((s) => s.id === appearance.skinToneId) ?? SKIN_TONES[1];
  const hairStyle = HAIR_STYLES.find((h) => h.id === appearance.hairStyleId) ?? HAIR_STYLES[0];
  const hairColor = HAIR_COLORS.find((h) => h.id === appearance.hairColorId) ?? HAIR_COLORS[0];
  const dress = DRESSES.find((d) => d.id === appearance.dressId) ?? DRESSES[0];
  const accessory = ACCESSORIES.find((a) => a.id === appearance.accessoryId) ?? ACCESSORIES[0];
  return { skin, hairStyle, hairColor, dress, accessory };
}

export function evaluateUnlocks(profile: PlayerProfile): {
  nextUnlockedIds: string[];
  newlyUnlockedNames: string[];
} {
  const current = new Set(profile.unlockedIds);
  const newlyUnlockedNames: string[] = [];

  const grant = (id: string, name: string) => {
    if (!current.has(id)) {
      current.add(id);
      newlyUnlockedNames.push(name);
    }
  };

  if (profile.stageRecords['tea-parlor']?.cleared) {
    grant('hair-ringlets', 'Duchess Ringlets');
    grant('acc-pearls', 'Heirloom Pearl Comb');
  }
  if (profile.stageRecords['rose-conservatory']?.cleared) {
    grant('dress-mint', 'Conservatory Sage');
  }
  if (profile.stageRecords['gilded-ballroom']?.cleared) {
    grant('hcol-lavender', 'Wisteria Mist Hair');
  }
  if (profile.stageRecords['grand-gala']?.cleared) {
    grant('dress-plum', 'Velvet Sovereign');
  }
  if (profile.highestStreakEver >= 6) {
    grant('hair-twinbuns', 'Starlight Twin Buns');
  }
  if (profile.highestStreakEver >= 10) {
    grant('acc-starburst', 'Sovereign Star Crown');
  }
  if (profile.totalSuitorsDismissed >= 25) {
    grant('hcol-rose', 'Pastel Rosewater Hair');
  }
  if (profile.totalWins >= 3) {
    grant('dress-ivory', 'Starlight Heirloom');
  }

  return {
    nextUnlockedIds: Array.from(current),
    newlyUnlockedNames,
  };
}
