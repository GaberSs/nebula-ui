import { cn } from '@/lib/utils';

interface ColorToken {
  name: string;
  varName: string;
  border?: boolean;
}

const COLOR_TOKENS: ColorToken[] = [
  { name: 'background', varName: '--background', border: true },
  { name: 'card', varName: '--card', border: true },
  { name: 'muted', varName: '--muted' },
  { name: 'primary', varName: '--primary' },
  { name: 'secondary', varName: '--secondary' },
  { name: 'accent', varName: '--accent' },
  { name: 'destructive', varName: '--destructive' },
  { name: 'border', varName: '--border' },
  { name: 'ring', varName: '--ring' },
];

export function ColorTokens({ className }: { className?: string }) {
  return (
    <div className={cn('grid grid-cols-3 gap-3 sm:grid-cols-5', className)}>
      {COLOR_TOKENS.map((t) => (
        <div key={t.name} className="flex flex-col gap-1.5">
          <div
            className={cn('h-14 w-full rounded-lg', t.border && 'border border-border')}
            style={{ background: `var(${t.varName})` }}
          />
          <div className="leading-tight">
            <p className="truncate text-xs font-medium">{t.name}</p>
            <p className="truncate font-mono text-[10px] text-muted-foreground">{t.varName}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const RADII: { name: string; cls: string }[] = [
  { name: 'sm', cls: 'rounded-sm' },
  { name: 'md', cls: 'rounded-md' },
  { name: 'lg', cls: 'rounded-lg' },
  { name: 'xl', cls: 'rounded-xl' },
  { name: 'full', cls: 'rounded-full' },
];

export function RadiusScale({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-end gap-4', className)}>
      {RADII.map((r) => (
        <div key={r.name} className="flex flex-col items-center gap-1.5">
          <div className={cn('size-14 border border-primary/40 bg-primary/15', r.cls)} />
          <span className="font-mono text-[10px] text-muted-foreground">{r.name}</span>
        </div>
      ))}
    </div>
  );
}

const SPACING = [1, 2, 3, 4, 6, 8, 12];

export function SpacingScale({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {SPACING.map((s) => (
        <div key={s} className="flex items-center gap-3">
          <span className="w-10 shrink-0 font-mono text-[10px] text-muted-foreground">{s * 4}px</span>
          <div className="h-3 rounded bg-primary" style={{ width: s * 12 }} />
          <span className="font-mono text-[10px] text-muted-foreground">p-{s}</span>
        </div>
      ))}
    </div>
  );
}
