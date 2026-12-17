import { dictionaries, type Locale } from '../../lib/i18n';
import { projects } from '../../content/projects';
import { Reveal, RevealSection } from '../ui/Reveal';
import styles from './Sections.module.css';

export function SelectedWork({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].work;
  return <RevealSection id="work" className={`${styles.section} page-width`} labelledBy="work-title">
    <Reveal preset="slide" trigger="section">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="work-title" className={styles.title}>{t.title}</h2>
      </div>
      <div className={styles.projects}>
        {projects.map(project => {
          const content = project.copy[locale];
          return <article key={project.id} className={styles.project} aria-labelledby={`${project.id}-title`}>
            <figure className={styles.figure}>
              <div className={project.image.fit === 'contain' ? `${styles.media} ${styles.heroMedia}` : styles.media}>
                <img src={project.image.src} width={project.image.width} height={project.image.height} alt={content.imageAlt} loading="lazy" decoding="async" />
              </div>
              <figcaption className={styles.caption}>{content.imageCaption}</figcaption>
            </figure>
            <div className={styles.projectTitleRow}>
              <h3 id={`${project.id}-title`} className={styles.projectTitle}>{project.href ? <a href={project.href}>{project.name}</a> : project.name}</h3>
              <span className={styles.status}>{project.status}</span>
            </div>
            <p className={styles.role}>{content.role}</p>
            <p className={styles.projectDescription}>{content.description}</p>
          </article>;
        })}
      </div>
    </Reveal>
  </RevealSection>;
}
