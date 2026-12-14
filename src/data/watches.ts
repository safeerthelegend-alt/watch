export type WatchCategory = 'Automatic' | 'Luxury' | 'Classic' | 'Sport';

export interface WatchProduct {
  id: number;
  name: string;
  price: number;
  category: WatchCategory;
  image: string | null;
  caseSize: string;
  movement: string;
  waterResistance: string;
  strap: string;
  crystal: string;
  description: string;
  availability: string;
}

export const HERO_WATCH_IMAGE = '/src/assets/images/hero_chrono_luxe_1797232494396.jpg';

export const WATCH_CATEGORIES: readonly ('All' | WatchCategory)[] = [
  'All',
  'Automatic',
  'Luxury',
  'Classic',
  'Sport',
];

export const WATCH_PRODUCTS: WatchProduct[] = [
  {
    id: 1,
    name: 'Meridian Automatic',
    price: 429,
    category: 'Automatic',
    image: '/src/assets/images/watch_meridian_automatic_1797232494595.jpg',
    caseSize: '40mm',
    movement: 'Calibre CL-21 Automatic',
    waterResistance: '50m',
    strap: 'Brushed 316L Steel Bracelet',
    crystal: 'Domed Sapphire',
    description:
      'A silver sunburst dial framed by chamfered steel lugs and an exhibition caseback revealing a 42-hour self-winding calibre.',
    availability: 'In Stock',
  },
  {
    id: 2,
    name: 'Noir Chronograph',
    price: 589,
    category: 'Luxury',
    image: '/src/assets/images/watch_noir_chronograph_1797232493653.jpg',
    caseSize: '42mm',
    movement: 'Tri-Compax Chronograph',
    waterResistance: '100m',
    strap: 'Black Stitched Italian Calfskin',
    crystal: 'Anti-Reflective Sapphire',
    description:
      'Matte obsidian dial paired with brushed champagne tachymeter scale, precision sub-registers, and hand-stitched calfskin leather.',
    availability: 'In Stock',
  },
  {
    id: 3,
    name: 'Heritage Gold',
    price: 349,
    category: 'Classic',
    image: '/src/assets/images/watch_heritage_gold_1797232493539.jpg',
    caseSize: '39mm',
    movement: 'Slim Dress Quartz',
    waterResistance: '30m',
    strap: 'Cognac Alligator-Grain Leather',
    crystal: 'Boxed Mineral Sapphire',
    description:
      'Inspired by mid-century Geneva dress references, pairing a warm ivory dial and slender baton indices with an 18k gold-tone case.',
    availability: 'In Stock',
  },
  {
    id: 4,
    name: 'Oceanic Steel',
    price: 499,
    category: 'Sport',
    image: '/src/assets/images/watch_oceanic_steel_1797232494471.jpg',
    caseSize: '41mm',
    movement: 'Automatic Dive Calibre',
    waterResistance: '200m',
    strap: 'Solid-Link Brushed Steel',
    crystal: 'Flat Sapphire',
    description:
      'Engineered for depth and daily wear with a 120-click navy ceramic bezel, Super-LumiNova indices, and screw-down crown.',
    availability: 'In Stock',
  },
  {
    id: 5,
    name: 'Minimalist 38',
    price: 279,
    category: 'Classic',
    image: '/src/assets/images/watch_minimalist_38_1797232496590.jpg',
    caseSize: '38mm',
    movement: 'Ultra-Thin Swiss Quartz',
    waterResistance: '30m',
    strap: 'Warm Taupe Velour Suede',
    crystal: 'Sapphire-Coated Glass',
    description:
      'Architectural restraint at 6.8mm thin. Crisp alabaster dial with gunmetal stick markers and supple Italian suede.',
    availability: 'In Stock',
  },
  {
    id: 6,
    name: 'Midnight Edition',
    price: 699,
    category: 'Automatic',
    image: null,
    caseSize: '41mm',
    movement: 'Open-Heart Automatic',
    waterResistance: '50m',
    strap: 'Obsidian Grained Leather',
    crystal: 'Double-Domed Sapphire',
    description:
      'Our flagship nocturnal collector piece featuring a brushed black PVD case, gilded balance bridge aperture, and moon-hour chapter ring.',
    availability: 'Limited Batch',
  },
];
