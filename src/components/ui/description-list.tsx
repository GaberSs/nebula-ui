import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface DescriptionItem {
  term: ReactNode;
  value: ReactNode;
}

/** Reusable key/value description list for detail panels. */
export function DescriptionList({ items, className }: { items: DescriptionItem[]; className?: string }) {
  return (
    <dl className={cn('divide-y divide-border', className)}>
      {items.map((it, i) => (
        <div key={i} className="flex items-start justify-between gap-4 py-2.5">
          <dt className="text-sm text-muted-foreground">{it.term}</dt>
          <dd className="text-right text-sm font-medium">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
