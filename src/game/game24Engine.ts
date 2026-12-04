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

type AstOp = 'num' | '+' | '-' | '×' | '÷';

interface SolverNode {
  val: Rational;
  op: AstOp;
  num?: number;
  left?: SolverNode;
  right?: SolverNode;
  hasFracStep: boolean;
  hasNegStep: boolean;
  divCount: number;
  subCount: number;
}

function opPrecedence(op: AstOp): number {
  if (op === 'num') return 3;
  if (op === '×' || op === '÷') return 2;
  return 1;
}

/**
 * Renders a SolverNode into a properly-bracketed BODMAS expression using the
 * minimum number of bracket pairs required to preserve exact evaluation order.
 */
function formatMinimalAst(node: SolverNode): { text: string; bracketPairs: number } {
  if (node.op === 'num') {
    return { text: String(node.num ?? node.val.n), bracketPairs: 0 };
  }

  const leftNode = node.left!;
  const rightNode = node.right!;
  const leftFmt = formatMinimalAst(leftNode);
  const rightFmt = formatMinimalAst(rightNode);

  const myPrec = opPrecedence(node.op);
  const leftPrec = opPrecedence(leftNode.op);
  const rightPrec = opPrecedence(rightNode.op);

  const needLeftParens = leftPrec < myPrec;
  const needRightParens =
    rightPrec < myPrec ||
    (rightPrec === myPrec && (node.op === '-' || node.op === '÷'));

  const leftStr = needLeftParens ? `(${leftFmt.text})` : leftFmt.text;
  const rightStr = needRightParens ? `(${rightFmt.text})` : rightFmt.text;
  const opDisplay = node.op === '-' ? '−' : node.op;

  return {
    text: `${leftStr} ${opDisplay} ${rightStr}`,
    bracketPairs:
      leftFmt.bracketPairs +
      rightFmt.bracketPairs +
      (needLeftParens ? 1 : 0) +
      (needRightParens ? 1 : 0),
  };
}

function makeCombinedNode(
  a: SolverNode,
  op: '+' | '-' | '×' | '÷',
  b: SolverNode
): SolverNode | null {
  const val = applyRationalOp(a.val, op, b.val);
  if (!val) return null;
  return {
    val,
    op,
    left: a,
    right: b,
    hasFracStep: a.hasFracStep || b.hasFracStep || val.d !== 1,
    hasNegStep: a.hasNegStep || b.hasNegStep || val.n < 0,
    divCount: a.divCount + b.divCount + (op === '÷' ? 1 : 0),
    subCount: a.subCount + b.subCount + (op === '-' ? 1 : 0),
  };
}

/**
 * Exact rational solver for the 24 card game over +, -, ×, ÷.
 * Searches solutions and returns the simplest valid BODMAS expression
 * with the fewest bracket pairs (all brackets properly closed).
 */
export function solve24(nums: number[]): string | null {
  const initial: SolverNode[] = nums.map((n) => ({
    val: makeRational(n, 1),
    op: 'num',
    num: n,
    hasFracStep: false,
    hasNegStep: false,
    divCount: 0,
    subCount: 0,
  }));

  let bestExpr: string | null = null;
  let bestScore = Number.POSITIVE_INFINITY;

  function scoreCandidate(node: SolverNode, bracketPairs: number, textLen: number): number {
    // Primary: fewest bracket pairs (huge weight so minimal brackets always win)
    // Secondary: avoid fractional or negative intermediate steps
    // Tertiary: prefer simpler operations (+, × over −, ÷) and shorter length
    return (
      bracketPairs * 100000 +
      (node.hasFracStep ? 10000 : 0) +
      (node.hasNegStep ? 5000 : 0) +
      node.divCount * 400 +
      node.subCount * 100 +
      textLen
    );
  }

  function search(nodes: SolverNode[]): void {
    if (nodes.length === 1) {
      if (isTwentyFour(nodes[0].val)) {
        const formatted = formatMinimalAst(nodes[0]);
        const s = scoreCandidate(nodes[0], formatted.bracketPairs, formatted.text.length);
        if (s < bestScore) {
          bestScore = s;
          bestExpr = formatted.text;
        }
      }
      return;
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const rest: SolverNode[] = [];
        for (let k = 0; k < nodes.length; k++) {
          if (k !== i && k !== j) rest.push(nodes[k]);
        }

        const candidates: Array<SolverNode | null> = [
          makeCombinedNode(a, '+', b),
          makeCombinedNode(a, '×', b),
          makeCombinedNode(a, '-', b),
          makeCombinedNode(b, '-', a),
          makeCombinedNode(a, '÷', b),
          makeCombinedNode(b, '÷', a),
        ];

        for (const cand of candidates) {
          if (!cand) continue;
          search([...rest, cand]);
          // Early exit if we already found an optimal 0-bracket, clean all-+ / × solution
          if (bestScore < 50) return;
        }
      }
    }
  }

  search(initial);
  return bestExpr;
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

  const rawTokens = tokenize24(expression);
  if (!rawTokens || rawTokens.length === 0) return empty;

  // Silently append implied closing bracket(s) at the very end when evaluating
  // so prompts like "(6-2)*(2*3" complete naturally without modifying user input.
  let openDepth = 0;
  let validNesting = true;
  for (const t of rawTokens) {
    if (t.kind === 'lparen') openDepth++;
    else if (t.kind === 'rparen') {
      openDepth--;
      if (openDepth < 0) {
        validNesting = false;
        break;
      }
    }
  }
  const tokens: Tok[] =
    validNesting && openDepth > 0
      ? [...rawTokens, ...Array.from({ length: openDepth }, (): Tok => ({ kind: 'rparen' }))]
      : rawTokens;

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
