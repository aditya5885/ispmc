import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';
import { IconRenderer } from '../UI/IconRenderer';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface SectorsProps {
  onRequestQuote: () => void;
}

export const Sectors: React.FC<SectorsProps> = ({ onRequestQuote }) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.1);
  const { sectors } = siteConfig;

  return (
    <section id="sectors" ref={ref} className="bg-[#FAF8F3] py-14 md:py-24 border-t border-[#14213D]/6">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">{sectors.eyebrow}</p>
            <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
              {sectors.heading}
            </h2>
            <SectionDivider className="mt-5" />
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {sectors.items.map((sector) => (
            <div key={sector.id} className="ispmc-card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F6EBD0]">
                <IconRenderer name={sector.icon} className="w-6 h-6 text-[#9A6A10]" strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 font-editorial text-[21px] font-semibold text-[#14213D] leading-snug">
                {sector.name}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#2B3245]/75">
                {sector.subtitle}
              </p>
            </div>
          ))}

          <button
            type="button"
            onClick={onRequestQuote}
            className="group text-left rounded-xl border border-[#C8921A]/40 bg-[#F6EBD0] hover:bg-[#F2E2BC] p-6 flex flex-col justify-between transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                Custom Facility
              </p>
              <h3 className="mt-3 font-editorial text-[21px] font-semibold text-[#14213D] leading-snug">
                Specialised Site Requirement?
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#2B3245]/80">
                Speak with our consultancy team for tailored scope planning.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#9A6A10]">
              <span>Request Consultation</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};
