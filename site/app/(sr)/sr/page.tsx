import type { Metadata } from 'next';
import { Portfolio } from '../../../components/Portfolio';
import { sr } from '../../../content/sr';

export const metadata: Metadata = {
  title: sr.titleMetadata,
  description: sr.description,
  robots: { index: false, follow: false },
};

export default function Page() { return <Portfolio locale="sr" />; }
