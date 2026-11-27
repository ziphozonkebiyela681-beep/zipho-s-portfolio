import { useState } from 'react';
import { ArrowUpRight, Eye, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SitePreviewModal, type PreviewProject } from './SitePreviewModal';

interface WorkSectionProps {
  onOpenContact: () => void;
}

const PROJECTS: PreviewProject[] = [
  {
    index: '01',
    name: "Granny's Kitchen",
    url: 'https://grannys-kitchen-fawn.vercel.app/',
    displayUrl: 'grannys-kitchen-fawn.vercel.app',
  },
  {
    index: '02',
    name: "Mnyovu's Sneaker Wash",
    url: 'https://mnyovus-sneaker-wash-1-19c5.vercel.app/',
    displayUrl: 'mnyovus-sneaker-wash-1-19c5.vercel.app',
  },
  {
    index: '03',
    name: 'Coconut Lifestyle',
    url: 'https://coconut-lifestyle.vercel.app/',
    displayUrl: 'coconut-lifestyle.vercel.app',
  },
  {
    index: '04',
    name: 'Patapata',
    url: 'https://patapata-ujjj.vercel.app/',
    displayUrl: 'patapata-ujjj.vercel.app',
  },
  {
    index: '05',
    name: 'Music Soul Food',
    url: 'https://music-soul-food-jg68.vercel.app/',
    displayUrl: 'music-soul-food-jg68.vercel.app',
  },
];

export function WorkSection({ onOpenContact }: WorkSectionProps) {
  const [activeProject, setActiveProject] = useState<PreviewProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full bg-[#09080D] text-[#FAF6EC] border-t border-[#4C1D95]/50 py-14 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-24 overflow-hidden"
    >
      {/* Subtle royal purple atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(76,29,149,0.24),transparent_60%),radial-gradient(ellipse_at_top_left,rgba(39,16,78,0.28),transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Section Header: title from Left, description from Right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-8 sm:w-10 h-px bg-[#F5D76E]" aria-hidden="true" />
              <p className="font-display italic text-xl sm:text-2xl text-[#F5D76E] tracking-wide">
                Selected Work
              </p>
            </div>

            <h2
              id="work-heading"
              className="font-display font-semibold tracking-[-0.02em] leading-[1.04] text-[clamp(2.1rem,6vw,3.5rem)] text-balance text-[#FAF6EC]"
            >
              Websites Built &amp;{' '}
              <span className="italic text-[#F5D76E]">In Production</span>
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#FAF6EC]/70 max-w-md leading-relaxed"
          >
            A sample of live websites designed, developed, and maintained for businesses
            under Roderick &amp; Ellen. Select any project to preview it in full original
            clarity on any device.
          </motion.p>
        </div>

        {/* Editorial Project Index: rows alternate Left & Right into frame on scroll */}
        <ul className="divide-y divide-[#4C1D95]/40 border-y border-[#4C1D95]/40">
          {PROJECTS.map((project, idx) => (
            <motion.li
              key={project.url}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: idx % 2 === 0 ? -44 : 44 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-8 py-6 sm:py-8 px-2 sm:px-6 -mx-2 sm:-mx-6 rounded-sm hover:bg-[#140E21]/85 transition-colors duration-150">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="flex items-baseline gap-4 sm:gap-8 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] rounded-sm"
                >
                  <span className="text-xs sm:text-sm font-medium tabular-nums text-[#F5D76E]/80 shrink-0">
                    {project.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[clamp(1.75rem,7vw,2.65rem)] font-bold tracking-tight leading-[1.12] pb-1 text-royal-silver-3d break-words">
                      {project.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#FAF6EC]/55">
                      <span className="truncate max-w-[220px] sm:max-w-md">
                        {project.displayUrl}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="whitespace-nowrap">Live Website</span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-4 pl-8 sm:pl-0 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#F5D76E] hover:text-[#FAEAA8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E]"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View Site</span>
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} in a new browser tab`}
                    title="Open in new tab"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#FAF6EC]/70 hover:text-[#F5D76E] border border-[#4C1D95]/50 hover:border-[#F5D76E]/50 rounded-sm transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E]"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        {/* Direct Enquiry Callout (from Right) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 bg-[#140E21] border border-[#4C1D95]/55 rounded-sm p-5 sm:p-8"
        >
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6EC]">
              Want a Website Like These for Your Company?
            </h3>
            <p className="mt-1.5 text-sm text-[#FAF6EC]/70">
              Message Zipho directly on WhatsApp at{' '}
              <span className="text-[#F5D76E] font-medium tabular-nums">
                072 314 7152
              </span>{' '}
              for all project enquiries.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F5D76E] text-[#09080D] text-sm font-semibold rounded-sm hover:bg-[#FAEAA8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </button>
        </motion.div>
      </div>

      <SitePreviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
