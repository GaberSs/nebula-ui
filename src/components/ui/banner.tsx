import { X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const bannerVariants = cva('flex items-center gap-3 px-4 py-2.5 text-sm', {
  variants: {
    variant: {
      primary: 'bg-primary text-primary-foreground',
      muted: 'bg-muted text-foreground',
      success: 'bg-success/15 text-success',
      warning: 'bg-warning/15 text-warning',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export interface BannerProps extends VariantProps<typeof bannerVariants> {
  children: ReactNode;
  action?: ReactNode;
  dismissible?: boolean;
  className?: string;
}

/** Reusable announcement banner, optionally dismissible. */
export function Banner({ children, action, dismissible, variant, className }: BannerProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className={cn(bannerVariants({ variant }), 'rounded-lg', className)} role="status">
      <div className="flex-1">{children}</div>
      {action}
      {dismissible && (
        <button onClick={() => setOpen(false)} aria-label="Dispensar" className="rounded-sm opacity-80 transition-opacity hover:opacity-100">
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
