'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Stagger position in a sequence — multiplied by `stagger`. Default 0. */
  index?: number;
  /** Seconds between staggered siblings. Default 0.07. */
  stagger?: number;
  /** Rise distance in px. Default 22. */
  y?: number;
  /** IntersectionObserver margin — fires this far before element enters. */
  margin?: string;
  /** Override the HTML tag. Default 'div'. */
  as?: ElementType;
  className?: string;
  /** Inline styles merged with the internal willChange. */
  style?: CSSProperties;
};

/**
 * Apple-style subtle bump: opacity 0 → 1 while rising from `y` below, with a
 * spring ease that has a tiny overshoot and settle. Feels like physical motion
 * rather than a blur resolve. Used for text-heavy sections where the visual
 * impression should be "arriving", not "un-hazing".
 *
 * One-shot (doesn't replay on scroll-up). Respects prefers-reduced-motion.
 */
export function BumpReveal({
  children,
  index = 0,
  stagger = 0.07,
  y = 22,
  margin = '0px 0px -8% 0px',
  as = 'div',
  className,
  style,
}: Props) {
  const reduced = useReducedMotion();

  const variants: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: 'easeOut' },
        },
      }
    : {
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            // Spring with slight overshoot — Apple Sonoma-style.
            // Lower stiffness + damping gives the "rise and gently settle" feel.
            type: 'spring',
            stiffness: 180,
            damping: 22,
            mass: 0.9,
            delay: index * stagger,
            // Opacity uses a plain tween so it fades cleanly while the spring does the lift.
            opacity: { duration: 0.55, delay: index * stagger, ease: [0.22, 1, 0.36, 1] },
          },
        },
      };

  const MotionTag = motion(as);

  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin }}
      variants={variants}
      className={className}
      style={{ willChange: 'opacity, transform', ...style }}
    >
      {children}
    </MotionTag>
  );
}
