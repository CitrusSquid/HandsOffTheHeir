import type { ColorSchemeId } from './types';

export interface ColorSchemeOption {
  id: ColorSchemeId;
  name: string;
  subtitle: string;
  metaThemeColor: string;
  swatches: {
    bg: string;
    card: string;
    accent: string;
    soft: string;
  };
}

export const COLOR_SCHEMES: ColorSchemeOption[] = [
  {
    id: 'royal-velvet',
    name: 'Royal Velvet',
    subtitle: 'Plum & Champagne Gold',
    metaThemeColor: '#1A0F18',
    swatches: {
      bg: '#1A0F18',
      card: '#261724',
      accent: '#F3CF7A',
      soft: '#F2B8C9',
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    subtitle: 'Deep Onyx & Forged Silver',
    metaThemeColor: '#090A0D',
    swatches: {
      bg: '#090A0D',
      card: '#13151B',
      accent: '#E5E9F0',
      soft: '#9AA4B8',
    },
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    subtitle: 'Pitch Black & Neon Pink',
    metaThemeColor: '#06050A',
    swatches: {
      bg: '#06050A',
      card: '#110B1A',
      accent: '#FF3B9A',
      soft: '#FF85C2',
    },
  },
  {
    id: 'emerald-court',
    name: 'Emerald Court',
    subtitle: 'Forest Velvet & Royal Gold',
    metaThemeColor: '#091914',
    swatches: {
      bg: '#091914',
      card: '#10261F',
      accent: '#F3CF7A',
      soft: '#8FE0BA',
    },
  },
  {
    id: 'midnight-sapphire',
    name: 'Midnight Sapphire',
    subtitle: 'Royal Navy & Ice Cyan',
    metaThemeColor: '#0A1024',
    swatches: {
      bg: '#0A1024',
      card: '#121C38',
      accent: '#7DD3FC',
      soft: '#9EC2FF',
    },
  },
];

export const COLOR_SCHEME_IDS: ColorSchemeId[] = COLOR_SCHEMES.map((s) => s.id);

export function getColorSchemeOption(id: ColorSchemeId): ColorSchemeOption {
  return COLOR_SCHEMES.find((s) => s.id === id) ?? COLOR_SCHEMES[0];
}
