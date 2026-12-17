import { dictionaries, type Locale } from '../../lib/i18n';
import { contacts } from '../../content/contacts';
import { Reveal } from '../ui/Reveal';
import { Icon } from '../ui/Icon';
import styles from './Sections.module.css';

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].contactSection;
  const profiles = [
    { icon: 'linkedin', name: 'LinkedIn', href: contacts.linkedin },
    { icon: 'github', name: 'GitHub', href: contacts.github },
    { icon: 'instagram', name: 'Instagram', href: contacts.instagram },
  ] as const;
  return <section id="contact" className={`${styles.section} page-width`} aria-labelledby="contact-title">
    <Reveal className={styles.contactHeading}>
      <p className={styles.eyebrow}>{t.eyebrow}</p>
      <h2 id="contact-title" className={`${styles.title} ${styles.contactTitle}`} aria-label={t.title}>
        <span className={styles.desktopTitle} aria-hidden="true">{t.titleLines.map(line => <span key={line}>{line}</span>)}</span>
        <span className={styles.mobileTitle} aria-hidden="true">{t.mobileTitleLines.map(line => <span key={line}>{line}</span>)}</span>
      </h2>
    </Reveal>
    <Reveal><a className={styles.emailLink} href={contacts.emailHref}><span>{contacts.email}</span><Icon name="arrow" /></a></Reveal>
    <div className={styles.contactMeta}>
      <p className={styles.invitation}>{t.invitation}</p>
      <nav className={styles.contactProfiles} aria-label={t.profiles}>
        {profiles.map(profile => (
          <a key={profile.icon} className={styles.profileLink} href={profile.href} aria-label={profile.name} title={profile.name}>
            <Icon name={profile.icon} />
          </a>
        ))}
      </nav>
    </div>
  </section>;
}
