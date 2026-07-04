'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /**
   * Extra vertical offset for parallax. The card starts this many px below its
   * settled position and rises back to 0 as it scrolls through the viewport.
   * Default 60.
   */
  parallaxY?: number;
  /**
   * Optional stagger offset (0..1 of the reveal window). Useful for siblings
   * so they don't all reveal at the exact same scroll position. Default 0.
   */
  stagger?: number;
};

/**
 * Scroll-driven card reveal. Opacity, y-offset, and scale are all interpolated
 * from the card's position in the viewport — giving a live parallax feel as the
 * user scrolls toward it, not a one-shot snap. Respects prefers-reduced-motion.
 *
 * The reveal window spans from "card bottom enters viewport bottom" (fully
 * hidden) to "card top passes viewport 40%" (fully settled). After that the
 * card keeps drifting slightly for parallax feel until it exits.
 */
export function ScrollRevealCard({
  children,
  className,
  style,
  parallaxY = 60,
  stagger = 0,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Track when the card's top enters the viewport and exits it. This gives a
  // full-screen-of-scroll range of progress values (0..1) to animate over.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Settle the reveal in the first ~40% of the card's pass-through. After that,
  // apply a gentle continuous parallax.
  const REVEAL_START = 0.0 + stagger;
  const REVEAL_END = 0.35 + stagger;

  const opacity = useTransform(
    scrollYProgress,
    [REVEAL_START, REVEAL_END, 0.85, 1],
    [0, 1, 1, 0.85],
  );
  const y = useTransform(
    scrollYProgress,
    [REVEAL_START, REVEAL_END, 1],
    [parallaxY, 0, -parallaxY * 0.4], // parallax lift continues past reveal
  );
  const scale = useTransform(
    scrollYProgress,
    [REVEAL_START, REVEAL_END],
    [0.96, 1],
  );

  if (reduced) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      style={{
        ...style,
        opacity,
        y,
        scale,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </motion.div>
  );
}
