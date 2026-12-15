import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TimelineItem {
  title: ReactNode;
  time?: string;
  description?: ReactNode;
  tone?: 'primary' | 'success' | 'warning' | 'destructive' | 'muted';
}

const DOT = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  muted: 'bg-muted-foreground',
};

/** Reusable vertical timeline / activity feed. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative flex flex-col">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li key={i} className="flex gap-3.5 pb-5 last:pb-0">
            <div className="flex flex-col items-center">
              <span className={cn('mt-1 size-2.5 shrink-0 rounded-full ring-4 ring-background', DOT[it.tone ?? 'primary'])} />
              {!last && <span className="w-px flex-1 bg-border" />}
            </div>
            <div className="flex flex-col gap-0.5 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">{it.title}</span>
                {it.time && <span className="text-xs text-muted-foreground tabular-nums">{it.time}</span>}
              </div>
              {it.description && <span className="text-sm text-muted-foreground">{it.description}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
