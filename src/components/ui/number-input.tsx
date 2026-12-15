import { Minus, Plus } from 'lucide-react';
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type' | 'min' | 'max' | 'step'> {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Optional text shown after the value (e.g. '%', 'kg'). */
  suffix?: string;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Reusable numeric input with steppers, clamping and keyboard support. */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  { value, onChange, min = -Infinity, max = Infinity, step = 1, suffix, className, disabled, ...props },
  ref,
) {
  const id = useId();
  const set = (n: number) => onChange(clamp(Number.isNaN(n) ? min === -Infinity ? 0 : min : n, min, max));

  return (
    <div
      className={cn(
        'inline-flex h-10 items-center rounded-md border border-input transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40',
        disabled && 'opacity-50',
        className,
      )}
    >
      <button
        type="button"
        aria-label="Diminuir"
        aria-controls={id}
        disabled={disabled || value <= min}
        onClick={() => set(value - step)}
        className="grid h-full w-9 place-items-center rounded-l-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus className="size-4" />
      </button>
      <div className="flex min-w-0 flex-1 items-center justify-center gap-1 border-x border-input px-2">
        <input
          id={id}
          ref={ref}
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ''}
          min={min === -Infinity ? undefined : min}
          max={max === Infinity ? undefined : max}
          step={step}
          disabled={disabled}
          onChange={(e) => set(e.target.valueAsNumber)}
          className="w-full [appearance:textfield] bg-transparent text-center text-sm tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          {...props}
        />
        {suffix && <span className="shrink-0 text-sm text-muted-foreground">{suffix}</span>}
      </div>
      <button
        type="button"
        aria-label="Aumentar"
        aria-controls={id}
        disabled={disabled || value >= max}
        onClick={() => set(value + step)}
        className="grid h-full w-9 place-items-center rounded-r-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
});
