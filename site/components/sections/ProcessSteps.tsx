'use client';

import { animate, motion, useMotionValue, type MotionStyle } from 'motion/react';
import { useEffect, useRef } from 'react';
import { motionTiming } from '../../lib/motion';
import { profileImagePath } from '../../lib/sitePaths';
import styles from './ProcessSteps.module.css';

const stepPositions = [0, 1 / 3, 2 / 3, 1];

export function ProcessSteps({ steps }: { steps: { title: string; description: string }[] }) {
  const travelerRef = useRef<HTMLSpanElement>(null);
  const progress = useMotionValue(0);

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let animation: ReturnType<typeof animate> | undefined;

    function stopWatching() {
      observer?.disconnect();
      observer = undefined;
      window.removeEventListener('resize', watchMidpoint);
    }

    function watchMidpoint() {
      const traveler = travelerRef.current;
      if (!traveler) return;

      observer?.disconnect();
      // A percentage root margin would use the viewport width.
      const halfHeight = document.documentElement.clientHeight / 2;
      observer = new IntersectionObserver(([entry], source) => {
        if (source !== observer || !entry.isIntersecting || entry.intersectionRatio < 0.5) return;

        stopWatching();
        animation = animate(progress, stepPositions, {
          duration: 5,
          ease: motionTiming.ease,
        });
      }, { rootMargin: `0px 0px -${halfHeight}px 0px`, threshold: 0.5 });
      observer.observe(traveler);
    }

    watchMidpoint();
    window.addEventListener('resize', watchMidpoint);
    return () => {
      stopWatching();
      animation?.stop();
    };
  }, [progress]);

  return (
    <motion.ol className={styles.steps} style={{ '--process-progress': progress } as MotionStyle}>
      <li className={styles.track} aria-hidden="true" role="presentation">
        <span className={styles.trackFill} />
        <span ref={travelerRef} className={styles.traveler}>
          <img src={profileImagePath} width="44" height="44" alt="" loading="lazy" />
        </span>
      </li>
      {steps.map(step => <li key={step.title} className={styles.step}><h3>{step.title}</h3><p>{step.description}</p></li>)}
    </motion.ol>
  );
}
