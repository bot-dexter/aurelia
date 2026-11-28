import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../../data/siteConfig';

export function FloatingConcierge() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35 }}
          aria-label="Chat with event concierge on WhatsApp"
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF77]/55 bg-[#0D0D11]/90 px-4 py-3 text-xs font-medium tracking-[0.16em] text-[#F5F1EA] uppercase shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF77] hover:bg-[#D4AF77] hover:text-[#08080A] sm:right-7 sm:bottom-7"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline font-mono text-[10px]">WhatsApp Concierge</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
