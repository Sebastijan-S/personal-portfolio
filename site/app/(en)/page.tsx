import type { Metadata } from 'next';
import { Portfolio } from '../../components/Portfolio';
import { en } from '../../content/en';

export const metadata: Metadata = {
  title: en.titleMetadata,
  description: en.description,
  robots: { index: false, follow: false },
};

export default function Page() { return <Portfolio locale="en" />; }
