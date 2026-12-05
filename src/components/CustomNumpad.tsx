import React from 'react';
import { Check, Delete, RotateCcw } from 'lucide-react';
import type { NumpadLayout } from '../game/types';

interface CustomNumpadProps {
  value: string;
  disabled: boolean;
  layout?: NumpadLayout;
  allowDecimal?: boolean;
  allowNegative?: boolean;
  allowFraction?: boolean;
  onDigit: (digit: string) => void;
  onDecimal?: () => void;
  onSlash?: () => void;
  onToggleSign?: () => void;
  onBackspace: () => void;
  onClear: () => void;
  onSubmit: () => void;
}

const ROWS = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
];

function isValidSubmittable(value: string): boolean {
  if (!value || value === '-' || value === '.' || value === '-.' || value === '/') return false;
  if (value.includes('/')) {
    const parts = value.split('/');
    if (parts.length !== 2) return false;
    const [num, den] = parts;
    if (!num || num === '-' || !den || Number(den) === 0) return false;
  }
  return true;
}

export const CustomNumpad: React.FC<CustomNumpadProps> = ({
  value,
  disabled,
  layout = 'default',
  allowDecimal = false,
  allowNegative = false,
  allowFraction = false,
  onDigit,
  onDecimal,
  onSlash,
  onToggleSign,
  onBackspace,
  onClear,
  onSubmit,
}) => {
  const canSubmit = !disabled && isValidSubmittable(value);
  const slashDisabled = disabled || value.length === 0 || value === '-' || value.includes('/');

  if (layout === 'default') {
    const hasSpecialBottom = allowDecimal || allowNegative || allowFraction;

    return (
      <div
        className="mx-auto grid h-full w-full max-w-[252px] landscape:max-w-[216px] sm:max-w-[292px] select-none grid-cols-4 grid-rows-4 gap-1.5 sm:gap-2"
        aria-label="Number pad"
      >
        {/* Digits 1-9 in the left 3x3 square block */}
        {ROWS.map((row, rowIdx) =>
          row.map((digit, colIdx) => (
            <button
              key={digit}
              type="button"
              disabled={disabled}
              onClick={() => onDigit(digit)}
              style={{ gridRowStart: rowIdx + 1, gridColumnStart: colIdx + 1 }}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              {digit}
            </button>
          ))
        )}

        {/* Right column: Clear + optional Del + tall Enter button on the right */}
        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={onClear}
          aria-label="Clear answer"
          style={{ gridRowStart: 1, gridColumnStart: 4 }}
          className="pixel-btn flex h-full w-full flex-col items-center justify-center gap-0.5 bg-[var(--t-key-alt)] text-[10px] sm:text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Clear</span>
        </button>

        {hasSpecialBottom ? (
          <>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              style={{ gridRowStart: 2, gridColumnStart: 4 }}
              className="pixel-btn flex h-full w-full flex-col items-center justify-center gap-0.5 bg-[var(--t-key-alt)] text-[10px] sm:text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Del</span>
            </button>

            <button
              type="button"
              disabled={!canSubmit}
              onClick={onSubmit}
              aria-label="Submit answer"
              className="pixel-btn col-start-4 row-start-3 row-span-2 flex h-full w-full flex-col items-center justify-center gap-1 bg-[var(--t-accent)] px-1 font-[family-name:var(--font-pixel)] text-[10px] sm:text-[11px] text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
            >
              <Check className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
              <span>Enter</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmit}
            aria-label="Submit answer"
            className="pixel-btn col-start-4 row-start-2 row-span-3 flex h-full w-full flex-col items-center justify-center gap-1 bg-[var(--t-accent)] px-1 font-[family-name:var(--font-pixel)] text-[10px] sm:text-[11px] text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
          >
            <Check className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
            <span>Enter</span>
          </button>
        )}

        {/* Row 4 left 3 columns */}
        {allowNegative && allowDecimal ? (
          <>
            <button
              type="button"
              disabled={disabled}
              onClick={onToggleSign}
              aria-label="Toggle negative sign"
              className="pixel-btn col-start-1 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-base font-bold text-[var(--t-soft)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn col-start-2 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.includes('.')}
              onClick={onDecimal}
              aria-label="Decimal point"
              className="pixel-btn col-start-3 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[var(--t-accent)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              .
            </button>
          </>
        ) : allowFraction ? (
          <>
            <button
              type="button"
              disabled={slashDisabled}
              onClick={onSlash}
              aria-label="Fraction bar"
              className="pixel-btn col-start-1 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[#68D391] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              /
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn col-start-2 col-span-2 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
          </>
        ) : allowNegative ? (
          <>
            <button
              type="button"
              disabled={disabled}
              onClick={onToggleSign}
              aria-label="Toggle negative sign"
              className="pixel-btn col-start-1 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-base font-bold text-[var(--t-soft)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn col-start-2 col-span-2 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
          </>
        ) : allowDecimal ? (
          <>
            <button
              type="button"
              disabled={disabled || value.includes('.')}
              onClick={onDecimal}
              aria-label="Decimal point"
              className="pixel-btn col-start-1 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[var(--t-accent)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              .
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn col-start-2 col-span-2 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last digit"
              className="pixel-btn col-start-1 row-start-4 flex h-full w-full flex-col items-center justify-center gap-0.5 bg-[var(--t-key-alt)] text-[10px] sm:text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Del</span>
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn col-start-2 col-span-2 row-start-4 flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
          </>
        )}
      </div>
    );
  }

  /* Alternative layout: original 3-column grid with full-width bottom Answer bar */
  return (
    <div className="flex h-full select-none flex-col gap-1.5 sm:gap-2" aria-label="Number pad">
      <div className="grid flex-1 grid-cols-3 grid-rows-4 gap-1.5 sm:gap-2">
        {ROWS.flat().map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={disabled}
            onClick={() => onDigit(digit)}
            className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
          >
            {digit}
          </button>
        ))}

        {/* Bottom numeric row adapts cleanly for integer, fraction, signed, or decimal stages */}
        {allowNegative && allowDecimal ? (
          <>
            <button
              type="button"
              disabled={disabled}
              onClick={onToggleSign}
              aria-label="Toggle negative sign"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-base font-bold text-[var(--t-soft)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.includes('.')}
              onClick={onDecimal}
              aria-label="Decimal point"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[var(--t-accent)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              .
            </button>
          </>
        ) : allowFraction ? (
          <>
            <button
              type="button"
              disabled={slashDisabled}
              onClick={onSlash}
              aria-label="Fraction bar"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[#68D391] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              /
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Del
            </button>
          </>
        ) : allowNegative ? (
          <>
            <button
              type="button"
              disabled={disabled}
              onClick={onToggleSign}
              aria-label="Toggle negative sign"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-base font-bold text-[var(--t-soft)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Del
            </button>
          </>
        ) : allowDecimal ? (
          <>
            <button
              type="button"
              disabled={disabled || value.includes('.')}
              onClick={onDecimal}
              aria-label="Decimal point"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key-alt)] text-xl font-bold text-[var(--t-accent)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              .
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Del
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onClear}
              aria-label="Clear answer"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Clear
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[var(--t-key)] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[var(--t-ink)] tabular-nums hover:bg-[var(--t-key-hover)] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last digit"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Del
            </button>
          </>
        )}
      </div>

      {/* Fixed-height Action Row */}
      {allowNegative && allowDecimal ? (
        <div className="grid h-10 landscape:h-9 sm:h-11 shrink-0 grid-cols-12 gap-1.5 sm:gap-2">
          <button
            type="button"
            disabled={disabled || value.length === 0}
            onClick={onClear}
            aria-label="Clear answer"
            className="pixel-btn col-span-3 inline-flex h-full items-center justify-center bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={disabled || value.length === 0}
            onClick={onBackspace}
            aria-label="Delete last character"
            className="pixel-btn col-span-3 inline-flex h-full items-center justify-center bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmit}
            className="pixel-btn col-span-6 inline-flex h-full items-center justify-center gap-1.5 bg-[var(--t-accent)] px-3 font-[family-name:var(--font-pixel)] text-xs text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            Answer
          </button>
        </div>
      ) : allowDecimal || allowFraction || allowNegative ? (
        <div className="grid h-10 landscape:h-9 sm:h-11 shrink-0 grid-cols-12 gap-1.5 sm:gap-2">
          <button
            type="button"
            disabled={disabled || value.length === 0}
            onClick={onClear}
            aria-label="Clear answer"
            className="pixel-btn col-span-4 inline-flex h-full items-center justify-center gap-1 bg-[var(--t-key-alt)] text-xs font-bold text-[var(--t-muted)] hover:bg-[var(--t-key-alt-hover)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Clear
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmit}
            className="pixel-btn col-span-8 inline-flex h-full items-center justify-center gap-2 bg-[var(--t-accent)] px-4 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            Answer
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={!canSubmit}
          onClick={onSubmit}
          className="pixel-btn inline-flex h-10 landscape:h-9 sm:h-11 w-full shrink-0 items-center justify-center gap-2 bg-[var(--t-accent)] px-4 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] cursor-pointer"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          Answer
        </button>
      )}
    </div>
  );
};
