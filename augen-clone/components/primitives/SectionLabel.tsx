'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE_EXPO_OUT } from '@/lib/easings';
import { cn } from '@/lib/cn';

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -20% 0px' }}
      transition={{ duration: 0.6, ease: EASE_EXPO_OUT }}
      className={cn('font-mono text-xs tracking-[0.14em] text-fg-muted', className)}
    >
      {children}
    </motion.span>
  );
}
