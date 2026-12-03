import React, { useState } from 'react';
import { ArrowLeft, Check, Crown, Lock, Palette, Scissors, Star, User } from 'lucide-react';
import { drawAccessoryIcon, drawWardrobePreview } from '../game/pixelArt';
import type { PlayerProfile, PrincessAppearance, WardrobeCategory } from '../game/types';
import {
  ACCESSORIES,
  DRESSES,
  getTotalStars,
  HAIR_COLORS,
  HAIR_STYLES,
  SKIN_TONES,
} from '../game/wardrobeData';
import { PixelCanvas } from './PixelCanvas';

interface WardrobeScreenProps {
  profile: PlayerProfile;
  onUpdateAppearance: (next: PrincessAppearance) => void;
  onBack: () => void;
}

const DressSilhouetteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 3l2 4h4l2-4" />
    <path d="M9 7l-1 4h8l-1-4" />
    <path d="M8 11l-4 10h16l-4-10" />
  </svg>
);

const TABS: Array<{ id: WardrobeCategory; label: string; icon: React.ReactNode }> = [
  { id: 'dress', label: 'Dresses', icon: <DressSilhouetteIcon className="h-5 w-5" /> },
  { id: 'hairStyle', label: 'Hairstyles', icon: <Scissors className="h-5 w-5" /> },
  { id: 'hairColor', label: 'Hair Color', icon: <Palette className="h-5 w-5" /> },
  { id: 'accessory', label: 'Accessories', icon: <Crown className="h-5 w-5" /> },
  { id: 'skin', label: 'Skin Tone', icon: <User className="h-5 w-5" /> },
];

export const WardrobeScreen: React.FC<WardrobeScreenProps> = ({
  profile,
  onUpdateAppearance,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<WardrobeCategory>('dress');
  const [lockedMessage, setLockedMessage] = useState<string | null>(null);
  const unlocked = new Set(profile.unlockedIds);
  const { yellowStars, blueStars, totalStars } = getTotalStars(profile);

  const selectOrNotify = (
    id: string,
    isUnlocked: boolean,
    requiredStars: number | undefined,
    field: keyof PrincessAppearance
  ) => {
    if (!isUnlocked) {
      const needed = Math.max(1, (requiredStars ?? 1) - totalStars);
      setLockedMessage(
        `Requires ${requiredStars ?? 0} total stars (${needed} more ★ from Adagio or Allegro dances).`
      );
      return;
    }
    setLockedMessage(null);
    onUpdateAppearance({
      ...profile.appearance,
      [field]: id,
    });
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-5 sm:px-6 lg:py-7">
      <header className="flex items-center justify-between gap-3 border-b-2 border-[#5E3B54]/60 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="pixel-btn inline-flex min-h-[44px] items-center gap-1.5 bg-[#2E1C2B] px-3.5 py-2 text-xs font-bold text-[#FAF0E6] hover:bg-[#3A2437] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            Back
          </button>
          <h1 className="font-[family-name:var(--font-pixel)] text-lg sm:text-xl text-[#FAF0E6]">
            Royal Wardrobe
          </h1>
        </div>

        <div className="bg-[#281524] border-2 border-[#6B3E5E] px-2.5 py-1.5 flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#F3CF7A]">
            <Star className="w-3.5 h-3.5 fill-[#F3CF7A] text-[#F3CF7A]" />
            {yellowStars}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#5CC8FF]">
            <Star className="w-3.5 h-3.5 fill-[#5CC8FF] text-[#5CC8FF]" />
            {blueStars}
          </span>
        </div>
      </header>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Live Mirror & Ballroom Dance Preview */}
        <section className="lg:col-span-5">
          <div className="pixel-frame bg-[#261724] p-4">
            <PixelCanvas
              width={128}
              height={88}
              ariaLabel="Live pixel-art preview of your customized princess in both a gilded royal mirror and a candlelit ballroom waltz pose"
              className="aspect-[128/88] w-full border-2 border-[#0E070D]"
              onDraw={(ctx, frame) => drawWardrobePreview(ctx, profile.appearance, frame)}
            />
            <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#CFAFB9]">
              <span>Royal Mirror View</span>
              <span>Ballroom Waltz View</span>
            </div>
          </div>

          {lockedMessage && (
            <div
              role="status"
              className="mt-3 border-2 border-[#D49B38] bg-[#2E1F1A] p-3 text-xs font-bold text-[#F3CF7A]"
            >
              {lockedMessage}
            </div>
          )}
        </section>

        {/* Right: Equal-Size Icon-Only Clothing/Appearance Category Buttons & Expanded Items */}
        <section className="lg:col-span-7">
          <div
            className="grid grid-cols-5 gap-2"
            role="tablist"
            aria-label="Wardrobe categories"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={tab.label}
                  title={tab.label}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setLockedMessage(null);
                  }}
                  className={`pixel-btn flex h-12 w-full items-center justify-center cursor-pointer ${
                    isActive
                      ? 'bg-[#F3CF7A] text-[#1A0F18]'
                      : 'bg-[#2E1C2B] text-[#CFAFB9] hover:bg-[#3A2437]'
                  }`}
                >
                  {tab.icon}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activeTab === 'dress' &&
              DRESSES.map((item) => {
                const isUnlocked =
                  item.starter ||
                  unlocked.has(item.id) ||
                  (item.requiredStars !== undefined && totalStars >= item.requiredStars);
                const selected = profile.appearance.dressId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      selectOrNotify(item.id, isUnlocked, item.requiredStars, 'dressId')
                    }
                    className={`pixel-btn flex min-h-[60px] items-center justify-between gap-3 p-3 text-left cursor-pointer ${
                      selected
                        ? 'bg-[#4E2841] text-[#FAF0E6]'
                        : isUnlocked
                          ? 'bg-[#261724] text-[#FAF0E6] hover:bg-[#332030]'
                          : 'bg-[#20131E] text-[#CFAFB9] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-9 w-9 shrink-0 border-2 border-[#0E070D]"
                        style={{
                          background: `linear-gradient(135deg, ${item.primary} 55%, ${item.accent} 55%)`,
                        }}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#FAF0E6]">{item.name}</span>
                        {!isUnlocked && item.requiredStars !== undefined && (
                          <span className="block text-[11px] font-bold text-[#F3CF7A]">
                            Unlock at {item.requiredStars} ★
                          </span>
                        )}
                      </div>
                    </div>
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-label="Equipped" />
                    ) : !isUnlocked ? (
                      <Lock className="h-4 w-4 shrink-0 text-[#CFAFB9]" aria-label="Locked" />
                    ) : null}
                  </button>
                );
              })}

            {activeTab === 'hairStyle' &&
              HAIR_STYLES.map((item) => {
                const isUnlocked =
                  item.starter ||
                  unlocked.has(item.id) ||
                  (item.requiredStars !== undefined && totalStars >= item.requiredStars);
                const selected = profile.appearance.hairStyleId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      selectOrNotify(item.id, isUnlocked, item.requiredStars, 'hairStyleId')
                    }
                    className={`pixel-btn flex min-h-[58px] items-center justify-between gap-3 p-3 text-left cursor-pointer ${
                      selected
                        ? 'bg-[#4E2841]'
                        : isUnlocked
                          ? 'bg-[#261724] hover:bg-[#332030]'
                          : 'bg-[#20131E] opacity-80'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold text-[#FAF0E6]">{item.name}</span>
                      {!isUnlocked && item.requiredStars !== undefined && (
                        <span className="block text-[11px] font-bold text-[#F3CF7A]">
                          Unlock at {item.requiredStars} ★
                        </span>
                      )}
                    </div>
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-label="Equipped" />
                    ) : !isUnlocked ? (
                      <Lock className="h-4 w-4 shrink-0 text-[#CFAFB9]" aria-label="Locked" />
                    ) : null}
                  </button>
                );
              })}

            {activeTab === 'hairColor' &&
              HAIR_COLORS.map((item) => {
                const isUnlocked =
                  item.starter ||
                  unlocked.has(item.id) ||
                  (item.requiredStars !== undefined && totalStars >= item.requiredStars);
                const selected = profile.appearance.hairColorId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      selectOrNotify(item.id, isUnlocked, item.requiredStars, 'hairColorId')
                    }
                    className={`pixel-btn flex min-h-[58px] items-center justify-between gap-3 p-3 text-left cursor-pointer ${
                      selected
                        ? 'bg-[#4E2841]'
                        : isUnlocked
                          ? 'bg-[#261724] hover:bg-[#332030]'
                          : 'bg-[#20131E] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-8 w-8 shrink-0 border-2 border-[#0E070D]"
                        style={{ backgroundColor: item.base }}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#FAF0E6]">{item.name}</span>
                        {!isUnlocked && item.requiredStars !== undefined && (
                          <span className="block text-[11px] font-bold text-[#F3CF7A]">
                            Unlock at {item.requiredStars} ★
                          </span>
                        )}
                      </div>
                    </div>
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-label="Equipped" />
                    ) : !isUnlocked ? (
                      <Lock className="h-4 w-4 shrink-0 text-[#CFAFB9]" aria-label="Locked" />
                    ) : null}
                  </button>
                );
              })}

            {/* Accessories show actual pixel-art clothing/headgear item previews instead of colors! */}
            {activeTab === 'accessory' &&
              ACCESSORIES.map((item) => {
                const isUnlocked =
                  item.starter ||
                  unlocked.has(item.id) ||
                  (item.requiredStars !== undefined && totalStars >= item.requiredStars);
                const selected = profile.appearance.accessoryId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      selectOrNotify(item.id, isUnlocked, item.requiredStars, 'accessoryId')
                    }
                    className={`pixel-btn flex min-h-[60px] items-center justify-between gap-3 p-3 text-left cursor-pointer ${
                      selected
                        ? 'bg-[#4E2841]'
                        : isUnlocked
                          ? 'bg-[#261724] hover:bg-[#332030]'
                          : 'bg-[#20131E] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <PixelCanvas
                        width={24}
                        height={24}
                        animate={false}
                        ariaLabel={`${item.name} preview`}
                        className="h-9 w-9 shrink-0 border-2 border-[#0E070D]"
                        onDraw={(ctx) => drawAccessoryIcon(ctx, item)}
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#FAF0E6]">{item.name}</span>
                        {!isUnlocked && item.requiredStars !== undefined && (
                          <span className="block text-[11px] font-bold text-[#F3CF7A]">
                            Unlock at {item.requiredStars} ★
                          </span>
                        )}
                      </div>
                    </div>
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-label="Equipped" />
                    ) : !isUnlocked ? (
                      <Lock className="h-4 w-4 shrink-0 text-[#CFAFB9]" aria-label="Locked" />
                    ) : null}
                  </button>
                );
              })}

            {/* Skin Tones are NEVER locked, including deep/dark skin tones */}
            {activeTab === 'skin' &&
              SKIN_TONES.map((item) => {
                const selected = profile.appearance.skinToneId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectOrNotify(item.id, true, undefined, 'skinToneId')}
                    className={`pixel-btn flex min-h-[58px] items-center justify-between gap-3 p-3 text-left cursor-pointer ${
                      selected ? 'bg-[#4E2841]' : 'bg-[#261724] hover:bg-[#332030]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-8 w-8 shrink-0 border-2 border-[#0E070D]"
                        style={{ backgroundColor: item.base }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold text-[#FAF0E6]">{item.name}</span>
                    </div>
                    {selected && (
                      <Check className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-label="Equipped" />
                    )}
                  </button>
                );
              })}
          </div>
        </section>
      </div>
    </main>
  );
};
