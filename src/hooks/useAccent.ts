import { useEffect, useState } from 'react';

export type Accent = 'navy' | 'emerald' | 'violet' | 'rose';

export const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: 'navy', label: 'Navy', swatch: '#4f86f2' },
  { id: 'emerald', label: 'Esmeralda', swatch: '#34d399' },
  { id: 'violet', label: 'Violeta', swatch: '#a78bfa' },
  { id: 'rose', label: 'Rosa', swatch: '#fb7199' },
];

export function useAccent() {
  const [accent, setAccent] = useState<Accent>(() => {
    const stored = typeof localStorage !== 'undefined' ? (localStorage.getItem('ds-accent') as Accent | null) : null;
    return stored ?? 'navy';
  });

  useEffect(() => {
    const el = document.documentElement;
    if (accent === 'navy') el.removeAttribute('data-accent');
    else el.setAttribute('data-accent', accent);
    try {
      localStorage.setItem('ds-accent', accent);
    } catch {
      /* storage may be unavailable */
    }
  }, [accent]);

  return { accent, setAccent };
}
