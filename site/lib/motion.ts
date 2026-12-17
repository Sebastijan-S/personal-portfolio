// Keep these values aligned with the CSS motion tokens in globals.css.
export const motionTiming = {
  ease: [0.4, 0, 0.2, 1] as const,
  reveal: 0.44,
  control: 0.28,
  fade: 0.16,
  stagger: 0.04,
};

export function easedTransition(reducedMotion: boolean | null, duration = motionTiming.reveal) {
  return {
    type: 'tween' as const,
    duration: reducedMotion ? motionTiming.fade : duration,
    ease: motionTiming.ease,
  };
}

// Continuous pointer tracking needs damping rather than a new tween per event.
export const pointerSpring = { stiffness: 200, damping: 18, mass: 0.7 };
