import type { Game24Mode } from './types';

export type Op24 = '+' | '-' | '×' | '÷';
export type CardSuit = '♠' | '♥' | '♦' | '♣';

export interface Rational {
  n: number;
  d: number;
}

export interface CardItem24 {
  id: string;
  value: Rational;
  label: string;
  suit?: CardSuit;
  rankLabel?: string;
  isCombined: boolean;
}

export interface Hand24 {
  id: string;
  cards: CardItem24[];
  solvable: boolean;
  sampleSolution: string | null;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0 ? 1 : x;
}

export function makeRational(n: number, d = 1): Rational {
  if (d === 0) return { n: 0, d: 1 };
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (sign * n) / g, d: Math.abs(d) / g };
}

export function applyRationalOp(a: Rational, op: Op24, b: Rational): Rational | null {
  if (op === '+') return makeRational(a.n * b.d + b.n * a.d, a.d * b.d);
  if (op === '-') return makeRational(a.n * b.d - b.n * a.d, a.d * b.d);
  if (op === '×') return makeRational(a.n * b.n, a.d * b.d);
  if (op === '÷') {
    if (b.n === 0) return null;
    return makeRational(a.n * b.d, a.d * b.n);
  }
  return null;
}

export function isTwentyFour(r: Rational): boolean {
  return r.d === 1 && r.n === 24;
}

export function formatRational(r: Rational): string {
  if (r.d === 1) return String(r.n);
  return `${r.n}/${r.d}`;
}

export function rankToFace(v: number): string {
  if (v === 1) return 'A';
  if (v === 11) return 'J';
  if (v === 12) return 'Q';
  if (v === 13) return 'K';
  return String(v);
}

interface SolverNode {
  val: Rational;
  expr: string;
}

/**
 * Exact rational solver for the 24 card game over +, -, ×, ÷.
 * Guarantees 100% accuracy (including fractional intermediate steps like 8 / (3 - 8/3) = 24).
 */
export function solve24(nums: number[]): string | null {
  const initial: SolverNode[] = nums.map((n) => ({
    val: makeRational(n, 1),
    expr: String(n),
  }));

  function search(nodes: SolverNode[]): string | null {
    if (nodes.length === 1) {
      return isTwentyFour(nodes[0].val) ? nodes[0].expr : null;
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const rest: SolverNode[] = [];
        for (let k = 0; k < nodes.length; k++) {
          if (k !== i && k !== j) rest.push(nodes[k]);
        }

        const ops: Array<{ val: Rational | null; expr: string }> = [
          { val: applyRationalOp(a.val, '+', b.val), expr: `(${a.expr} + ${b.expr})` },
          { val: applyRationalOp(a.val, '×', b.val), expr: `(${a.expr} × ${b.expr})` },
          { val: applyRationalOp(a.val, '-', b.val), expr: `(${a.expr} - ${b.expr})` },
          { val: applyRationalOp(b.val, '-', a.val), expr: `(${b.expr} - ${a.expr})` },
          { val: applyRationalOp(a.val, '÷', b.val), expr: `(${a.expr} ÷ ${b.expr})` },
          { val: applyRationalOp(b.val, '÷', a.val), expr: `(${b.expr} ÷ ${a.expr})` },
        ];

        for (const candidate of ops) {
          if (!candidate.val) continue;
          const found = search([...rest, { val: candidate.val, expr: candidate.expr }]);
          if (found) return found;
        }
      }
    }
    return null;
  }

  const raw = search(initial);
  if (!raw) return null;
  return raw.startsWith('(') && raw.endsWith(')') ? raw.slice(1, -1) : raw;
}

const SUITS: CardSuit[] = ['♠', '♥', '♦', '♣'];

function drawFourDeckNumbers(): number[] {
  // Draw 4 cards from a standard 52-card deck (values 1..13, 4 copies each)
  const deck: number[] = [];
  for (let v = 1; v <= 13; v++) {
    for (let s = 0; s < 4; s++) deck.push(v);
  }
  const picked: number[] = [];
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(Math.random() * deck.length);
    picked.push(deck[idx]);
    deck.splice(idx, 1);
  }
  return picked;
}

export function dealHand24(mode: Game24Mode, handIndex: number): Hand24 {
  // In classic mode, aim for ~65% solvable and ~35% genuinely impossible hands
  const wantSolvable = mode === 'possible-only' ? true : Math.random() < 0.65;

  let chosenNums = [3, 8, 8, 3];
  let solution: string | null = null;

  for (let attempt = 0; attempt < 120; attempt++) {
    const nums = drawFourDeckNumbers();
    const sol = solve24(nums);
    if ((wantSolvable && sol !== null) || (!wantSolvable && sol === null)) {
      chosenNums = nums;
      solution = sol;
      break;
    }
  }

  // Fallback check if loop exhausted
  if (solution === null && wantSolvable) {
    solution = solve24(chosenNums);
  }

  const usedSuits = [...SUITS].sort(() => Math.random() - 0.5);
  const cards: CardItem24[] = chosenNums.map((v, idx) => ({
    id: `c24-${Date.now()}-${handIndex}-${idx}`,
    value: makeRational(v, 1),
    label: String(v),
    suit: usedSuits[idx % 4],
    rankLabel: rankToFace(v),
    isCombined: false,
  }));

  return {
    id: `hand24-${Date.now()}-${handIndex}`,
    cards,
    solvable: solution !== null,
    sampleSolution: solution,
  };
}
