import { cva, type VariantProps } from 'class-variance-authority';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const alertVariants = cva('relative flex gap-3 rounded-lg border p-4 text-sm', {
  variants: {
    variant: {
      info: 'border-primary/30 bg-primary/5 text-foreground [&_svg]:text-primary',
      success: 'border-success/30 bg-success/5 text-foreground [&_svg]:text-success',
      warning: 'border-warning/30 bg-warning/5 text-foreground [&_svg]:text-warning',
      destructive: 'border-destructive/30 bg-destructive/5 text-foreground [&_svg]:text-destructive',
    },
  },
  defaultVariants: { variant: 'info' },
});

const ICON = { info: Info, success: CheckCircle2, warning: AlertTriangle, destructive: XCircle };

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>, VariantProps<typeof alertVariants> {
  title?: ReactNode;
}

export function Alert({ className, variant = 'info', title, children, ...props }: AlertProps) {
  const Icon = ICON[variant ?? 'info'];
  return (
    <div role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <Icon className="mt-0.5 size-4 shrink-0" />
      <div className="flex flex-col gap-0.5">
        {title && <p className="font-medium leading-none">{title}</p>}
        {children && <div className="text-muted-foreground">{children}</div>}
      </div>
    </div>
  );
}
