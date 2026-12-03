# Hands off the Heir — Implementation Plan

**Hands off the Heir** is a 16-bit pixel-art math game designed for girls to master multiplication tables up to 12×12 while outsmarting an endless parade of boastful royal suitors on the ballroom floor. The game runs seamlessly across mobile and desktop devices with a tactile custom numpad, delivers full PWA installability with offline caching, and compiles into a completely self-contained offline `.html` file.

---

## Confirmed Design Decisions

- **Defeat Condition**: **3 total mistakes across the whole dance** (wrong answer or letting the suitor answer first counts as 1 mistake). On the 3rd mistake, the current suitor wins her hand and triggers the Wedding Defeat Screen where the princess remarks that this isn't so bad.
- **Stage Progression**: **Themed ballroom stages plus a Custom Ball table picker** covering times tables up to 12×12.
- **Aura & Skip-Every-Second Mechanic**: Answering quickly builds and sustains the princess's **Aura**. While Aura is active, she can **skip every second maths problem** (answer one fast → skip the next suitor → answer one fast → skip the next). Answering slowly lets the Aura decay, and any mistake resets it so it must be rebuilt through fast answers.
- **Procedural Question Generation**: Every question is **procedurally generated** at runtime—never drawn from a fixed scripted list—so players can replay stages endlessly without memorizing answer sequences.
- **Included Version 1 Extras**: Starter princess wardrobe customization saved to `localStorage` (with unlockable dresses, hairstyles, and accessories), a short skippable 4-panel pixel-art introductory cutscene, and a toggleable Web Audio API retro chiptune soundtrack and sound-effects synthesizer.
- **Visual Palette & Mood**: **16-bit royal pastel rose, cream, and gold** (`#FDF6EE`, `#F5D8E0`, `#D99BAE`, `#3A1F2D`, `#D49B38`, `#F3CF7A`).
- **Offline & PWA Delivery**: Full PWA configuration (`vite-plugin-pwa`, Web App Manifest, Workbox service worker, compliant 192px/512px/maskable/180px icons, in-app install button) plus a single-file offline `.html` build (`vite-plugin-singlefile`) with zero external network dependencies.

---

## Core Architecture

- **Procedural Math Engine (`src/game/mathEngine.ts`)**: Pluggable `MathTopicModule` architecture starting with `times-tables` (1×–12×) with randomized commutative operand order, anti-repeat sliding window, and adaptive weighting on missed facts. Designed to plug in Algebra, Trigonometry, and AAS Scholarship procedural generators later.
- **Speed-Maintained Aura Controller**: Tracks `auraEnergy (0..100)`, `auraActive`, and alternating `canSkipCurrent` gate so skilled fast players can skip every second problem while maintaining tempo.
- **16-Bit Pixel Art Canvas Engine (`src/game/pixelArt.ts`)**: Renders the Title Screen (smarmy prince + princess from behind doing math out of boredom), 4-panel Intro Cutscene, Animated Top-Down Ballroom Dance Floor (customized princess + suitor waltzing surrounded by other couples + dynamic aura rings + fleeing suitor animation), Wardrobe Model Preview, and Royal Wedding Defeat Screen (winning groom + customized princess).
- **Chiptune Web Audio Synthesizer (`src/game/audioEngine.ts`)**: Pure Web Audio API 3/4 royal waltz music and retro game sound effects with zero external audio files.
- **Local Persistence (`src/game/storage.ts`)**: Saves princess appearance, unlocked wardrobe items, stage star ratings, best streaks, intro-seen state, and audio preferences to `localStorage`.
- **PWA & Single-File Offline Export**: `vite-plugin-pwa` for installable offline PWA + `vite.offline.config.ts` (`vite-plugin-singlefile`) producing a standalone double-clickable `.html` file.
