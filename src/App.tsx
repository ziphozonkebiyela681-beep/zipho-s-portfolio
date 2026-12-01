/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EntryHero } from './components/EntryHero';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { PackagesSection } from './components/PackagesSection';
import { ContactModal } from './components/ContactModal';

type ViewMode = 'overview' | 'sections';
type SectionTarget = 'about' | 'work' | 'packages' | 'contact';

const WHATSAPP_URL =
  'https://wa.me/27723147152?text=Hi%20Zipho%2C%20I%27d%20like%20to%20enquire%20about%20a%20website%20for%20my%20business.';
const TIKTOK_URL = 'https://www.tiktok.com/@roderick_and_ellen';

function getInitialViewFromHash(): ViewMode {
  const hash = window.location.hash;
  if (
    hash === '#about' ||
    hash === '#work' ||
    hash === '#packages' ||
    hash === '#contact'
  ) {
    return 'sections';
  }
  return 'overview';
}

export default function App() {
  const [view, setView] = useState<ViewMode>(getInitialViewFromHash);
  const [pendingSection, setPendingSection] = useState<SectionTarget | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (
        hash === '#about' ||
        hash === '#work' ||
        hash === '#packages' ||
        hash === '#contact'
      ) {
        setView('sections');
        setPendingSection(hash.slice(1) as SectionTarget);
      } else {
        setView('overview');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (view !== 'sections' || !pendingSection) return;

    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(pendingSection);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingSection(null);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [view, pendingSection]);

  const handleEnterSections = (sectionId: SectionTarget = 'about') => {
    setView('sections');
    setPendingSection(sectionId);
    window.history.pushState(null, '', `#${sectionId}`);
  };

  const handleReturnOverview = () => {
    setView('overview');
    setPendingSection(null);
    window.history.pushState(null, '', '#top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#09080D] text-[#FAF6EC] scroll-smooth overflow-x-hidden">
      {view === 'overview' ? (
        <main>
          <EntryHero
            onEnterSections={handleEnterSections}
            onOpenContact={() => setContactOpen(true)}
          />
        </main>
      ) : (
        <>
          {/* Compact Sticky Top Bar (< 15% mobile height cap) */}
          <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[#09080D]/95 backdrop-blur-md border-b border-[#4C1D95]/50 px-3 sm:px-10 lg:px-16 xl:px-24">
            <div className="h-full max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-8">
              <button
                type="button"
                onClick={handleReturnOverview}
                className="min-h-[44px] inline-flex items-center gap-1 sm:gap-2 font-display text-base sm:text-2xl font-semibold tracking-tight text-[#FAF6EC] hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5D76E]" aria-hidden="true" />
                <span>Overview</span>
              </button>

              <nav className="flex items-center gap-2.5 sm:gap-6 text-[11px] sm:text-sm font-medium text-[#FAF6EC]/80">
                <a
                  href="#about"
                  className="py-2 hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  About
                </a>
                <a
                  href="#work"
                  className="py-2 hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Work
                </a>
                <a
                  href="#packages"
                  className="py-2 hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Packages
                </a>
                <a
                  href="#contact"
                  className="py-2 hover:text-[#F5D76E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Contact
                </a>
              </nav>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="min-h-[36px] px-2.5 sm:px-4 py-1.5 bg-[#F5D76E] text-[#09080D] text-[11px] sm:text-xs font-semibold rounded-sm hover:bg-[#FAEAA8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                WhatsApp
              </button>
            </div>
          </header>

          <main>
            <AboutSection onOpenContact={() => setContactOpen(true)} />
            <WorkSection onOpenContact={() => setContactOpen(true)} />
            <PackagesSection onOpenContact={() => setContactOpen(true)} />
          </main>

          <footer className="bg-[#09080D] border-t border-[#4C1D95]/40 py-8 px-5 sm:px-10 lg:px-16 xl:px-24 overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#FAF6EC]/65">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                Zipho Biyela · Roderick &amp; Ellen · Johannesburg
              </motion.span>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1"
              >
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF6EC]/80 hover:text-[#F5D76E] transition-colors duration-150"
                >
                  TikTok: @roderick_and_ellen
                </a>
                <span className="text-[#4C1D95]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF6EC]/80 hover:text-[#F5D76E] tabular-nums transition-colors duration-150"
                >
                  WhatsApp Enquiries: 072 314 7152
                </a>
              </motion.div>
            </div>
          </footer>
        </>
      )}

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
