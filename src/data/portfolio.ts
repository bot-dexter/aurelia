/**
 * Replaceable Concept Portfolio Data.
 * Swap titles, descriptions, categories, and image paths here
 * whenever adding your own real photographed event productions.
 */

export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Corporate'
  | 'Celebrations'
  | 'Luxury Events'
  | 'Entertainment';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  conceptLabel: string;
  locationMood: string;
  image: string;
  imageAlt: string;
  gridSpan: 'hero' | 'tall' | 'medium' | 'wide';
  summary: string;
  narrative: string;
  productionPillars: string[];
  palette: { name: string; hex: string }[];
  relatedService: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Corporate',
  'Celebrations',
  'Luxury Events',
  'Entertainment',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'nocturne-ballroom-gala',
    title: 'Nocturne Obsidian Gala',
    category: 'Luxury Events',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Heritage Stone Ballroom · Evening Black-Tie',
    image: '/images/hero-gala.jpg',
    imageAlt: 'Monumental dark stone ballroom with cascading crystal chandeliers and candlelit tables',
    gridSpan: 'hero',
    summary:
      'Monumental dark stone architecture softened by cascading chandeliers, white phalaenopsis runners, and hundreds of warm pillar candles.',
    narrative:
      'Conceived as a study in dark architectural romanticism, this concept balances sheer vertical scale with intimate candlelight reflections across obsidian tabletops—guiding guests effortlessly from champagne welcome to grand banquet seating.',
    productionPillars: [
      'Multi-tier crystal chandelier rigging & warm tungsten dimming curves',
      'Reflective obsidian banquet tables with white sculptural orchids',
      'Atmospheric haze calibration for cinema-grade spotlight beams',
    ],
    palette: [
      { name: 'Obsidian', hex: '#0D0D10' },
      { name: 'Champagne Gold', hex: '#D4AF77' },
      { name: 'Warm Ivory', hex: '#F5F1EA' },
    ],
    relatedService: 'Luxury Parties',
  },
  {
    id: 'twilight-courtyard-vows',
    title: 'Villa Crepuscule Reception',
    category: 'Weddings',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Historic Courtyard Estate · Blue Hour Dining',
    image: '/images/service-wedding.jpg',
    imageAlt: 'Courtyard stone arches with mirrored dining table and suspended floral cloud',
    gridSpan: 'tall',
    summary:
      'A mirrored banquet spine reflecting twilight skies beneath suspended botanical clouds and amber pendant lamps.',
    narrative:
      'Designed around the fleeting blue hour transition, long mirrored tables mirror the twilight dome while overhead floral clouds and warm glass pendants anchor the historic stone arches in intimate luminosity.',
    productionPillars: [
      'Custom mirrored banquet tablescapes with brushed gold flatware',
      'Overhead botanical truss concealed within white floral clouds',
      'Synchronized taper-candle & warm pendant transition at dusk',
    ],
    palette: [
      { name: 'Midnight Blue', hex: '#14233C' },
      { name: 'Antique Brass', hex: '#C69D5E' },
      { name: 'Alabaster', hex: '#FAF7F2' },
    ],
    relatedService: 'Wedding Planning',
  },
  {
    id: 'monolith-executive-forum',
    title: 'Monolith Summit Stage',
    category: 'Corporate',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Industrial Gallery · Keynote & VIP Lounge',
    image: '/images/service-corporate.jpg',
    imageAlt: 'Minimalist obsidian corporate stage framed in warm golden light lines',
    gridSpan: 'medium',
    summary:
      'Layered matte-black portal architecture outlined in precision warm LED light and paired with a bespoke lounge.',
    narrative:
      'Moving far beyond standard conference staging, this architectural framework merges high-impact keynote acoustics with plush velvet seating islands and a warmly illuminated champagne reception zone.',
    productionPillars: [
      'Precision-milled matte obsidian stage portals with linear warm LEDs',
      'Dedicated VIP hospitality bar with concealed acoustic baffling',
      'Custom modular lounge islands in charcoal velvet and brass',
    ],
    palette: [
      { name: 'Charcoal Concrete', hex: '#1B1B1E' },
      { name: 'Amber Beam', hex: '#E3B26B' },
      { name: 'Smoked Bronze', hex: '#5D482E' },
    ],
    relatedService: 'Corporate Events',
  },
  {
    id: 'skyline-champagne-soiree',
    title: 'Penthouse Solstice Toast',
    category: 'Celebrations',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Skyline Terrace · Milestone Evening',
    image: '/images/service-birthday.jpg',
    imageAlt: 'Rooftop terrace birthday celebration with glowing golden champagne coupe tower',
    gridSpan: 'medium',
    summary:
      'An illuminated coupe tower centerpiece on fluted black marble framed against dramatic nocturnal city lights.',
    narrative:
      'Crafted for milestone birthdays and intimate evening buyouts, low-slung velvet seating invites conversation while the backlit marble bar creates a natural magnetic focal point for celebratory toasts.',
    productionPillars: [
      'Custom fluted Nero Marquina marble bar with under-lit coupe tower',
      'Glare-free warm candle & micro-filament lighting balancing skyline views',
      'Curated vinyl & live percussion sunset-to-midnight audio flow',
    ],
    palette: [
      { name: 'Night Sky', hex: '#0C111C' },
      { name: 'Effervescent Gold', hex: '#E9C57B' },
      { name: 'Velvet Onyx', hex: '#18181D' },
    ],
    relatedService: 'Birthday Celebrations',
  },
  {
    id: 'symphony-in-amber',
    title: 'Symphony In Amber Live',
    category: 'Entertainment',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Concert Hall · Private VIP Performance',
    image: '/images/service-concert.jpg',
    imageAlt: 'Live orchestra performance with golden spotlight shafts and celebratory confetti',
    gridSpan: 'wide',
    summary:
      'Chamber ensemble acoustics meet dramatic volumetric stage beams and cocktail-table VIP hospitality.',
    narrative:
      'Engineered to make every guest feel seated inside the spotlight itself—combining concert-hall acoustic rigor, choreographed gold metallic confetti cues, and candlelit cocktail seating right at the stage apron.',
    productionPillars: [
      'Concert-grade acoustic shell & warm linear architectural stage panelling',
      'Volumetric beam choreography synchronized to live musical crescendos',
      'Seamless seated-cocktail VIP service without visual sightline clutter',
    ],
    palette: [
      { name: 'Stage Noir', hex: '#09090B' },
      { name: 'Spotlight Gold', hex: '#DFB674' },
      { name: 'Warm Sepia', hex: '#4B3A26' },
    ],
    relatedService: 'Concerts & Live Events',
  },
  {
    id: 'atelier-botanical-sanctuary',
    title: 'Botanical Atrium & Bar',
    category: 'Luxury Events',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Conservatory Hall · Enchanted Production',
    image: '/images/service-production.jpg',
    imageAlt: 'Dramatic enchanted floral and gothic arch production with crystal chandeliers',
    gridSpan: 'tall',
    summary:
      'A nocturnal conservatory world built from living botanical canopies, architectural arches, and suspended crystal chandeliers.',
    narrative:
      'Total environmental transformation turns an open hall into a moody enchanted garden—layered foliage canopies, precision pin-spots on every arrangement, and dramatic sculptural backdrops.',
    productionPillars: [
      'Full overhead structural rigging for living greenery & crystal chandeliers',
      'Custom architectural arch scenic flats with textured stone relief',
      'Pin-spot table illumination creating jewel-box depth in low light',
    ],
    palette: [
      { name: 'Forest Shadow', hex: '#0F1712' },
      { name: 'Crystal Silver', hex: '#D8DDE2' },
      { name: 'Warm Cream', hex: '#EFE9DD' },
    ],
    relatedService: 'Event Production & Décor',
  },
  {
    id: 'velvet-palais-banquet',
    title: 'Palais Doré Banquet',
    category: 'Weddings',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Grand Heritage Salon · Candlelit Reception',
    image: '/images/service-luxury-party.jpg',
    imageAlt: 'Frescoed heritage salon glowing under giant golden tiered chandeliers',
    gridSpan: 'medium',
    summary:
      'Classical architecture embraced with mirror-screen floral installations and warm golden candlelight glow.',
    narrative:
      'Honoring historic architectural proportion while introducing crisp contemporary reflection, lush pastel floral pedestals, and curated table layouts designed for effortless conversation.',
    productionPillars: [
      'Custom geometric mirrored head-table backdrop framed in greenery',
      'Balanced ambient wash preserving ceiling fresco artistry',
      'Architectural tall floral stands elevating sightlines across the room',
    ],
    palette: [
      { name: 'Gilded Amber', hex: '#C8924C' },
      { name: 'Warm Parchment', hex: '#E4D4BA' },
      { name: 'Deep Umber', hex: '#281C12' },
    ],
    relatedService: 'Wedding Planning',
  },
  {
    id: 'beam-runway-pavilion',
    title: 'Luminous Beam Pavilion',
    category: 'Corporate',
    conceptLabel: 'Placeholder Concept Study · Replace With Your Event',
    locationMood: 'Exhibition Warehouse · Experiential Launch',
    image: '/images/service-activation.jpg',
    imageAlt: 'Dark industrial pavilion sliced by crisp architectural vertical light beams',
    gridSpan: 'wide',
    summary:
      'Overhead kinetic truss geometry paired with razor-sharp vertical light curtains for high-impact brand reveals.',
    narrative:
      'An exercise in disciplined spatial tension—stripped-back darkness sculpted purely with synchronized lighting arrays, catwalk choreography, and atmospheric haze for unforgettable product unveilings.',
    productionPillars: [
      'Custom overhead truss geometry & architectural warm-white contrast',
      'Precision haze & volumetric beam curtains framing the central catwalk',
      'Elevated tiered seating preserving camera sightlines across every angle',
    ],
    palette: [
      { name: 'Industrial Slate', hex: '#141518' },
      { name: 'Tungsten Copper', hex: '#B87242' },
      { name: 'Ice Beam', hex: '#CFE4E6' },
    ],
    relatedService: 'Brand Activations',
  },
];
