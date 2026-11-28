import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const WHATSAPP_LOCAL = '0723147152';
const WHATSAPP_FORMATTED = '072 314 7152';
const WHATSAPP_URL =
  'https://wa.me/27723147152?text=Hi%20Zipho%2C%20I%27d%20like%20to%20enquire%20about%20creating%20or%20managing%20a%20website%20for%20my%20business.';
const TIKTOK_URL = 'https://www.tiktok.com/@roderick_and_ellen';
const BADGE_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.11.03_AM_90e4ea80.jpeg';

const STUDIO_FACTS = [
  { label: 'Studio', value: 'Roderick & Ellen', accent: false },
  { label: 'Independent Practice', value: '1 Year', accent: true },
  { label: 'Prior Agency Experience', value: '2 Years', accent: false },
  { label: 'Collaboration', value: 'Remote Nationwide', accent: false },
];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  const [copied, setCopied] = useState(false);
  const [badgeError, setBadgeError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_LOCAL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-[#0D0A14] text-[#FAF6EC] py-14 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-24 overflow-hidden"
    >
      {/* Subtle royal purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(76,29,149,0.28),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(39,16,78,0.35),transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline (from Left) & Key Facts (alternating) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <span className="inline-block w-8 sm:w-10 h-px bg-[#F5D76E]" aria-hidden="true" />
                <p className="font-display italic text-xl sm:text-2xl text-[#F5D76E] tracking-wide">
                  Roderick &amp; Ellen
                </p>
              </div>

              <h2
                id="about-heading"
                className="font-display font-semibold tracking-[-0.02em] leading-[1.04] text-[clamp(2.1rem,6vw,3.5rem)] text-balance text-[#FAF6EC] mb-8 sm:mb-10"
              >
                Building Digital Presence{' '}
                <span className="italic text-[#F5D76E]">Remote Nationwide</span>
              </h2>
            </motion.div>

            <dl className="divide-y divide-[#4C1D95]/40 border-y border-[#4C1D95]/40 overflow-hidden">
              {STUDIO_FACTS.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: idx % 2 === 0 ? -28 : 28 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-2 sm:gap-4"
                >
                  <dt className="text-xs sm:text-sm text-[#FAF6EC]/65">{fact.label}</dt>
                  <dd
                    className={`text-sm sm:text-base font-medium ${
                      fact.accent ? 'tabular-nums text-[#F5D76E]' : 'text-[#FAF6EC]'
                    } ${fact.label === 'Prior Agency Experience' ? 'tabular-nums' : ''}`}
                  >
                    {fact.value}
                  </dd>
                </motion.div>
              ))}

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-2 sm:gap-4"
              >
                <dt className="text-xs sm:text-sm text-[#FAF6EC]/65">TikTok</dt>
                <dd className="text-sm sm:text-base font-medium">
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F5D76E] hover:text-[#FAEAA8] transition-colors duration-150"
                  >
                    <span>@roderick_and_ellen</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </motion.div>
            </dl>
          </div>

          {/* Right Column: Narrative Paragraph + Badge on the Right & Direct WhatsApp Contact */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 sm:gap-10">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-6 sm:gap-8">
              <div className="space-y-5 sm:space-y-6 flex-1 min-w-0">
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-2xl sm:text-[1.8rem] leading-[1.42] text-[#FAF6EC] font-normal"
                >
                  I partner with businesses everywhere—working remotely nationwide to
                  establish a credible, lasting digital appearance online.
                </motion.p>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm sm:text-lg leading-[1.78] text-[#FAF6EC]/80 max-w-xl"
                >
                  Working primarily remotely with clients across the country, I bring
                  hands-on reliability from two years spent working inside an established
                  company before founding my own studio,{' '}
                  <span className="text-[#F5D76E] font-medium">Roderick &amp; Ellen</span>.
                  Over the past year under my own banner, I have been designing,
                  building, and running websites for growing companies—handling everything
                  from launching a polished first impression to keeping their online
                  presence sharp, fast, and dependable every day.
                </motion.p>
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="shrink-0 w-40 sm:w-44 lg:w-48 aspect-square rounded-sm overflow-hidden border border-[#F5D76E]/35 bg-[#140E21] shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
              >
                {badgeError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#27104E] text-[#FAF6EC] p-4 text-center">
                    <span className="font-display text-4xl font-semibold text-[#F5D76E]">
                      RE
                    </span>
                    <span className="mt-1 text-xs text-[#FAF6EC]/75">
                      Roderick &amp; Ellen
                    </span>
                  </div>
                ) : (
                  <img
                    src={BADGE_SRC}
                    alt="Roderick and Ellen royal purple wax seal crest"
                    referrerPolicy="no-referrer"
                    onError={() => setBadgeError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </motion.div>
            </div>

            {/* Single-Elevation Direct WhatsApp Enquiry Surface (slides in from Right) */}
            <motion.div
              id="contact"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#140E21] border border-[#4C1D95]/55 rounded-sm p-5 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-[#4C1D95]/40">
                <div>
                  <p className="text-xs font-medium text-[#F5D76E] mb-1">
                    All Enquiries via WhatsApp
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6EC]">
                    Start Your Project
                  </h3>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs text-[#FAF6EC]/60 mb-0.5">WhatsApp Number</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-2xl sm:text-3xl font-semibold tabular-nums tracking-wide text-[#F5D76E] hover:text-[#FAEAA8] transition-colors duration-150"
                  >
                    {WHATSAPP_FORMATTED}
                  </a>
                </div>
              </div>

              <div className="pt-5 sm:pt-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <p className="text-sm text-[#FAF6EC]/70 max-w-sm">
                  Message directly on WhatsApp to discuss a new website, redesign, or
                  ongoing site management.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-[#F5D76E] text-[#09080D] text-sm font-semibold rounded-sm hover:bg-[#FAEAA8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp {WHATSAPP_LOCAL}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-[#27104E]/70 hover:bg-[#3A1772] text-[#FAF6EC] text-sm font-medium border border-[#4C1D95]/70 rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Compose Message</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    aria-label="Copy WhatsApp number 0723147152"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#FAF6EC]/80 hover:text-[#F5D76E] border border-[#4C1D95]/50 hover:border-[#F5D76E]/50 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#F5D76E]" aria-hidden="true" />
                        <span className="text-[#F5D76E]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
