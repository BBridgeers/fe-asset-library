'use client';

import { Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

/**
 * Lazy-loaded Spline 3D scene wrapper. Import `@splinetool/react-spline`
 * is deferred so the ~400KB runtime is only fetched when this component
 * is actually rendered on a page.
 */
export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-current border-t-transparent opacity-50" />
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
