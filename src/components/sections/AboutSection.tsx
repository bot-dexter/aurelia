import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { InstagramIcon } from '../ui/Icons';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/RevealText';
import { SectionHeading } from '../ui/SectionHeading';

interface AboutSectionProps {
  onNavigateSection: (href: string) => void;
}

const PILLARS = [
  {
    code: 'I',
    title: 'Creative Direction',
    text: 'Original visual narratives shaped around light, texture, and cultural nuance.',
  },
  {
    code: 'II',
    title: 'Spatial & Floral Design',
    text: 'Architectural tablescapes, custom builds, and sculpted botanical environments.',
  },
  {
    code: 'III',
    title: 'Flawless Production',
    text: 'Disciplined logistics, technical AV mastery, and calm backstage choreography.',
  },
];

export function AboutSection({ onNavigateSection }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const accentBoxY = useTransform(scrollYProgress, [0, 1], ['12%', '-10%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08080A] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle Ambient Gold Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 h-[520px] w-[520px] rounded-full bg-[#D4AF77]/[0.045] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Editorial Portrait Column */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#111115]"
            >
              <motion.img
                style={{ y: imageY }}
                src="/images/about-atelier.jpg"
                alt="Editorial luxury table styling featuring ivory orchids, brass candlesticks, and dark travertine stone"
                className="h-[114%] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-[#08080A]/20" />

              {/* Subtle Editorial Frame Caption */}
              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between border-t border-white/15 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#EBD1A7]">
                  Studio Atelier
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5ADA0]">
                  Est. Philosophy
                </span>
              </div>
            </motion.div>

            {/* Floating Offset Wireframe & Social Card */}
            <motion.div
              style={{ y: accentBoxY }}
              className="mt-6 rounded-2xl border border-[#D4AF77]/30 bg-[#111115]/95 p-5 shadow-2xl backdrop-blur-xl sm:absolute sm:-right-8 sm:-bottom-8 sm:mt-0 sm:max-w-[260px]"
            >
              <div className="flex items-center gap-2.5 text-[#D4AF77]">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
                  Studio Dispatches
                </span>
              </div>
              <p className="mt-2.5 font-display text-xl italic leading-snug text-[#F5F1EA]">
                Every atmosphere is crafted from silence, light, and intention.
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4AF77] transition-colors hover:text-[#EBD1A7]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <SectionHeading
              eyebrow="01 // The Atelier"
              title={
                <>
                  THE ART OF CREATING{' '}
                  <em className="font-normal italic text-[#D4AF77]">UNFORGETTABLE</em>{' '}
                  EXPERIENCES.
                </>
              }
            />

            <Reveal delay={0.18}>
              <div className="mt-8 space-y-5 text-base leading-[1.8] text-[#B5ADA0] sm:text-lg">
                <p>
                  We believe an extraordinary gathering is more than a schedule—it is a living
                  cinematic world your guests step into and remember for years.
                </p>
                <p>
                  By uniting imaginative creative direction with disciplined planning, architectural
                  décor, sensory lighting, and precision production, we turn raw concepts into
                  effortless celebrations—whether an intimate candlelit dinner, a milestone wedding,
                  or a full-scale live spectacle.
                </p>
              </div>
            </Reveal>

            {/* 3 Asymmetric Disciplines */}
            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.code} delay={0.22 + index * 0.08}>
                  <div className="group space-y-2">
                    <span className="font-display text-2xl italic text-[#D4AF77]">
                      {pillar.code}.
                    </span>
                    <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-[#F5F1EA]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#B5ADA0] sm:text-sm">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.34}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="outline"
                  onClick={() => onNavigateSection('#services')}
                >
                  <span>Discover Our Services</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4AF77]" />
                </MagneticButton>

                <a
                  href="#process"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#process');
                  }}
                  className="px-3 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#B5ADA0] underline decoration-[#D4AF77]/40 underline-offset-8 transition-colors hover:text-[#D4AF77]"
                >
                  View Creative Process
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
