import { dictionaries, type Locale } from '../../lib/i18n';
import { Icon } from '../ui/Icon';
import styles from './Footer.module.css';

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].footer;
  return <footer className={`${styles.footer} page-width`}>
    <div><p className={styles.name}>Sebastijan Sekosan</p><p className={styles.description}>{t.description}</p></div>
    <a className={styles.backToTop} href="#top">{t.backToTop}<Icon name="arrow" /></a>
  </footer>;
}
