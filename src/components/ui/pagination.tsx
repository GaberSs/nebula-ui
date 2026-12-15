import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PaginationProps {
  page: number; // 1-based
  pageCount: number;
  onPageChange: (page: number) => void;
  siblings?: number;
}

/** Builds a compact page list with ellipses: 1 … 4 5 [6] 7 8 … 20 */
function range(page: number, pageCount: number, siblings: number): (number | '…')[] {
  const items: (number | '…')[] = [];
  const left = Math.max(2, page - siblings);
  const right = Math.min(pageCount - 1, page + siblings);
  items.push(1);
  if (left > 2) items.push('…');
  for (let p = left; p <= right; p++) items.push(p);
  if (right < pageCount - 1) items.push('…');
  if (pageCount > 1) items.push(pageCount);
  return items;
}

export function Pagination({ page, pageCount, onPageChange, siblings = 1 }: PaginationProps) {
  if (pageCount <= 1) return null;
  const items = range(page, pageCount, siblings);
  const btn = 'inline-grid h-9 min-w-9 place-items-center rounded-md px-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40';

  return (
    <nav aria-label="Paginação" className="flex items-center gap-1">
      <button className={cn(btn, 'text-muted-foreground hover:bg-accent')} onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="Anterior">
        <ChevronLeft className="size-4" />
      </button>
      {items.map((it, i) =>
        it === '…' ? (
          <span key={`e${i}`} className="px-1 text-muted-foreground">…</span>
        ) : (
          <button
            key={it}
            onClick={() => onPageChange(it)}
            aria-current={it === page ? 'page' : undefined}
            className={cn(btn, it === page ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent')}
          >
            {it}
          </button>
        ),
      )}
      <button className={cn(btn, 'text-muted-foreground hover:bg-accent')} onClick={() => onPageChange(page + 1)} disabled={page >= pageCount} aria-label="Próxima">
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
