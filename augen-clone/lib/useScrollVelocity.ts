'use client';

import { useEffect, useRef } from 'react';
import { useLenis } from './lenisContext';

const MAX_VELOCITY = 80;
const SMOOTHING = 0.1;

/**
 * Smoothed, normalized scroll velocity in range ~[-1, 1].
 * Returns a ref (not state) — consumers read .current in rAF/useFrame to avoid re-renders.
 */
export function useScrollVelocity(): React.MutableRefObject<number> {
  const velocityRef = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    let raw = 0;
    const onScroll = (e: { velocity: number }) => {
      raw = e.velocity;
    };
    lenis.on('scroll', onScroll);

    let rafId = 0;
    const tick = () => {
      const clamped = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, raw));
      const normalized = clamped / MAX_VELOCITY;
      velocityRef.current += (normalized - velocityRef.current) * SMOOTHING;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      lenis.off('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [lenis]);

  return velocityRef;
}
