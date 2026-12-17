'use client';

import { motion, useReducedMotion } from 'motion/react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { easedTransition } from '../../lib/motion';

const revealPresets = {
  subtle: { opacity: .86, vertical: 12, horizontal: 12 },
  slide: { opacity: .65, vertical: 28, horizontal: 18 },
};
const revealed = { opacity: 1, x: 0, y: 0 };
const SectionRevealContext = createContext(true);

export function RevealSection({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    let intersection: IntersectionObserver | undefined;
    const resize = new ResizeObserver(observe);

    function stopWatching() {
      intersection?.disconnect();
      intersection = undefined;
      resize.disconnect();
      window.removeEventListener('resize', observe);
    }

    function observe() {
      const height = section?.offsetHeight;
      if (!height) return;

      // Keep the trigger reachable for tall sections on short screens.
      const amount = Math.min(.3, document.documentElement.clientHeight * .8 / height);
      intersection?.disconnect();
      intersection = new IntersectionObserver(([entry], observer) => {
        if (observer !== intersection || !entry.isIntersecting || entry.intersectionRatio < amount) return;

        stopWatching();
        setReady(true);
      }, { threshold: amount });
      intersection.observe(section);
    }

    resize.observe(section);
    window.addEventListener('resize', observe);
    return stopWatching;
  }, []);

  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} className={className}>
      <SectionRevealContext.Provider value={ready}>{children}</SectionRevealContext.Provider>
    </section>
  );
}

export function Reveal({
  children,
  className,
  from = 'below',
  preset = 'subtle',
  trigger = 'element',
}: {
  children: ReactNode;
  className?: string;
  from?: 'below' | 'left' | 'right';
  preset?: keyof typeof revealPresets;
  trigger?: 'element' | 'section';
}) {
  const sectionReady = useContext(SectionRevealContext);
  const prefersReducedMotion = useReducedMotion();
  // Project and service slides also play when the browser requests reduced motion.
  const reducedMotion = prefersReducedMotion && preset !== 'slide';
  const { opacity, vertical, horizontal } = revealPresets[preset];
  const offsets = { below: { y: vertical }, left: { x: -horizontal }, right: { x: horizontal } };

  // Static HTML stays visible even before hydration or with JavaScript disabled.
  return (
    <motion.div
      className={className}
      data-reveal={preset}
      initial={{ opacity, ...(reducedMotion ? {} : offsets[from]) }}
      animate={sectionReady && trigger === 'section' ? revealed : undefined}
      whileInView={sectionReady && trigger === 'element' ? revealed : undefined}
      viewport={{ once: true, amount: preset === 'slide' ? .3 : .12 }}
      transition={easedTransition(reducedMotion)}
    >
      {children}
    </motion.div>
  );
}
