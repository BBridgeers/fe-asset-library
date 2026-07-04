'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

type Parallax = { x: number; y: number };

const LERP = 0.08;

/**
 * Normalized, lerped cursor position in range [-1, 1] relative to viewport center.
 * Returns a ref — consumers read in rAF to avoid render churn.
 * Disabled on coarse pointers (touch) and reduced-motion.
 */
export function useMouseParallax(): React.MutableRefObject<Parallax> {
  const ref = useRef<Parallax>({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) return;

    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      ref.current.x += (targetX - ref.current.x) * LERP;
      ref.current.y += (targetY - ref.current.y) * LERP;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return ref;
}
