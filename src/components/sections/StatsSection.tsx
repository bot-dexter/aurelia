import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { STUDIO_METRICS } from '../../data/siteConfig';
import { Reveal } from '../ui/RevealText';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0 : 1400;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      if (duration === 0) {
        setDisplay(target);
        return;
      }
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0B0B0E] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,119,0.06),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF77]">
              06 // Scale &amp; Presence
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#787066]">
              Editable placeholder metrics — update with verified studio milestones in siteConfig.ts
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className="group relative border-l border-[#D4AF77]/20 pl-5 sm:pl-6"
            >
              <div className="font-display text-5xl font-light tracking-tight text-[#F5F1EA] transition-colors group-hover:text-[#EBD1A7] sm:text-6xl lg:text-7xl">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <p className="mt-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF77] sm:text-sm">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-wider text-[#787066]">
                {metric.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
