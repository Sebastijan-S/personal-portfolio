import { dictionaries, type Locale } from '../../lib/i18n';
import { Reveal } from '../ui/Reveal';
import styles from './Sections.module.css';

export function Services({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].services;
  return <section id="services" className={`${styles.section} page-width`} aria-labelledby="services-title">
    <Reveal className={styles.heading}><p className={styles.eyebrow}>{t.eyebrow}</p><h2 id="services-title" className={styles.title}>{t.title}</h2></Reveal>
    <ul className={styles.serviceList}>{t.items.map(service => <li key={service.title}>
      <Reveal className={styles.serviceRow}><h3 className={styles.serviceTitle}>{service.title}</h3><p className={styles.serviceDescription}>{service.description}</p></Reveal>
    </li>)}</ul>
  </section>;
}
