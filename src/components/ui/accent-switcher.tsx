import { Check } from 'lucide-react';
import { ACCENTS, useAccent } from '@/hooks/useAccent';
import { cn } from '@/lib/utils';

export function AccentSwitcher({ className }: { className?: string }) {
  const { accent, setAccent } = useAccent();
  return (
    <div className={cn('flex items-center gap-1.5', className)} role="radiogroup" aria-label="Paleta de acento">
      {ACCENTS.map((a) => (
        <button
          key={a.id}
          type="button"
          role="radio"
          aria-checked={accent === a.id}
          aria-label={a.label}
          title={a.label}
          onClick={() => setAccent(a.id)}
          className={cn(
            'grid size-6 place-items-center rounded-full outline-none ring-offset-2 ring-offset-background transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring',
            accent === a.id && 'ring-2 ring-ring',
          )}
          style={{ background: a.swatch }}
        >
          {accent === a.id && <Check className="size-3.5 text-white drop-shadow" strokeWidth={3} />}
        </button>
      ))}
    </div>
  );
}
