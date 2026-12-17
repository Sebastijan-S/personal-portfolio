'use client';

import { useEffect, useState } from 'react';

// These effects only run in response to intentional desktop mouse movement.
const desktopPointerQuery = '(min-width: 1101px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse))';

export function useDesktopPointerMotion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(desktopPointerQuery);
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return enabled;
}
