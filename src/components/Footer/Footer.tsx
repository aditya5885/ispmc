import React, { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from 'lucide-react';
import footerImg from '../../assets/images/footer-hero.jpg';
import { Logo } from '../UI/Logo';
import { navigationLinks } from '../../data/navigation';
import { servicesData, ServiceItem } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: () => void;
}

const pill =
  'inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#14213D] shadow-sm hover:bg-[#F6EBD0] transition-colors';

export const Footer: React.FC<FooterProps> = ({ onSelectService, onRequestQuote }) => {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const { brand, contact } = siteConfig;

  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappPrefill)}`
    : '#contact';

  return (
    <>
      <footer aria-label="Site footer">
        {/* ── Image band: bright golden-hour ambience with light bottom shade & bright gold ISPMC ── */}
        <div className="relative isolate overflow-hidden text-[#14213D]">
          <img
            src={footerImg}
            alt="ISPMC technicians carrying out rope access facade work and a rooftop inspection at golden hour"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_45%] brightness-110 saturate-110"
          />
          {/* Soft warm light wash on the left for text legibility */}
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FAF8F3]/92 via-[#FAF8F3]/60 via-45% to-transparent"
            aria-hidden="true"
          />
          {/* Light warm shade at the bottom blending into the link strip */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/5 -z-10 bg-gradient-to-t from-[#FAF8F3] via-[#FAF8F3]/75 to-transparent"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-[1400px] px-5 md:px-10 pt-14 md:pt-20 pb-6 min-h-[560px] md:min-h-[640px] flex flex-col">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-md">
                <Logo layout="stacked" />

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a href={contact.emailHref || '#contact'} className={pill}>
                    <Mail className="h-4 w-4 text-[#9A6A10]" />
                    Email us
                  </a>
                  <a
                    href={whatsappHref}
                    target={contact.whatsappNumber ? '_blank' : undefined}
                    rel={contact.whatsappNumber ? 'noopener noreferrer' : undefined}
                    className={pill}
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    WhatsApp
                  </a>
                  <a href={contact.phoneHref || '#contact'} className={pill}>
                    <Phone className="h-4 w-4 text-[#9A6A10]" />
                    Call
                  </a>
                </div>

                <p className="mt-5 text-[15.5px] leading-[1.65] text-[#14213D]/90 font-medium">
                  One accountable partner for project management, facilities management and
                  specialised technical services across commercial, industrial, residential and
                  institutional sites.
                </p>
              </div>

              <button
                type="button"
                onClick={onRequestQuote}
                className="self-start inline-flex items-center gap-2 rounded-full bg-[#FFD54A] hover:bg-[#FFE07A] px-7 py-4 text-[15px] md:text-[16px] font-semibold text-[#14213D] shadow-[0_10px_30px_rgba(200,146,26,0.25)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Request a Free Consultation
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>

            {/* Oversized bright golden ISPMC wordmark over the light bottom shade */}
            <div className="mt-auto pt-10 select-none pointer-events-none" aria-hidden="true">
              <p className="font-editorial font-bold text-center whitespace-nowrap leading-[0.8] tracking-[-0.05em] text-[24vw] xl:text-[320px] bg-gradient-to-b from-[#FFD54A] via-[#E3B23C] to-[#C8921A] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(200,146,26,0.22)]">
                ISPMC
              </p>
            </div>
          </div>
        </div>

        {/* ── Light link strip ── */}
        <div className="bg-[#FAF8F3] border-t border-[#C8921A]/25 text-[#14213D]">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-10 md:py-12">
            <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 text-[14px]">
              <nav aria-label="Footer quick links" className="md:col-span-3">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                  Explore
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {navigationLinks.map((link) => (
                    <li key={link.id}>
                      <a href={link.href} className="text-[#2B3245] hover:text-[#9A6A10] transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="col-span-2 md:col-span-6">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                  Services
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                  {servicesData.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="text-left text-[#2B3245] hover:text-[#9A6A10] transition-colors cursor-pointer"
                      >
                        {service.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 md:col-span-3">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                  Contact
                </h3>
                <ul className="mt-3 space-y-1.5 text-[#2B3245]">
                  <li>{contact.phoneDisplay}</li>
                  <li>{contact.emailDisplay}</li>
                  <li>{contact.officeAddress}</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#14213D]/10 pt-5 text-[13px] text-[#2B3245]/75">
              <p>
                &copy; {brand.copyrightYear} {brand.shortName}. All Rights Reserved.
              </p>
              <div className="flex items-center gap-4 sm:mr-20">
                <button type="button" onClick={() => setLegalDoc('privacy')} className="hover:text-[#9A6A10] cursor-pointer">
                  Privacy Policy
                </button>
                <span aria-hidden="true">|</span>
                <button type="button" onClick={() => setLegalDoc('terms')} className="hover:text-[#9A6A10] cursor-pointer">
                  Terms
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Accessible Legal Notice Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-[80] bg-[#14213D]/25 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 md:p-8 shadow-2xl border border-[#C8921A]/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#14213D]/10">
              <h3 className="font-editorial text-[26px] font-semibold text-[#14213D]">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#14213D] hover:bg-[#FAF8F3] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#2B3245]">
              {legalDoc === 'privacy'
                ? 'ISPMC (Integrated Services & Project Management Consultancy) respects your privacy. Information submitted through our consultation enquiry form is used solely to review your project requirements, prepare quotations, and communicate with you regarding requested services.'
                : 'By accessing this website and submitting a consultation enquiry, you agree to provide accurate contact and project details. All project scopes, timelines, and pricing are confirmed in formal written proposals issued by ISPMC.'}
            </p>
            <div className="mt-6 text-right">
              <button type="button" onClick={() => setLegalDoc(null)} className="btn-gold !py-2.5 !px-5 cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
