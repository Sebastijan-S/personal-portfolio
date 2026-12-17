import { en } from '../content/en';
import { sr } from '../content/sr';
import { sitePath } from './sitePaths';

export type Locale = 'en' | 'sr';
export const dictionaries = { en, sr };
export const localePaths = { en: sitePath('/'), sr: sitePath('/sr/') } as const;
