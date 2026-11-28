/**
 * Central brand configuration & editable placeholders.
 * Replace placeholder contact details, brand wordmark, and metrics
 * with your verified company information before live launch.
 */

export interface StatMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  caption: string;
  isPlaceholder: boolean;
}

export const SITE_CONFIG = {
  // Replace with your preferred official agency name if desired
  brandName: 'AURÉLIA',
  brandTagline: 'Creative Event Atelier',
  instagramHandle: '@newsupdates_info',
  instagramUrl: 'https://www.instagram.com/newsupdates_info/',

  // Replace with your live business WhatsApp number (international format, digits only for wa.me)
  whatsappDisplay: '+91 98765 43210',
  whatsappNumberClean: '919876543210',
  whatsappPrefill:
    "Hello! I visited your website and would love to discuss planning an upcoming event.",

  // Replace with your official studio email
  email: 'concierge@aureliaevents.studio',
  studioLocation: 'Bespoke Destination & Metropolitan Production',
  copyrightYear: new Date().getFullYear(),
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const EVENT_TYPES = [
  'Wedding Planning',
  'Corporate Events',
  'Birthday Celebrations',
  'Luxury Parties',
  'Concerts & Live Events',
  'Private Celebrations',
  'Brand Activations',
  'Event Production & Décor',
] as const;

export const BUDGET_RANGES = [
  'Under $10,000 / Bespoke Intimate',
  '$10,000 – $25,000',
  '$25,000 – $60,000',
  '$60,000 – $150,000',
  '$150,000+ / Full-Scale Production',
  'Custom Proposal Requested',
] as const;

/**
 * Editable placeholder metrics.
 * Do not represent verified historical figures until updated with your real milestones.
 */
export const STUDIO_METRICS: StatMetric[] = [
  {
    id: 'events-created',
    label: 'Events Created',
    value: 150,
    suffix: '+',
    caption: 'Editable placeholder target',
    isPlaceholder: true,
  },
  {
    id: 'happy-clients',
    label: 'Happy Clients',
    value: 120,
    suffix: '+',
    caption: 'Editable placeholder target',
    isPlaceholder: true,
  },
  {
    id: 'years-experience',
    label: 'Years of Experience',
    value: 8,
    suffix: '+',
    caption: 'Editable placeholder target',
    isPlaceholder: true,
  },
  {
    id: 'cities-covered',
    label: 'Cities Covered',
    value: 18,
    suffix: '+',
    caption: 'Editable placeholder target',
    isPlaceholder: true,
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberClean}?text=${message}`;
}
