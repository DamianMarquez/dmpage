import { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader';
import { useI18n } from '../i18n';
import { prefersReducedMotion } from '../hooks/motion';

export default function ZeroToOneSection() {
  const { t } = useI18n();
  const list = useRef<HTMLOListElement>(null);
  // 1 = línea completa: es lo que se ve en el HTML prerenderizado y sin movimiento
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const update = () => {
      const element = list.current;
      if (!element) return;
      const { top, height } = element.getBoundingClientRect();
      const travelled = (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.4 + height * 0.5);
      setProgress(Math.min(1, Math.max(0, travelled)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const { steps } = t.method;

  return (
    <section id="method">
      <SectionHeader index="02" title={t.method.title} />
      <h2>{t.method.heading}</h2>

      <ol className="zto-steps" ref={list} style={{ '--progress': progress } as React.CSSProperties}>
        <li className="zto-line" aria-hidden="true" />
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`zto-step${progress < index / steps.length ? ' pending' : ''}`}
          >
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
