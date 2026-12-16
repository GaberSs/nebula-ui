import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface PageNavItem {
  id: string;
  label: string;
}

/** Reusable sticky in-page navigation with scroll-spy (highlights the section in view). */
export function PageNav({ items, className }: { items: PageNavItem[]; className?: string }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={cn('flex flex-col gap-0.5 text-sm', className)} aria-label="Seções">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          aria-current={active === it.id ? 'true' : undefined}
          className={cn(
            'rounded-md border-l-2 px-3 py-1.5 transition-colors',
            active === it.id
              ? 'border-primary bg-accent/60 font-medium text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          )}
        >
          {it.label}
        </a>
      ))}
    </nav>
  );
}
