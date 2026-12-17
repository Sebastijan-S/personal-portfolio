import { dictionaries, type Locale } from '../../lib/i18n';
import { Reveal } from '../ui/Reveal';
import styles from './Sections.module.css';

export function About({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].about;
  return <section id="about" className={`${styles.section} page-width`} aria-labelledby="about-title">
    <div className={styles.aboutGrid}>
      <Reveal className={styles.aboutIdentity}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <img className={styles.aboutPhoto} src="/images/sebastijan-profile.webp" width="80" height="80" alt="" loading="lazy" />
        <p className={styles.aboutName}>Sebastijan Sekosan</p>
      </Reveal>
      <Reveal className={styles.aboutContent}>
        <h2 id="about-title" className={styles.title}>{t.titleLines.map((line, index) => <span key={line}>{index > 0 ? ' ' : ''}{line}</span>)}</h2>
        <p className={styles.aboutLead}>{t.lead}</p>
        {t.body.map(paragraph => <p className={styles.aboutBody} key={paragraph}>{paragraph}</p>)}
      </Reveal>
    </div>
  </section>;
}
