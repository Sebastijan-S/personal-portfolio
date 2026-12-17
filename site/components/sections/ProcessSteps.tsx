'use client';

import { animate, motion, useInView, useMotionValue, type MotionStyle } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { motionTiming } from '../../lib/motion';
import styles from './ProcessSteps.module.css';

const stepPositions = [0, 1 / 3, 2 / 3, 1];

export function ProcessSteps({
  steps,
  pauseLabel,
  resumeLabel,
}: {
  steps: { title: string; description: string }[];
  pauseLabel: string;
  resumeLabel: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.2, margin: '0px 0px -72px 0px' });
  const progress = useMotionValue(0);
  const playback = useRef<ReturnType<typeof animate> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const animation = animate(progress, stepPositions, {
      autoplay: false,
      duration: 5,
      ease: motionTiming.ease,
      repeat: Infinity,
      repeatType: 'reverse',
    });
    playback.current = animation;
    return () => animation.stop();
  }, [progress]);

  useEffect(() => {
    if (inView && !paused) playback.current?.play();
    else playback.current?.pause();
  }, [inView, paused]);

  const controlLabel = paused ? resumeLabel : pauseLabel;
  return (
    <div className={styles.timeline}>
      <motion.ol ref={ref} className={styles.steps} style={{ '--process-progress': progress } as MotionStyle}>
        <li className={styles.track} aria-hidden="true" role="presentation">
          <span className={styles.trackFill} />
          <span className={styles.traveler}><img src="/images/sebastijan-profile.webp" width="44" height="44" alt="" loading="lazy" /></span>
        </li>
        {steps.map(step => <li key={step.title} className={styles.step}><h3>{step.title}</h3><p>{step.description}</p></li>)}
      </motion.ol>
      <button
        type="button"
        className={styles.motionControl}
        aria-label={controlLabel}
        title={controlLabel}
        data-paused={paused}
        onClick={() => setPaused(current => !current)}
      >
        <span className={paused ? styles.resumeIcon : styles.pauseIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
