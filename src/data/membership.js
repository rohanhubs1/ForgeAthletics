export const MEMBERSHIP_DATA = {
  eyebrow: 'ACCESS TIERS',
  title: 'MEMBERSHIP',
  intro:
    'Transparent access. Zero hidden cancellation fees. Hover any column to expand details, or toggle annual billing to lock in two months free.',
  tiers: [
    {
      id: 'starter',
      num: '01',
      name: 'STARTER',
      subtitle: 'OPEN FLOOR & FOUNDATIONS',
      monthlyPrice: 3499,
      yearlyPrice: 2999,
      highlight: false,
      cta: 'START STARTER',
      features: [
        'Full 18,500 sq ft open floor access',
        '4-Week Beginner Foundations onboarding',
        'Locker room, showers & chalk stations',
        'Monthly body-composition baseline check',
        'Off-peak & weekend floor coaching desk',
      ],
    },
    {
      id: 'pro',
      num: '02',
      name: 'PRO',
      subtitle: 'UNLIMITED CLASSES + STRENGTH LAB',
      monthlyPrice: 5499,
      yearlyPrice: 4699,
      highlight: true,
      cta: 'CLAIM PRO ACCESS',
      features: [
        'Everything in Starter tier',
        'Unlimited Strength, Boxing & Functional classes',
        'Bi-weekly 1-on-1 barbell video form audit',
        'Priority booking for 06:00 & 18:00 slots',
        'Recovery Zone: cold plunge & contrast sauna',
      ],
    },
    {
      id: 'elite',
      num: '03',
      name: 'ELITE',
      subtitle: 'PRIVATE COACHING + PERFORMANCE',
      monthlyPrice: 11999,
      yearlyPrice: 9999,
      highlight: false,
      cta: 'APPLY FOR ELITE',
      features: [
        'Everything in Pro tier',
        '8 dedicated 1-on-1 private coaching sessions/mo',
        'Custom periodized program & macro blueprint',
        'Dedicated private locker + laundry service',
        'Unlimited guest passes (2 per month)',
      ],
    },
  ],
  faqs: [
    {
      q: 'I have never touched a barbell before. Can I still join?',
      a: 'Yes. Every Starter and Pro membership includes access to our Beginner Foundations track, where a coach walks you through breathing, bracing, and core lifts in small groups.',
    },
    {
      q: 'Can I pause or freeze my membership when travelling?',
      a: 'Members on 3-month or annual plans can freeze access for up to 30 days per year with 48 hours notice at the front desk.',
    },
    {
      q: 'Are there joining fees or lock-in penalties?',
      a: 'Zero joining fees on annual plans and a transparent one-time ₹1,000 onboarding kit fee on month-to-month memberships. Cancel anytime before your next billing cycle.',
    },
    {
      q: 'Do you offer a trial session before I commit?',
      a: 'Yes. Book a single Day-1 Trial Pass via the Contact page—meet a coach, tour the concrete floor, and run a full session on the house.',
    },
  ],
};
