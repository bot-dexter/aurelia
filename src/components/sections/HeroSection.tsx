import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Compass } from 'lucide-react';
import { useRef } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { InstagramIcon } from '../ui/Icons';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroSectionProps {
  ready: boolean;
  onNavigateSection: (href: string) => void;
}

const AMBIENT_SPARKS = [
  { id: 1, left: '14%', top: '26%', size: 3, delay: 0, duration: 8 },
  { id: 2, left: '32%', top: '62%', size: 2, delay: 1.4, duration: 10 },
  { id: 3, left: '54%', top: '22%', size: 3, delay: 0.7, duration: 9 },
  { id: 4, left: '72%', top: '48%', size: 2.5, delay: 2.1, duration: 11 },
  { id: 5, left: '84%', top: '31%', size: 2, delay: 0.4, duration: 8.5 },
  { id: 6, left: '22%', top: '76%', size: 2, delay: 1.9, duration: 12 },
];

export function HeroSection({ ready, onNavigateSection }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#08080A] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Cinematic Parallax Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-gala.jpg"
          alt="Luxury dark architectural ballroom illuminated by crystal chandeliers and pillar candles"
          className="animate-ken-burns h-full w-full object-cover object-center opacity-75"
        />
        {/* Multi-layered editorial scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/80 via-[#08080A]/40 to-[#08080A]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,10,0.22)_0%,rgba(8,8,10,0.86)_85%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,119,0.16),transparent_55%)]" />
      </motion.div>

      {/* Subtle Floating Golden Embers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        {AMBIENT_SPARKS.map((spark) => (
          <motion.span
            key={spark.id}
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
            }}
            animate={{
              y: [0, -34, 0],
              opacity: [0.15, 0.75, 0.15],
              scale: [0.85, 1.3, 0.85],
            }}
            transition={{
              duration: spark.duration,
              delay: spark.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#EBD1A7] shadow-[0_0_12px_rgba(212,175,119,0.85)]"
          />
        ))}
      </div>

      {/* Main Movie-Opening Editorial Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8"
      >
        {/* Studio Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#D4AF77]/30 bg-[#08080A]/65 px-5 py-2 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF77] shadow-[0_0_8px_#D4AF77]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#EBD1A7] sm:text-[11px]">
            Creative Event Architecture
          </span>
          <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5F1EA]/80 transition-colors hover:text-[#D4AF77] sm:text-[11px]"
          >
            <InstagramIcon className="h-3 w-3 text-[#D4AF77]" />
            <span>{SITE_CONFIG.instagramHandle}</span>
          </a>
        </motion.div>

        {/* Monumental Masked Headline */}
        <h1 className="mx-auto max-w-5xl font-display text-[2.5rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#F5F1EA] sm:text-6xl md:text-7xl lg:text-[5.4rem]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '108%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              WE DON&apos;T JUST <em className="font-normal italic text-[#D4AF77]">PLAN</em> EVENTS.
            </motion.span>
          </span>
          <span className="mt-1 block overflow-hidden pb-2">
            <motion.span
              initial={{ y: '108%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              WE CREATE <em className="font-normal italic text-[#EBD1A7]">MOMENTS</em> THAT LIVE FOREVER.
            </motion.span>
          </span>
        </h1>

        {/* Supporting Editorial Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-2xl text-base font-light leading-relaxed text-[#E4DDD3]/90 sm:text-lg md:text-xl"
        >
          From unforgettable celebrations to extraordinary experiences, we bring your vision to life.
        </motion.p>

        {/* Dual Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
        >
          <MagneticButton
            variant="gold"
            onClick={() => onNavigateSection('#contact')}
            className="w-full sm:w-auto"
          >
            <span>Plan Your Event</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            variant="outline"
            onClick={() => onNavigateSection('#portfolio')}
            className="w-full sm:w-auto"
          >
            <Compass className="h-4 w-4 text-[#D4AF77]" />
            <span>Explore Our Work</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Cinematic Metadata & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.9 }}
        className="absolute right-6 bottom-6 left-6 z-10 flex items-end justify-between sm:right-10 sm:bottom-8 sm:left-10"
      >
        <div className="hidden font-mono text-[10px] uppercase tracking-[0.26em] text-[#B5ADA0]/75 md:block">
          <span className="text-[#D4AF77]">00 //</span> Bespoke Weddings · Galas · Live Production
        </div>

        {/* Animated Vertical Light Scroll Indicator */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('#about');
          }}
          className="mx-auto flex flex-col items-center gap-2.5 text-center md:mx-0"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#D4AF77]">
            Scroll to Explore
          </span>
          <div className="relative h-11 w-[1px] overflow-hidden bg-white/15">
            <motion.span
              animate={{ y: ['-100%', '120%'] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#EBD1A7] to-[#D4AF77]"
            />
          </div>
        </a>

        <div className="hidden font-mono text-[10px] uppercase tracking-[0.26em] text-[#B5ADA0]/75 md:block">
          Curated Worldwide
        </div>
      </motion.div>
    </section>
  );
}
