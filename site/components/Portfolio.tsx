import { dictionaries, type Locale } from '../lib/i18n';
import { Navbar } from './layout/Navbar';
import { Hero } from './sections/Hero';
import { SelectedWork } from './sections/SelectedWork';
import { Services } from './sections/Services';
import { Process } from './sections/Process';
import { Contact } from './sections/Contact';
import { About } from './sections/About';
import { Footer } from './layout/Footer';

export function Portfolio({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return <div id="top">
    <a className="skip-link" href="#main">{t.skip}</a>
    <Navbar locale={locale} />
    <main id="main" tabIndex={-1}>
      <Hero locale={locale} /><SelectedWork locale={locale} /><Services locale={locale} />
      <Process locale={locale} /><Contact locale={locale} /><About locale={locale} />
    </main>
    <Footer locale={locale} />
  </div>;
}
