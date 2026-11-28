export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  accentDetail: string;
}

export interface ProcessStep {
  step: string;
  phase: string;
  shortTagline: string;
  description: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  eventContext: string;
  placeholderTag: string;
}

export const WHY_CHOOSE_DATA: WhyChooseItem[] = [
  {
    id: 'creative-vision',
    number: '01',
    title: 'Creative Vision',
    description:
      'Every event starts as an original art-directed concept—never recycled templates—crafted around mood, architecture, and story.',
    accentDetail: 'Bespoke moodboards, spatial storytelling & editorial art direction',
  },
  {
    id: 'attention-to-detail',
    number: '02',
    title: 'Attention to Every Detail',
    description:
      'From the weight of linen and candlelight warmth to acoustic pacing and arrival choreography, nothing enters the room by accident.',
    accentDetail: 'Micro-level design curation across lighting, floral, tactile & sound cues',
  },
  {
    id: 'seamless-execution',
    number: '03',
    title: 'Seamless Execution',
    description:
      'Behind every effortless celebration stands disciplined production engineering, vendor synchronization, and calm on-site leadership.',
    accentDetail: 'Minute-by-minute technical run-of-show & backstage command',
  },
  {
    id: 'personalized-experiences',
    number: '04',
    title: 'Personalized Experiences',
    description:
      'We listen deeply to your personality, cultural traditions, or brand voice so guests immediately feel the soul of the host.',
    accentDetail: 'Tailored guest journeys built around meaning, not generic formulas',
  },
  {
    id: 'reliable-planning',
    number: '05',
    title: 'Reliable Planning',
    description:
      'Transparent budgets, structured production timelines, vetted craftsmen, and proactive contingency stewardship from day one.',
    accentDetail: 'Clear milestones, budget stewardship & zero last-minute guesswork',
  },
  {
    id: 'memorable-moments',
    number: '06',
    title: 'Memorable Moments',
    description:
      'We engineer emotional peaks—the first reveal, the crescendo toast, the quiet candlelight—that linger long after the final song.',
    accentDetail: 'Sensory pacing built for goosebumps & lasting memories',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    phase: 'DISCOVER',
    shortTagline: 'Understand your vision.',
    description:
      'We explore your ambitions, guest profile, aesthetic tastes, venue possibilities, and emotional priorities to define the true North Star of your celebration.',
    deliverables: ['Creative Discovery Consultation', 'Scope & Budget Architecture', 'Venue Feasibility Review'],
  },
  {
    step: '02',
    phase: 'DESIGN',
    shortTagline: 'Create the concept and experience.',
    description:
      'Our creative direction translates inspiration into bespoke moodboards, spatial layouts, color palettes, floral direction, lighting philosophy, and sensory cues.',
    deliverables: ['Editorial Concept Deck', 'Spatial Flow & Floorplans', 'Lighting & Décor Direction'],
  },
  {
    step: '03',
    phase: 'PLAN',
    shortTagline: 'Organize every detail.',
    description:
      'Every artisan, caterer, technical rig, entertainment cue, and guest touchpoint is scheduled, contracted, and verified inside one unified production blueprint.',
    deliverables: ['Curated Partner & Vendor Alignment', 'Technical AV & Fabrication Specs', 'Master Production Timeline'],
  },
  {
    step: '04',
    phase: 'EXECUTE',
    shortTagline: 'Bring everything to life.',
    description:
      'On-site direction orchestrates build-out, lighting calibration, floral installation, soundchecks, and real-time show calling with quiet precision.',
    deliverables: ['Full On-Site Production Direction', 'Show Calling & Cue Management', 'White-Glove Guest Flow'],
  },
  {
    step: '05',
    phase: 'EXPERIENCE',
    shortTagline: 'Create memories that last.',
    description:
      'You step into a fully realized world—present with your guests while every transition, toast, and unforgettable visual moment unfolds seamlessly.',
    deliverables: ['Effortless Host Presence', 'Seamless Evening Pacing', 'Post-Event Wrap & Care'],
  },
];

/**
 * Editable placeholder testimonials.
 * Replace these illustrative templates with genuine client quotes as collected.
 */
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    quote:
      'Walking into the ballroom felt like stepping inside a film set designed solely for us. Every candle, lighting cue, and transition flowed without a single visible seam—allowing us to truly live every moment.',
    authorLabel: 'Private Evening Gala Host',
    eventContext: 'Luxury Reception & Candlelit Dining',
    placeholderTag: 'Sample Testimonial · Replace with verified client feedback',
  },
  {
    id: 'placeholder-2',
    quote:
      'Their calm discipline during pre-production matched the sheer visual drama on event night. From stage architecture to executive hospitality, our guests are still talking about the atmosphere.',
    authorLabel: 'Executive Summit Organizer',
    eventContext: 'Corporate Showcase & Brand Experience',
    placeholderTag: 'Sample Testimonial · Replace with verified client feedback',
  },
  {
    id: 'placeholder-3',
    quote:
      'What set the entire team apart was how deeply they listened before sketching a single idea. Nothing looked generic or off-the-shelf—it felt undeniably personal from entrance to encore.',
    authorLabel: 'Milestone Celebration Host',
    eventContext: 'Rooftop Soirée & Live Entertainment',
    placeholderTag: 'Sample Testimonial · Replace with verified client feedback',
  },
];
