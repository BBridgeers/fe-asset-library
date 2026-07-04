'use client';

import { Spotlight } from '@/components/ui/spotlight';
import { SplineScene } from '@/components/ui/splite';
import { Link } from '@/components/primitives/Link';
import { BRAND } from '@/lib/brand';

/**
 * Full-bleed Progress section: edge-to-edge dark card with Progress copy on
 * the left and interactive 3D Spline scene on the right. One unified block.
 *
 * Replace `sceneUrl` prop to swap in your own Spline scene.
 */
export function ProgressRobot({ sceneUrl }: { sceneUrl?: string }) {
  const scene = sceneUrl ?? 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        minHeight: '100vh',
        color: '#EDEAE3',
        // Solid dark edge-to-edge — no fade at top or bottom. Butts directly
        // against the section above (Approach) and below (Closing).
        backgroundColor: '#0b0b0b',
      }}
    >

      {/* Cinematic spotlight sweep across the card */}
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="rgba(237,234,227,0.5)"
      />

      <div className="relative z-10 flex min-h-screen flex-col md:flex-row">
        {/* LEFT — label + headline + body + CTA */}
        <div className="flex flex-1 flex-col justify-center px-6 py-16 md:px-12 md:py-24 lg:px-20">
          <div className="max-w-xl">
            <span
              className="font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: 'rgba(237,234,227,0.55)' }}
            >
              {BRAND.progress.label}
            </span>

            <h2
              className="mt-6 font-display text-4xl font-medium leading-[0.95] tracking-tight-hero md:text-5xl lg:text-[clamp(3rem,5.5vw,5.5rem)]"
              style={{ color: '#EDEAE3' }}
            >
              {BRAND.progress.heading}
            </h2>

            <p
              className="mt-10 font-display text-lg font-medium leading-[1.35] tracking-tight-display md:text-xl"
              style={{ color: 'rgba(237,234,227,0.78)' }}
            >
              {BRAND.progress.body}
            </p>

            <p
              className="mt-6 text-base"
              style={{ color: 'rgba(237,234,227,0.5)' }}
            >
              Where the future is wearable.
            </p>

            <div className="mt-10">
              <Link
                href={BRAND.progress.cta.href}
                className="inline-flex items-center justify-center px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 ease-expo"
                style={{
                  backgroundColor: '#EDEAE3',
                  color: '#111111',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                {BRAND.progress.cta.label}
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT — interactive Spline scene */}
        <div className="relative flex-1" style={{ minHeight: '60vh' }}>
          <SplineScene scene={scene} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
