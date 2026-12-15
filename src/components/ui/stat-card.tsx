import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { type ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Sparkline } from '@/components/ui/sparkline';
import { cn } from '@/lib/utils';

export interface StatCardProps {
  label: string;
  value: ReactNode;
  /** Signed percentage change, e.g. 12.4 or -3.1. */
  delta?: number;
  hint?: string;
  icon?: ReactNode;
  /** Optional trend series shown as a sparkline. */
  trend?: number[];
}

/** Reusable KPI card with an optional trend chip. */
export function StatCard({ label, value, delta, hint, icon, trend }: StatCardProps) {
  const up = (delta ?? 0) >= 0;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm text-muted-foreground">{label}</span>
        {icon && <span className="text-muted-foreground [&_svg]:size-4">{icon}</span>}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight tabular-nums">{value}</span>
        {trend && <Sparkline data={trend} tone={up ? 'success' : 'destructive'} className="mb-1" />}
      </div>
      <div className="mt-1 flex items-center gap-2">
        {delta !== undefined && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium tabular-nums',
              up ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive',
            )}
          >
            {up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}
