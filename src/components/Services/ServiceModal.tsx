import React, { useEffect } from 'react';
import { ArrowRight, Check, Info, MessageCircle, X } from 'lucide-react';
import { ServiceItem } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { IconRenderer } from '../UI/IconRenderer';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuoteForService: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onRequestQuoteForService,
}) => {
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const whatsappUrl = siteConfig.contact.whatsappNumber
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        `Hello ISPMC team, I would like to enquire about ${service.title}.`
      )}`
    : null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#14213D]/25 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="absolute inset-y-0 right-0 w-full sm:w-[576px] max-w-full min-w-0 bg-white overflow-y-auto overflow-x-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Photo */}
        <div className="relative h-56 shrink-0 bg-[#F6EBD0]">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="block h-full w-full max-w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14213D] shadow-md hover:bg-[#C8921A] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

        </div>
        <div className="px-6 md:px-8 pt-6 flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F6EBD0] border border-[#C8921A]/30 shrink-0">
              <IconRenderer name={service.icon} className="w-6 h-6 text-[#9A6A10]" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6A10] font-semibold">
                Service {service.index}
              </p>
              <h3
                id="service-modal-title"
                className="font-editorial text-[24px] md:text-[28px] font-semibold leading-tight text-[#14213D]"
              >
                {service.title}
              </h3>
            </div>
          </div>

        {/* Body Content */}
        <div className="p-6 md:p-8 flex-1 space-y-7">
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
              Service Overview
            </h4>
            <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#2B3245]">
              {service.overview}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
              What&apos;s Included
            </h4>
            <ul className="mt-3 space-y-2.5">
              {service.whatsIncluded.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14.5px] text-[#2B3245]">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F6EBD0] text-[#9A6A10]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
              Where We Work
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.whereWeWork.map((place) => (
                <span
                  key={place}
                  className="inline-flex items-center rounded-md border border-[#C8921A]/30 bg-[#FAF8F3] px-3 py-1.5 text-[12.5px] font-medium text-[#14213D]"
                >
                  {place}
                </span>
              ))}
            </div>
          </div>

          {service.draftConfirmationNote && (
            <div className="rounded-md bg-[#FAF8F3] border border-[#C8921A]/30 p-4 flex items-start gap-2.5 text-[12.5px] text-[#2B3245]/85">
              <Info className="h-4 w-4 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{service.draftConfirmationNote}</span>
            </div>
          )}
        </div>

        {/* Sticky Footer CTAs */}
        <div className="sticky bottom-0 bg-white border-t border-[#14213D]/10 px-6 py-5 md:px-8 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onRequestQuoteForService(service.title)}
            className="btn-gold flex-1 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Request a Quote for this Service</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onRequestQuoteForService(service.title)}
              className="btn-gold-outline inline-flex items-center justify-center gap-2 cursor-pointer"
              title="WhatsApp number pending client confirmation"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

