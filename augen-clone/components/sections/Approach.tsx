'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { BumpReveal } from '@/components/primitives/BumpReveal';
import { gsap, ScrollTrigger } from '@/lib/gsapSetup';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { BRAND } from '@/lib/brand';

// Product ID → video path. If a product's id is a key here, the card renders
// the video instead of the still SVG in BRAND.approach.products[i].src.
const PRODUCT_VIDEOS: Record<string, string> = {
  sense: '/ring.mp4',
  eye: '/glasses.mp4',
};

// Dark glass product card — same family as Overview bubble, Aim card, nav pill.
// Dark translucent, strong backdrop-blur, 22px radius, specular top-edge glint,
// soft depth shadow. Used for both desktop horizontal-pan and mobile fallback.
const PRODUCT_CARD_STYLE: React.CSSProperties = {
  backgroundColor: 'rgba(17,17,17,0.55)',
  backdropFilter: 'blur(28px) saturate(1.5)',
  WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
  border: '1px solid rgba(255,255,255,0.10)',
  borderRadius: '22px',
  boxShadow:
    '0 1px 0 0 rgba(255,255,255,0.14) inset, 0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 24px 64px -20px rgba(0,0,0,0.45)',
  color: '#EDEAE3',
};

/**
 * Product card video. Kicks playback as soon as metadata is ready instead of
 * waiting for visibility — without this, the videos sitting in the off-screen
 * slide of the horizontal-pan section often don't begin until the user has
 * already panned to them, creating a perceptible "from frame 0" start.
 */
function ProductVideo({ src, className }: { src: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    const kick = () => void v.play().catch(() => void 0);
    if (v.readyState >= 2) kick();
    else v.addEventListener('loadeddata', kick, { once: true });
    return () => v.removeEventListener('loadeddata', kick);
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      loop
      autoPlay
      preload="metadata"
      aria-hidden="true"
      disablePictureInPicture
      disableRemotePlayback
      className={className}
    />
  );
}

/**
 * Horizontal-pan Approach section (Apple Mac Studio / Linear method pattern).
 *
 * Timeline (as a percentage of the pin range):
 *   0%   — 75%  : pan the track 0 → -100vw (the actual horizontal scroll)
 *   75% — 100%  : hold pan at -100vw, fade content out, fade cream veil in
 *                  so the next section's bg (#EDEAE3) is revealed seamlessly
 *                  when the pin releases.
 *
 * Fallback on touch + reduced-motion: vertical stack, no pin.
 */
export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const fallback = reduced || isTouch;

  useEffect(() => {
    if (fallback) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    const bgVideo = bgVideoRef.current;
    if (!section || !track) return;

    // Pause the bg video — its currentTime is driven by scroll below.
    if (bgVideo) bgVideo.pause();

    // rAF-throttled currentTime writes for the bg video. Same pattern as
    // HeroVideo: ScrollTrigger onUpdate can fire many times per frame, but
    // we only commit one write per animation frame to avoid seek churn.
    let bgTargetTime = 0;
    let bgLastWritten = -1;
    let bgRafId = 0;
    let bgRunning = false;
    const bgTick = () => {
      if (bgVideo && Math.abs(bgTargetTime - bgLastWritten) > 0.016) {
        bgVideo.currentTime = bgTargetTime;
        bgLastWritten = bgTargetTime;
      }
      if (bgRunning) bgRafId = requestAnimationFrame(bgTick);
    };
    const bgStart = () => {
      if (bgRunning) return;
      bgRunning = true;
      bgRafId = requestAnimationFrame(bgTick);
    };
    const bgStop = () => {
      bgRunning = false;
      cancelAnimationFrame(bgRafId);
    };

    const ctx = gsap.context(() => {
      // One master timeline drives BOTH the horizontal pan AND the bg video's
      // currentTime from the same scroll range — they stay perfectly synced.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onEnter: bgStart,
          onLeave: bgStop,
          onEnterBack: bgStart,
          onLeaveBack: bgStop,
          onUpdate: (self) => {
            if (!bgVideo) return;
            const duration = bgVideo.duration;
            if (!Number.isFinite(duration) || duration <= 0) return;
            // Scroll progress 0..1 → video time 0..duration
            bgTargetTime = Math.max(
              0,
              Math.min(duration - 0.001, self.progress * duration),
            );
          },
        },
      });

      // Pan the track all the way across the full pin duration
      tl.to(track, { xPercent: -50, ease: 'none' }, 0);
    }, section);

    // Late refresh in case fonts/images delayed layout measurement
    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 100);

    return () => {
      window.clearTimeout(t);
      bgStop();
      ctx.revert();
    };
  }, [fallback]);

  // --- Fallback: vertical stack -------------------------------------------
  if (fallback) {
    return (
      <section
        id="approach"
        className="mx-auto max-w-container px-5 py-section-mobile md:px-8 md:py-section"
      >
        <div className="mb-20 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-24">
          <BumpReveal as="span" index={0}>
            <span className="font-mono text-xs tracking-[0.14em] text-fg-muted">
              {BRAND.approach.label}
            </span>
          </BumpReveal>
          <h2 className="font-display text-3xl font-medium leading-[0.95] tracking-tight-hero md:text-4xl">
            <BumpReveal as="span" index={1} className="block">
              Two instruments.
            </BumpReveal>
            <BumpReveal as="span" index={2} className="block">
              One rule: quiet.
            </BumpReveal>
          </h2>
        </div>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {BRAND.approach.products.map((p, i) => (
            <BumpReveal
              key={p.id}
              index={3 + i * 4}
              className="flex flex-col p-5 md:p-6"
              style={PRODUCT_CARD_STYLE}
            >
              <div
                className="relative aspect-square w-full overflow-hidden"
                style={{
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backgroundColor: 'rgba(0,0,0,0.3)',
                }}
              >
                {PRODUCT_VIDEOS[p.id] ? (
                  <ProductVideo
                    src={PRODUCT_VIDEOS[p.id]!}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={p.src}
                    alt={`${p.marker} ${p.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <div
                    className="font-mono text-xs uppercase tracking-[0.18em]"
                    style={{ color: 'rgba(237,234,227,0.55)' }}
                  >
                    {p.marker} / Wearable
                  </div>
                  <h3
                    className="mt-2 font-display text-2xl font-medium tracking-tight-display md:text-3xl"
                    style={{ color: '#EDEAE3' }}
                  >
                    {p.name}
                  </h3>
                </div>
                <p
                  className="max-w-[28ch] text-sm md:text-base"
                  style={{ color: 'rgba(237,234,227,0.72)' }}
                >
                  {p.caption}
                </p>
              </div>
            </BumpReveal>
          ))}
        </div>
      </section>
    );
  }

  // --- Desktop: horizontal-pan with handoff dissolve ----------------------
  return (
    <section
      ref={sectionRef}
      id="approach"
      data-ambient-blocker
      className="relative w-full"
      style={{ height: '100vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Scroll-scrubbed background video — currentTime tied to section
            scroll progress (see useEffect above). Sits behind the track. */}
        <video
          ref={bgVideoRef}
          src="/cpu-human.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 z-0 h-full w-full object-cover"
          style={{ willChange: 'transform' }}
        />
        {/* Dark veil over the video so cream text stays legible against
            bright frames. 32% opacity is enough; video still shows through. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ backgroundColor: 'rgba(11,11,11,0.32)' }}
        />

        <div
          ref={trackRef}
          className="relative z-10 flex h-full"
          style={{ width: '200vw', willChange: 'transform' }}
        >
          {/* SLIDE 1 — Label + headline */}
          <div className="flex h-full w-screen shrink-0 items-center">
            <div className="mx-auto grid w-full max-w-container gap-10 px-5 md:grid-cols-[1fr_2fr] md:gap-24 md:px-8">
              <BumpReveal as="span" index={0}>
                <span
                  className="font-mono text-xs tracking-[0.18em]"
                  style={{ color: 'rgba(237,234,227,0.7)' }}
                >
                  {BRAND.approach.label}
                </span>
              </BumpReveal>
              <h2
                className="font-display text-4xl font-medium leading-[0.95] tracking-tight-hero md:text-[clamp(3rem,7vw,7rem)]"
                style={{ color: '#EDEAE3' }}
              >
                <BumpReveal as="span" index={1} className="block">
                  Two instruments.
                </BumpReveal>
                <BumpReveal as="span" index={2} className="block">
                  One rule: quiet.
                </BumpReveal>
              </h2>
            </div>
          </div>

          {/* SLIDE 2 — A¹ Sense + B¹ Eye */}
          <div
            className="flex h-full w-screen shrink-0 items-center"
          >
            <div className="mx-auto w-full max-w-container px-5 md:px-8">
              <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                {BRAND.approach.products.map((p) => (
                  <article key={p.id} className="flex flex-col p-5 md:p-6" style={PRODUCT_CARD_STYLE}>
                    <div
                      className="relative aspect-square w-full overflow-hidden"
                      style={{
                        borderRadius: '16px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: 'rgba(0,0,0,0.3)',
                      }}
                    >
                      {PRODUCT_VIDEOS[p.id] ? (
                        <ProductVideo
                          src={PRODUCT_VIDEOS[p.id]!}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-expo hover:scale-[1.02]"
                        />
                      ) : (
                        <Image
                          src={p.src}
                          alt={`${p.marker} ${p.name}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-[800ms] ease-expo hover:scale-[1.02]"
                        />
                      )}
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-6">
                      <div>
                        <div
                          className="font-mono text-xs uppercase tracking-[0.18em]"
                          style={{ color: 'rgba(237,234,227,0.55)' }}
                        >
                          {p.marker} / Wearable
                        </div>
                        <h3
                          className="mt-2 font-display text-2xl font-medium tracking-tight-display md:text-3xl"
                          style={{ color: '#EDEAE3' }}
                        >
                          {p.name}
                        </h3>
                      </div>
                      <p className="max-w-[28ch] text-sm md:text-base" style={{ color: 'rgba(237,234,227,0.72)' }}>
                        {p.caption}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress pagination */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center gap-2">
          <span className="h-1.5 w-8" style={{ backgroundColor: 'var(--fg)', opacity: 0.9 }} aria-hidden="true" />
          <span className="h-1.5 w-8" style={{ backgroundColor: 'var(--fg)', opacity: 0.25 }} aria-hidden="true" />
        </div>

      </div>
    </section>
  );
}
