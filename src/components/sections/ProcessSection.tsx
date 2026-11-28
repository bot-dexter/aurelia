import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../../data/experience';
import { cn } from '../../utils/cn';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: true,
          onUpdate: (self) => {
            if (manualLock) return;
            const nextIndex = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(self.progress * PROCESS_STEPS.length)
            );
            setActiveIndex(nextIndex);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [manualLock]);

  const activeStep = PROCESS_STEPS[activeIndex];

  const handleSelectStep = (idx: number) => {
    setManualLock(true);
    setActiveIndex(idx);
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080A] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="05 // The Method"
            title={
              <>
                FROM INITIAL SPARK TO{' '}
                <em className="font-normal italic text-[#D4AF77]">STANDING OVATION</em>.
              </>
            }
            subtitle="An intentional five-stage journey engineered to protect creativity, clarity, and calm at every milestone."
          />

          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#787066]">
            Scroll or select a phase to inspect
          </p>
        </div>

        {/* Desktop Horizontal Storytelling Journey */}
        <div className="mt-16 hidden lg:block">
          {/* Interactive Stepper Track */}
          <div className="relative">
            <div className="absolute top-6 right-12 left-12 h-[1px] bg-white/15" />
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0.2)' }}
              className="absolute top-6 right-12 left-12 h-[1.5px] origin-left bg-gradient-to-r from-[#9C7A48] via-[#D4AF77] to-[#EBD1A7]"
            />

            <div className="relative z-10 grid grid-cols-5 gap-4">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className="group flex flex-col items-start text-left focus-visible:outline-none"
                  >
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-full border font-mono text-xs font-semibold tracking-wider transition-all duration-400',
                        isActive
                          ? 'scale-110 border-[#D4AF77] bg-[#D4AF77] text-[#08080A] shadow-[0_0_28px_rgba(212,175,119,0.5)]'
                          : isPassed
                            ? 'border-[#D4AF77]/65 bg-[#17171D] text-[#D4AF77]'
                            : 'border-white/15 bg-[#111115] text-[#787066] group-hover:border-[#D4AF77]/50 group-hover:text-[#F5F1EA]'
                      )}
                    >
                      {item.step}
                    </div>

                    <div className="mt-5 pr-4">
                      <span
                        className={cn(
                          'font-mono text-[10px] uppercase tracking-[0.26em] transition-colors',
                          isActive ? 'text-[#D4AF77]' : 'text-[#787066]'
                        )}
                      >
                        Phase {item.step}
                      </span>
                      <h3
                        className={cn(
                          'mt-1 font-display text-2xl transition-colors',
                          isActive ? 'text-[#F5F1EA]' : 'text-[#B5ADA0] group-hover:text-[#F5F1EA]'
                        )}
                      >
                        {item.phase}
                      </h3>
                      <p className="mt-1 text-xs text-[#787066]">{item.shortTagline}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Phase Storytelling Stage */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#D4AF77]/22 bg-gradient-to-br from-[#121217] via-[#0E0E12] to-[#08080A] p-10 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 items-center gap-10"
              >
                <div className="col-span-7">
                  <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#D4AF77]">
                    <span>{activeStep.step}</span>
                    <span className="h-[1px] w-6 bg-[#D4AF77]/50" />
                    <span>{activeStep.phase}</span>
                  </div>
                  <h4 className="mt-3 font-display text-4xl font-normal text-[#F5F1EA]">
                    {activeStep.shortTagline}
                  </h4>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B5ADA0]">
                    {activeStep.description}
                  </p>
                </div>

                <div className="col-span-5 border-l border-white/10 pl-8">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#787066]">
                    Phase Deliverables
                  </p>
                  <ul className="space-y-3">
                    {activeStep.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-3 text-sm text-[#E4DDD3]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF77]" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectStep((activeIndex + 1) % PROCESS_STEPS.length)
                      }
                      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF77] transition-colors hover:text-[#EBD1A7]"
                    >
                      <span>
                        Next: {PROCESS_STEPS[(activeIndex + 1) % PROCESS_STEPS.length].phase}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Glowing Timeline */}
        <div className="relative mt-12 space-y-6 border-l border-[#D4AF77]/25 pl-6 lg:hidden">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-white/10 bg-[#111115]/90 p-6"
            >
              <span className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#D4AF77] bg-[#08080A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF77]" />
              </span>

              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[#D4AF77]">
                <span>{item.step}</span>
                <span>—</span>
                <span>{item.phase}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-[#F5F1EA]">{item.shortTagline}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B5ADA0]">{item.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/10 bg-[#08080A] px-3 py-1 font-mono text-[10px] text-[#E4DDD3]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
