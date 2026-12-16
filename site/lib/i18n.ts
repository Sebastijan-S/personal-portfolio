import { en } from '../content/en';
import { sr } from '../content/sr';

export type Locale = 'en' | 'sr';
export const dictionaries = { en, sr };
export const localePaths = { en: '/', sr: '/sr/' } as const;
