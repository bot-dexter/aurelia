export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  layoutVariant: 'wide' | 'tall' | 'standard';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding-planning',
    index: '01',
    title: 'Wedding Planning',
    subtitle: 'Architectural Romance & Timeless Ceremony',
    description:
      'From multi-day estate celebrations to candlelit architectural receptions, every floral silhouette, acoustic cue, and hospitality detail is curated around your story.',
    highlights: ['Full Creative Direction', 'Venue & Estate Styling', 'Guest Concierge Flow'],
    image: '/images/service-wedding.jpg',
    imageAlt: 'Twilight courtyard wedding banquet illuminated by taper candles and suspended florals',
    layoutVariant: 'wide',
  },
  {
    id: 'corporate-events',
    index: '02',
    title: 'Corporate Events',
    subtitle: 'Executive Galas & Leadership Summits',
    description:
      'Commanding stages, sculptural lounges, and seamless technical production engineered for leadership forums, annual galas, and partner summits.',
    highlights: ['Keynote Stage Scenography', 'VIP Hospitality Lounges', 'Precision Run-of-Show'],
    image: '/images/service-corporate.jpg',
    imageAlt: 'Obsidian corporate stage framed with warm golden lighting and architectural lounge',
    layoutVariant: 'tall',
  },
  {
    id: 'birthday-celebrations',
    index: '03',
    title: 'Birthday Celebrations',
    subtitle: 'Milestone Evenings With Electric Atmosphere',
    description:
      'Skyline champagne towers, bespoke mixology bars, curated music direction, and dramatic styling designed to turn personal milestones into iconic nights.',
    highlights: ['Custom Bar & Lounge Design', 'Curated Entertainment', 'Signature Lighting Themes'],
    image: '/images/service-birthday.jpg',
    imageAlt: 'Penthouse rooftop milestone celebration with glowing champagne tower and skyline lights',
    layoutVariant: 'standard',
  },
  {
    id: 'luxury-parties',
    index: '04',
    title: 'Luxury Parties',
    subtitle: 'Black-Tie Soirées & Palatial Gatherings',
    description:
      'High-drama chandelier installations, velvet conversation lounges, and nocturnal theatricality crafted for hosts who expect unmistakable presence.',
    highlights: ['Bespoke Table Scenography', 'Theatrical Mood Lighting', 'White-Glove Choreography'],
    image: '/images/service-luxury-party.jpg',
    imageAlt: 'Grand palatial banquet room illuminated by tiered golden chandeliers',
    layoutVariant: 'standard',
  },
  {
    id: 'concerts-live-events',
    index: '05',
    title: 'Concerts & Live Events',
    subtitle: 'Acoustic Precision & Immersive Stagecraft',
    description:
      'Volumetric light architecture, artist hospitality, crowd choreography, and concert-grade audio-visual execution that elevates live performance.',
    highlights: ['Stage & Rigging Production', 'Volumetric Light Direction', 'VIP Enclosure Design'],
    image: '/images/service-concert.jpg',
    imageAlt: 'Live orchestral and VIP entertainment hall bathed in golden spotlights and confetti',
    layoutVariant: 'wide',
  },
  {
    id: 'private-celebrations',
    index: '06',
    title: 'Private Celebrations',
    subtitle: 'Intimate Gatherings With Editorial Poise',
    description:
      'Private anniversaries, family estate dinners, and invitation-only salon evenings elevated through tactile materials, lush botanicals, and warmth.',
    highlights: ['Artisan Botanical Styling', 'Custom Bar & Dining Flow', 'Discreet End-to-End Care'],
    image: '/images/service-private.jpg',
    imageAlt: 'Orchid-canopied private cocktail bar and warm botanical ceiling installation',
    layoutVariant: 'standard',
  },
  {
    id: 'brand-activations',
    index: '07',
    title: 'Brand Activations',
    subtitle: 'Experiential Worlds That Command Attention',
    description:
      'Spatial storytelling and tactile brand pavilions engineered to immerse press, creators, and discerning audiences inside your brand universe.',
    highlights: ['Experiential Set Architecture', 'Editorial Press Moments', 'Sensory Lighting Choreography'],
    image: '/images/service-activation.jpg',
    imageAlt: 'Architectural dark venue illuminated by dramatic vertical light beams and runway staging',
    layoutVariant: 'standard',
  },
  {
    id: 'event-production-decor',
    index: '08',
    title: 'Event Production & Décor',
    subtitle: 'Monumental Installations & Technical Craft',
    description:
      'Custom fabrication, suspended botanical clouds, chandelier rigging, acoustic engineering, and environmental transformation from blank canvas to spectacle.',
    highlights: ['Custom Set Fabrication', 'Suspended Floral Engineering', 'Full AV & Lighting Control'],
    image: '/images/service-production.jpg',
    imageAlt: 'Monumental nocturnal floral and crystal chandelier installation with dramatic spotlights',
    layoutVariant: 'tall',
  },
];
