'use client';

import { motion, useReducedMotion, useScroll, useSpring, type MotionStyle } from 'motion/react';
import { useRef } from 'react';
import { pointerSpring } from '../../lib/motion';
import styles from './ProcessSteps.module.css';

export function ProcessSteps({ steps }: { steps: { title: string; description: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 45%'] });
  const progress = useSpring(scrollYProgress, pointerSpring);

  return <motion.ol ref={ref} className={styles.steps} style={{ '--process-progress': reducedMotion ? 0 : progress } as MotionStyle}>
    <li className={styles.track} aria-hidden="true" role="presentation">
      <span className={styles.trackFill} />
      <span className={styles.traveler}><img src="/images/sebastijan-profile.webp" width="44" height="44" alt="" loading="lazy" /></span>
    </li>
    {steps.map(step => <li key={step.title} className={styles.step}><h3>{step.title}</h3><p>{step.description}</p></li>)}
  </motion.ol>;
}
