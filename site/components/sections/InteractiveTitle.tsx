'use client';

import { motion, useReducedMotion, useSpring, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { pointerSpring } from '../../lib/motion';
import styles from './Hero.module.css';

type LetterMotion = { node: HTMLSpanElement; x: MotionValue<number>; y: MotionValue<number>; rotate: MotionValue<number> };
type Register = (id: string, value: LetterMotion | null) => void;

function Letter({ character, id, register }: { character: string; id: string; register: Register }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, pointerSpring);
  const y = useSpring(0, pointerSpring);
  const rotate = useSpring(0, pointerSpring);
  useEffect(() => {
    if (ref.current) register(id, { node: ref.current, x, y, rotate });
    return () => register(id, null);
  }, [id, register, x, y, rotate]);
  return <motion.span ref={ref} className={styles.letter} style={{ x, y, rotate }}>{character}</motion.span>;
}

export function InteractiveTitle({ title, lines }: { title: string; lines: string[] }) {
  const letters = useRef(new Map<string, LetterMotion>());
  const bounds = useRef(new Map<string, { x: number; y: number }>());
  const [finePointer, setFinePointer] = useState(false);
  const reducedMotion = useReducedMotion();
  // Keep registration stable while each glyph owns its spring values.
  const register = useRef<Register>((id, value) => {
    if (value) letters.current.set(id, value);
    else letters.current.delete(id);
  }).current;

  function reset() { for (const letter of letters.current.values()) { letter.x.set(0); letter.y.set(0); letter.rotate.set(0); } }

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !finePointer) for (const letter of letters.current.values()) {
      letter.x.jump(0); letter.y.jump(0); letter.rotate.jump(0);
    }
  }, [reducedMotion, finePointer]);

  function measure() {
    if (reducedMotion || !finePointer) return;
    for (const [id, letter] of letters.current) {
      const box = letter.node.getBoundingClientRect();
      bounds.current.set(id, { x: box.left + box.width / 2 + window.scrollX, y: box.top + box.height / 2 + window.scrollY });
    }
  }

  function move(event: PointerEvent<HTMLHeadingElement>) {
    if (reducedMotion || !finePointer || event.pointerType !== 'mouse') return;
    for (const [id, letter] of letters.current) {
      const point = bounds.current.get(id);
      if (!point) continue;
      const dx = point.x - event.pageX;
      const dy = point.y - event.pageY;
      const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 145);
      letter.x.set(dx * influence * .12);
      letter.y.set(-influence * 9);
      letter.rotate.set(dx * influence * .13);
    }
  }

  return <h1 className={styles.title} aria-label={title} onPointerEnter={measure} onPointerMove={move} onPointerLeave={reset}>
    <span aria-hidden="true">{lines.map((line, row) => <span key={line} className={`${styles.titleLine} ${row === 1 ? styles.accentLine : ''}`}>
      {line.split(' ').map((word, wordIndex) => <span key={wordIndex}>
        <span className={styles.word}>{Array.from(word).map((character, index) => <Letter key={index} character={character} id={`${row}-${wordIndex}-${index}`} register={register} />)}</span>
        {wordIndex < line.split(' ').length - 1 ? ' ' : null}
      </span>)}
    </span>)}</span>
  </h1>;
}
