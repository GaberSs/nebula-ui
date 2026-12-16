import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface CarouselProps {
  children: ReactNode[];
  className?: string;
  options?: Parameters<typeof useEmblaCarousel>[0];
}

/** Reusable carousel (embla) with prev/next controls and dot indicators. */
export function Carousel({ children, className, options }: CarouselProps) {
  const [ref, embla] = useEmblaCarousel({ align: 'start', loop: true, ...options });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    setSnaps(embla.scrollSnapList());
    embla.on('select', onSelect);
    onSelect();
    return () => { embla.off('select', onSelect); };
  }, [embla, onSelect]);

  const btn = 'inline-grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="overflow-hidden" ref={ref}>
        <div className="flex gap-4">
          {children.map((child, i) => (
            <div key={i} className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3">{child}</div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {snaps.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir para o slide ${i + 1}`}
              onClick={() => embla?.scrollTo(i)}
              className={cn('h-1.5 rounded-full transition-all', i === selected ? 'w-5 bg-primary' : 'w-1.5 bg-border')}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button className={btn} aria-label="Anterior" onClick={() => embla?.scrollPrev()}><ChevronLeft className="size-4" /></button>
          <button className={btn} aria-label="Próximo" onClick={() => embla?.scrollNext()}><ChevronRight className="size-4" /></button>
        </div>
      </div>
    </div>
  );
}
