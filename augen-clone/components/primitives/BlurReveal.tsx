'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { EASE_EXPO_OUT } from '@/lib/easings';

type Props = {
  children: ReactNode;
  /** Stagger delay position in a sequence — multiplied by `stagger`. Default 0. */
  index?: number;
  /** Seconds between siblings when sharing a parent. Default 0.08. */
  stagger?: number;
  /** Seconds. Default 0.9. */
  duration?: number;
  /** Starting blur in px. Default 8. */
  blur?: number;
  /** Starting y-offset in px. Default 12. */
  y?: number;
  /** IntersectionObserver margin — fires this far before the element enters. */
  margin?: string;
  /** Override the HTML tag. Default 'div'. */
  as?: ElementType;
  className?: string;
};

/**
 * Reveals its children with opacity 0→1, blur N→0, subtle y-lift, on viewport enter.
 * One-shot (doesn't replay on scroll-up). Respects prefers-reduced-motion.
 */
export function BlurReveal({
  children,
  index = 0,
  stagger = 0.08,
  duration = 0.9,
  blur = 8,
  y = 12,
  margin = '0px 0px -10% 0px',
  as = 'div',
  className,
}: Props) {
  const reduced = useReducedMotion();

  const variants: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
      }
    : {
        hidden: { opacity: 0, y, filter: `blur(${blur}px)` },
        show: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration,
            delay: index * stagger,
            ease: EASE_EXPO_OUT,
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
      style={{ willChange: 'opacity, transform, filter' }}
    >
      {children}
    </MotionTag>
  );
}
