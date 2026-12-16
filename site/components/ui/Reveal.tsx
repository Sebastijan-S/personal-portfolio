'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { easedTransition } from '../../lib/motion';

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  // Static HTML stays visible even before hydration or with JavaScript disabled.
  return <motion.div className={className} data-reveal
    initial={{ opacity: .9, y: reducedMotion ? 0 : 8 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }}
    transition={easedTransition(reducedMotion)}>{children}</motion.div>;
}
