import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { cn } from '../../utils/cn';
import { BrandMark } from '../ui/BrandMark';
import { InstagramIcon } from '../ui/Icons';
import { MagneticButton } from '../ui/MagneticButton';

interface NavbarProps {
  onNavigateSection: (href: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-[#D4AF77]/18 bg-[#08080A]/82 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#08080A]/75 via-[#08080A]/30 to-transparent py-5'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Crest */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <BrandMark className="text-[#D4AF77] transition-transform duration-500 group-hover:rotate-12" />
            <div className="flex flex-col">
              <span className="font-display text-xl tracking-[0.26em] text-[#F5F1EA] sm:text-2xl">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.34em] text-[#D4AF77]/75 sm:block">
                {SITE_CONFIG.brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="group relative py-1 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#F5F1EA]/85 transition-colors hover:text-[#D4AF77]"
              >
                <span>{item.label}</span>
                <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-right scale-x-0 bg-[#D4AF77] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F1EA] transition-all duration-300 hover:border-[#D4AF77]/65 hover:text-[#D4AF77]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <MagneticButton
              variant="gold"
              onClick={() => handleLinkClick('#contact')}
              className="px-6 py-2.5 text-[11px]"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/60 text-[#F5F1EA] backdrop-blur-md"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF77]/35 bg-[#08080A]/70 text-[#D4AF77] backdrop-blur-md transition-colors hover:border-[#D4AF77]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gradient-to-r from-[#9C7A48] via-[#D4AF77] to-[#EBD1A7]"
        />
      </header>

      {/* Fullscreen Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08080A]/98 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,119,0.12),transparent_55%)]"
            />

            <nav aria-label="Mobile Navigation" className="relative z-10 flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06, duration: 0.45 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 py-3.5"
                >
                  <span className="font-display text-4xl font-normal tracking-tight text-[#F5F1EA] transition-colors group-hover:text-[#D4AF77]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#D4AF77]/75">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="relative z-10 space-y-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick('#contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF77] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A]"
                >
                  <span>Plan Your Event</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF77]/45 bg-white/5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F1EA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF77]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-[#B5ADA0]">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D4AF77]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#787066]">
                  {SITE_CONFIG.brandName}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
