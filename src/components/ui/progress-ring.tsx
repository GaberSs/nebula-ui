import { cn } from '@/lib/utils';

export interface ProgressRingProps {
  value: number; // 0–100
  size?: number;
  stroke?: number;
  tone?: 'primary' | 'success' | 'warning' | 'destructive';
  label?: string;
  className?: string;
}

const TONE = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  destructive: 'var(--destructive)',
};

/** Reusable circular progress indicator. */
export function ProgressRing({ value, size = 72, stroke = 7, tone = 'primary', label, className }: ProgressRingProps) {
  const pct = Math.min(100, Math.max(0, value));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div className={cn('relative inline-grid place-items-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" role="img" aria-label={label ?? `${Math.round(pct)}%`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={TONE[tone]}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct / 100)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-sm font-semibold tabular-nums">{Math.round(pct)}%</span>
    </div>
  );
}
