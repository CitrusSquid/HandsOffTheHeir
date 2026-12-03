import type {
  AccessoryOption,
  DressOption,
  HairColorOption,
  HairStyleOption,
  PlayerProfile,
  PrincessAppearance,
  SkinToneOption,
} from './types';

// Skin tones are NEVER locked, and span fair through rich darker complexions
export const SKIN_TONES: SkinToneOption[] = [
  { id: 'skin-porcelain', name: 'Porcelain', base: '#FCE1D2', shadow: '#E2B7A3', blush: '#F29EB0' },
  { id: 'skin-peach', name: 'Warm Peach', base: '#F3C9AC', shadow: '#D39E7E', blush: '#E98D9C' },
  { id: 'skin-honey', name: 'Golden Honey', base: '#D9A077', shadow: '#B47952', blush: '#D97B88' },
  { id: 'skin-amber', name: 'Warm Amber', base: '#B5774F', shadow: '#8C5433', blush: '#C66674' },
  { id: 'skin-chestnut', name: 'Rich Chestnut', base: '#8B5338', shadow: '#633520', blush: '#B0586A' },
  { id: 'skin-espresso', name: 'Deep Espresso', base: '#623724', shadow: '#422214', blush: '#964758' },
  { id: 'skin-ebony', name: 'Midnight Ebony', base: '#432419', shadow: '#2B150E', blush: '#7D3B4C' },
];

export const HAIR_STYLES: HairStyleOption[] = [
  { id: 'hair-waves', name: 'Royal Waves', starter: true },
  { id: 'hair-bun', name: 'Ballroom Updo', starter: true },
  { id: 'hair-braid', name: 'Crown Braid', starter: true },
  { id: 'hair-afro', name: 'Regal Crown Curls', starter: true },
  { id: 'hair-bob', name: 'Velvet Bob', starter: false, requiredStars: 3 },
  { id: 'hair-ringlets', name: 'Duchess Ringlets', starter: false, requiredStars: 6 },
  { id: 'hair-ponytail', name: 'High Gala Pony', starter: false, requiredStars: 12 },
  { id: 'hair-twinbuns', name: 'Starlight Twin Buns', starter: false, requiredStars: 18 },
  { id: 'hair-locs', name: 'Sovereign Braids', starter: false, requiredStars: 24 },
  { id: 'hair-cascade', name: 'Empress Cascade', starter: false, requiredStars: 32 },
];

export const HAIR_COLORS: HairColorOption[] = [
  { id: 'hcol-chestnut', name: 'Chestnut', base: '#6E3B2B', highlight: '#9B5B44', shadow: '#452117', starter: true },
  { id: 'hcol-honey', name: 'Champagne Blonde', base: '#DFB15B', highlight: '#F7D88B', shadow: '#A87C30', starter: true },
  { id: 'hcol-ebony', name: 'Midnight Ink', base: '#251D2B', highlight: '#463852', shadow: '#120C16', starter: true },
  { id: 'hcol-auburn', name: 'Rosewood Auburn', base: '#A6423A', highlight: '#D16A5A', shadow: '#6E2420', starter: true },
  { id: 'hcol-espresso', name: 'Dark Espresso', base: '#3D261C', highlight: '#634132', shadow: '#21130D', starter: true },
  { id: 'hcol-platinum', name: 'Moonlit Silver', base: '#D9DDE8', highlight: '#FFFFFF', shadow: '#9EA6BC', starter: false, requiredStars: 4 },
  { id: 'hcol-rose', name: 'Pastel Rosewater', base: '#DF8EA8', highlight: '#F8BDD0', shadow: '#A75974', starter: false, requiredStars: 8 },
  { id: 'hcol-lavender', name: 'Wisteria Mist', base: '#9A88C9', highlight: '#C4B7EC', shadow: '#655494', starter: false, requiredStars: 14 },
  { id: 'hcol-sapphire', name: 'Royal Sapphire', base: '#496EBA', highlight: '#7CA0EB', shadow: '#2A437A', starter: false, requiredStars: 20 },
  { id: 'hcol-emerald', name: 'Conservatory Jade', base: '#428F75', highlight: '#72C2A6', shadow: '#245947', starter: false, requiredStars: 26 },
  { id: 'hcol-crimson', name: 'Ruby Velvet', base: '#AD2E4B', highlight: '#E05A78', shadow: '#6E182C', starter: false, requiredStars: 34 },
  { id: 'hcol-gold', name: 'Spun Sovereign Gold', base: '#E8B838', highlight: '#FFF0A8', shadow: '#A67814', starter: false, requiredStars: 42 },
];

export const DRESSES: DressOption[] = [
  { id: 'dress-blush', name: 'Blush Rose Gown', primary: '#EE9DB4', shade: '#C96B88', trim: '#FDF6EE', accent: '#F3CF7A', starter: true },
  { id: 'dress-champagne', name: 'Champagne Silk', primary: '#F3D287', shade: '#C99B3B', trim: '#FFF8EB', accent: '#E289A4', starter: true },
  { id: 'dress-periwinkle', name: 'Sky Waltz Satin', primary: '#9AB8E8', shade: '#6385C0', trim: '#FDF6EE', accent: '#F3CF7A', starter: true },
  { id: 'dress-coral', name: 'Peony Sunset', primary: '#E88A7E', shade: '#B8584D', trim: '#FFF6ED', accent: '#F3CF7A', starter: false, requiredStars: 2 },
  { id: 'dress-mint', name: 'Conservatory Sage', primary: '#9AD4BA', shade: '#5E9F84', trim: '#FDF6EE', accent: '#F3CF7A', starter: false, requiredStars: 5 },
  { id: 'dress-lilac', name: 'Lilac Minuet', primary: '#BBA0E3', shade: '#8468B3', trim: '#FDF6EE', accent: '#F7D97E', starter: false, requiredStars: 9 },
  { id: 'dress-crimson', name: 'Ruby Opera Velvet', primary: '#B83350', shade: '#7D1D33', trim: '#F3CF7A', accent: '#FFF4E8', starter: false, requiredStars: 13 },
  { id: 'dress-emerald', name: 'Emerald Duchess', primary: '#3A8A68', shade: '#215941', trim: '#F3CF7A', accent: '#F5C7D6', starter: false, requiredStars: 17 },
  { id: 'dress-sapphire', name: 'Starlight Sapphire', primary: '#3E5FA8', shade: '#243C75', trim: '#E8F2FF', accent: '#F3CF7A', starter: false, requiredStars: 21 },
  { id: 'dress-plum', name: 'Velvet Sovereign', primary: '#8B4A73', shade: '#5A2748', trim: '#F3CF7A', accent: '#F7D8E2', starter: false, requiredStars: 25 },
  { id: 'dress-ivory', name: 'Heirloom Pearl Silk', primary: '#FFF4E8', shade: '#DFC5B0', trim: '#D49B38', accent: '#DF8EA8', starter: false, requiredStars: 29 },
  { id: 'dress-obsidian', name: 'Midnight Noir Gala', primary: '#33283D', shade: '#1D1524', trim: '#F3CF7A', accent: '#E07A9B', starter: false, requiredStars: 35 },
  { id: 'dress-teal', name: 'Peacock Empress', primary: '#2D7D8A', shade: '#195059', trim: '#F7D97E', accent: '#9BF0E1', starter: false, requiredStars: 40 },
  { id: 'dress-celestial', name: 'Golden Heir Couture', primary: '#F2C14E', shade: '#B88318', trim: '#FFFFFF', accent: '#7FE3FF', starter: false, requiredStars: 46 },
];

export const ACCESSORIES: AccessoryOption[] = [
  { id: 'acc-tiara', name: 'Golden Tiara', color: '#F3CF7A', accent: '#E27A9B', starter: true },
  { id: 'acc-ribbon', name: 'Silk Rose Bow', color: '#E27A9B', accent: '#FDF6EE', starter: true },
  { id: 'acc-glasses', name: 'Scholar Spectacles', color: '#D49B38', accent: '#C6E7F5', starter: true },
  { id: 'acc-pearls', name: 'Heirloom Pearl Comb', color: '#FFF9F2', accent: '#F3CF7A', starter: false, requiredStars: 3 },
  { id: 'acc-roses', name: 'Rosebud Garland', color: '#D64B72', accent: '#56A36D', starter: false, requiredStars: 7 },
  { id: 'acc-beret', name: 'Velvet Royal Beret', color: '#8F3154', accent: '#F3CF7A', starter: false, requiredStars: 11 },
  { id: 'acc-butterfly', name: 'Gilded Butterfly Pins', color: '#7FD8FF', accent: '#F3CF7A', starter: false, requiredStars: 16 },
  { id: 'acc-fascinator', name: 'Plumed Fascinator', color: '#FAF0E6', accent: '#C46F8B', starter: false, requiredStars: 22 },
  { id: 'acc-cat-ears', name: 'Velvet Cat Headband', color: '#3D273B', accent: '#F2B8C9', starter: false, requiredStars: 28 },
  { id: 'acc-tophat', name: 'Mini Aristocrat Hat', color: '#2B2233', accent: '#F3CF7A', starter: false, requiredStars: 33 },
  { id: 'acc-starburst', name: 'Sovereign Star Crown', color: '#F7D97E', accent: '#9A88C9', starter: false, requiredStars: 38 },
  { id: 'acc-halo', name: 'Celestial Diadem', color: '#FFFFFF', accent: '#7FE3FF', starter: false, requiredStars: 44 },
];

export const DEFAULT_APPEARANCE: PrincessAppearance = {
  skinToneId: 'skin-peach',
  hairStyleId: 'hair-waves',
  hairColorId: 'hcol-chestnut',
  dressId: 'dress-blush',
  accessoryId: 'acc-tiara',
};

export function getTotalStars(profile: PlayerProfile): {
  yellowStars: number;
  blueStars: number;
  totalStars: number;
} {
  let yellowStars = 0;
  let blueStars = 0;
  for (const rec of Object.values(profile.stageRecords)) {
    yellowStars += rec.adagioStars ?? 0;
    blueStars += rec.allegroStars ?? 0;
  }
  return { yellowStars, blueStars, totalStars: yellowStars + blueStars };
}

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
  const { totalStars } = getTotalStars(profile);

  const checkGroup = (items: Array<{ id: string; name: string; starter: boolean; requiredStars?: number }>) => {
    for (const item of items) {
      if (item.starter || (item.requiredStars !== undefined && totalStars >= item.requiredStars)) {
        if (!current.has(item.id)) {
          current.add(item.id);
          if (!item.starter) {
            newlyUnlockedNames.push(item.name);
          }
        }
      }
    }
  };

  checkGroup(DRESSES);
  checkGroup(HAIR_STYLES);
  checkGroup(HAIR_COLORS);
  checkGroup(ACCESSORIES);

  return {
    nextUnlockedIds: Array.from(current),
    newlyUnlockedNames,
  };
}
