'use client';

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

type Language = 'en' | 'sr';
type Destination = 'work' | 'services' | 'about';
type Accent = 'citrus' | 'iris' | 'ice';

const accents: Record<Accent, { name: string; color: string }> = {
  citrus: { name: 'Citrus', color: '#D4EE9B' },
  iris: { name: 'Iris', color: '#BDA9F5' },
  ice: { name: 'Ice', color: '#9ED8E2' },
};

const copy = {
  en: {
    role: 'Developer & designer',
    eyebrow: 'Independent developer & designer',
    title: ['Websites & apps,', 'thoughtfully', 'built.'],
    description: 'Development, design and custom digital solutions. From a clear idea to a purposeful digital experience.',
    nav: { work: 'Work', services: 'Services', about: 'About' },
    contact: 'Contact', workCta: 'View selected work', contactCta: 'Discuss a project',
    specialties: ['Web development', 'App development', 'Web & UI design', 'Custom solutions'],
    openMenu: 'Open menu', closeMenu: 'Close menu', navigation: 'Main navigation',
    language: 'Content language', skip: 'Skip to content',
    concept: 'Visual concept', scope: 'Navigation + hero', accent: 'Accent',
    replay: 'Replay animation', dismiss: 'Dismiss notice',
    later: 'This visual preview includes the navigation and hero. This section follows in a later step.',
    photo: 'Sebastijan Sekosan',
  },
  sr: {
    role: 'Developer i dizajner',
    eyebrow: 'Nezavisni developer i dizajner',
    title: ['Sajtovi i aplikacije,', 'pažljivo', 'osmišljeni.'],
    description: 'Razvoj, dizajn i prilagođena digitalna rešenja. Od jasne ideje do smislenog digitalnog iskustva.',
    nav: { work: 'Rad', services: 'Usluge', about: 'O meni' },
    contact: 'Kontakt', workCta: 'Pogledaj projekte', contactCta: 'Razgovarajmo',
    specialties: ['Razvoj sajtova', 'Razvoj aplikacija', 'Web i UI dizajn', 'Prilagođena rešenja'],
    openMenu: 'Otvori meni', closeMenu: 'Zatvori meni', navigation: 'Glavna navigacija',
    language: 'Jezik sadržaja', skip: 'Pređi na sadržaj',
    concept: 'Vizuelni koncept', scope: 'Navigacija + hero', accent: 'Akcenat',
    replay: 'Ponovi animaciju', dismiss: 'Zatvori obaveštenje',
    later: 'Ovaj vizuelni pregled obuhvata navigaciju i hero. Ovu sekciju razrađujemo u narednom koraku.',
    photo: 'Sebastijan Sekosan',
  },
} as const;

export default function HeroPreview() {
  const [language, setLanguage] = useState<Language>('en');
  const [accent, setAccent] = useState<Accent>('citrus');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState<Destination | null>(null);
  const [replay, setReplay] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language === 'sr' ? 'sr-Latn' : 'en';
    document.title = language === 'sr'
      ? 'Sebastijan Sekosan — Vizuelni koncept'
      : 'Sebastijan Sekosan — Visual concept';
    document.querySelector('meta[name="description"]')?.setAttribute('content',
      language === 'sr' ? 'Lokalni vizuelni koncept navigacije i hero sekcije ličnog portfolija.'
        : 'A local visual study of the portfolio navigation and hero.');
  }, [language]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const opener = menuButton.current;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; opener?.focus(); };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)');
    const closeOnDesktop = () => { if (media.matches) setMenuOpen(false); };
    media.addEventListener('change', closeOnDesktop);
    return () => media.removeEventListener('change', closeOnDesktop);
  }, []);

  function previewSection(destination: Destination) {
    setMenuOpen(false);
    setNotice(destination);
  }

  function trapFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') { event.preventDefault(); setMenuOpen(false); return; }
    if (event.key !== 'Tab') return;
    const controls = dialog.current?.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>('a[href], button:not([disabled])');
    if (!controls?.length) return;
    const first = controls[0]; const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  const enter = (delay = 0) => ({
    initial: { opacity: 1, y: reducedMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const languages = (context: string) => <div className="languages" role="group" aria-label={t.language}>
    {(['en', 'sr'] as const).map(lang => <button key={lang} type="button" className="language-button"
      aria-label={lang === 'en' ? 'English' : 'Srpski'} aria-pressed={language === lang}
      onClick={() => setLanguage(lang)} data-context={context}>{lang.toUpperCase()}</button>)}
  </div>;

  const navigation = (mobile = false) => <>
    {(['work', 'services'] as const).map(destination => <a key={destination} href={`#${destination}`}
      onClick={event => { event.preventDefault(); previewSection(destination); }}>{t.nav[destination]}</a>)}
    <a href="mailto:sebastian@sningenia.com" onClick={() => mobile && setMenuOpen(false)}>{t.contact}</a>
    <a href="#about" onClick={event => { event.preventDefault(); previewSection('about'); }}>{t.nav.about}</a>
  </>;

  return <MotionConfig reducedMotion="user">
    <div className="preview-shell" style={{ '--accent': accents[accent].color } as CSSProperties}>
      <div className="site" inert={menuOpen}>
        <a className="skip-link" href="#main">{t.skip}</a>
        <header className="site-header page-width">
          <a className="identity" href="#top" aria-label={language === 'sr' ? 'Sebastijan Sekosan — početna' : 'Sebastijan Sekosan — home'}>
            <img src="profile.webp" alt={t.photo} width="44" height="44" />
            <span className="identity-copy"><strong>Sebastijan Sekosan</strong><span>{t.role}</span></span>
          </a>
          <nav className="desktop-nav" aria-label={t.navigation}>{navigation()}</nav>
          <div className="header-actions">{languages('header')}
            <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={menuOpen}
              aria-controls="mobile-navigation" aria-label={t.openMenu} onClick={() => { setNotice(null); setMenuOpen(true); }}>
              <span aria-hidden="true" /><span aria-hidden="true" />
            </button>
          </div>
        </header>

        <main id="main" className="hero page-width" tabIndex={-1}>
          <div id="top" className="hero-main" key={replay}>
            <motion.div className="hero-eyebrow" {...enter()}>
              <span className="eyebrow-rule" aria-hidden="true" /><p>{t.eyebrow}</p>
            </motion.div>
            <motion.h1 {...enter(0.06)}>
              <span className="heading-line">{t.title[0]}</span>{' '}
              <span className="heading-line"><em>{t.title[1]}</em> {t.title[2]}</span>
            </motion.h1>
            <div className="hero-lower">
              <div className="hero-intro">
                <motion.p className="description" {...enter(0.12)}>{t.description}</motion.p>
                <motion.div className="hero-actions" {...enter(0.18)}>
                  <motion.a href="#work" className="button button-primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}
                    onClick={event => { event.preventDefault(); previewSection('work'); }}>{t.workCta}</motion.a>
                  <a className="button button-secondary" href="mailto:sebastian@sningenia.com">{t.contactCta}</a>
                </motion.div>
              </div>
              <motion.div className="personal-signature" {...enter(0.22)}>
                <img src="profile.webp" alt="" width="58" height="58" />
                <div><span>Sebastijan Sekosan</span><span>{t.role}</span></div>
              </motion.div>
            </div>
          </div>
          <div className="hero-footnote"><p>{t.specialties.map(item => <span key={item}>{item}</span>)}</p>
            <a href="mailto:sebastian@sningenia.com">sebastian@sningenia.com</a>
          </div>
        </main>

        <aside className="concept-controls" aria-label={t.concept}>
          <div className="controls-inner page-width"><p className="concept-label"><span>{t.concept}</span><span>{t.scope}</span></p>
            <div className="palette-controls"><span className="palette-label">{t.accent}</span>
              <div role="group" aria-label={t.accent} className="swatches">
                {(Object.keys(accents) as Accent[]).map(key => <button key={key} type="button" aria-pressed={accent === key}
                  aria-label={`${t.accent}: ${accents[key].name}`} onClick={() => setAccent(key)}>
                  <span style={{ backgroundColor: accents[key].color }} aria-hidden="true" />{accents[key].name}
                </button>)}
              </div>
              <button type="button" className="replay" onClick={() => setReplay(value => value + 1)}>{t.replay}</button>
            </div>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-navigation" key="menu" ref={dialog} className="mobile-menu"
          role="dialog" aria-modal="true" aria-label={t.navigation} onKeyDown={trapFocus}
          initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
          <div className="mobile-menu-header"><a className="identity" href="#top" onClick={() => setMenuOpen(false)}>
            <img src="profile.webp" alt={t.photo} width="44" height="44" /><strong>Sebastijan Sekosan</strong>
          </a><button ref={closeButton} className="close-menu" type="button" onClick={() => setMenuOpen(false)}>{t.closeMenu}<span aria-hidden="true">×</span></button></div>
          <nav className="mobile-menu-links" aria-label={t.navigation}>{navigation(true)}</nav>
          <div className="mobile-menu-bottom">{languages('menu')}<a href="mailto:sebastian@sningenia.com">sebastian@sningenia.com</a>
            <div className="social-links"><a href="https://www.linkedin.com/in/sebastijan-sekosan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/Sebastijan-S" target="_blank" rel="noopener noreferrer">GitHub</a></div>
          </div>
        </motion.div>}
        {notice && !menuOpen && <motion.aside className="preview-notice" key="notice" role="status"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <div><strong>{t.nav[notice]}</strong><p>{t.later}</p></div>
          <button type="button" aria-label={t.dismiss} onClick={() => setNotice(null)}>×</button>
        </motion.aside>}
      </AnimatePresence>
    </div>
  </MotionConfig>;
}
