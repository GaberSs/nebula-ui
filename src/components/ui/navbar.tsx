import { Menu } from 'lucide-react';
import { type ReactNode } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  brand: ReactNode;
  items: NavItem[];
  actions?: ReactNode;
  className?: string;
}

/** Reusable top navigation bar with a responsive mobile drawer. */
export function Navbar({ brand, items, actions, className }: NavbarProps) {
  return (
    <header className={cn('flex h-14 items-center justify-between gap-4 rounded-lg border border-border bg-card px-4', className)}>
      <div className="flex items-center gap-6">
        <div className="font-semibold">{brand}</div>
        <nav className="hidden items-center gap-1 md:flex">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              aria-current={it.active ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                it.active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {it.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <Sheet>
          <SheetTrigger className="inline-grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden" aria-label="Abrir menu">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <nav className="mt-6 flex flex-col gap-1">
              {items.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  className={cn('rounded-md px-3 py-2 text-sm font-medium transition-colors', it.active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground')}
                >
                  {it.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
