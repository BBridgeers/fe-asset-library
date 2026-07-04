'use client';

import { useEffect, useRef } from 'react';

/**
 * Ambient video bed for the entire page. Mounted once in app/layout.tsx at
 * `fixed inset-0 z-[-1]`, so every section on the page scrolls on top of it.
 * The flowers video plays silently on an infinite loop and acts as the site's
 * connective tissue — the thing you see between and behind every section.
 *
 * Runs continuously. An earlier version tried to smart-pause when foreground
 * video sections fully covered the viewport, but the IntersectionObserver
 * threshold crossings were unreliable with tall sections + hot reload, causing
 * the ambient to get stuck paused. Reverted to always-on — the decode cost of
 * a single 6MB looped 1080p H.264 is negligible on any device with a modern
 * hardware video decoder (i.e., every device from 2018 onward).
 */
export function AmbientBed() {
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: -1 }}
    >
      <video
        ref={videoRef}
        src="/flowers.mp4"
        muted
        playsInline
        loop
        autoPlay
        preload="auto"
        aria-hidden="true"
        disablePictureInPicture
        disableRemotePlayback
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Soft cream wash over the video so text in glass cards stays legible
          against the brightest frames. 9% is light enough to still see motion. */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(245,243,238,0.09)' }}
      />
    </div>
  );
}
