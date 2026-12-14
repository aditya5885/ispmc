import React from 'react';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Process: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.12);
  const { process } = siteConfig;

  return (
    <section
      id="process"
      ref={ref}
      className="bg-[#F6EBD0] py-14 md:py-24 border-y border-[#C8921A]/20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">{process.eyebrow}</p>
          <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
            {process.heading}
          </h2>
          <SectionDivider className="mt-5" />
        </div>

        {/* Desktop: Horizontal 5-Step Architectural Timeline | Mobile: Vertical */}
        <div
          className={`mt-12 md:mt-16 relative reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Connecting Horizontal Gold Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-7 left-10 right-10 h-px bg-[#C8921A]/45"
            aria-hidden="true"
          />

          {/* Connecting Vertical Gold Line (Mobile / Tablet) */}
          <div
            className="lg:hidden absolute top-6 bottom-6 left-7 w-px bg-[#C8921A]/45"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
            {process.steps.map((step) => (
              <li
                key={step.number}
                className="relative flex lg:flex-col items-start gap-5 lg:gap-0"
              >
                {/* Numbered Gold Medallion */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white border-2 border-[#C8921A] text-[#9A6A10] font-editorial text-[22px] font-semibold shadow-sm">
                  {step.number}
                </div>

                {/* Step Copy */}
                <div className="lg:mt-6 bg-white/80 lg:bg-transparent p-5 lg:p-0 rounded-lg lg:rounded-none border border-[#C8921A]/20 lg:border-0 flex-1 w-full">
                  <h3 className="font-editorial text-[22px] font-semibold text-[#14213D] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2B3245]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

