import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, MapPin, X } from 'lucide-react';
import { useEffect } from 'react';
import { type PortfolioProject } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPlanSimilar: (serviceName: string) => void;
}

export function ProjectModal({ project, onClose, onPlanSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050507]/90 p-3 backdrop-blur-xl sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#D4AF77]/25 bg-[#0F0F13] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Sticky Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="fixed top-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#08080A]/80 text-[#F5F1EA] backdrop-blur-md transition-colors hover:border-[#D4AF77] hover:text-[#D4AF77] sm:absolute sm:top-5 sm:right-5"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Hero Media Column */}
              <div className="relative min-h-[280px] overflow-hidden bg-[#17171D] sm:min-h-[380px] lg:col-span-6 lg:min-h-full">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F13] via-transparent to-black/30 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0F0F13]/50" />

                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#D4AF77]/45 bg-[#08080A]/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF77] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#08080A]/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E4DDD3] backdrop-blur-md">
                    {project.conceptLabel}
                  </span>
                </div>
              </div>

              {/* Project Narrative Column */}
              <div className="p-6 sm:p-9 lg:col-span-6 lg:p-10">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF77]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{project.locationMood}</span>
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-3 font-display text-3xl font-normal leading-tight text-[#F5F1EA] sm:text-4xl"
                >
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#E4DDD3] sm:text-base">
                  {project.narrative}
                </p>

                {/* Production Pillars */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <div className="mb-3.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF77]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Architectural &amp; Production Elements</span>
                  </div>
                  <ul className="space-y-3">
                    {project.productionPillars.map((pillar) => (
                      <li key={pillar} className="flex items-start gap-2.5 text-sm text-[#B5ADA0]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF77]" />
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mood Palette */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#787066]">
                    Atmosphere &amp; Tone Palette
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {project.palette.map((swatch) => (
                      <div
                        key={swatch.name}
                        className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#17171D] px-3 py-1.5"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#E4DDD3]">
                          {swatch.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <MagneticButton
                    variant="gold"
                    onClick={() => {
                      const targetService = project.relatedService;
                      onClose();
                      onPlanSimilar(targetService);
                    }}
                  >
                    <span>Plan a Similar Event</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B5ADA0] transition-colors hover:text-[#F5F1EA]"
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
