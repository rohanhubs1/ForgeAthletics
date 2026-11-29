/**
 * CENTRAL ASSET REGISTRY
 * ---------------------------------------------------------------------------
 * Real editorial photography & Remotion-rendered motion loops stored locally
 * in /src/assets/images/ and /src/assets/videos/.
 */

const imageModules = import.meta.glob('/src/assets/images/*', {
  eager: true,
  import: 'default',
});

const videoModules = import.meta.glob('/src/assets/videos/*', {
  eager: true,
  import: 'default',
});

export function resolveImageAsset(relativePath) {
  const normalized = relativePath.startsWith('/src/')
    ? relativePath
    : `/src/${relativePath.replace(/^\//, '')}`;
  return imageModules[normalized] || null;
}

export function resolveVideoAsset(relativePath) {
  const normalized = relativePath.startsWith('/src/')
    ? relativePath
    : `/src/${relativePath.replace(/^\//, '')}`;
  return videoModules[normalized] || null;
}

export const ASSETS = {
  videos: {
    heroLoop: '/src/assets/videos/hero-forge-loop.mp4',
    reelStrength: '/src/assets/videos/reel-strength-barbell.mp4',
    reelBoxing: '/src/assets/videos/reel-heavy-bag.mp4',
    reelConditioning: '/src/assets/videos/reel-sled-sprint.mp4',
    reelMobility: '/src/assets/videos/reel-ring-mobility.mp4',
    facilityTour: '/src/assets/videos/facility-walkthrough.mp4',
  },
  images: {
    // Hero & Key Editorial Shots
    heroPoster: '/src/assets/images/stock-battle-rope-slam.jpg',
    introFloor: '/src/assets/images/user-floor-dumbbells.jpg',
    strengthFemale: '/src/assets/images/user-lift-female.jpg',
    boxingAction: '/src/assets/images/user-boxing-bag.jpg',
    deadliftChalk: '/src/assets/images/user-deadlift-chalk.jpg',
    sweatMacro: '/src/assets/images/user-sweat-macro.jpg',
    battleRopeColor: '/src/assets/images/stock-battle-rope-slam.jpg',
    coachingColor: '/src/assets/images/stock-coaching-mobility.jpg',
    equipmentKettleColor: '/src/assets/images/stock-equipment-rack.jpg',
    equipmentRacksColor: '/src/assets/images/stock-weight-machines.jpg',
    equipmentDumbbellsColor: '/src/assets/images/stock-gym-floor-color.jpg',
    equipmentErgsColor: '/src/assets/images/stock-squat-racks.jpg',
    battleRopeStudioColor: '/src/assets/images/stock-battle-rope.jpg',

    // Navigation Hover Previews
    menuHome: '/src/assets/images/stock-battle-rope-slam.jpg',
    menuPrograms: '/src/assets/images/user-lift-female.jpg',
    menuTrainers: '/src/assets/images/trainer-arjun-mehta.jpg',
    menuMembership: '/src/assets/images/stock-weight-machines.jpg',
    menuFacility: '/src/assets/images/stock-squat-racks.jpg',
    menuContact: '/src/assets/images/user-boxing-bag.jpg',

    // Four Pillars (Explicitly B&W in Home)
    styleStrength: '/src/assets/images/style-strength.jpg',
    styleConditioning: '/src/assets/images/style-conditioning.png',
    styleBoxing: '/src/assets/images/style-boxing.png',
    styleMobility: '/src/assets/images/style-mobility.jpg',

    // Transformation (Clear visible body transformation)
    transformBefore: '/src/assets/images/transform-before.jpg',
    transformAfter: '/src/assets/images/stock-dumbbell-lift.jpg',

    // Programs (All vivid color)
    progStrength: '/src/assets/images/user-deadlift-chalk.jpg',
    progHypertrophy: '/src/assets/images/stock-dumbbell-lift.jpg',
    progFatLoss: '/src/assets/images/stock-battle-rope-slam.jpg',
    progBoxing: '/src/assets/images/user-boxing-bag.jpg',
    progFunctional: '/src/assets/images/stock-squat-racks.jpg',
    progFoundations: '/src/assets/images/stock-coaching-mobility.jpg',

    // Trainers
    trainerArjun: '/src/assets/images/trainer-arjun-mehta.jpg',
    trainerRhea: '/src/assets/images/trainer-rhea-kapoor.jpg',
    trainerVikram: '/src/assets/images/trainer-vikram-nair.jpg',
    trainerTara: '/src/assets/images/trainer-tara-desai.jpg',
    trainerKabir: '/src/assets/images/trainer-kabir-singh.png',
    trainerDev: '/src/assets/images/trainer-dev-choudhary.png',

    // Facility & Machines
    facility01: '/src/assets/images/facility-01-main-floor.png',
    facility02: '/src/assets/images/facility-02-deadlift-platforms.jpg',
    facility03: '/src/assets/images/facility-03-turf-track.jpg',
    facility04: '/src/assets/images/facility-04-boxing-ring.jpg',
    facility05: '/src/assets/images/facility-05-calibrated-plates.png',
    facility06: '/src/assets/images/stock-weight-machines.jpg',
    facility07: '/src/assets/images/stock-gym-floor-color.jpg',
  },
};
