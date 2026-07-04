'use client';

import { useEffect, useRef } from 'react';
import { Link } from '@/components/primitives/Link';
import { gsap } from '@/lib/gsapSetup';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

export function Overview() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // Autoplay + loop the flowers video on mount
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.loop = true;
    const play = () => void v.play().catch(() => void 0);
    if (v.readyState >= 2) play();
    else v.addEventListener('loadeddata', play, { once: true });
    return () => v.removeEventListener('loadeddata', play);
  }, []);

  // Scroll-scrubbed bubble reveal. No dim or backdrop blur — just the bubble
  // emerging from blur on the left side.
  useEffect(() => {
    const section = sectionRef.current;
    const wrap = videoWrapRef.current;
    const bubble = bubbleRef.current;
    if (!section || !wrap || !bubble) return;

    if (reduced) {
      gsap.set(bubble, { opacity: 1, x: 0, scale: 1, filter: 'none' });
      return;
    }

    const ctx = gsap.context(() => {
      // Parallax on the video
      gsap.fromTo(
        wrap,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      // Scrubbed bubble reveal — slides in from the left edge, emerges from blur
      gsap.fromTo(
        bubble,
        {
          opacity: 0,
          x: -60,
          scale: 0.9,
          filter: 'blur(14px)',
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',   // fires as soon as the section top enters view
            end: 'top 45%',     // resolves by the time section top is 45% down
            scrub: 0.4,         // minimal smoothing → quicker response
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="overview" className="relative w-full">
      <div className="relative w-full overflow-hidden">
        <div className="relative aspect-[16/9] w-full">
          {/* Top-edge bleed — fades the top of the flowers video into the cream
              so it blends seamlessly with the hero's bottom veneer above. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[22%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(245,243,238,1) 0%, rgba(245,243,238,0.85) 35%, rgba(245,243,238,0.45) 65%, rgba(245,243,238,0) 100%)',
            }}
          />

          {/* Bottom-edge bleed — fades out to cream so the seam into Mission
              below (whose top cream-seam also fades from F5F3EE) is invisible. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22%]"
            style={{
              background:
                'linear-gradient(to top, rgba(245,243,238,1) 0%, rgba(245,243,238,0.85) 35%, rgba(245,243,238,0.45) 65%, rgba(245,243,238,0) 100%)',
            }}
          />

          {/* Parallax video */}
          <div
            ref={videoWrapRef}
            className="absolute inset-x-0 -top-[10%] -bottom-[10%]"
            style={{ willChange: 'transform' }}
          >
            <video
              ref={videoRef}
              src="/cpu.mp4"
              poster="/hero-poster.svg"
              muted
              playsInline
              loop
              autoPlay
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Glassmorphic bubble — left-aligned, vertically centered */}
          <div className="absolute inset-0 z-20 flex items-center px-5 md:px-8 lg:px-16">
            <div
              ref={bubbleRef}
              className="w-full max-w-[480px] px-7 py-8 md:max-w-[540px] md:px-9 md:py-10"
              style={{
                // Dark glass, App Store card-style
                backgroundColor: 'rgba(17, 17, 17, 0.55)',
                backdropFilter: 'blur(32px) saturate(1.6)',
                WebkitBackdropFilter: 'blur(32px) saturate(1.6)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '22px',
                // Top-edge specular glint + soft depth shadow below
                boxShadow:
                  '0 1px 0 0 rgba(255,255,255,0.16) inset, 0 0 0 0.5px rgba(255,255,255,0.06) inset, 0 24px 72px -20px rgba(0,0,0,0.55)',
                opacity: 0,
                color: '#EDEAE3',
                willChange: 'opacity, transform, filter',
              }}
            >
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: 'rgba(237, 234, 227, 0.55)' }}
              >
                Overview / Breakthrough
              </span>
              <p
                className="mt-5 font-display text-lg font-medium leading-[1.3] tracking-tight-display md:text-xl"
                style={{ color: '#EDEAE3' }}
              >
                We engineer AI-driven, general-purpose computing that disappears.
                A sensor small enough to forget, smart enough to matter. Pro-human,
                not post-human — built for the rhythm of a working day.
              </p>
              {/* Pill CTA — Augen-mono palette (cream on near-black), not Apple-blue */}
              <div className="mt-7">
                <Link
                  href="#mission"
                  className="inline-flex items-center justify-center px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 ease-expo hover:bg-[#EDEAE3] hover:text-[#111111]"
                  style={{
                    backgroundColor: '#EDEAE3',
                    color: '#111111',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  Explore in depth
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
