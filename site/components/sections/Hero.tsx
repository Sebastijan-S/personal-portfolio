import { dictionaries, type Locale } from '../../lib/i18n';
import { InteractiveTitle } from './InteractiveTitle';
import { ProfileFan } from './ProfileFan';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import styles from './Hero.module.css';

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return <section data-hero className={`${styles.hero} page-width`} aria-labelledby="hero-label">
    <p id="hero-label" className={styles.eyebrow}><span aria-hidden="true" />{t.eyebrow}</p>
    <InteractiveTitle title={t.title} lines={t.titleLines} />
    <Reveal className={styles.intro}>
      <p className={styles.description}>{t.description}</p>
      <div className={styles.ctas}>
        <a className={styles.primary} href="#work">{t.workCta}<Icon name="arrow" /></a>
        <a className={styles.secondary} href="#contact">{t.contactCta}<Icon name="arrow" /></a>
      </div>
    </Reveal>
    <div className={styles.personal}><ProfileFan locale={locale} /></div>
    <div className={styles.heroEnd}><span>{t.portfolio}</span><a href="#work" aria-label={t.workCta}><Icon name="arrow" /></a></div>
  </section>;
}
