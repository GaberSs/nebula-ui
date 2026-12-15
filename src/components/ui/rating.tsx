import { Star } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  readOnly?: boolean;
  className?: string;
}

/** Reusable star rating. Controlled; read-only mode for display. */
export function Rating({ value, onChange, max = 5, readOnly, className }: RatingProps) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value;
  return (
    <div className={cn('inline-flex items-center gap-0.5', className)} role={readOnly ? 'img' : 'radiogroup'} aria-label={`Avaliação: ${value} de ${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const n = i + 1;
        const active = n <= shown;
        return (
          <button
            key={n}
            type="button"
            disabled={readOnly}
            aria-label={`${n} estrela${n > 1 ? 's' : ''}`}
            aria-checked={value === n}
            onMouseEnter={() => !readOnly && setHover(n)}
            onMouseLeave={() => !readOnly && setHover(null)}
            onClick={() => onChange?.(n)}
            className={cn('rounded-sm outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring', !readOnly && 'hover:scale-110', readOnly && 'cursor-default')}
          >
            <Star className={cn('size-5 transition-colors', active ? 'fill-warning text-warning' : 'fill-transparent text-muted-foreground/40')} />
          </button>
        );
      })}
    </div>
  );
}
