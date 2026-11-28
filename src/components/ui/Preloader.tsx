import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { BrandMark } from './BrandMark';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      const immediateTimer = window.setTimeout(() => onComplete(), 10);
      return () => window.clearTimeout(immediateTimer);
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060608] px-6 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,119,0.12)_0%,transparent_58%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <BrandMark className="mb-4 h-12 w-12 text-[#D4AF77]" />
            <p className="font-display text-3xl tracking-[0.28em] text-[#F5F1EA] sm:text-4xl">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.42em] text-[#D4AF77]/80">
              {SITE_CONFIG.brandTagline}
            </p>

            <div className="mt-8 h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#9C7A48] via-[#EBD1A7] to-[#D4AF77]"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.3em] text-[#787066] transition-colors hover:text-[#D4AF77]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
