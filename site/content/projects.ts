import type { Locale } from '../lib/i18n';

type ProjectCopy = { role: string; description: string; imageAlt: string; imageCaption: string };
type Project = {
  id: string; name: string; status: 'Live'; href: string | null;
  image: { src: string; width: number; height: number };
  copy: Record<Locale, ProjectCopy>;
};

// Descriptions and contributions match wireframe/project-content.mjs.
// Add future projects here; links require the owner's explicit approval.
export const projects: Project[] = [
  {
    id: 'vule-still', name: 'Vule Still', status: 'Live', href: null,
    image: { src: '/images/vule-still-cover.webp', width: 1200, height: 800 },
    copy: {
      en: {
        role: 'UI design & full-stack development',
        description: 'Online appointment booking with a dedicated workspace for managing a barbershop.',
        imageAlt: 'Barber at work, from the Vule Still website’s visual material.',
        imageCaption: 'Visual from the website',
      },
      sr: {
        role: 'UI dizajn i kompletan razvoj aplikacije',
        description: 'Online zakazivanje termina i administracija za upravljanje radom frizerskog salona.',
        imageAlt: 'Frizer na poslu, iz vizuelnog materijala sajta Vule Still.',
        imageCaption: 'Vizuelni materijal sajta',
      },
    },
  },
  {
    id: 'shiftflow', name: 'ShiftFlow', status: 'Live', href: null,
    image: { src: '/images/shiftflow-demo.webp', width: 1200, height: 750 },
    copy: {
      en: {
        role: 'UI, scheduling logic & full-stack development',
        description: 'A team scheduling app for planning shifts, availability and working hours.',
        imageAlt: 'ShiftFlow’s weekly shift planner with synthetic demo employees and working hours.',
        imageCaption: 'Demo workspace',
      },
      sr: {
        role: 'UI, logika rasporeda i razvoj aplikacije',
        description: 'Aplikacija za planiranje smena, dostupnosti i evidenciju radnih sati tima.',
        imageAlt: 'Nedeljni raspored u ShiftFlow-u sa sintetičkim demo zaposlenima i radnim satima.',
        imageCaption: 'Demo radno okruženje',
      },
    },
  },
];
