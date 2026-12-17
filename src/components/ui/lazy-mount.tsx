import { useEffect, useRef, useState, type ReactNode } from 'react';

interface LazyMountProps {
  children: ReactNode;
  /** Placeholder shown until the block scrolls into view. */
  fallback?: ReactNode;
  /** Root margin so the block mounts slightly before it's visible. */
  rootMargin?: string;
  /** Min height for the placeholder, to avoid layout jumps. */
  minHeight?: number;
}

/**
 * Defers mounting its children until they are about to enter the viewport.
 * Combined with React.lazy children, the code chunk is only fetched on demand.
 */
export function LazyMount({ children, fallback, rootMargin = '200px', minHeight = 240 }: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? children : fallback}
    </div>
  );
}
