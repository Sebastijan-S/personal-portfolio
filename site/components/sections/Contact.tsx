import { dictionaries, type Locale } from '../../lib/i18n';
import { contacts } from '../../content/contacts';
import { Reveal } from '../ui/Reveal';
import { Icon } from '../ui/Icon';
import styles from './Sections.module.css';

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].contactSection;
  const profiles = [
    { name: 'LinkedIn', href: contacts.linkedin, address: 'linkedin.com/in/sebastijan-sekosan' },
    { name: 'GitHub', href: contacts.github, address: 'github.com/Sebastijan-S' },
    { name: 'Instagram', href: contacts.instagram, address: '@sebastijan_99' },
  ];
  return <section id="contact" className={`${styles.section} page-width`} aria-labelledby="contact-title">
    <Reveal className={styles.contactHeading}>
      <p className={styles.eyebrow}>{t.eyebrow}</p>
      <h2 id="contact-title" className={`${styles.title} ${styles.contactTitle}`} aria-label={t.title}>
        <span className={styles.desktopTitle} aria-hidden="true">{t.titleLines.map(line => <span key={line}>{line}</span>)}</span>
        <span className={styles.mobileTitle} aria-hidden="true">{t.mobileTitleLines.map(line => <span key={line}>{line}</span>)}</span>
      </h2>
    </Reveal>
    <Reveal><a className={styles.emailLink} href={contacts.emailHref}><span>{contacts.email}</span><Icon name="arrow" /></a></Reveal>
    <nav className={styles.contactProfiles} aria-label={t.profiles}>
      {profiles.map(profile => <a key={profile.name} className={styles.profileLink} href={profile.href}>
        <span className={styles.profileName}>{profile.name}</span><Icon name="arrow" /><span className={styles.profileAddress}>{profile.address}</span>
      </a>)}
    </nav>
    <p className={styles.invitation}>{t.invitation}</p>
  </section>;
}
