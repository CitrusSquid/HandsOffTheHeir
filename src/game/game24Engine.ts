import type { Game24Mode } from './types';

export type CardSuit = '♠' | '♥' | '♦' | '♣';

export interface Rational {
  n: number;
  d: number;
}

export interface CardItem24 {
  id: string;
  value: number; // strictly 1..10
  suit: CardSuit;
  label: string;
}

export interface Hand24 {
  id: string;
  cards: CardItem24[];
  solvable: boolean;
  sampleSolution: string | null;
}

export interface Eval24Result {
  validSyntax: boolean;
  value: Rational | null;
  usedAllFourCards: boolean;
  isSolved24: boolean;
  displayValue: string | null;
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

export function applyRationalOp(
  a: Rational,
  op: '+' | '-' | '×' | '÷',
  b: Rational
): Rational | null {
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

interface SolverNode {
  val: Rational;
  expr: string;
}

/**
 * Exact rational solver for the 24 card game over +, -, ×, ÷.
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

/**
 * Draw 4 cards strictly from 1–10 (no face cards J/Q/K!).
 */
function drawFourCards1To10(): number[] {
  const deck: number[] = [];
  for (let v = 1; v <= 10; v++) {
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
  const wantSolvable = mode === 'possible-only' ? true : Math.random() < 0.68;

  let chosenNums = [3, 8, 8, 3];
  let solution: string | null = null;

  for (let attempt = 0; attempt < 150; attempt++) {
    const nums = drawFourCards1To10();
    const sol = solve24(nums);
    if ((wantSolvable && sol !== null) || (!wantSolvable && sol === null)) {
      chosenNums = nums;
      solution = sol;
      break;
    }
  }

  if (solution === null && wantSolvable) {
    solution = solve24(chosenNums);
  }

  const usedSuits = [...SUITS].sort(() => Math.random() - 0.5);
  const cards: CardItem24[] = chosenNums.map((v, idx) => ({
    id: `c24-${Date.now()}-${handIndex}-${idx}`,
    value: v,
    label: String(v),
    suit: usedSuits[idx % 4],
  }));

  return {
    id: `hand24-${Date.now()}-${handIndex}`,
    cards,
    solvable: solution !== null,
    sampleSolution: solution,
  };
}

/**
 * Full BODMAS exact-rational expression evaluator for 24 Mode.
 * Supports: numbers, +, -, −, ×, *, x, X, ÷, /, (, ).
 * Never throws; returns structured result so partial/incorrect sequences never penalize the player.
 */
type Tok =
  | { kind: 'num'; val: number }
  | { kind: 'op'; op: '+' | '-' | '×' | '÷' }
  | { kind: 'lparen' }
  | { kind: 'rparen' };

function tokenize24(raw: string): Tok[] | null {
  const tokens: Tok[] = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (ch === ' ' || ch === '\t') {
      i++;
      continue;
    }
    if (ch >= '0' && ch <= '9') {
      let numStr = '';
      while (i < raw.length && raw[i] >= '0' && raw[i] <= '9') {
        numStr += raw[i];
        i++;
      }
      tokens.push({ kind: 'num', val: Number(numStr) });
      continue;
    }
    if (ch === '+') {
      tokens.push({ kind: 'op', op: '+' });
      i++;
      continue;
    }
    if (ch === '-' || ch === '−') {
      tokens.push({ kind: 'op', op: '-' });
      i++;
      continue;
    }
    if (ch === '×' || ch === '*' || ch === 'x' || ch === 'X') {
      tokens.push({ kind: 'op', op: '×' });
      i++;
      continue;
    }
    if (ch === '÷' || ch === '/') {
      tokens.push({ kind: 'op', op: '÷' });
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ kind: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ kind: 'rparen' });
      i++;
      continue;
    }
    return null;
  }
  return tokens;
}

export function evaluateEquation24(
  expression: string,
  dealtCardValues: number[]
): Eval24Result {
  const empty: Eval24Result = {
    validSyntax: false,
    value: null,
    usedAllFourCards: false,
    isSolved24: false,
    displayValue: null,
  };

  const tokens = tokenize24(expression);
  if (!tokens || tokens.length === 0) return empty;

  const numbersUsed: number[] = [];
  for (const t of tokens) {
    if (t.kind === 'num') numbersUsed.push(t.val);
  }

  let pos = 0;

  // BODMAS recursive descent:
  // expr   -> term ( ('+' | '-') term )*
  // term   -> factor ( ('×' | '÷') factor )*
  // factor -> num | '(' expr ')'
  const parseExpr = (): Rational | null => {
    let left = parseTerm();
    if (!left) return null;
    while (pos < tokens.length) {
      const tok = tokens[pos];
      if (tok.kind === 'op' && (tok.op === '+' || tok.op === '-')) {
        pos++;
        const right = parseTerm();
        if (!right) return null;
        left = applyRationalOp(left, tok.op, right);
        if (!left) return null;
      } else {
        break;
      }
    }
    return left;
  };

  const parseTerm = (): Rational | null => {
    let left = parseFactor();
    if (!left) return null;
    while (pos < tokens.length) {
      const tok = tokens[pos];
      if (tok.kind === 'op' && (tok.op === '×' || tok.op === '÷')) {
        pos++;
        const right = parseFactor();
        if (!right) return null;
        left = applyRationalOp(left, tok.op, right);
        if (!left) return null;
      } else {
        break;
      }
    }
    return left;
  };

  const parseFactor = (): Rational | null => {
    if (pos >= tokens.length) return null;
    const tok = tokens[pos];
    if (tok.kind === 'num') {
      pos++;
      return makeRational(tok.val, 1);
    }
    if (tok.kind === 'lparen') {
      pos++;
      const inner = parseExpr();
      if (!inner) return null;
      if (pos >= tokens.length || tokens[pos].kind !== 'rparen') return null;
      pos++;
      return inner;
    }
    return null;
  };

  const val = parseExpr();
  if (!val || pos !== tokens.length) {
    return empty;
  }

  const sortedUsed = [...numbersUsed].sort((a, b) => a - b);
  const sortedDealt = [...dealtCardValues].sort((a, b) => a - b);
  const usedAllFourCards =
    sortedUsed.length === sortedDealt.length &&
    sortedUsed.every((n, idx) => n === sortedDealt[idx]);

  const solved = usedAllFourCards && isTwentyFour(val);
  return {
    validSyntax: true,
    value: val,
    usedAllFourCards,
    isSolved24: solved,
    displayValue: formatRational(val),
  };
}
