import { Check } from 'lucide-react';
import { Fragment } from 'react';
import { cn } from '@/lib/utils';

export interface StepperProps {
  steps: string[];
  current: number; // 0-based index of the active step
  className?: string;
}

/** Reusable horizontal stepper for multi-step flows. */
export function Stepper({ steps, current, className }: StepperProps) {
  return (
    <ol className={cn('flex items-center', className)}>
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        const last = i === steps.length - 1;
        return (
          <Fragment key={i}>
            <li className="flex items-center gap-2">
              <span
                className={cn(
                  'grid size-8 shrink-0 place-items-center rounded-full border text-sm font-medium transition-colors',
                  done && 'border-primary bg-primary text-primary-foreground',
                  active && 'border-primary text-primary',
                  !done && !active && 'border-border text-muted-foreground',
                )}
              >
                {done ? <Check className="size-4" /> : i + 1}
              </span>
              <span className={cn('hidden text-sm sm:block', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>{label}</span>
            </li>
            {!last && <span className={cn('mx-2 h-px flex-1 transition-colors', i < current ? 'bg-primary' : 'bg-border')} />}
          </Fragment>
        );
      })}
    </ol>
  );
}
