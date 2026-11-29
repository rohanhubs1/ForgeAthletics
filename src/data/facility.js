import { ASSETS } from './assets';

export const FACILITY_DATA = {
  eyebrow: 'THE FACILITY',
  title: 'FACILITY',
  intro:
    '18,500 square feet of poured concrete, acoustic steel framing, natural overhead skylights, and zero distractions.',
  tourVideo: {
    label: 'WALKTHROUGH REEL · 00:42',
    video: ASSETS.videos.facilityTour,
    poster: ASSETS.images.facility01,
  },
  gallery: [
    {
      id: 'f-01',
      title: 'MAIN IRON BAY',
      zone: 'ZONE A · STRENGTH',
      aspect: '4 / 5',
      image: ASSETS.images.facility01,
    },
    {
      id: 'f-02',
      title: 'DEADLIFT PLATFORMS',
      zone: 'ZONE A · OAK & RUBBER',
      aspect: '1 / 1',
      image: ASSETS.images.facility02,
    },
    {
      id: 'f-03',
      title: '40M CONDITIONING TURF',
      zone: 'ZONE B · ENGINE',
      aspect: '4 / 3',
      image: ASSETS.images.facility03,
    },
    {
      id: 'f-04',
      title: '20FT BOXING RING',
      zone: 'ZONE C · COMBAT',
      aspect: '3 / 4',
      image: ASSETS.images.facility04,
    },
    {
      id: 'f-05',
      title: 'CALIBRATED STEEL PLATES',
      zone: 'ZONE A · ELEIKO',
      aspect: '4 / 5',
      image: ASSETS.images.facility05,
    },
    {
      id: 'f-06',
      title: 'CONTRAST SAUNA & PLUNGE',
      zone: 'ZONE D · RECOVERY',
      aspect: '1 / 1',
      image: ASSETS.images.facility06,
    },
    {
      id: 'f-07',
      title: 'RAW LOCKER CORRIDOR',
      zone: 'ZONE E · PREP',
      aspect: '3 / 4',
      image: ASSETS.images.facility07,
    },
  ],
  equipment: [
    { code: 'EQ-01', item: 'Eleiko IWF & IPF Calibrated Plates', qty: '4,200 KG' },
    { code: 'EQ-02', item: 'Custom 3x3" 7-Gauge Steel Power Racks', qty: '12 STATIONS' },
    { code: 'EQ-03', item: 'Concept2 RowErgs, SkiErgs & BikeErgs', qty: '18 UNITS' },
    { code: 'EQ-04', item: 'Competition 20ft Ring & Heavy Leather Bags', qty: '01 RING / 14 BAGS' },
    { code: 'EQ-05', item: 'Competition Cast-Iron Kettlebells (8–48 kg)', qty: '64 BELLS' },
    { code: 'EQ-06', item: '40m Sprint Turf + Prowler Drive Sleds', qty: '04 LANES' },
    { code: 'EQ-07', item: '6°C Cold Plunge & 85°C Dry Cedar Sauna', qty: '02 SUITES' },
  ],
  hours: [
    { day: 'MONDAY – FRIDAY', time: '05:00 — 23:00', note: 'Peak coaching 06:00–10:00 & 17:00–21:00' },
    { day: 'SATURDAY', time: '06:00 — 22:00', note: 'Team sparring 09:00 · Open deadlift 11:00' },
    { day: 'SUNDAY', time: '07:00 — 20:00', note: 'Mobility & Recovery Lab all day' },
  ],
};
