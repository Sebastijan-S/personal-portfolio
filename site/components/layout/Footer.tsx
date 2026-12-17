import { dictionaries, type Locale } from '../../lib/i18n';
import { contacts } from '../../content/contacts';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import styles from './Footer.module.css';

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].footer;
  return <footer className={`${styles.footer} page-width`}>
    <Reveal className={styles.row}>
      <div>
        <p className={styles.name}>Sebastijan Sekosan</p>
        <p className={styles.description}>{t.description}</p>
      </div>
      <div className={styles.links}>
        <a className={styles.brand} href={contacts.snIngenia}>SN Ingenia<Icon name="arrow" /></a>
        <a className={styles.backToTop} href="#top">{t.backToTop}<Icon name="arrow" /></a>
      </div>
    </Reveal>
    <details className={styles.privacy}>
      <summary>{t.privacy}</summary>
      <p>{t.privacyNote}</p>
      <p>{t.privacyContact} <a href={contacts.emailHref}>{contacts.email}</a>.</p>
    </details>
  </footer>;
}
