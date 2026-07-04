'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsapSetup';
import { LenisContext } from '@/lib/lenisContext';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    // In reduced-motion, skip Lenis — native scroll is simpler and safer.
    if (reduced) {
      setLenis(null);
      return;
    }

    const instance = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });

    const onLenisScroll = () => ScrollTrigger.update();
    instance.on('scroll', onLenisScroll);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    return () => {
      instance.off('scroll', onLenisScroll);
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
