import { dictionaries, type Locale } from '../../lib/i18n';
import { Reveal } from '../ui/Reveal';
import { ProcessSteps } from './ProcessSteps';
import styles from './Sections.module.css';

export function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process;
  return <section id="process" className={`${styles.section} page-width`} aria-labelledby="process-title">
    <Reveal className={styles.heading}><p className={styles.eyebrow}>{t.eyebrow}</p><h2 id="process-title" className={styles.title}>{t.title}</h2></Reveal>
    <ProcessSteps steps={t.steps} pauseLabel={t.pauseAnimation} resumeLabel={t.resumeAnimation} />
  </section>;
}
