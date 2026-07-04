'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsapSetup';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

type Props = {
  src: string;
  /** Ref to the Mission <section> — scrub progress is derived from scrolling through it. */
  sectionRef: React.RefObject<HTMLElement>;
};

/**
 * Scroll-scrubbed background video for the Mission section.
 *
 * Sits absolute-positioned behind the Mission content. currentTime is driven
 * by the scroll progress through the section: when section top enters viewport
 * bottom → currentTime 0; when section bottom leaves viewport top → currentTime
 * = duration. The video element is `position: sticky` inside an absolute
 * container so it stays glued to the viewport while the user scrolls through
 * the tall Mission section — giving the illusion of a fixed backdrop that
 * responds to scroll.
 *
 * All updates to currentTime are rAF-throttled to avoid the browser queueing
 * too many seek requests (same technique as HeroVideo.tsx).
 *
 * Fallback on touch/reduced-motion: autoplay loop inline, no scrub.
 */
export function MissionVideoBg({ src, sectionRef }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const fallback = reduced || isTouch;

  // Fallback branch: play + loop normally
  useEffect(() => {
    if (!fallback) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.loop = true;
    const play = () => void v.play().catch(() => void 0);
    if (v.readyState >= 2) play();
    else v.addEventListener('loadeddata', play, { once: true });
    return () => v.removeEventListener('loadeddata', play);
  }, [fallback]);

  // Desktop: bind scroll progress through the section to video.currentTime
  useEffect(() => {
    if (fallback) return;
    const v = videoRef.current;
    const section = sectionRef.current;
    if (!v || !section) return;

    v.pause();

    let trigger: ScrollTrigger | undefined;
    let targetTime = 0;
    let lastWritten = -1;
    let rafId = 0;
    let running = false;

    const tick = () => {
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

      // Drive top + bottom seam opacity based on how close the section edges
      // are to the viewport. Seam is 1 (fully blending to cream) at the edge
      // and 0 (fully transparent, video shows) once user is 240px into section.
      const topSeam = section.querySelector<HTMLElement>('[data-mission-top-seam]');
      const botSeam = section.querySelector<HTMLElement>('[data-mission-bottom-seam]');

      if (topSeam) {
        gsap.fromTo(
          topSeam,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',    // section top enters viewport bottom
              end: 'top top',         // ...until section top hits viewport top
              scrub: 0.3,
            },
          },
        );
      }

      if (botSeam) {
        gsap.fromTo(
          botSeam,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'bottom bottom', // section bottom at viewport bottom
              end: 'bottom top',      // ...until section bottom leaves top
              scrub: 0.3,
            },
          },
        );
      }

      trigger = ScrollTrigger.create({
        trigger: section,
        // Tightened window: starts when section top is 20% into the viewport
        // (video is already engaging when user actively starts reading),
        // ends when section bottom hits 70% — i.e. video finishes well before
        // the section scrolls off, so the last frame holds during the exit.
        start: 'top 80%',
        end: 'bottom 70%',
        scrub: 0.4,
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

    if (Number.isFinite(v.duration) && v.duration > 0) bind();
    else v.addEventListener('loadedmetadata', bind, { once: true });

    return () => {
      v.removeEventListener('loadedmetadata', bind);
      stop();
      trigger?.kill();
    };
  }, [fallback, sectionRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {/* Sticky wrapper keeps the video glued to the viewport while the user
          scrolls through the tall Mission section. */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        data-mission-sticky
      >
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="metadata"
          autoPlay={fallback}
          aria-hidden="true"
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dark overlay for text readability — ~35% black veil */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(17,17,17,0.38)' }}
        />
        {/* Top seam — fades the video+veil out where the section meets the
            section above. Only fully opaque when user is mid-section. */}
        <div
          data-mission-top-seam
          className="absolute inset-x-0 top-0 h-[240px]"
          style={{
            background: 'linear-gradient(to bottom, #F5F3EE 0%, rgba(245,243,238,0) 100%)',
            opacity: 0, // driven by scroll
            willChange: 'opacity',
          }}
        />
        {/* Bottom seam — mirror. */}
        <div
          data-mission-bottom-seam
          className="absolute inset-x-0 bottom-0 h-[240px]"
          style={{
            background: 'linear-gradient(to top, #F5F3EE 0%, rgba(245,243,238,0) 100%)',
            opacity: 0,
            willChange: 'opacity',
          }}
        />
      </div>
    </div>
  );
}
