export type FleetCategory = 'all' | 'ferrari' | 'lamborghini' | 'grand-tourer';

export type ModelSilhouetteId = 'sf90' | 'pista' | 'svj' | 'dawn';

export interface PaintFinish {
  id: string;
  name: string;
  hex: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  caliperHex: string;
  tricoloreStripe?: boolean;
}

export interface SupercarVehicle {
  id: string;
  brand: 'Ferrari' | 'Lamborghini' | 'Rolls-Royce';
  category: Exclude<FleetCategory, 'all'>;
  name: string;
  dockLabel: string;
  trim: string;
  year: number;
  dailyRateEur: number;
  depositEur: number;
  horsepower: number;
  powerUnit: 'CV' | 'HP';
  zeroToHundredSec: string;
  topSpeedKmh: number;
  engine: string;
  powertrainShort: string;
  powertrainModeLabel: string;
  transmission: string;
  seats: number;
  image: string;
  dockImage?: string;
  locationShot: string;
  silhouetteId: ModelSilhouetteId;
  defaultPaintId: string;
  editorialNote: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  region: 'Monaco' | 'Nice' | 'Cannes' | 'Saint-Tropez';
  deliveryTime: string;
  feeEur: number;
  landmark: string;
  coordinates: { x: number; y: number };
  description: string;
}

export const BUSINESS_INFO = {
  brandShort: 'MONACO EXOTICS',
  brandFull: 'Monaco Exotics · Monte-Carlo',
  tagline: 'Experience the ultimate collection of hypercars on the French Riviera. Direct from Monaco.',
  regions: ['Monaco', 'Cannes', 'Nice', 'Saint-Tropez'],
  availability: '24/7 Concierge & Delivery',
  whatsappDisplay: '+33 6 22 93 63 65',
  whatsappHref: 'https://wa.me/33622936365',
  email: 'concierge@monacoexotics.mc',
  instagramHandle: '@monacosupercarrental',
  instagramUrl: 'https://www.instagram.com/monacosupercarrental/',
  googleMapsShareUrl: 'https://share.google/y5qIgCBcwHJdY3XZ3',
  hqAddress: 'Place du Casino & Port Hercule, 98000 Monte-Carlo, Principality of Monaco',
  coordinatesLabel: '43.7392° N, 7.4272° E',
};

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'rosso-corsa',
    name: 'Rosso Corsa',
    hex: '#B91C1C',
    metalness: 0.04,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    caliperHex: '#FACC15',
  },
  {
    id: 'bianco-tricolore',
    name: 'Bianco Monocerus Tricolore',
    hex: '#F4F3EE',
    metalness: 0.16,
    roughness: 0.19,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    caliperHex: '#16A34A',
    tricoloreStripe: true,
  },
  {
    id: 'giallo-orion',
    name: 'Giallo Orion',
    hex: '#F5BE0B',
    metalness: 0.22,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    caliperHex: '#DC2626',
  },
  {
    id: 'blu-tour',
    name: 'Blu Tour de France',
    hex: '#1444AA',
    metalness: 0.52,
    roughness: 0.17,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    caliperHex: '#EF4444',
  },
  {
    id: 'nero-daytona',
    name: 'Nero Black Badge',
    hex: '#10131C',
    metalness: 0.62,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    caliperHex: '#D4AF37',
  },
];

export const FLEET_VEHICLES: SupercarVehicle[] = [
  {
    id: 'ferrari-sf90-stradale',
    brand: 'Ferrari',
    category: 'ferrari',
    name: 'Ferrari SF90 Stradale',
    dockLabel: 'SF90 STRADALE',
    trim: 'Assetto Fiorano · Rosso Corsa',
    year: 2024,
    dailyRateEur: 3200,
    depositEur: 12000,
    horsepower: 1000,
    powerUnit: 'CV',
    zeroToHundredSec: '2.5s',
    topSpeedKmh: 340,
    engine: '4.0L V8 Plug-In Hybrid',
    powertrainShort: 'V8 Hybrid',
    powertrainModeLabel: 'Electric Hybrid',
    transmission: '8-Speed F1 DCT',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140604_770990c9.png',
    dockImage: '/src/assets/images/dock_sf90_stradale_1797589810962.jpg',
    locationShot: 'Place du Casino, Monte-Carlo',
    silhouetteId: 'sf90',
    defaultPaintId: 'rosso-corsa',
    editorialNote: 'Delivered curb-side at Casino de Monte-Carlo and Hôtel de Paris.',
  },
  {
    id: 'lamborghini-aventador-svj',
    brand: 'Lamborghini',
    category: 'lamborghini',
    name: 'Lamborghini Aventador SVJ',
    dockLabel: 'AVENTADOR SVJ',
    trim: 'Bianco Tricolore · Carbon Pack',
    year: 2023,
    dailyRateEur: 3500,
    depositEur: 15000,
    horsepower: 770,
    powerUnit: 'HP',
    zeroToHundredSec: '2.8s',
    topSpeedKmh: 350,
    engine: '6.5L Naturally Aspirated V12',
    powertrainShort: 'V12',
    powertrainModeLabel: 'Natural V12',
    transmission: '7-Speed ISR',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140514_c927b445.png',
    dockImage: '/src/assets/images/dock_aventador_svj_1797589809930.jpg',
    locationShot: 'Monte-Carlo Harbourfront',
    silhouetteId: 'svj',
    defaultPaintId: 'bianco-tricolore',
    editorialNote: 'ALA 2.0 active aerodynamics with bespoke Italian tricolore livery.',
  },
  {
    id: 'rolls-royce-phantom-cullinan',
    brand: 'Rolls-Royce',
    category: 'grand-tourer',
    name: 'Rolls-Royce Phantom / Cullinan',
    dockLabel: 'PHANTOM / CULLINAN',
    trim: 'Obsidian Black Badge · Bespoke Suite',
    year: 2024,
    dailyRateEur: 2400,
    depositEur: 10000,
    horsepower: 563,
    powerUnit: 'HP',
    zeroToHundredSec: '5.0s',
    topSpeedKmh: 250,
    engine: '6.75L Twin-Turbo V12 Luxury',
    powertrainShort: 'V12 Luxury',
    powertrainModeLabel: 'Chauffeur Ready',
    transmission: '8-Speed Satellite Aided',
    seats: 4,
    image: '/assets/aistudio/Screenshot_2026-12-18_140524_e4bad326.png',
    dockImage: '/src/assets/images/dock_phantom_cullinan_1797589809399.jpg',
    locationShot: 'Hôtel de Paris & Cap-Ferrat',
    silhouetteId: 'dawn',
    defaultPaintId: 'nero-daytona',
    editorialNote: 'Whisper-quiet V12 Rolls-Royce arrival tailored for Monaco galas & Cannes carpet transfers.',
  },
  {
    id: 'lamborghini-svj-roadster',
    brand: 'Lamborghini',
    category: 'lamborghini',
    name: 'Lamborghini SVJ Roadster',
    dockLabel: 'SVJ ROADSTER',
    trim: 'Giallo Orion · Removable Carbon Roof',
    year: 2023,
    dailyRateEur: 3800,
    depositEur: 16000,
    horsepower: 770,
    powerUnit: 'HP',
    zeroToHundredSec: '2.9s',
    topSpeedKmh: 350,
    engine: '6.5L V12 Open-Top',
    powertrainShort: 'V12 Open-Top',
    powertrainModeLabel: 'Open-Top V12',
    transmission: '7-Speed ISR',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140534_bff67486.png',
    dockImage: '/src/assets/images/dock_svj_roadster_1797589809589.jpg',
    locationShot: 'Avenue Princesse Grace, Monaco',
    silhouetteId: 'svj',
    defaultPaintId: 'giallo-orion',
    editorialNote: 'Open-top Giallo Orion V12 built for sun-drenched Grande Corniche coastal runs.',
  },
  {
    id: 'ferrari-488-pista-blu',
    brand: 'Ferrari',
    category: 'ferrari',
    name: 'Ferrari 488 Pista',
    dockLabel: '488 PISTA BLU',
    trim: 'Blu Tour de France · Forged Carbon',
    year: 2023,
    dailyRateEur: 2200,
    depositEur: 10000,
    horsepower: 720,
    powerUnit: 'CV',
    zeroToHundredSec: '2.85s',
    topSpeedKmh: 340,
    engine: '3.9L Twin-Turbo V8',
    powertrainShort: 'V8 Twin-Turbo',
    powertrainModeLabel: 'Track Aero',
    transmission: '7-Speed F1 DCT',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140425_61bd1e7b.png',
    locationShot: 'Port Hercule Terrace',
    silhouetteId: 'pista',
    defaultPaintId: 'blu-tour',
    editorialNote: 'S-Duct front aero and titanium exhaust crafted for Grande Corniche passes.',
  },
  {
    id: 'ferrari-488-pista-satin',
    brand: 'Ferrari',
    category: 'ferrari',
    name: 'Ferrari 488 Pista Atelier',
    dockLabel: '488 PISTA SATIN',
    trim: 'Grigio Opaco Satin · Nero Diffuser',
    year: 2023,
    dailyRateEur: 2350,
    depositEur: 10000,
    horsepower: 720,
    powerUnit: 'CV',
    zeroToHundredSec: '2.85s',
    topSpeedKmh: 340,
    engine: '3.9L Twin-Turbo V8',
    powertrainShort: 'V8 Twin-Turbo',
    powertrainModeLabel: 'Atelier Spec',
    transmission: '7-Speed F1 DCT',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140502_2cbacbdf.png',
    locationShot: 'Fontvieille Private Garage',
    silhouetteId: 'pista',
    defaultPaintId: 'nero-daytona',
    editorialNote: 'Stealth satin finish with exposed gloss carbon rear diffuser.',
  },
  {
    id: 'ferrari-laferrari-edition',
    brand: 'Ferrari',
    category: 'ferrari',
    name: 'Ferrari LaFerrari',
    dockLabel: 'LAFERRARI',
    trim: 'Maranello Collector Spec · By Request',
    year: 2022,
    dailyRateEur: 6500,
    depositEur: 35000,
    horsepower: 963,
    powerUnit: 'CV',
    zeroToHundredSec: '2.6s',
    topSpeedKmh: 352,
    engine: '6.3L V12 HY-KERS',
    powertrainShort: 'V12 Hybrid',
    powertrainModeLabel: 'HY-KERS V12',
    transmission: '7-Speed F1 DCT',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140450_cd299fb9.png',
    locationShot: 'Larvotto Private Vault',
    silhouetteId: 'sf90',
    defaultPaintId: 'rosso-corsa',
    editorialNote: 'Flagship V12 hypercar allocation for Grand Prix week & private galas.',
  },
  {
    id: 'lamborghini-aventador-nero',
    brand: 'Lamborghini',
    category: 'lamborghini',
    name: 'Lamborghini Aventador',
    dockLabel: 'AVENTADOR NERO',
    trim: 'Nero Aldebaran · Monocoque Carbon',
    year: 2023,
    dailyRateEur: 2900,
    depositEur: 12000,
    horsepower: 770,
    powerUnit: 'HP',
    zeroToHundredSec: '2.8s',
    topSpeedKmh: 350,
    engine: '6.5L V12',
    powertrainShort: 'V12',
    powertrainModeLabel: 'Natural V12',
    transmission: '7-Speed ISR',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140610_0fddd1f2.png',
    locationShot: 'Fairmont Hairpin, Monte-Carlo',
    silhouetteId: 'svj',
    defaultPaintId: 'nero-daytona',
    editorialNote: 'Iconic scissor doors and rear-wheel steering tuned for Monte-Carlo bends.',
  },
  {
    id: 'ferrari-488-gtb-nero',
    brand: 'Ferrari',
    category: 'ferrari',
    name: 'Ferrari 488 GTB',
    dockLabel: '488 GTB',
    trim: 'Nero Daytona · Grigio Wheels',
    year: 2022,
    dailyRateEur: 1850,
    depositEur: 8000,
    horsepower: 670,
    powerUnit: 'CV',
    zeroToHundredSec: '3.0s',
    topSpeedKmh: 330,
    engine: '3.9L Twin-Turbo V8',
    powertrainShort: 'V8 Twin-Turbo',
    powertrainModeLabel: 'Twin-Turbo V8',
    transmission: '7-Speed F1 DCT',
    seats: 2,
    image: '/assets/aistudio/Screenshot_2026-12-18_140555_915296e6.png',
    locationShot: 'Monte-Carlo Underground Vault',
    silhouetteId: 'pista',
    defaultPaintId: 'nero-daytona',
    editorialNote: 'Discreet Monaco-plated 488 GTB ready for immediate 24/7 dispatch.',
  },
];

export const HERO_CAROUSEL_PRIMARY_IDS = [
  'lamborghini-aventador-svj',
  'rolls-royce-phantom-cullinan',
  'lamborghini-svj-roadster',
  'ferrari-sf90-stradale',
  'ferrari-488-pista-blu',
  'ferrari-488-pista-satin',
  'ferrari-laferrari-edition',
  'lamborghini-aventador-nero',
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'monaco-casino',
    name: 'Monaco Casino Square & Port Hercule',
    region: 'Monaco',
    deliveryTime: '15–25 min',
    feeEur: 0,
    landmark: 'Place du Casino / Hôtel de Paris',
    coordinates: { x: 76, y: 26 },
    description: 'Complimentary white-glove handover at Casino Square, Hôtel de Paris, Port Hercule superyacht piers, or Monaco Heliport.',
  },
  {
    id: 'nice-airport',
    name: 'Nice Côte d’Azur Airport (NCE)',
    region: 'Nice',
    deliveryTime: '35 min',
    feeEur: 180,
    landmark: 'Aviation Générale Private Terminal',
    coordinates: { x: 58, y: 38 },
    description: 'Tarmac-side private jet terminal meet-and-greet or Promenade des Anglais valet handover.',
  },
  {
    id: 'cannes-croisette',
    name: 'Cannes · Boulevard de la Croisette',
    region: 'Cannes',
    deliveryTime: '55 min',
    feeEur: 250,
    landmark: 'Palais des Festivals / Carlton Cannes',
    coordinates: { x: 39, y: 52 },
    description: 'Direct delivery to Palais des Festivals, Carlton, Martinez, or Port Canto superyacht piers.',
  },
  {
    id: 'saint-tropez',
    name: 'Saint-Tropez & Ramatuelle',
    region: 'Saint-Tropez',
    deliveryTime: '95 min',
    feeEur: 450,
    landmark: 'Place des Lices / Pampelonne',
    coordinates: { x: 16, y: 76 },
    description: 'Enclosed transporter delivery to private villas, Pampelonne beach clubs, and Byblos.',
  },
];
