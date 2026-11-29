import { ASSETS } from './assets';

export const SITE_DATA = {
  gymName: 'FORGE ATHLETICS',
  shortMark: 'FORGE',
  established: 'EST. 2018 · SAMPLE DISTRICT',
  locationShort: 'SECTOR 07 · OPEN DAILY 05:00 – 23:00',
  marqueeText: 'STRENGTH · CONDITIONING · BOXING · MOBILITY ·',
  navLinks: [
    {
      index: '01',
      label: 'HOME',
      path: '/',
      note: 'Overview & Philosophy',
      previewImage: ASSETS.images.menuHome,
    },
    {
      index: '02',
      label: 'PROGRAMS',
      path: '/programs',
      note: 'Six Training Disciplines',
      previewImage: ASSETS.images.menuPrograms,
    },
    {
      index: '03',
      label: 'TRAINERS',
      path: '/trainers',
      note: 'Coaching Team',
      previewImage: ASSETS.images.menuTrainers,
    },
    {
      index: '04',
      label: 'MEMBERSHIP',
      path: '/membership',
      note: 'Plans & Access',
      previewImage: ASSETS.images.menuMembership,
    },
    {
      index: '05',
      label: 'FACILITY',
      path: '/facility',
      note: '18,500 Sq Ft Training Floor',
      previewImage: ASSETS.images.menuFacility,
    },
    {
      index: '06',
      label: 'CONTACT',
      path: '/contact',
      note: 'Book a Free Trial',
      previewImage: ASSETS.images.menuContact,
    },
  ],
  footer: {
    statement:
      'Built for lifters, fighters, and people walking into a weight room for the first time.',
    address: 'Unit 04, West Ring Avenue, District 07, Sample City 000000',
    hours: 'MON – SAT: 05:00 – 23:00  |  SUN: 07:00 – 20:00',
    phone: '+91 00000 00000',
    email: 'hello@forge-athletics.example',
    copyright: '© 2026 FORGE ATHLETICS. ALL RIGHTS RESERVED.',
  },
};
