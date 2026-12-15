import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

export interface PinInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  className?: string;
}

/** Reusable one-time-code / PIN input with paste and arrow-key support. */
export function PinInput({ value, onChange, length = 6, className }: PinInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const chars = value.padEnd(length).slice(0, length).split('');

  const setChar = (i: number, c: string) => {
    const next = chars.slice();
    next[i] = c;
    onChange(next.join('').replace(/\s/g, ''));
    if (c && i < length - 1) refs.current[i + 1]?.focus();
  };

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !chars[i]?.trim() && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (digits) {
      onChange(digits);
      refs.current[Math.min(digits.length, length - 1)]?.focus();
    }
  };

  return (
    <div className={cn('flex gap-2', className)}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          value={chars[i]?.trim() ?? ''}
          inputMode="numeric"
          maxLength={1}
          aria-label={`Dígito ${i + 1}`}
          onChange={(e) => setChar(i, e.target.value.replace(/\D/g, '').slice(-1))}
          onKeyDown={(e) => onKey(i, e)}
          onPaste={onPaste}
          className="size-11 rounded-md border border-input bg-transparent text-center text-lg font-semibold tabular-nums outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/40"
        />
      ))}
    </div>
  );
}
