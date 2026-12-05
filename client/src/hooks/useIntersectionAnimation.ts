import { useEffect } from 'react';
import { prefersReducedMotion } from './motion';

export function useIntersectionAnimation(selector: string) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Los que entran juntos aparecen escalonados
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            (entry.target as HTMLElement).style.setProperty('--reveal-delay', `${order * 140}ms`);
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.1 }
    );

    // Solo se ocultan los elementos que todavía no están a la vista: el HTML prerenderizado se ve completo
    const elements = [...document.querySelectorAll(selector)].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight
    );

    elements.forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [selector]);
}
