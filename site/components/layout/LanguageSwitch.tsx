'use client';

import { useEffect, useState } from 'react';
import { dictionaries, localePaths, type Locale } from '../../lib/i18n';
import styles from './Navbar.module.css';

export function LanguageSwitch({ locale, onSelect }: { locale: Locale; onSelect?: () => void }) {
  const [hash, setHash] = useState('');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = (document.querySelector('header')?.getBoundingClientRect().bottom ?? 104) + 80;
      const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
      let section = 'top';
      for (const candidate of sections) {
        if (candidate.getBoundingClientRect().top <= threshold) section = candidate.id;
      }
      if (sections.length && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        section = sections[sections.length - 1].id;
      }
      setHash(`#${section}`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <div className={styles.languages} role="group" aria-label={dictionaries[locale].language}>
    {(['en', 'sr'] as const).map(language => <a key={language}
      href={`${localePaths[language]}${hash}`}
      hrefLang={language === 'sr' ? 'sr-Latn' : 'en'} lang={language === 'sr' ? 'sr-Latn' : 'en'}
      aria-label={language === 'en' ? 'English' : 'Srpski'}
      aria-current={locale === language ? 'page' : undefined}
      onClick={event => {
        if (language === locale) event.preventDefault();
        onSelect?.();
      }}>{language.toUpperCase()}</a>)}
  </div>;
}
