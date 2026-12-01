import { useRef, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface PackagesSectionProps {
  onOpenContact: () => void;
}

type PackageId = 'essential' | 'signature' | 'elite';

interface WebsitePackage {
  id: PackageId;
  tier: string;
  name: string;
  price: string;
  popular?: boolean;
  envelopeSrc: string;
  envelopeAlt: string;
  floatDuration: number;
  floatDelay: number;
  elevationClass: string;
  features: string[];
}

const WHATSAPP_INTL = '27723147152';

const PACKAGES: WebsitePackage[] = [
  {
    id: 'essential',
    tier: 'Bronze',
    name: 'Essential',
    price: 'R2,200',
    envelopeSrc: '/assets/aistudio/envelope_bronze.png',
    envelopeAlt: 'Bronze Roderick and Ellen sealed envelope for Essential package',
    floatDuration: 3.1,
    floatDelay: 0,
    elevationClass: 'md:translate-y-4',
    features: [
      '3 Page Website',
      'Mobile Friendly',
      'Basic Contact Form',
      '1 Revision',
      '7 Day Delivery',
    ],
  },
  {
    id: 'signature',
    tier: 'Silver',
    name: 'Signature',
    price: 'R3,000',
    popular: true,
    envelopeSrc: '/assets/aistudio/envelope_silver.png',
    envelopeAlt: 'Silver Roderick and Ellen sealed envelope for Signature package',
    floatDuration: 3.5,
    floatDelay: 0.45,
    elevationClass: 'md:translate-y-0',
    features: [
      '6 Page Website',
      'WhatsApp Button',
      'Contact + Quote Form',
      'Google Maps + Social Links',
      '2 Revisions',
      '14 Day Delivery',
      'Free Logo Touch-Up',
    ],
  },
  {
    id: 'elite',
    tier: 'Gold',
    name: 'Elite',
    price: 'R4,200',
    envelopeSrc: '/assets/aistudio/envelope_gold.png',
    envelopeAlt: 'Gold Roderick and Ellen sealed envelope for Elite package',
    floatDuration: 3.3,
    floatDelay: 0.9,
    elevationClass: 'md:-translate-y-4',
    features: [
      '10 Page Website',
      'Everything in Signature',
      'WhatsApp Order Page',
      'Booking Request Form',
      'SEO Setup',
      '3 Revisions',
      '30 Days Support',
    ],
  },
];

export function PackagesSection({ onOpenContact }: PackagesSectionProps) {
  const [selectedId, setSelectedId] = useState<PackageId | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const detailRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedPackage = PACKAGES.find((pkg) => pkg.id === selectedId) ?? null;

  const handleSelectPackage = (id: PackageId) => {
    const next = selectedId === id ? null : id;
    setSelectedId(next);
    if (next) {
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 90);
    }
  };

  const buildBookUrl = (pkg: WebsitePackage) =>
    `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
      `Hi Zipho, I would like to book the ${pkg.name} Website Package (${pkg.price}) under Roderick & Ellen.`,
    )}`;

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="relative w-full bg-[#0D0A14] text-[#FAF6EC] border-t border-[#4C1D95]/50 py-14 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-24 overflow-hidden"
    >
      {/* Subtle royal purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(76,29,149,0.28),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(39,16,78,0.34),transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Section Header: alternating left & right slide-in */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-8 sm:w-10 h-px bg-[#F5D76E]" aria-hidden="true" />
              <p className="font-display italic text-xl sm:text-2xl text-[#F5D76E] tracking-wide">
                Website Prices
              </p>
            </div>

            <h2
              id="packages-heading"
              className="font-display font-semibold tracking-[-0.02em] leading-[1.04] text-[clamp(2.1rem,6vw,3.5rem)] text-balance text-[#FAF6EC]"
            >
              Design That Speaks{' '}
              <span className="italic text-[#F5D76E]">In Three Tiers</span>
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#FAF6EC]/75 max-w-md leading-relaxed"
          >
            Helping you establish yourself online. Tap any floating Bronze, Silver, or
            Gold envelope below to open its price point and full package details.
          </motion.p>
        </div>

        {/* 3 Floating & Bouncing Envelopes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-end pt-4 pb-6">
          {PACKAGES.map((pkg, idx) => {
            const isSelected = selectedId === pkg.id;
            const slideStart = idx === 0 ? -40 : idx === 2 ? 40 : 0;

            return (
              <motion.div
                key={pkg.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: slideStart, y: 16 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col items-center ${pkg.elevationClass}`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.id)}
                  aria-expanded={isSelected}
                  aria-controls="package-reveal-panel"
                  className="group relative w-full max-w-[260px] sm:max-w-[280px] flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] rounded-sm cursor-pointer py-2"
                >
                  {/* Floating & Bouncing Envelope */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -16, 0, -7, 0] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: pkg.floatDuration,
                            delay: pkg.floatDelay,
                            times: [0, 0.42, 0.7, 0.86, 1],
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className="relative w-48 sm:w-56 md:w-full"
                  >
                    {failedImages[pkg.id] ? (
                      <div className="w-full aspect-[719/564] bg-[#27104E] border border-[#F5D76E]/45 rounded-sm flex flex-col items-center justify-center p-4">
                        <span className="font-display text-3xl font-semibold text-[#F5D76E]">
                          {pkg.tier}
                        </span>
                        <span className="text-sm text-[#FAF6EC]/80 mt-1">{pkg.name}</span>
                      </div>
                    ) : (
                      <img
                        src={pkg.envelopeSrc}
                        alt={pkg.envelopeAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
                        }
                        className={`w-full h-auto object-contain transition-all duration-200 ${
                          isSelected
                            ? 'scale-[1.04] drop-shadow-[0_0_28px_rgba(245,215,110,0.35)]'
                            : 'drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_22px_rgba(124,77,255,0.38)]'
                        }`}
                      />
                    )}
                  </motion.div>

                  {/* Soft Ground Shadow Synced to Bounce */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scaleX: [1, 0.82, 1, 0.91, 1],
                            opacity: [0.55, 0.25, 0.55, 0.38, 0.55],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: pkg.floatDuration,
                            delay: pkg.floatDelay,
                            times: [0, 0.42, 0.7, 0.86, 1],
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className="mt-3 w-36 h-3 rounded-full bg-black/80 blur-sm"
                  />

                  {/* Clean Unboxed Envelope Title & Prompt */}
                  <div className="mt-4 space-y-1">
                    <p className="text-xs font-medium text-[#F5D76E]">
                      <span>{pkg.tier}</span>
                      {pkg.popular && (
                        <>
                          <span className="mx-1.5 text-[#7C4DFF]" aria-hidden="true">
                            ·
                          </span>
                          <span>Most Popular</span>
                        </>
                      )}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6EC] group-hover:text-[#F5D76E] transition-colors duration-150">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#FAF6EC]/60 group-hover:text-[#FAF6EC]/85 transition-colors duration-150">
                      {isSelected ? 'Opened · Tap to close' : 'Tap envelope to reveal'}
                    </p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Revealed Package Details Panel */}
        <div ref={detailRef} id="package-reveal-panel" className="mt-6 sm:mt-10">
          <AnimatePresence mode="wait">
            {selectedPackage && (
              <motion.div
                key={selectedPackage.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#140E21] border border-[#4C1D95]/65 rounded-sm p-5 sm:p-8 lg:p-10 shadow-2xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-[#4C1D95]/45">
                  <div className="flex items-center gap-4 sm:gap-5">
                    {!failedImages[selectedPackage.id] && (
                      <img
                        src={selectedPackage.envelopeSrc}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-16 sm:w-20 h-auto object-contain shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                      />
                    )}
                    <div>
                      <p className="text-xs font-medium text-[#F5D76E] mb-1">
                        {selectedPackage.tier} Envelope
                        {selectedPackage.popular ? ' · Most Popular' : ''}
                      </p>
                      <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6EC]">
                        {selectedPackage.name} Package
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="sm:text-right">
                      <p className="text-xs text-[#FAF6EC]/60 mb-0.5">Package Price</p>
                      <p className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-[#F5D76E]">
                        {selectedPackage.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close package details"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#FAF6EC]/70 hover:text-[#F5D76E] hover:bg-[#27104E]/60 rounded-sm transition-colors duration-150 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Package Features Grid */}
                <ul className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
                  {selectedPackage.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm sm:text-base text-[#FAF6EC]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#F5D76E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Booking Terms & WhatsApp CTA */}
                <div className="pt-6 border-t border-[#4C1D95]/45 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="text-xs sm:text-sm text-[#FAF6EC]/75">
                    <span>DM to Book · </span>
                    <span className="text-[#F5D76E] font-medium">
                      50% deposit to start
                    </span>
                    <span> · WhatsApp 072 314 7152</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildBookUrl(selectedPackage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F5D76E] text-[#09080D] text-sm font-semibold rounded-sm hover:bg-[#FAEAA8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book {selectedPackage.name} on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#27104E]/70 hover:bg-[#3A1772] text-[#FAF6EC] text-sm font-medium border border-[#4C1D95]/70 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Custom Enquiry</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
