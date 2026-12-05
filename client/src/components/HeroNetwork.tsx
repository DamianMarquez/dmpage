import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

type Node = { x: number; y: number; vx: number; vy: number };

const LINK_DISTANCE = 130;
const POINTER_DISTANCE = 180;

/** Nodos conectados detrás del hero. Decorativo: se pausa fuera de pantalla. */
export default function HeroNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || prefersReducedMotion()) return;

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let pointer: { x: number; y: number } | null = null;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = Array.from({ length: width < 600 ? 28 : 70 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const link = (a: { x: number; y: number }, b: Node, max: number, strength: number) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > max) return;
      context.globalAlpha = (1 - distance / max) * strength;
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.strokeStyle = accent;
      context.fillStyle = accent;

      nodes.forEach((node, index) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        for (let other = index + 1; other < nodes.length; other++) link(node, nodes[other], LINK_DISTANCE, 0.35);
        if (pointer) link(pointer, node, POINTER_DISTANCE, 0.8);

        context.globalAlpha = 0.6;
        context.beginPath();
        context.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
        context.fill();
      });

      frame = requestAnimationFrame(draw);
    };

    const toggle = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      toggle();
    });
    visibility.observe(canvas);
    document.addEventListener('visibilitychange', toggle);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', toggle);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="hero-network" aria-hidden="true" />;
}
