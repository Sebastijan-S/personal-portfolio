'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { dictionaries, type Locale } from '../../lib/i18n';
import { contacts } from '../../content/contacts';
import { easedTransition, motionTiming } from '../../lib/motion';
import { profileImagePath } from '../../lib/sitePaths';
import { useDesktopPointerMotion } from '../../lib/useDesktopPointerMotion';
import { DesktopNavLink } from './DesktopNavLink';
import { LanguageSwitch } from './LanguageSwitch';
import { Icon } from '../ui/Icon';
import styles from './Navbar.module.css';

export function Navbar({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const pendingDestination = useRef<string | null>(null);
  const reducedMotion = useReducedMotion();
  const desktopPointerMotion = useDesktopPointerMotion();
  const navItems = Object.entries(t.nav);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const hero = document.querySelector('main [data-hero]');
    if (!hero) return;

    const amount = .15;
    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting && entry.intersectionRatio >= amount);
    }, { threshold: amount });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const media = window.matchMedia('(min-width: 960px)');
    const closeOnDesktop = () => { if (media.matches) setMenuOpen(false); };
    media.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = previous;
      media.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  function openMenu() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    setMenuOpen(true);
  }

  function finishClosing() {
    const destination = pendingDestination.current;
    pendingDestination.current = null;
    dialog.current?.close();
    // Navigate after native dialog focus restoration, which can restore old scroll.
    if (destination) {
      const hash = `#${destination}`;
      const target = document.getElementById(destination);
      if (window.location.hash !== hash) window.location.hash = hash;
      else target?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      target?.setAttribute('tabindex', '-1');
      target?.focus({ preventScroll: true });
      return;
    }
    // The opener can disappear when a tablet is resized to desktop.
    if (opener.current?.getClientRects().length) opener.current.focus({ preventScroll: true });
  }

  function navigateFromMenu(event: MouseEvent<HTMLAnchorElement>, destination: string) {
    event.preventDefault();
    pendingDestination.current = destination;
    setMenuOpen(false);
  }

  function containFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return;
    const controls = event.currentTarget.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>('a[href], button:not([disabled])');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }

  return <>
    <header className={`${styles.header} ${compact ? styles.compact : ''}`}>
      <div className={`${styles.headerInner} page-width`}>
        <a className={styles.identity} href="#top" aria-label={t.home}>
          <img src={profileImagePath} width="42" height="42" alt="" />
          <span>Sebastijan Sekosan</span>
        </a>
        <nav className={styles.desktopNav} aria-label={t.navigation}>
          {navItems.map(([id, label]) => (
            <DesktopNavLink key={id} id={id} label={label} interactive={desktopPointerMotion && heroVisible} />
          ))}
        </nav>
        <div className={styles.actions}>
          <LanguageSwitch locale={locale} />
          <button type="button" ref={opener} className={styles.menuButton} aria-label={t.openMenu}
            aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={openMenu}>
            <span>{t.menu}</span><span className={styles.menuIcon} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
    <dialog id="mobile-menu" ref={dialog} className={styles.dialog} aria-label={t.navigation}
      onKeyDown={containFocus} onCancel={event => { event.preventDefault(); setMenuOpen(false); }} onClose={() => setMenuOpen(false)}>
      <AnimatePresence onExitComplete={finishClosing}>
        {menuOpen && <motion.div className={styles.menuContent}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
          transition={easedTransition(reducedMotion, motionTiming.control)}>
          <div className={styles.menuHeader}>
            <a className={styles.identity} href="#top" aria-label={t.home} onClick={event => navigateFromMenu(event, 'top')}>
                <img src={profileImagePath} width="40" height="40" alt="" />
              <span>Sebastijan Sekosan</span>
            </a>
            <button autoFocus type="button" className={styles.closeButton} aria-label={t.closeMenu} onClick={() => setMenuOpen(false)}>
              {t.close}<span aria-hidden="true">×</span>
            </button>
          </div>
          <nav className={styles.mobileNav} aria-label={t.navigation}>
            {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={event => navigateFromMenu(event, id)}>{label}<Icon name="arrow" /></a>)}
          </nav>
          <div className={styles.menuBottom}>
            <LanguageSwitch locale={locale} onSelect={() => setMenuOpen(false)} />
            <a className={styles.email} href={contacts.emailHref}>{contacts.email}<Icon name="arrow" /></a>
            <div className={styles.socials}>
              <a href={contacts.linkedin}>LinkedIn</a><a href={contacts.github}>GitHub</a><a href={contacts.instagram}>Instagram</a>
            </div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </dialog>
  </>;
}
