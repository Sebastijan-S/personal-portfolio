import type { ReactNode } from 'react';
import type { Locale } from '../lib/i18n';
import '../app/globals.css';

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <html lang={locale === 'sr' ? 'sr-Latn' : 'en'}><body>{children}</body></html>;
}
