import React, { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16.004 3C8.82 3 3 8.82 3 16c0 2.293.6 4.533 1.74 6.507L3 29l6.66-1.707A12.94 12.94 0 0 0 16.004 29C23.18 29 29 23.18 29 16S23.18 3 16.004 3Zm0 23.64c-1.987 0-3.933-.533-5.627-1.547l-.4-.24-3.953 1.013 1.053-3.853-.267-.413A10.6 10.6 0 0 1 5.36 16c0-5.867 4.773-10.64 10.644-10.64 5.866 0 10.636 4.773 10.636 10.64 0 5.867-4.77 10.64-10.636 10.64Zm5.833-7.967c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-1.013 1.253-.187.213-.373.24-.693.08-.32-.16-1.353-.5-2.573-1.587-.953-.847-1.593-1.893-1.78-2.213-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.26-.623-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.253 3.44 5.46 4.827.763.33 1.36.527 1.823.673.767.243 1.464.209 2.016.127.615-.092 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373Z" />
  </svg>
);

export const FloatingElements: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const { contact } = siteConfig;
  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappPrefill)}`
    : '#contact';
  const phoneHref = contact.phoneHref || '#contact';

  const base =
    'flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full shadow-[0_8px_24px_rgba(20,33,61,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105';

  return (
    <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex flex-col items-center gap-3">
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#9A6A10] border border-[#C8921A]/40 shadow-md hover:bg-[#F6EBD0] transition-colors cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={phoneHref}
        aria-label="Call ISPMC"
        title="Call us"
        className={`${base} bg-gradient-to-br from-[#E3B23C] via-[#C8921A] to-[#9A6A10] text-white`}
      >
        <Phone className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2} />
      </a>

      <a
        href={whatsappHref}
        target={contact.whatsappNumber ? '_blank' : undefined}
        rel={contact.whatsappNumber ? 'noopener noreferrer' : undefined}
        aria-label="Chat with ISPMC on WhatsApp"
        title="WhatsApp"
        className={`${base} bg-[#25D366] text-white`}
      >
        <WhatsAppGlyph className="h-6 w-6 md:h-7 md:w-7" />
      </a>
    </div>
  );
};
