import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useCursor } from '../../hooks/useCursor';
import { SERVICES_DATA, type ServiceItem } from '../../data/services';
import { cn } from '../../utils/cn';
import { Reveal } from '../ui/RevealText';
import { SectionHeading } from '../ui/SectionHeading';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function getGridSpan(variant: ServiceItem['layoutVariant'], index: number): string {
  // Architectural rhythm across 8 cards so rows feel curated, never uniform boxes
  if (index === 0) return 'lg:col-span-7 lg:min-h-[460px]';
  if (index === 1) return 'lg:col-span-5 lg:min-h-[460px]';
  if (index === 2) return 'lg:col-span-4 lg:min-h-[410px]';
  if (index === 3) return 'lg:col-span-4 lg:min-h-[410px] lg:translate-y-6';
  if (index === 4) return 'lg:col-span-4 lg:min-h-[410px]';
  if (index === 5) return 'lg:col-span-5 lg:min-h-[440px]';
  if (index === 6) return 'lg:col-span-7 lg:min-h-[440px]';
  if (variant === 'tall' || index === 7) return 'lg:col-span-12 lg:min-h-[400px]';
  return 'lg:col-span-6';
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { setCursorLabel } = useCursor();
  const [activeMobileId, setActiveMobileId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-32 lg:py-40"
    >
      {/* Ambient Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 h-[460px] w-[460px] rounded-full bg-[#D4AF77]/[0.05] blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 // Capabilities"
            title={
              <>
                CURATED <em className="font-normal italic text-[#D4AF77]">WORLDS</em>{' '}
                ACROSS EVERY OCCASION.
              </>
            }
            subtitle="Eight distinct disciplines united by architectural design, theatrical lighting, and seamless guest hospitality."
          />

          <Reveal delay={0.18}>
            <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-[#787066] lg:text-right">
              Select any discipline to pre-fill your bespoke event brief.
            </p>
          </Reveal>
        </div>

        {/* Sculptural Asymmetric Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {SERVICES_DATA.map((service, index) => {
            const isExpanded = activeMobileId === service.id;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.75,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setCursorLabel('EXPLORE')}
                onMouseLeave={() => setCursorLabel('')}
                onClick={() => {
                  setActiveMobileId(isExpanded ? null : service.id);
                }}
                className={cn(
                  'group relative flex min-h-[380px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#111115] p-6 transition-all duration-500 hover:border-[#D4AF77]/50 hover:shadow-[0_25px_70px_rgba(0,0,0,0.75)] sm:p-8',
                  getGridSpan(service.layoutVariant, index)
                )}
              >
                {/* Cinematic Background Photograph with Hover Zoom */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  {/* Scrim transition for razor-sharp readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-[#08080A]/30 transition-opacity duration-500 group-hover:via-[#08080A]/78" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.18),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                {/* Top Row: Index Badge & Action Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#08080A]/65 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#D4AF77]">
                      {service.index}
                    </span>
                    <span className="h-2.5 w-[1px] bg-white/20" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#F5F1EA]/85">
                      Signature Craft
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Inquire about ${service.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.title);
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF77]/35 bg-[#08080A]/65 text-[#D4AF77] backdrop-blur-md transition-all duration-300 group-hover:rotate-12 group-hover:border-[#D4AF77] group-hover:bg-[#D4AF77] group-hover:text-[#08080A]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Bottom Content & Interactive Reveal Drawer */}
                <div className="relative z-10 mt-14">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF77]">
                    {service.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-normal leading-tight text-[#F5F1EA] transition-colors duration-300 group-hover:text-[#EBD1A7] sm:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E4DDD3]/85">
                    {service.description}
                  </p>

                  {/* Interactive Reveal Deliverables + Direct Inquire */}
                  <div
                    className={cn(
                      'mt-5 grid transition-all duration-500 ease-out',
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100'
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                        <div className="flex flex-wrap gap-2">
                          {service.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF77]/25 bg-[#08080A]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#EBD1A7]"
                            >
                              <Sparkles className="h-2.5 w-2.5 text-[#D4AF77]" />
                              {highlight}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService(service.title);
                          }}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF77] underline decoration-[#D4AF77]/50 underline-offset-4 transition-colors hover:text-[#F5F1EA]"
                        >
                          <span>Inquire Now</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
