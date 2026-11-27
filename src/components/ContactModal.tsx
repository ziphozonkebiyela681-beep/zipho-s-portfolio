import { useEffect, useState } from 'react';
import { X, Check, Copy, MessageCircle, ArrowUpRight } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WHATSAPP_LOCAL = '0723147152';
const WHATSAPP_FORMATTED = '072 314 7152';
const WHATSAPP_INTL = '27723147152';

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hi Zipho,`,
      name.trim() ? `My name is ${name.trim()}.` : null,
      business.trim() ? `Business: ${business.trim()}.` : null,
      details.trim()
        ? details.trim()
        : `I would like to enquire about building or managing a website for my business.`,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines.join(' '))}`;
  };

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09080D]/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#120E1B] border border-[#4C1D95]/60 rounded-sm p-5 sm:p-8 text-[#FAF6EC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#4C1D95]/40">
          <div>
            <p className="text-xs font-medium text-[#F5D76E] mb-1">
              Roderick &amp; Ellen · WhatsApp Enquiry
            </p>
            <h2
              id="contact-modal-title"
              className="font-display text-3xl font-semibold tracking-tight text-[#FAF6EC]"
            >
              Message Zipho Biyela
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp enquiry dialog"
            className="p-2.5 text-[#FAF6EC]/70 hover:text-[#F5D76E] hover:bg-[#27104E]/50 rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D76E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 py-3.5 px-4 bg-[#09080D] border border-[#4C1D95]/45 rounded-sm">
          <div className="flex items-center gap-3">
            <MessageCircle className="w-4 h-4 text-[#F5D76E] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#FAF6EC]/65">Direct WhatsApp Number</p>
              <p className="text-sm font-semibold tabular-nums tracking-wide text-[#FAF6EC]">
                {WHATSAPP_FORMATTED}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyNumber}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5D76E] border border-[#4C1D95]/60 hover:border-[#F5D76E]/60 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied {WHATSAPP_LOCAL}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Number</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wa-name"
                className="block text-xs font-medium text-[#FAF6EC]/80 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="wa-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Thabo Mokoena"
                className="w-full px-3.5 py-2.5 bg-[#09080D] border border-[#4C1D95]/55 rounded-sm text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5D76E] transition-colors duration-150"
              />
            </div>

            <div>
              <label
                htmlFor="wa-business"
                className="block text-xs font-medium text-[#FAF6EC]/80 mb-1.5"
              >
                Company (Optional)
              </label>
              <input
                id="wa-business"
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Your business name"
                className="w-full px-3.5 py-2.5 bg-[#09080D] border border-[#4C1D95]/55 rounded-sm text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5D76E] transition-colors duration-150"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="wa-details"
              className="block text-xs font-medium text-[#FAF6EC]/80 mb-1.5"
            >
              How can I help your business?
            </label>
            <textarea
              id="wa-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell me briefly about your website or digital presence needs..."
              className="w-full px-3.5 py-2.5 bg-[#09080D] border border-[#4C1D95]/55 rounded-sm text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5D76E] transition-colors duration-150 resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#FAF6EC]/75 hover:text-[#FAF6EC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#F5D76E] text-[#09080D] text-sm font-semibold rounded-sm hover:bg-[#FAEAA8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D76E] whitespace-nowrap shrink-0"
            >
              <span>Continue to WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
