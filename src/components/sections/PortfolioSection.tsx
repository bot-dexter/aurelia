import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCursor } from '../../hooks/useCursor';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../../data/portfolio';
import { cn } from '../../utils/cn';
import { Reveal } from '../ui/RevealText';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectModal } from './ProjectModal';

interface PortfolioSectionProps {
  onPlanSimilar: (serviceName: string) => void;
}

function getPortfolioCardClass(span: PortfolioProject['gridSpan'], isFiltered: boolean): string {
  if (isFiltered) {
    return 'md:col-span-6 lg:col-span-6 min-h-[360px]';
  }
  switch (span) {
    case 'hero':
      return 'md:col-span-7 min-h-[420px] lg:min-h-[520px]';
    case 'tall':
      return 'md:col-span-5 min-h-[420px] lg:min-h-[520px]';
    case 'wide':
      return 'md:col-span-8 min-h-[380px] lg:min-h-[440px]';
    case 'medium':
    default:
      return 'md:col-span-4 min-h-[380px] lg:min-h-[440px]';
  }
}

export function PortfolioSection({ onPlanSimilar }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const { setCursorLabel } = useCursor();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080A] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 // Selected Portfolio"
            title={
              <>
                ATMOSPHERES{' '}
                <em className="font-normal italic text-[#D4AF77]">SCULPTED</em> IN LIGHT.
              </>
            }
            subtitle="Explore editorial production studies across weddings, corporate architecture, live entertainment, and private celebrations."
          />

          {/* Honest Concept Notice */}
          <Reveal delay={0.18}>
            <div className="inline-flex max-w-sm items-start gap-2.5 rounded-2xl border border-[#D4AF77]/20 bg-[#111115]/90 px-4 py-3 text-left">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF77]" />
              <p className="font-mono text-[10px] leading-relaxed tracking-wider text-[#B5ADA0]">
                Curated concept studies showcasing aesthetic range. Easily swap with your own photographed events in{' '}
                <span className="text-[#D4AF77]">portfolio.ts</span>.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'relative rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300',
                  active
                    ? 'text-[#08080A]'
                    : 'border border-white/10 bg-[#111115]/75 text-[#B5ADA0] hover:border-[#D4AF77]/45 hover:text-[#F5F1EA]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activePortfolioTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D4AF77] shadow-[0_0_25px_rgba(212,175,119,0.3)]"
                  />
                )}
                <span className="relative z-10 font-semibold">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-7"
          >
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                data-project-id={project.id}
                data-category={project.category}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setCursorLabel('VIEW')}
                onMouseLeave={() => setCursorLabel('')}
                onClick={() => setActiveProject(project)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                aria-label={`Inspect ${project.title} project concept`}
                className={cn(
                  'group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#111115] p-6 transition-colors duration-500 hover:border-[#D4AF77]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF77] sm:p-8',
                  getPortfolioCardClass(project.gridSpan, selectedCategory !== 'All')
                )}
              >
                {/* Media Layer with Slow Zoom */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/45 to-transparent transition-opacity duration-500 group-hover:via-[#08080A]/60" />
                </div>

                {/* Top Category Chip */}
                <div className="absolute top-6 right-6 left-6 z-10 flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-[#08080A]/65 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#EBD1A7] backdrop-blur-md">
                    {project.category}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/60 text-[#F5F1EA] backdrop-blur-md transition-all duration-300 group-hover:border-[#D4AF77] group-hover:bg-[#D4AF77] group-hover:text-[#08080A]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom Reveal Caption */}
                <div className="relative z-10 translate-y-1 transition-transform duration-500 ease-out group-hover:translate-y-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF77]">
                    {project.locationMood}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-normal text-[#F5F1EA] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 max-w-xl text-sm text-[#E4DDD3]/85 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPlanSimilar={onPlanSimilar}
      />
    </section>
  );
}
