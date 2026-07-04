'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const LERP = 0.18;
const DOT = 8;

export function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = ref.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (el.style.opacity !== '1') el.style.opacity = '1';
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const tick = () => {
      x += (targetX - x) * LERP;
      y += (targetY - y) * LERP;
      el.style.transform = `translate3d(${x - DOT / 2}px, ${y - DOT / 2}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-fg opacity-0 transition-opacity duration-400 ease-expo mix-blend-difference"
      style={{ willChange: 'transform' }}
    />
  );
}
