import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** Reusable keyboard key badge. */
export function Kbd({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-[0.7rem] font-medium text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}
