import { useState, type MouseEvent } from 'react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface EntryHeroProps {
  onEnterSections: (sectionId?: 'about' | 'work' | 'packages' | 'contact') => void;
  onOpenContact: () => void;
}

const PORTRAIT_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.55.34_AM_474614ea.jpeg';
const ENVELOPE_SRC = '/assets/aistudio/envelope_isolated.png';
const TIKTOK_URL = 'https://www.tiktok.com/@roderick_and_ellen';

export function EntryHero({ onEnterSections, onOpenContact }: EntryHeroProps) {
  const [imageError, setImageError] = useState(false);
  const [envelopeError, setEnvelopeError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: 'about' | 'work' | 'packages' | 'contact',
  ) => {
    event.preventDefault();
    onEnterSections(sectionId);
  };

  return (
    <section
      aria-label="Overview"
      className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#09080D] text-[#FAF6EC] overflow-x-hidden"
    >
      {/* Left Half: Editorial Details Panel */}
      <div className="relative flex flex-col justify-between min-h-[60vh] lg:min-h-screen px-5 py-6 sm:px-10 sm:py-9 lg:px-14 lg:py-11 xl:px-20 bg-[#09080D] lg:border-r lg:border-[#4C1D95]/50 overflow-hidden">
        {/* Subtle royal purple atmospheric depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(76,29,149,0.34),transparent_55%),radial-gradient(circle_at_85%_85%,rgba(39,16,78,0.45),transparent_50%)]"
        />

        {/* Top Editorial Anchor (3-zone contract) */}
        <header className="relative z-10 flex items-center justify-between gap-4 sm:gap-8 min-h-[44px]">
          <span className="font-display text-xl sm:text-[1.7rem] font-semibold tracking-tight text-[#FAF6EC] whitespace-nowrap shrink-0">
            Zipho Biyela<span className="text-[#F5D76E]">.</span>
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FAF6EC]/75">
            <span className="text-[#F5D76E] whitespace-nowrap shrink-0">
              Overview
            </span>
            <a
              href="#about"
              onClick={(e) => handleSectionClick(e, 'about')}
              className="hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#work"
              onClick={(e) => handleSectionClick(e, 'work')}
              className="hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#packages"
              onClick={(e) => handleSectionClick(e, 'packages')}
              className="hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Packages
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, 'contact')}
              className="hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={onOpenContact}
            className="min-h-[44px] inline-flex items-center text-xs sm:text-sm font-medium text-[#F5D76E] hover:text-[#FAEAA8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E]"
          >
            WhatsApp
          </button>
        </header>

        {/* Centerpiece Typography & Details */}
        <div className="relative z-10 my-auto py-8 sm:py-12 lg:py-16 max-w-2xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-4 sm:mb-6"
          >
            <span className="inline-block w-8 sm:w-10 h-px bg-[#F5D76E]" aria-hidden="true" />
            <p className="font-display italic text-xl sm:text-[1.75rem] text-[#F5D76E] tracking-wide">
              Freelance Developer
            </p>
          </motion.div>

          {/* Name + Isolated Clickable Envelope Portal */}
          <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-9 mb-6 sm:mb-7">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-[-0.025em] leading-[0.94] text-[clamp(2.85rem,11vw,5.75rem)] text-balance"
            >
              <span className="block text-[#FAF6EC]">Zipho</span>
              <span className="block text-[#F5D76E]">Biyela</span>
            </motion.h1>

            <motion.a
              href="#about"
              onClick={(e) => handleSectionClick(e, 'about')}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Open About My Work and Selected Websites"
              title="Open About My Work"
              className="group inline-flex flex-col items-center shrink-0 min-h-[44px] min-w-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] rounded-sm"
            >
              {!envelopeError ? (
                <img
                  src={ENVELOPE_SRC}
                  alt="Roderick and Ellen sealed envelope"
                  referrerPolicy="no-referrer"
                  onError={() => setEnvelopeError(true)}
                  className="w-24 sm:w-32 md:w-36 h-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]"
                />
              ) : (
                <span className="px-4 py-3 border border-[#F5D76E]/50 text-[#F5D76E] font-display text-xl rounded-sm">
                  RE
                </span>
              )}
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#FAF6EC]/75 group-hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap">
                <span>About My Work</span>
                <ArrowRight
                  className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </motion.a>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-lg text-[#FAF6EC]/90 mb-6 sm:mb-8"
          >
            <span className="inline-flex items-center gap-2 font-medium text-[#FAF6EC]">
              <MapPin className="w-4 h-4 text-[#F5D76E] shrink-0" aria-hidden="true" />
              <span>Johannesburg</span>
            </span>
            <span className="text-[#7C4DFF]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#FAF6EC]/80">Roderick &amp; Ellen</span>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#FAF6EC]/75 leading-relaxed max-w-md mb-8 sm:mb-10"
          >
            Designing and engineering bespoke web experiences shaped by clarity,
            craft, and modern architecture. Open the envelope to explore my work.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="min-h-[44px] inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 bg-[#F5D76E] text-[#09080D] text-sm font-semibold rounded-sm hover:bg-[#FAEAA8] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire via WhatsApp</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Grounded Metadata Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 pt-5 border-t border-[#4C1D95]/45 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs sm:text-sm text-[#FAF6EC]/65"
        >
          <span>Johannesburg · Remote Nationwide</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5D76E] transition-colors duration-150"
            >
              TikTok: @roderick_and_ellen
            </a>
            <span className="text-[#4C1D95]" aria-hidden="true">
              ·
            </span>
            <a
              href="https://wa.me/27723147152"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5D76E]/90 hover:text-[#FAEAA8] tabular-nums transition-colors duration-150"
            >
              072 314 7152
            </a>
          </div>
        </motion.div>
      </div>

      {/* Right Half: Full-Height Portrait */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 36 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Portrait of Zipho Biyela"
        className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-screen w-full overflow-hidden bg-[#1B0B36]"
      >
        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#27104E] text-[#FAF6EC] p-8 text-center">
            <span className="font-display text-6xl font-semibold text-[#F5D76E] mb-3">
              ZB
            </span>
            <p className="font-display italic text-xl text-[#FAF6EC]/85">
              Zipho Biyela · Johannesburg
            </p>
          </div>
        ) : (
          <img
            src={PORTRAIT_SRC}
            alt="Zipho Biyela seated beside a laptop against a yellow and purple backdrop"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-[58%_25%] lg:object-center"
          />
        )}

        {/* Measured subtle seam & royal-purple edge framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09080D]/45 via-transparent to-transparent hidden lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09080D]/45 via-transparent to-[#27104E]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-6 border border-[#F5D76E]/25"
        />
      </motion.div>
    </section>
  );
}
