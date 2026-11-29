import { ASSETS } from './assets';

export const PROGRAMS_DATA = {
  eyebrow: 'TRAINING ARCHITECTURE',
  title: 'PROGRAMS',
  intro:
    'Six structured tracks engineered for measurable progression. Hover any discipline to preview the floor; click to inspect schedule and coaching depth.',
  featuredCallout: {
    badge: 'RECOMMENDED ENTRY',
    line: 'Never lifted? Start here.',
    programId: 'beginner-foundations',
  },
  items: [
    {
      id: 'strength',
      num: '01',
      name: 'STRENGTH',
      tagline: 'Raw Force Production & Barbell Mastery',
      duration: '12-Week Cycles · 60 Min',
      level: 'Intermediate / Advanced',
      schedule: 'Mon / Wed / Fri — 06:00, 18:00, 20:00',
      description:
        'Percentage-based squat, bench, deadlift, and overhead press blocks supported by heavy accessory work and velocity tracking.',
      outcomes: ['1RM Strength Gains', 'Bracing Mechanics', 'Competition Standards'],
      image: ASSETS.images.progStrength,
    },
    {
      id: 'hypertrophy',
      num: '02',
      name: 'HYPERTROPHY',
      tagline: 'Architectural Muscle & Mechanical Tension',
      duration: '8-Week Split · 65 Min',
      level: 'All Levels',
      schedule: 'Tue / Thu / Sat — 07:00, 17:30, 19:30',
      description:
        'High-precision tempo training targeting regional muscle balance, controlled eccentrics, and progressive volume landmarks.',
      outcomes: ['Lean Mass Density', 'Joint-Friendly Angles', 'Tempo Control'],
      image: ASSETS.images.progHypertrophy,
    },
    {
      id: 'fat-loss',
      num: '03',
      name: 'FAT LOSS',
      tagline: 'Metabolic Output Without Muscle Sacrifice',
      duration: '10-Week Block · 50 Min',
      level: 'All Levels',
      schedule: 'Mon – Sat — 06:30, 08:00, 18:30',
      description:
        'Compound supersets paired with zone-4 ergometer intervals and weekly nutrition checkpoints to drop fat while keeping strength.',
      outcomes: ['Body Recomposition', 'VO2 Capacity', 'Macro Guidance'],
      image: ASSETS.images.progFatLoss,
    },
    {
      id: 'boxing',
      num: '04',
      name: 'BOXING',
      tagline: 'Stance, Timing, Heavy Bag & Ring IQ',
      duration: 'Ongoing · 60 Min',
      level: 'Beginner to Fighter',
      schedule: 'Mon / Wed / Fri / Sat — 07:30, 19:00',
      description:
        'Old-school boxing fundamentals: shadowboxing footwork, pad precision, heavy bag combinations, and controlled technical sparring.',
      outcomes: ['Rotational Power', 'Defensive Footwork', 'Anaerobic Grit'],
      image: ASSETS.images.progBoxing,
    },
    {
      id: 'functional',
      num: '05',
      name: 'FUNCTIONAL',
      tagline: 'Loaded Carries, Sleds & Real-World Engine',
      duration: 'Ongoing · 55 Min',
      level: 'All Levels',
      schedule: 'Daily — 06:00, 17:00, 19:00',
      description:
        'Kettlebell complexes, sandbag shoulders, farmer walks, and sled pushes built for work capacity that transfers outside the gym.',
      outcomes: ['Core Anti-Rotation', 'Work Capacity', 'Athletic Durability'],
      image: ASSETS.images.progFunctional,
    },
    {
      id: 'beginner-foundations',
      num: '06',
      name: 'BEGINNER FOUNDATIONS',
      tagline: 'Never lifted? Start here.',
      featured: true,
      duration: '4-Week Onboarding · 55 Min',
      level: 'Zero Experience Required',
      schedule: 'Tue / Thu / Sat — 08:30, 18:00, 20:00',
      description:
        'Small-group technical coaching designed exclusively for Day 1 lifters. Learn hinge, squat, press, pull, and gym confidence without ego.',
      outcomes: ['Barbell Confidence', 'Injury-Free Form', 'Personalized Roadmap'],
      image: ASSETS.images.progFoundations,
    },
  ],
};
