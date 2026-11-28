import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TESTIMONIALS_DATA } from '../../data/experience';
import { cn } from '../../utils/cn';
import { SectionHeading } from '../ui/SectionHeading';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS_DATA[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#08080A] py-24 sm:py-32 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="07 // Client Perspectives"
          align="center"
          title={
            <>
              WORDS FROM <em className="font-normal italic text-[#D4AF77]">MEMORABLE</em>{' '}
              EVENINGS.
            </>
          }
        />

        {/* Editorial Quote Stage */}
        <div className="relative mt-14 rounded-3xl border border-[#D4AF77]/20 bg-gradient-to-b from-[#111115] to-[#0B0B0E] p-8 text-center shadow-[0_25px_70px_rgba(0,0,0,0.6)] sm:p-14">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF77]/35 bg-[#08080A] text-[#D4AF77]">
            <Quote className="h-5 w-5" />
          </div>

          <div className="min-h-[190px] sm:min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="mx-auto max-w-3xl font-display text-2xl italic leading-relaxed text-[#F5F1EA] sm:text-3xl lg:text-[2.15rem]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 space-y-1">
                  <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF77]">
                    {current.authorLabel}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B5ADA0]">
                    {current.eventContext}
                  </p>
                  <p className="pt-1 font-mono text-[10px] tracking-wider text-[#787066]">
                    {current.placeholderTag}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08080A] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    idx === index ? 'w-8 bg-[#D4AF77]' : 'w-2 bg-white/25 hover:bg-white/45'
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08080A] text-[#F5F1EA] transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
