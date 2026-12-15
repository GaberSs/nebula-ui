import { ChevronRight } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';

export interface Crumb {
  label: ReactNode;
  href?: string;
}

/** Reusable breadcrumb trail. The last item is marked as current. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Trilha de navegação">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={i}>
              <li>
                {last || !item.href ? (
                  <span className={last ? 'font-medium text-foreground' : 'text-muted-foreground'} aria-current={last ? 'page' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <a href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                )}
              </li>
              {!last && <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
