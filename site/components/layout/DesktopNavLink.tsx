'use client';

import { motion, useSpring } from 'motion/react';
import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { pointerSpring } from '../../lib/motion';
import { profileImagePath } from '../../lib/sitePaths';
import { Icon } from '../ui/Icon';
import styles from './Navbar.module.css';

const releaseDistance = 18;

export function DesktopNavLink({ id, label, interactive }: {
  id: string;
  label: string;
  interactive: boolean;
}) {
  const tracking = useRef<AbortController | null>(null);
  const x = useSpring(0, pointerSpring);
  const y = useSpring(0, pointerSpring);
  const isContact = id === 'contact';

  const release = useCallback(() => {
    tracking.current?.abort();
    tracking.current = null;
    x.set(0);
    y.set(0);
  }, [x, y]);

  useEffect(() => () => {
    release();
    x.jump(0);
    y.jump(0);
  }, [interactive, release, x, y]);

  function start(event: ReactPointerEvent<HTMLAnchorElement>) {
    if (tracking.current || event.pointerType !== 'mouse' || event.buttons !== 0) return;

    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    const centerX = (left + right) / 2;
    const centerY = (top + bottom) / 2;
    const controller = new AbortController();
    tracking.current = controller;
    const { signal } = controller;

    function follow(pointer: PointerEvent) {
      if (pointer.pointerType !== 'mouse') return;

      const { clientX, clientY } = pointer;
      const beyondLink = Math.max(top - clientY, clientY - bottom, 0);
      if (pointer.buttons !== 0 || clientX < left - 3 || clientX > right + 3 || beyondLink >= releaseDistance) {
        release();
        return;
      }

      const influence = 1 - beyondLink / releaseDistance;
      x.set(Math.max(-6, Math.min(6, (clientX - centerX) * .2)) * influence);
      y.set(Math.max(-8, Math.min(8, (clientY - centerY) * .3)) * influence);
    }

    window.addEventListener('pointermove', follow, { signal, passive: true });
    window.addEventListener('pointerout', pointer => {
      if (pointer.relatedTarget === null) release();
    }, { signal, passive: true });
    window.addEventListener('pointercancel', release, { signal });
    window.addEventListener('scroll', release, { signal, passive: true });
    window.addEventListener('resize', release, { signal });
    window.addEventListener('blur', release, { signal });
    follow(event.nativeEvent);
  }

  return (
    <a
      href={`#${id}`}
      className={isContact ? styles.contactLink : undefined}
      onPointerEnter={interactive ? start : undefined}
      onPointerMove={interactive ? start : undefined}
      onPointerDown={interactive ? release : undefined}
    >
      {isContact && <img src={profileImagePath} width="24" height="24" alt="" />}
      <motion.span className={styles.desktopNavLabel} style={{ x, y }}>{label}</motion.span>
      {isContact && <Icon name="arrow" />}
    </a>
  );
}
