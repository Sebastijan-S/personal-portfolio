import type { Locale } from '../lib/i18n';
import { sitePath } from '../lib/sitePaths';

type ProjectCopy = { role: string; description: string; imageAlt: string; imageCaption: string };
type Project = {
  id: string; name: string; status: 'Live'; href: string | null;
  image: { src: string; width: number; height: number; fit?: 'contain' };
  copy: Record<Locale, ProjectCopy>;
};

// Project contributions follow wireframe/project-content.mjs.
// Add future projects here; links require the owner's explicit approval.
export const projects: Project[] = [
  {
    id: 'vule-still', name: 'Vule Still', status: 'Live', href: null,
    image: { src: sitePath('/images/vule-still-hero.webp'), width: 1250, height: 585, fit: 'contain' },
    copy: {
      en: {
        role: 'UI design & full-stack development',
        description: 'Customers choose a location, service and available time, then manage their bookings online. A separate workspace lets the owner manage appointments, opening hours and weekly schedules.',
        imageAlt: 'Vule Still homepage hero with the barbershop’s name and the Book an appointment button.',
        imageCaption: 'Website homepage',
      },
      sr: {
        role: 'UI dizajn i kompletan razvoj aplikacije',
        description: 'Klijenti biraju lokaciju, uslugu i slobodan termin, a rezervacijama upravljaju na sajtu. Vlasnik u posebnom panelu vodi termine, radno vreme i nedeljne rasporede.',
        imageAlt: 'Početni ekran sajta Vule Still sa nazivom salona i dugmetom Rezerviši termin.',
        imageCaption: 'Početna stranica sajta',
      },
    },
  },
  {
    id: 'shiftflow', name: 'ShiftFlow', status: 'Live', href: null,
    image: { src: sitePath('/images/shiftflow-demo.webp'), width: 1200, height: 750 },
    copy: {
      en: {
        role: 'UI, scheduling logic & full-stack development',
        description: 'A weekly shift planner that brings together team availability, time off and working hours. Managers can generate a schedule from staffing rules, then adjust shifts before publishing it.',
        imageAlt: 'ShiftFlow’s weekly shift planner with synthetic demo employees and working hours.',
        imageCaption: 'Demo workspace',
      },
      sr: {
        role: 'UI, logika rasporeda i razvoj aplikacije',
        description: 'Nedeljni planer smena objedinjuje dostupnost, odsustva i radne sate tima. Menadžer može da generiše raspored prema pravilima i ručno prilagodi smene pre objave.',
        imageAlt: 'Nedeljni raspored u ShiftFlow-u sa sintetičkim demo zaposlenima i radnim satima.',
        imageCaption: 'Demo radno okruženje',
      },
    },
  },
];
