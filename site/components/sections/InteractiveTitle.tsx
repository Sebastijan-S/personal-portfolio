'use client';

import { motion, useSpring, type MotionValue } from 'motion/react';
import { useEffect, useRef, type PointerEvent } from 'react';
import { pointerSpring } from '../../lib/motion';
import { useDesktopPointerMotion } from '../../lib/useDesktopPointerMotion';
import styles from './Hero.module.css';

type LetterMotion = { node: HTMLSpanElement; x: MotionValue<number>; y: MotionValue<number>; rotate: MotionValue<number> };
type Register = (id: string, value: LetterMotion | null) => void;

const letterRadius = 115;
const letterTravel = 16;

function Letter({ character, id, register }: { character: string; id: string; register: Register }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, pointerSpring);
  const y = useSpring(0, pointerSpring);
  const rotate = useSpring(0, pointerSpring);
  useEffect(() => {
    if (ref.current) register(id, { node: ref.current, x, y, rotate });
    return () => register(id, null);
  }, [id, register, x, y, rotate]);
  return <span ref={ref} className={styles.letterSlot}>
    <motion.span className={styles.letter} style={{ x, y, rotate }}>{character}</motion.span>
  </span>;
}

export function InteractiveTitle({ title, lines }: { title: string; lines: string[] }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const letters = useRef(new Map<string, LetterMotion>());
  const centers = useRef(new Map<string, { x: number; y: number }>());
  const interactive = useDesktopPointerMotion();
  // Keep registration stable while each glyph owns its spring values.
  const register = useRef<Register>((id, value) => {
    if (value) letters.current.set(id, value);
    else letters.current.delete(id);
  }).current;

  function reset() {
    for (const letter of letters.current.values()) {
      letter.x.set(0);
      letter.y.set(0);
      letter.rotate.set(0);
    }
  }

  useEffect(() => {
    if (!interactive) {
      for (const letter of letters.current.values()) {
        letter.x.jump(0);
        letter.y.jump(0);
        letter.rotate.jump(0);
      }
      centers.current.clear();
      return;
    }

    const invalidateCenters = () => centers.current.clear();
    const resize = new ResizeObserver(invalidateCenters);
    if (heading.current) resize.observe(heading.current);
    document.fonts.addEventListener('loadingdone', invalidateCenters);
    return () => {
      resize.disconnect();
      document.fonts.removeEventListener('loadingdone', invalidateCenters);
    };
  }, [interactive]);

  function measure() {
    for (const [id, letter] of letters.current) {
      const box = letter.node.getBoundingClientRect();
      centers.current.set(id, { x: box.left + box.width / 2 + window.scrollX, y: box.top + box.height / 2 + window.scrollY });
    }
  }

  function move(event: PointerEvent<HTMLHeadingElement>) {
    if (event.pointerType !== 'mouse' || event.buttons !== 0) return;
    if (!centers.current.size) measure();

    for (const [id, letter] of letters.current) {
      const point = centers.current.get(id);
      if (!point) continue;

      const dx = point.x - event.pageX;
      const dy = point.y - event.pageY;
      const distance = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - distance / letterRadius);
      const directionLength = Math.max(distance, 12);
      const strength = letterTravel * influence ** 2;
      letter.x.set(dx / directionLength * strength);
      letter.y.set(dy / directionLength * strength);
      letter.rotate.set(dx / directionLength * influence * 5);
    }
  }

  return <h1 ref={heading} className={styles.title} aria-label={title}
    onPointerEnter={interactive ? measure : undefined}
    onPointerMove={interactive ? move : undefined}
    onPointerLeave={interactive ? reset : undefined}
    onPointerDown={interactive ? reset : undefined}
    onPointerCancel={interactive ? reset : undefined}>
    <span aria-hidden="true">{lines.map((line, row) => <span key={line} className={`${styles.titleLine} ${row === 1 ? styles.accentLine : ''}`}>
      {line.split(' ').map((word, wordIndex) => <span key={wordIndex}>
        <span className={styles.word}>{Array.from(word).map((character, index) => <Letter key={index} character={character} id={`${row}-${wordIndex}-${index}`} register={register} />)}</span>
        {wordIndex < line.split(' ').length - 1 ? ' ' : null}
      </span>)}
    </span>)}</span>
  </h1>;
}
