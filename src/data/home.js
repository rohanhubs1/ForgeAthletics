import { ASSETS } from './assets';

export const HOME_DATA = {
  hero: {
    eyebrowLeft: 'STRENGTH & CONDITIONING HOUSE',
    eyebrowRight: 'OPEN 05:00 — 23:00',
    line1: 'Sculpt Your',
    line2: 'Strength.',
    subcopy:
      'Calibrated steel, battle-tested conditioning, and structured coaching designed for measurable results from Day 1.',
    scrollCue: 'EXPLORE FLOOR',
    video: ASSETS.videos.heroLoop,
    poster: ASSETS.images.heroPoster,
  },
  intro: {
    eyebrow: 'WELCOME TO FORGE ATHLETICS',
    headline: 'A PRIVATE STRENGTH, CONDITIONING & COMBAT HOUSE FOR SERIOUS TRAINING.',
    body: 'Built for people who value quiet focus, competition-grade iron, and coaching that builds real capability—whether it is your first deadlift or your hundredth cycle.',
    highlights: [
      'Competition-grade calibrated racks & plates',
      'Small-group & 1-on-1 certified strength coaching',
      'Dedicated boxing ring, 40m turf & recovery suite',
    ],
    image: ASSETS.images.introFloor,
  },
  services: {
    sectionLabel: 'WHAT WE OFFER',
    heading: 'SERVICES BUILT FOR MEASURABLE OUTPUT',
    intro: 'Every membership gives you structured pathways—never guesswork on the gym floor.',
    items: [
      {
        num: '01',
        title: 'STRENGTH & POWERLIFTING',
        description:
          'Periodized barbell cycles built around squat, bench, deadlift, and overhead press with coach-led technique checks.',
        meta: 'MON / WED / FRI · SMALL GROUP',
        image: ASSETS.images.strengthFemale,
        path: '/programs',
      },
      {
        num: '02',
        title: 'BOXING & COMBAT ENGINE',
        description:
          'Technical pad work, heavy leather bag rounds, footwork drills, and controlled conditioning in a 20ft ring.',
        meta: '4X WEEKLY · ALL SKILL LEVELS',
        image: ASSETS.images.boxingAction,
        path: '/programs',
      },
      {
        num: '03',
        title: 'HYPERTROPHY & RECOMP',
        description:
          'Targeted muscle density and body recomposition blocks pairing progressive overload with sustainable nutrition habits.',
        meta: 'TUE / THU / SAT · COACHED FLOOR',
        image: ASSETS.images.deadliftChalk,
        path: '/programs',
      },
      {
        num: '04',
        title: 'BEGINNER FOUNDATIONS',
        description:
          'A calm, ego-free 4-week onboarding track teaching bracing, barbell safety, and machine confidence from scratch.',
        meta: 'NEVER LIFTED? START HERE',
        image: ASSETS.images.coachingColor,
        path: '/programs',
      },
      {
        num: '05',
        title: 'BATTLE ROPES & CONDITIONING',
        description:
          'High-output battle rope slams, prowler sled drives, and Concept2 ergometer intervals for anaerobic engine.',
        meta: 'DAILY ENGINE SESSIONS',
        image: ASSETS.images.battleRopeColor,
        path: '/programs',
      },
      {
        num: '06',
        title: 'MOBILITY & RECOVERY LAB',
        description:
          'Joint end-range strength, breathwork protocols, 6°C cold plunge, and 85°C dry cedar sauna for rapid turnaround.',
        meta: 'INCLUDED IN PRO & ELITE',
        image: ASSETS.images.equipmentKettleColor,
        path: '/facility',
      },
    ],
  },
  equipmentShowcase: {
    sectionLabel: 'MACHINES & EQUIPMENT',
    heading: 'CALIBRATED HARDWARE. ZERO COMPROMISE.',
    intro: 'Inspect the floor we train on—built around heavy-gauge steel, competition plates, and ergometers maintained daily.',
    featured: [
      {
        code: 'BAY 01',
        title: 'POWER RACKS & CALIBRATED PLATES',
        spec: '12 Custom Steel Racks · Oak Platforms · Competition Plates',
        details: 'Built from 3x3" 7-gauge steel with numbered Westside hole spacing, competition benches, and calibrated IPF/IWF steel plates up to 4,200 kg across the bay.',
        image: ASSETS.images.equipmentRacksColor,
      },
      {
        code: 'BAY 02',
        title: 'FREE WEIGHTS & DUMBBELL WALL',
        spec: '2.5 KG – 60 KG Urethane Dumbbells · Knurled Power Bars',
        details: 'Full urethane dumbbell run in 2.5 kg increments alongside custom knurled power bars, specialty camber/trap bars, and competition adjustable benches.',
        image: ASSETS.images.equipmentDumbbellsColor,
      },
      {
        code: 'BAY 03',
        title: 'CONCEPT2 ERGS & SPRINT TURF',
        spec: 'SkiErgs, RowErgs, Assault Bikes & Heavy Bag Station',
        details: '18 Concept2 RowErgs, SkiErgs, and BikeErgs paired with heavy-duty assault bikes for anaerobic threshold and VO2 conditioning blocks.',
        image: ASSETS.images.equipmentErgsColor,
      },
      {
        code: 'BAY 04',
        title: 'COMPETITION KETTLEBELLS & BALLS',
        spec: 'Cast-Iron & Urethane Bells (8–48 KG) · Wall Balls',
        details: '64 matched competition cast-iron kettlebells (8 kg to 48 kg), heavy slam balls, and wall balls staged along the functional rig.',
        image: ASSETS.images.equipmentKettleColor,
      },
      {
        code: 'BAY 05',
        title: 'BATTLE ROPES & METABOLIC RIG',
        spec: 'Heavy 50mm Conditioning Ropes · Anchor Rig Lanes',
        details: 'Dedicated anchor lanes outfitted with 50mm heavy conditioning ropes, gymnastics rings, and progressive pull-up stations.',
        image: ASSETS.images.battleRopeStudioColor,
      },
      {
        code: 'BAY 06',
        title: 'OAK & RUBBER DEADLIFT BAYS',
        spec: 'Shock-Absorbing Drop Zones · Dedicated Lifting Lanes',
        details: 'Multi-layer oak-center and vulcanized rubber lifting platforms engineered to absorb heavy drops with zero bounce or noise bounceback.',
        image: ASSETS.images.facility02,
      },
    ],
  },
  manifesto: {
    index: 'PHILOSOPHY',
    tag: 'EVERY REP COUNTS',
    statement:
      'EVERYONE WAS A BEGINNER ONCE. THE ONLY DIFFERENCE IS THEY SHOWED UP AGAIN.',
    subline:
      "Your first day is the hardest. It's also the only day you can't get back.",
    tickerLabel: 'ACTIVE TRAINING',
    bgImage: ASSETS.images.sweatMacro,
  },
  stats: [
    { index: '01', value: 1420, suffix: '+', label: 'ACTIVE MEMBERS' },
    { index: '02', value: 18, suffix: '', label: 'MASTER COACHES' },
    { index: '03', value: 18500, suffix: '', label: 'SQUARE FEET' },
    { index: '04', value: 8, suffix: ' YRS', label: 'IN IRON' },
  ],
  trainingStyles: {
    sectionLabel: 'DISCIPLINES',
    heading: 'FOUR PILLARS OF OUTPUT',
    items: [
      {
        num: '01',
        title: 'STRENGTH',
        subtitle: 'Compounds. Calibrated Steel. Linear Progression.',
        metric: 'ELEIKO & ROGUE PLATFORMS',
        image: ASSETS.images.styleStrength,
        path: '/programs',
      },
      {
        num: '02',
        title: 'CONDITIONING',
        subtitle: 'Sleds, Ergs & Threshold Intervals Under Fatigue.',
        metric: '40M INDOOR SPRINT TURF',
        image: ASSETS.images.styleConditioning,
        path: '/programs',
      },
      {
        num: '03',
        title: 'BOXING',
        subtitle: 'Footwork, Heavy Bag Rounds & Technical Sparring.',
        metric: 'PRO 20FT RING',
        image: ASSETS.images.styleBoxing,
        path: '/programs',
      },
      {
        num: '04',
        title: 'MOBILITY',
        subtitle: 'End-Range Joint Control, Breath & Longevity.',
        metric: 'DAILY RECOVERY LAB',
        image: ASSETS.images.styleMobility,
        path: '/programs',
      },
    ],
  },
  reelGallery: {
    sectionLabel: 'TRAINING IN MOTION',
    heading: 'INSIDE THE FLOOR',
    clips: [
      {
        num: '01',
        title: 'HEAVY PULLS',
        duration: '00:04',
        video: ASSETS.videos.reelStrength,
        poster: ASSETS.images.styleStrength,
      },
      {
        num: '02',
        title: 'BAG WORK',
        duration: '00:04',
        video: ASSETS.videos.reelBoxing,
        poster: ASSETS.images.styleBoxing,
      },
      {
        num: '03',
        title: 'SLED DRIVE',
        duration: '00:04',
        video: ASSETS.videos.reelConditioning,
        poster: ASSETS.images.styleConditioning,
      },
      {
        num: '04',
        title: 'RING CONTROL',
        duration: '00:04',
        video: ASSETS.videos.reelMobility,
        poster: ASSETS.images.styleMobility,
      },
    ],
  },
  transformation: {
    sectionLabel: 'MEMBER RESULTS',
    heading: '16 WEEKS OF CONSISTENCY.',
    copy: 'Drag across the frame to compare Day 1 baseline conditioning against 16 weeks of structured barbell strength and nutrition coaching.',
    beforeLabel: 'WEEK 01 · BASELINE',
    afterLabel: 'WEEK 16 · FORGED',
    beforeImage: ASSETS.images.transformBefore,
    afterImage: ASSETS.images.transformAfter,
    metrics: [
      { label: 'DEADLIFT', value: '60 KG → 165 KG' },
      { label: 'BODY FAT', value: '24% → 11%' },
      { label: 'LEAN MASS', value: '+6.4 KG' },
    ],
  },
  finalCta: {
    eyebrow: 'GET STARTED',
    headline: 'START DAY 1',
    subcopy: 'Transparent plans with zero lock-in traps. Book a tour or claim your membership today.',
    buttonText: 'VIEW MEMBERSHIPS',
  },
};
