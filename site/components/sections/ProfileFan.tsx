'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { contacts } from '../../content/contacts';
import { dictionaries, type Locale } from '../../lib/i18n';
import { easedTransition, motionTiming } from '../../lib/motion';
import { profileImagePath } from '../../lib/sitePaths';
import { Icon, type IconName } from '../ui/Icon';
import styles from './Hero.module.css';

export function ProfileFan({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const clickedOpen = useRef(false);
  const reducedMotion = useReducedMotion();
  const panelId = useId();
  const links: { href: string; label: string; icon: IconName; x: number; y: number; rotate: number }[] = [
    { href: contacts.github, label: 'GitHub', icon: 'github', x: -116, y: 8, rotate: -24 },
    { href: contacts.linkedin, label: 'LinkedIn', icon: 'linkedin', x: -62, y: -12, rotate: -12 },
    { href: contacts.emailHref, label: t.email, icon: 'email', x: 62, y: -12, rotate: 12 },
    { href: contacts.instagram, label: 'Instagram', icon: 'instagram', x: 116, y: 8, rotate: 24 },
  ];

  return <div className={styles.profileFan}
    onPointerEnter={event => { if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) setOpen(true); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) { clickedOpen.current = false; setOpen(false); } }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { clickedOpen.current = false; setOpen(false); } }}
    onKeyDown={event => { if (event.key === 'Escape') { clickedOpen.current = false; setOpen(false); button.current?.focus(); } }}>
    <div className={styles.fanStage}>
      <motion.button ref={button} type="button" className={styles.profileButton} aria-label={t.toggleLinks} aria-expanded={open} aria-controls={panelId}
        onClick={() => {
          clickedOpen.current = !clickedOpen.current;
          setOpen(clickedOpen.current);
        }} initial={false} animate={{ scale: open && !reducedMotion ? .92 : 1 }}
        transition={easedTransition(reducedMotion)}>
        <img src={profileImagePath} width="64" height="64" alt="Sebastijan Sekosan" />
        <span className={styles.profilePlus} aria-hidden="true">{open ? '−' : '+'}</span>
      </motion.button>
      <nav id={panelId} className={styles.fanLinks} aria-label={t.profileLinks} aria-hidden={!open} inert={!open}>
        {links.map((link, index) => <motion.a key={link.icon} href={link.href} aria-label={link.label} className={styles.fanLink}
          initial={false} animate={{ x: open ? link.x : 0, y: open ? link.y : 0, rotate: open ? link.rotate : 0, scale: open ? 1 : .65, opacity: open ? 1 : 0 }}
          transition={reducedMotion
            ? { ...easedTransition(true), x: { duration: 0 }, y: { duration: 0 }, rotate: { duration: 0 }, scale: { duration: 0 } }
            : { ...easedTransition(false), delay: (open ? index : links.length - 1 - index) * motionTiming.stagger }}>
          <Icon name={link.icon} /><span className={styles.tooltip}>{link.label}</span>
        </motion.a>)}
      </nav>
    </div>
    <div className={styles.signature}><span>Sebastijan Sekosan</span><span>{t.signature}</span></div>
  </div>;
}
