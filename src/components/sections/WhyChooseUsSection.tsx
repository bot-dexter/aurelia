import { motion } from 'framer-motion';
import {
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { WHY_CHOOSE_DATA } from '../../data/experience';
import { Reveal } from '../ui/RevealText';
import { SectionHeading } from '../ui/SectionHeading';

const ICONS = [Eye, Sparkles, Workflow, HeartHandshake, ShieldCheck, Compass];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full bg-[#D4AF77]/[0.05] blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Editorial Left Manifesto */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="04 // The Difference"
                title={
                  <>
                    WHY HOSTS{' '}
                    <em className="font-normal italic text-[#D4AF77]">TRUST</em>{' '}
                    US WITH THEIR SIGNATURE NIGHTS.
                  </>
                }
                subtitle="Luxury is never loud—it is felt in effortless pacing, coherent visual restraint, and the confidence that every backstage seam is handled before your guests arrive."
              />

              <Reveal delay={0.2}>
                <div className="mt-10 rounded-3xl border border-[#D4AF77]/20 bg-[#111115]/90 p-7 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF77]">
                    Studio Standard
                  </p>
                  <p className="mt-3 font-display text-2xl italic leading-snug text-[#F5F1EA]">
                    &ldquo;Great events look effortless precisely because every square inch was engineered with obsessive care.&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Interactive 6-Pillar Cards Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_DATA.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#111115]/80 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF77]/50 hover:bg-[#15151B]"
                >
                  {/* Radial hover sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#D4AF77]/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF77]/30 bg-[#08080A] text-[#D4AF77] transition-all duration-300 group-hover:border-[#D4AF77] group-hover:bg-[#D4AF77] group-hover:text-[#08080A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs tracking-[0.25em] text-[#787066] transition-colors group-hover:text-[#D4AF77]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-normal text-[#F5F1EA] sm:text-[1.7rem]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#B5ADA0]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4AF77]/85">
                    {item.accentDetail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
