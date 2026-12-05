import { useEffect } from 'react';
import { prefersReducedMotion } from './motion';

/** Brillo que sigue al cursor e inclinación leve, con un único listener. */
export function useSpotlight(selector: string) {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let current: HTMLElement | null = null;
    const reset = () => {
      current?.style.removeProperty('--rx');
      current?.style.removeProperty('--ry');
      current = null;
    };

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(selector);
      if (card !== current) reset();
      if (!card) return;
      current = card;

      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);

    return () => {
      reset();
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, [selector]);
}
