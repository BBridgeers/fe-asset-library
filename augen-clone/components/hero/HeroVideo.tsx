'use client';

import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '@/lib/gsapSetup';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

type Props = {
  /** Path to the hero MP4 under /public. Must be encoded with every frame as a keyframe
   *  for smooth scrubbing (ffmpeg: -g 1 -keyint_min 1 -bf 0). */
  src: string;
  /** Poster shown while the video buffers enough to seek. */
  poster?: string;
  /** Section the ScrollTrigger pins to — pass the hero <section> ref. */
  triggerRef: React.RefObject<HTMLElement>;
  /** Optional screen-reader label. */
  ariaLabel?: string;
  /** `auto` (default) downloads the whole video immediately — only for above-the-fold.
   *  `metadata` downloads only headers/dimensions until the user scrolls close. Use for
   *  below-fold instances like OceanSection. */
  preload?: 'auto' | 'metadata' | 'none';
};

/**
 * Scroll-scrubbed hero video. Scroll position drives <video>.currentTime directly.
 *
 * Desktop: currentTime is updated inside a requestAnimationFrame loop rather than
 * inside ScrollTrigger's onUpdate. ScrollTrigger fires many times per frame on fast
 * scrolls — writing currentTime on every call queues browser seeks and causes jitter.
 * We read the target time on every update, but only commit it to the video element
 * once per animation frame. Combined with an all-I-frame MP4, this produces true
 * frame-by-frame scrubbing.
 *
 * Mobile/touch + reduced-motion: falls back to muted autoplay inline loop (iOS Safari
 * can't reliably scrub currentTime without a user gesture).
 */
export function HeroVideo({ src, poster, triggerRef, ariaLabel, preload = 'auto' }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const fallback = reduced || isTouch;

  // Fallback branch: play normally
  useEffect(() => {
    if (!fallback) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    const play = () => void v.play().catch(() => void 0);
    if (v.readyState >= 2) play();
    else v.addEventListener('loadeddata', play, { once: true });
    return () => v.removeEventListener('loadeddata', play);
  }, [fallback]);

  // Desktop: bind scroll to currentTime via rAF-throttled writes
  useEffect(() => {
    if (fallback) return;
    const v = videoRef.current;
    const trigger = triggerRef.current;
    if (!v || !trigger) return;

    v.pause();

    let scrollTrigger: ScrollTrigger | undefined;
    let targetTime = 0;
    let lastWritten = -1;
    let rafId = 0;
    let running = false;

    const tick = () => {
      // Only write if the delta is larger than one frame (~1/30s = 0.033s).
      // Prevents churn when the user isn't scrolling.
      if (Math.abs(targetTime - lastWritten) > 0.016) {
        v.currentTime = targetTime;
        lastWritten = targetTime;
      }
      if (running) rafId = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const bind = () => {
      const duration = v.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      scrollTrigger = ScrollTrigger.create({
        trigger,
        start: 'top top',
        end: '+=150%',
        pin: true,
        pinSpacing: true,
        // No scrub smoothing — we own the interpolation via rAF + direct writes.
        onUpdate: (self) => {
          targetTime = Math.max(
            0,
            Math.min(duration - 0.001, self.progress * duration),
          );
        },
        onEnter: start,
        onLeave: stop,
        onEnterBack: start,
        onLeaveBack: stop,
      });

      start();
      ScrollTrigger.refresh();
    };

    if (Number.isFinite(v.duration) && v.duration > 0) {
      bind();
    } else {
      v.addEventListener('loadedmetadata', bind, { once: true });
    }

    return () => {
      v.removeEventListener('loadedmetadata', bind);
      stop();
      scrollTrigger?.kill();
    };
  }, [fallback, triggerRef]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      preload={preload}
      muted
      playsInline
      autoPlay={fallback}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      disablePictureInPicture
      disableRemotePlayback
      className="absolute inset-0 h-full w-full object-cover"
      style={{ willChange: 'opacity, transform, filter' }}
    />
  );
}
