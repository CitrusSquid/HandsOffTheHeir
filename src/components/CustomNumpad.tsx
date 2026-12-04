import React from 'react';
import { Check, Delete, RotateCcw } from 'lucide-react';

interface CustomNumpadProps {
  value: string;
  disabled: boolean;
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

  return (
    <div className="flex h-full select-none flex-col gap-1.5 sm:gap-2" aria-label="Number pad">
      <div className="grid flex-1 grid-cols-3 grid-rows-4 gap-1.5 sm:gap-2">
        {ROWS.flat().map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={disabled}
            onClick={() => onDigit(digit)}
            className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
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
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#2B1928] text-base font-bold text-[#F2B8C9] hover:bg-[#3A2236]"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.includes('.')}
              onClick={onDecimal}
              aria-label="Decimal point"
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#2B1928] text-xl font-bold text-[#F3CF7A] hover:bg-[#3A2236]"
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
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#2B1928] text-xl font-bold text-[#68D391] hover:bg-[#3A2236]"
            >
              /
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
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
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#2B1928] text-base font-bold text-[#F2B8C9] hover:bg-[#3A2236]"
            >
              ±
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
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
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#2B1928] text-xl font-bold text-[#F3CF7A] hover:bg-[#3A2236]"
            >
              .
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last character"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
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
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Clear
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onDigit('0')}
              className="pixel-btn flex h-full w-full items-center justify-center bg-[#362233] font-[family-name:var(--font-sans)] text-lg sm:text-xl font-bold text-[#FAF0E6] tabular-nums hover:bg-[#462D42]"
            >
              0
            </button>
            <button
              type="button"
              disabled={disabled || value.length === 0}
              onClick={onBackspace}
              aria-label="Delete last digit"
              className="pixel-btn inline-flex h-full w-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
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
            className="pixel-btn col-span-3 inline-flex h-full items-center justify-center bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={disabled || value.length === 0}
            onClick={onBackspace}
            aria-label="Delete last character"
            className="pixel-btn col-span-3 inline-flex h-full items-center justify-center bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmit}
            className="pixel-btn col-span-6 inline-flex h-full items-center justify-center gap-1.5 bg-[#F3CF7A] px-3 font-[family-name:var(--font-pixel)] text-xs text-[#1A0F18] hover:bg-[#F7DC94]"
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
            className="pixel-btn col-span-4 inline-flex h-full items-center justify-center gap-1 bg-[#2B1928] text-xs font-bold text-[#CFAFB9] hover:bg-[#3A2236]"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Clear
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmit}
            className="pixel-btn col-span-8 inline-flex h-full items-center justify-center gap-2 bg-[#F3CF7A] px-4 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#1A0F18] hover:bg-[#F7DC94]"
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
          className="pixel-btn inline-flex h-10 landscape:h-9 sm:h-11 w-full shrink-0 items-center justify-center gap-2 bg-[#F3CF7A] px-4 font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#1A0F18] hover:bg-[#F7DC94]"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          Answer
        </button>
      )}
    </div>
  );
};
