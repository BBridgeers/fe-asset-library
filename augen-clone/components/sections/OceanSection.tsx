'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsapSetup';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { Link } from '@/components/primitives/Link';
import { HeroVideo } from '@/components/hero/HeroVideo';

type Props = {
  overhead: string;
  tagline: string;
  body: string;
  cta: { label: string; href: string };
  videoSrc: string;
  poster?: string;
};

/**
 * Second scroll-scrubbed video section, mirrors Hero. Reuses HeroVideo
 * verbatim — same pin, same rAF-throttled currentTime writes, same
 * touch/reduced-motion fallback. Only this section's chrome + copy differ.
 */
export function OceanSection({
  overhead,
  tagline,
  body,
  cta,
  videoSrc,
  poster,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || reduced) return;

    const ctx = gsap.context(() => {
      // Entrance: overhead label, tagline, body, cta rise in sequence.
      gsap.from('[data-ocean-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
      });

      if (sceneRef.current) {
        gsap.fromTo(
          sceneRef.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="ocean"
      data-ambient-blocker
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden"
    >
      {/* Overhead chapter + scroll indicator — same glass chips as the hero */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-20 mx-auto flex max-w-container items-start justify-between px-5 md:top-28 md:px-8">
        <span
          data-ocean-reveal
          className="label-mono pointer-events-auto px-3.5 py-2"
          style={{
            backgroundColor: 'rgba(17,17,17,0.5)',
            backdropFilter: 'blur(24px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '9999px',
            boxShadow:
              '0 1px 0 0 rgba(255,255,255,0.14) inset, 0 8px 24px -8px rgba(0,0,0,0.4)',
            color: 'rgba(237,234,227,0.9)',
          }}
        >
          0.05 {overhead}
        </span>
        <span
          data-ocean-reveal
          className="label-mono pointer-events-auto flex items-center gap-2 px-3.5 py-2"
          style={{
            backgroundColor: 'rgba(17,17,17,0.5)',
            backdropFilter: 'blur(24px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '9999px',
            boxShadow:
              '0 1px 0 0 rgba(255,255,255,0.14) inset, 0 8px 24px -8px rgba(0,0,0,0.4)',
            color: 'rgba(237,234,227,0.9)',
          }}
        >
          <span>Scroll</span>
          <span style={{ color: 'rgba(237,234,227,0.55)' }}>↓</span>
        </span>
      </div>

      {/* Video occupies the full section at z-0 */}
      <div
        ref={sceneRef}
        className="absolute inset-0 z-0"
        style={{ willChange: 'transform, opacity' }}
      >
        <HeroVideo src={videoSrc} poster={poster} triggerRef={sectionRef} preload="metadata" />
        {/* Readability veneer behind the bottom text block — same treatment as hero.
            Also serves as the seam into the Overview (CPU) section below. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
          style={{
            background:
              'linear-gradient(to top, rgba(245,243,238,0.94) 0%, rgba(245,243,238,0.6) 45%, rgba(245,243,238,0) 100%)',
          }}
        />
        {/* Top cream bleed so the seam from the hero above is clean. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[18%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(245,243,238,1) 0%, rgba(245,243,238,0.6) 45%, rgba(245,243,238,0) 100%)',
          }}
        />
      </div>

      {/* Bottom content block — tagline + body + cta */}
      <div className="relative z-10 mt-auto mb-20 w-full px-5 md:mb-28 md:px-8">
        <div className="mx-auto max-w-container">
          <h2
            ref={wordmarkRef}
            data-ocean-reveal
            className="m-0 font-display font-semibold text-fg"
            style={{
              fontSize: 'clamp(2.5rem, 6.5vw, 6.5rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              willChange: 'transform',
            }}
          >
            {tagline}
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr] md:gap-16 md:items-end">
            <p data-ocean-reveal className="max-w-prose text-base text-fg-muted md:text-lg">
              {body}
            </p>
            <div data-ocean-reveal className="md:text-right">
              <Link
                href={cta.href}
                className="font-mono text-xs uppercase tracking-[0.14em]"
              >
                {cta.label} →
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-container">
          <div className="hairline-top flex items-center justify-between py-4">
            <span className="label-mono">Ambient Series / 2026</span>
            <span className="label-mono">No. 0002</span>
          </div>
        </div>
      </div>
    </section>
  );
}
