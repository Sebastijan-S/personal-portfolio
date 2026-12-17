import { dictionaries, type Locale } from '../../lib/i18n';
import { Reveal, RevealSection } from '../ui/Reveal';
import styles from './Sections.module.css';

export function Services({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].services;
  return <RevealSection id="services" className={`${styles.section} page-width`} labelledBy="services-title">
    <Reveal className={styles.heading}><p className={styles.eyebrow}>{t.eyebrow}</p><h2 id="services-title" className={styles.title}>{t.title}</h2></Reveal>
    <ul className={styles.serviceList}>
      {t.items.map(service => (
        <li key={service.title} className={styles.serviceRow}>
          <Reveal preset="slide" from="left"><h3 className={styles.serviceTitle}>{service.title}</h3></Reveal>
          <Reveal preset="slide" from="right"><p className={styles.serviceDescription}>{service.description}</p></Reveal>
        </li>
      ))}
    </ul>
  </RevealSection>;
}
